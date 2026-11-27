
'use strict';

module.exports = {
  async up(queryInterface) {
    await queryInterface.bulkInsert('custom_product_categories', [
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
    ]);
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
