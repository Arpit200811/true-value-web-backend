const { AppDataSource } = require('../config/database');
const asyncHandler = require('../middleware/asyncHandler');
const ErrorResponse = require('../utils/errorHandler');
const SearchService = require('../utils/searchService');
const { Like, MoreThan, LessThan, Between, In } = require('typeorm');

// Helper to get repository
const getProductRepo = () => AppDataSource.getRepository('Product');

// @desc    Get all products with filtering, sorting, and pagination
// @route   GET /api/products
// @access  Public
exports.getProducts = asyncHandler(async (req, res, next) => {
    const { sort, page, limit, search, category, minPrice, maxPrice, isActive } = req.query;

    const pageInt = parseInt(page, 10) || 1;
    const limitInt = parseInt(limit, 10) || 12;
    const skip = (pageInt - 1) * limitInt;

    const productRepo = getProductRepo();
    const queryBuilder = productRepo.createQueryBuilder('product')
        .leftJoinAndSelect('product.category', 'category')
        .leftJoinAndSelect('product.vendor', 'vendor')
        .leftJoinAndSelect('product.variants', 'variants');

    // Filters
    if (category) {
        queryBuilder.andWhere('product.categoryId = :category', { category: parseInt(category) });
    }
    if (minPrice) {
        queryBuilder.andWhere('product.price >= :minPrice', { minPrice: parseFloat(minPrice) });
    }
    if (maxPrice) {
        queryBuilder.andWhere('product.price <= :maxPrice', { maxPrice: parseFloat(maxPrice) });
    }
    if (isActive !== undefined) {
        queryBuilder.andWhere('product.isActive = :isActive', { isActive: isActive === 'true' });
    }
    if (search) {
        queryBuilder.andWhere(
            '(product.name LIKE :search OR product.description LIKE :search)',
            { search: `%${search}%` }
        );
    }

    // Sorting
    if (sort) {
        const [field, order] = sort.split(':');
        queryBuilder.orderBy(`product.${field}`, order?.toUpperCase() || 'DESC');
    } else {
        queryBuilder.orderBy('product.createdAt', 'DESC');
    }

    // Pagination
    queryBuilder.skip(skip).take(limitInt);

    const [products, total] = await queryBuilder.getManyAndCount();

    res.status(200).json({
        success: true,
        count: products.length,
        total,
        page: pageInt,
        pages: Math.ceil(total / limitInt),
        data: products,
    });
});

// @desc    Get single product by ID
// @route   GET /api/products/:id
// @access  Public
exports.getProduct = asyncHandler(async (req, res, next) => {
    const productRepo = getProductRepo();

    const product = await productRepo.findOne({
        where: { id: parseInt(req.params.id) },
        relations: ['category', 'vendor', 'variants', 'reviews']
    });

    if (!product) {
        return next(new ErrorResponse(`Product not found with id of ${req.params.id}`, 404));
    }

    res.status(200).json({
        success: true,
        data: product,
    });
});

// @desc    Create new product
// @route   POST /api/products
// @access  Private/Vendor
exports.createProduct = asyncHandler(async (req, res, next) => {
    const productRepo = getProductRepo();

    // Add vendor ID from authenticated user
    const productData = {
        ...req.body,
        vendorId: req.user.vendorId
    };

    const product = productRepo.create(productData);
    await productRepo.save(product);

    // Sync to Algolia
    try {
        await SearchService.syncProduct(product);
    } catch (error) {
        console.error('Algolia sync error:', error);
    }

    res.status(201).json({
        success: true,
        data: product,
    });
});

// @desc    Update product
// @route   PUT /api/products/:id
// @access  Private/Vendor
exports.updateProduct = asyncHandler(async (req, res, next) => {
    const productRepo = getProductRepo();

    let product = await productRepo.findOne({
        where: { id: parseInt(req.params.id) }
    });

    if (!product) {
        return next(new ErrorResponse(`Product not found with id of ${req.params.id}`, 404));
    }

    // Make sure user owns the product
    if (product.vendorId !== req.user.vendorId && req.user.role !== 'admin') {
        return next(new ErrorResponse('Not authorized to update this product', 401));
    }

    // Update fields
    Object.assign(product, req.body);
    await productRepo.save(product);

    // Sync to Algolia
    try {
        await SearchService.syncProduct(product);
    } catch (error) {
        console.error('Algolia sync error:', error);
    }

    res.status(200).json({
        success: true,
        data: product,
    });
});

// @desc    Delete product
// @route   DELETE /api/products/:id
// @access  Private/Vendor
exports.deleteProduct = asyncHandler(async (req, res, next) => {
    const productRepo = getProductRepo();

    const product = await productRepo.findOne({
        where: { id: parseInt(req.params.id) }
    });

    if (!product) {
        return next(new ErrorResponse(`Product not found with id of ${req.params.id}`, 404));
    }

    // Make sure user owns the product
    if (product.vendorId !== req.user.vendorId && req.user.role !== 'admin') {
        return next(new ErrorResponse('Not authorized to delete this product', 401));
    }

    await productRepo.remove(product);

    // Delete from Algolia
    try {
        await SearchService.deleteProduct(product.id);
    } catch (error) {
        console.error('Algolia delete error:', error);
    }

    res.status(200).json({
        success: true,
        data: {},
    });
});
