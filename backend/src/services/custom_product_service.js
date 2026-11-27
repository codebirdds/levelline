
const { CustomFabricCategory } = require('../models/index');

exports.getAll = async () => {
    return await CustomFabricCategory.findAll({
        order: [['id', 'ASC']]
    });
};

exports.updatePrice = async (id, price) => {
    const category = await CustomFabricCategory.findByPk(id);

    if (!category) {
        throw new Error('Custom product category not found');
    }

    await category.update({ price });

    return category;
};
