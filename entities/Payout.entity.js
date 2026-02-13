const { EntitySchema } = require('typeorm');

module.exports = new EntitySchema({
    name: 'Payout',
    tableName: 'Payout',
    columns: {
        id: {
            type: 'int',
            primary: true,
            generated: true
        },
        vendorId: {
            type: 'int'
        },
        amount: {
            type: 'float',
            precision: 10,
            scale: 2
        },
        status: {
            type: 'varchar',
            default: 'pending'
        },
        transactionId: {
            type: 'varchar',
            nullable: true
        },
        notes: {
            type: 'text',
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
            joinColumn: { name: 'vendorId' }
        }
    }
});
