
'use strict';

module.exports = {
  async up(queryInterface, Sequelize) {
    const categories = [
      {
        name: 'Customized Waist Coat',
        description: 'Customized waist coat tailored to individual preferences.',
        price: 10000.00,
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        name: 'Customized Suit',
        description: 'Customized suit tailored to individual preferences.',
        price: 20000.00,
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        name: 'Customized Shirts',
        description: 'Customized shirts tailored to individual preferences.',
        price: 5000.00,
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        name: 'Customized Trousers',
        description: 'Customized trousers tailored to individual preferences.',
        price: 8000.00,
        createdAt: new Date(),
        updatedAt: new Date()
      }
    ];

    const existingCategories = await queryInterface.sequelize.query(
      'SELECT `name` FROM `custom_product_categories` WHERE `name` IN (:names)',
      {
        replacements: { names: categories.map(({ name }) => name) },
        type: Sequelize.QueryTypes.SELECT
      }
    );
    const existingNames = new Set(existingCategories.map(({ name }) => name));
    const missingCategories = categories.filter(({ name }) => !existingNames.has(name));

    if (missingCategories.length > 0) {
      await queryInterface.bulkInsert('custom_product_categories', missingCategories);
    }
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.bulkDelete(
      'custom_product_categories',
      {
        name: {
          [Sequelize.Op.in]: [
            'Customized Waist Coat',
            'Customized Suit',
            'Customized Shirts',
            'Customized Trousers'
          ]
        }
      }
    );
  }
};
