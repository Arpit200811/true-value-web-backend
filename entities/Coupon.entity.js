const { EntitySchema } = require('typeorm');

module.exports = new EntitySchema({
    name: 'Coupon',
    tableName: 'Coupon',
    columns: {
        id: {
            type: 'int',
            primary: true,
            generated: true
        },
        code: {
            type: 'varchar',
            unique: true,
            length: 50
        },
        discountType: {
            type: 'varchar',
            enum: ['percentage', 'fixed']
        },
        discountValue: {
            type: 'float',
            precision: 10,
            scale: 2
        },
        minOrderValue: {
            type: 'float',
            precision: 10,
            scale: 2,
            default: 0
        },
        maxDiscount: {
            type: 'float',
            precision: 10,
            scale: 2,
            nullable: true
        },
        expiryDate: {
            type: 'datetime',
        },
        usageLimit: {
            type: 'int',
            nullable: true
        },
        usedCount: {
            type: 'int',
            default: 0
        },
        isActive: {
            type: 'boolean',
            default: true
        },
        vendorId: {
            type: 'int',
            nullable: true
        },
        createdAt: {
            type: 'datetime',
            createDate: true
        },
        updatedAt: {
            type: 'datetime',
            updateDate: true
        }
    },
    relations: {
        vendor: {
            type: 'many-to-one',
            target: 'Vendor',
            joinColumn: { name: 'vendorId' },
            nullable: true
        }
    },
    indices: [
        { columns: ['code'] },
        { columns: ['isActive'] },
        { columns: ['vendorId'] }
    ]
});
