const { EntitySchema } = require('typeorm');

module.exports = new EntitySchema({
    name: 'Category',
    tableName: 'Category',
    columns: {
        id: {
            type: 'int',
            primary: true,
            generated: true
        },
        name: {
            type: 'varchar',
            length: 255
        },
        slug: {
            type: 'varchar',
            unique: true
        },
        description: {
            type: 'text',
            nullable: true
        },
        image: {
            type: 'varchar',
            nullable: true
        },
        parentId: {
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
        parent: {
            type: 'many-to-one',
            target: 'Category',
            joinColumn: { name: 'parentId' },
            nullable: true
        },
        children: {
            type: 'one-to-many',
            target: 'Category',
            inverseSide: 'parent'
        },
        products: {
            type: 'one-to-many',
            target: 'Product',
            inverseSide: 'category'
        }
    },
    indices: [
        { columns: ['slug'], unique: true }
    ]
});
