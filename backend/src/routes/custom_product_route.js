
const express = require('express');
const router = express.Router();

const controller = require('../controllers/custom_product_controller');

const { authenticate, requireAdmin } = require('../middlewares/auth');


// GET ALL
router.get('/category', authenticate, controller.getAll);

// UPDATE
router.put('/category/:id',authenticate, requireAdmin, controller.updatePrice);

module.exports = router;
