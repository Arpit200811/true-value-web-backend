const { EntitySchema } = require('typeorm');

module.exports = new EntitySchema({
    name: 'UserAddress',
    tableName: 'UserAddress',
    columns: {
        id: {
            type: 'int',
            primary: true,
            generated: true
        },
        userId: {
            type: 'int'
        },
        street: {
            type: 'varchar',
            nullable: true
        },
        city: {
            type: 'varchar'
        },
        state: {
            type: 'varchar'
        },
        postalCode: {
            type: 'varchar'
        },
        country: {
            type: 'varchar',
            default: 'India'
        },
        isDefault: {
            type: 'boolean',
            default: false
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
            joinColumn: { name: 'userId' },
            onDelete: 'CASCADE'
        }
    }
});
