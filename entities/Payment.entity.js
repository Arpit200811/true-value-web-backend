const { EntitySchema } = require('typeorm');

module.exports = new EntitySchema({
    name: 'Payment',
    tableName: 'Payment',
    columns: {
        id: {
            type: 'int',
            primary: true,
            generated: true
        },
        orderId: {
            type: 'int',
            unique: true
        },
        razorpayPaymentId: {
            type: 'varchar',
            nullable: true
        },
        razorpayOrderId: {
            type: 'varchar',
            nullable: true
        },
        razorpaySignature: {
            type: 'varchar',
            nullable: true
        },
        status: {
            type: 'varchar'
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
            type: 'one-to-one',
            target: 'Order',
            joinColumn: { name: 'orderId' },
            onDelete: 'CASCADE'
        }
    }
});
