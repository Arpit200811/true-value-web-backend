const { EntitySchema } = require('typeorm');

module.exports = new EntitySchema({
    name: 'Vendor',
    tableName: 'Vendor',
    columns: {
        id: {
            type: 'int',
            primary: true,
            generated: true
        },
        userId: {
            type: 'int',
            unique: true
        },
        storeName: {
            type: 'varchar',
            length: 255
        },
        storeDescription: {
            type: 'text',
            nullable: true
        },
        businessAddress: {
            type: 'text'
        },
        gstNumber: {
            type: 'varchar',
            nullable: true
        },
        panNumber: {
            type: 'varchar',
            nullable: true
        },
        status: {
            type: 'simple-enum',
            enum: ['pending', 'active', 'suspended'],
            default: 'pending'
        },
        commissionRate: {
            type: 'float',
            precision: 5,
            scale: 2,
            default: 10
        },
        totalEarned: {
            type: 'float',
            precision: 10,
            scale: 2,
            default: 0
        },
        accountBalance: {
            type: 'float',
            precision: 10,
            scale: 2,
            default: 0
        },
        bankAccountNumber: {
            type: 'varchar',
            nullable: true
        },
        bankIfscCode: {
            type: 'varchar',
            nullable: true
        },
        bankName: {
            type: 'varchar',
            nullable: true
        },
        bankAccountHolderName: {
            type: 'varchar',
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
        user: {
            type: 'one-to-one',
            target: 'User',
            joinColumn: { name: 'userId' },
            onDelete: 'CASCADE'
        },
        products: {
            type: 'one-to-many',
            target: 'Product',
            inverseSide: 'vendor'
        },
        orderItems: {
            type: 'one-to-many',
            target: 'OrderItem',
            inverseSide: 'vendor'
        },
        payouts: {
            type: 'one-to-many',
            target: 'Payout',
            inverseSide: 'vendor'
        }
    },
    indices: [
        { columns: ['storeName'] }
    ]
});
