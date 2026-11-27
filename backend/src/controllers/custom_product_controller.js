
const customProductCategoryService = require('../services/custom_product_service');

exports.getAll = async (req, res) => {
  try {
    const categories = await customProductCategoryService.getAll();

    return res.status(200).json({
      success: true,
      message: 'Custom product categories fetched successfully',
      data: categories
    });
  } catch (error) {
    console.error(error);

    return res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
};

exports.updatePrice = async (req, res) => {
  try {
    const { id } = req.params;
    const { price } = req.body;

    if (
      price === undefined ||
      price === null ||
      price === '' ||
      !Number.isFinite(Number(price)) ||
      Number(price) < 0
    ) {
      return res.status(400).json({
        success: false,
        message: 'Please provide a valid price'
      });
    }

    const category = await customProductCategoryService.updatePrice(
      id,
      Number(price)
    );

    return res.status(200).json({
      success: true,
      message: 'Category price updated successfully',
      data: category
    });

  } catch (error) {
    console.error(error);

    if (error.message === 'Custom product category not found') {
      return res.status(404).json({
        success: false,
        message: error.message
      });
    }

    return res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
};
