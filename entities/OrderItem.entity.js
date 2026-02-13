const { EntitySchema } = require('typeorm');

module.exports = new EntitySchema({
    name: 'OrderItem',
    tableName: 'OrderItem',
    columns: {
        id: {
            type: 'int',
            primary: true,
            generated: true
        },
        orderId: {
            type: 'int'
        },
        productId: {
            type: 'int'
        },
        vendorId: {
            type: 'int'
        },
        variantId: {
            type: 'int',
            nullable: true
        },
        name: {
            type: 'varchar'
        },
        qty: {
            type: 'int'
        },
        image: {
            type: 'varchar',
            nullable: true
        },
        price: {
            type: 'float',
            precision: 10,
            scale: 2
        },
        commission: {
            type: 'float',
            precision: 10,
            scale: 2,
            default: 0
        },
        subtotal: {
            type: 'float',
            precision: 10,
            scale: 2
        },
        netAmount: {
            type: 'float',
            precision: 10,
            scale: 2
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
        order: {
            type: 'many-to-one',
            target: 'Order',
            joinColumn: { name: 'orderId' },
            onDelete: 'CASCADE'
        },
        product: {
            type: 'many-to-one',
            target: 'Product',
            joinColumn: { name: 'productId' }
        },
        vendor: {
            type: 'many-to-one',
            target: 'Vendor',
            joinColumn: { name: 'vendorId' }
        }
    }
});
