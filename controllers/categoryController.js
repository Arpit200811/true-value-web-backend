const { AppDataSource } = require('../config/database');
const asyncHandler = require('../middleware/asyncHandler');
const ErrorResponse = require('../utils/errorHandler');

// Helper to get repository
const getCategoryRepo = () => AppDataSource.getRepository('Category');

// @desc    Get all categories
// @route   GET /api/categories
// @access  Public
const getCategories = asyncHandler(async (req, res, next) => {
    const categoryRepo = getCategoryRepo();

    const categories = await categoryRepo.find({
        relations: ['parent', 'children'],
        order: { name: 'ASC' }
    });

    res.status(200).json({
        success: true,
        count: categories.length,
        data: categories,
    });
});

// @desc    Get single category
// @route   GET /api/categories/:id
// @access  Public
const getCategory = asyncHandler(async (req, res, next) => {
    const categoryRepo = getCategoryRepo();

    const category = await categoryRepo.findOne({
        where: { id: parseInt(req.params.id) },
        relations: ['parent', 'children'],
    });

    if (!category) {
        return next(
            new ErrorResponse(`Category not found with id of ${req.params.id}`, 404)
        );
    }

    res.status(200).json({
        success: true,
        data: category,
    });
});

// @desc    Create new category
// @route   POST /api/categories
// @access  Private/Admin
const createCategory = asyncHandler(async (req, res, next) => {
    const categoryRepo = getCategoryRepo();

    const category = categoryRepo.create({
        name: req.body.name,
        slug: req.body.slug,
        description: req.body.description,
        image: req.body.image,
        parentId: req.body.parentId || null,
    });

    await categoryRepo.save(category);

    res.status(201).json({
        success: true,
        data: category,
    });
});

// @desc    Update category
// @route   PUT /api/categories/:id
// @access  Private/Admin
const updateCategory = asyncHandler(async (req, res, next) => {
    const categoryRepo = getCategoryRepo();

    let category = await categoryRepo.findOne({
        where: { id: parseInt(req.params.id) },
    });

    if (!category) {
        return next(
            new ErrorResponse(`Category not found with id of ${req.params.id}`, 404)
        );
    }

    // Update fields
    category.name = req.body.name || category.name;
    category.slug = req.body.slug || category.slug;
    category.description = req.body.description || category.description;
    category.image = req.body.image || category.image;
    if (req.body.parentId !== undefined) {
        category.parentId = req.body.parentId;
    }

    await categoryRepo.save(category);

    res.status(200).json({
        success: true,
        data: category,
    });
});

// @desc    Delete category
// @route   DELETE /api/categories/:id
// @access  Private/Admin
const deleteCategory = asyncHandler(async (req, res, next) => {
    const categoryRepo = getCategoryRepo();

    const category = await categoryRepo.findOne({
        where: { id: parseInt(req.params.id) },
    });

    if (!category) {
        return next(
            new ErrorResponse(`Category not found with id of ${req.params.id}`, 404)
        );
    }

    await categoryRepo.remove(category);

    res.status(200).json({
        success: true,
        data: {},
    });
});

module.exports = {
    getCategories,
    getCategory,
    createCategory,
    updateCategory,
    deleteCategory,
};
