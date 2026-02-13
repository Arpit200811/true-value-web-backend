const { EntitySchema } = require('typeorm');

module.exports = new EntitySchema({
    name: 'Order',
    tableName: 'Order',
    columns: {
        id: {
            type: 'int',
            primary: true,
            generated: true
        },
        userId: {
            type: 'int'
        },
        name: {
            type: 'varchar'
        },
        email: {
            type: 'varchar'
        },
        phone: {
            type: 'varchar'
        },
        address: {
            type: 'text'
        },
        city: {
            type: 'varchar'
        },
        postalCode: {
            type: 'varchar'
        },
        state: {
            type: 'varchar'
        },
        country: {
            type: 'varchar',
            default: 'India'
        },
        paymentMethod: {
            type: 'varchar'
        },
        taxPrice: {
            type: 'float',
            precision: 10,
            scale: 2,
            default: 0
        },
        shippingPrice: {
            type: 'float',
            precision: 10,
            scale: 2,
            default: 0
        },
        totalPrice: {
            type: 'float',
            precision: 10,
            scale: 2
        },
        totalCommission: {
            type: 'float',
            precision: 10,
            scale: 2,
            default: 0
        },
        isPaid: {
            type: 'boolean',
            default: false
        },
        paidAt: {
            type: 'datetime',
            nullable: true
        },
        isDelivered: {
            type: 'boolean',
            default: false
        },
        deliveredAt: {
            type: 'datetime',
            nullable: true
        },
        status: {
            type: 'varchar',
            default: 'Pending'
        },
        shipmentId: {
            type: 'varchar',
            nullable: true
        },
        shiprocketOrderId: {
            type: 'varchar',
            nullable: true
        },
        awbCode: {
            type: 'varchar',
            nullable: true
        },
        courierName: {
            type: 'varchar',
            nullable: true
        },
        length: {
            type: 'float',
            precision: 10,
            scale: 2,
            default: 0.5
        },
        width: {
            type: 'float',
            precision: 10,
            scale: 2,
            default: 0.5
        },
        height: {
            type: 'float',
            precision: 10,
            scale: 2,
            default: 0.5
        },
        weight: {
            type: 'float',
            precision: 10,
            scale: 2,
            default: 0.5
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
        user: {
            type: 'many-to-one',
            target: 'User',
            joinColumn: { name: 'userId' }
        },
        orderItems: {
            type: 'one-to-many',
            target: 'OrderItem',
            inverseSide: 'order',
            cascade: true
        },
        timeline: {
            type: 'one-to-many',
            target: 'OrderTimeline',
            inverseSide: 'order',
            cascade: true
        },
        payment: {
            type: 'one-to-one',
            target: 'Payment',
            inverseSide: 'order',
            cascade: true
        }
    },
    indices: [
        { columns: ['userId'] },
        { columns: ['status'] }
    ]
});
