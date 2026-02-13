const { EntitySchema } = require('typeorm');

module.exports = new EntitySchema({
    name: 'ProductVariant',
    tableName: 'ProductVariant',
    columns: {
        id: {
            type: 'int',
            primary: true,
            generated: true
        },
        productId: {
            type: 'int'
        },
        size: {
            type: 'varchar',
            nullable: true
        },
        color: {
            type: 'varchar',
            nullable: true
        },
        material: {
            type: 'varchar',
            nullable: true
        },
        additionalPrice: {
            type: 'float',
            precision: 10,
            scale: 2,
            default: 0
        },
        stock: {
            type: 'int',
            default: 0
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
        product: {
            type: 'many-to-one',
            target: 'Product',
            joinColumn: { name: 'productId' },
            onDelete: 'CASCADE'
        }
    }
});
