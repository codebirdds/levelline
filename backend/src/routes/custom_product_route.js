const express = require('express');
const router = express.Router();

const controller = require('../controllers/custom_product_controller');
const fabricController = require('../controllers/custom_fabric_controller');

const { authenticate, requireAdmin } = require('../middlewares/auth');
const upload = require('../middlewares/uploadMiddleware');

// =====================================
// CUSTOM PRODUCT CATEGORY ROUTES
// =====================================

// GET ALL CATEGORIES
router.get('/category', controller.getAll);

// UPDATE CATEGORY PRICE
router.put('/category/:id', authenticate, requireAdmin, controller.updatePrice);


// =====================================
// CUSTOM FABRIC ROUTES
// =====================================

// CREATE FABRIC (Admin)
router.post(
    '/fabric',
    authenticate,
    requireAdmin,
    upload.single('image'),
    fabricController.create
);

// UPDATE FABRIC (Admin)
router.put(
    '/fabric/:id',
    authenticate,
    requireAdmin,
    upload.single('image'),
    fabricController.update
);

// DELETE FABRIC (Admin)
router.delete(
    '/fabric/:id',
    authenticate,
    requireAdmin,
    fabricController.remove
);

// GET ALL FABRICS
router.get('/fabric', fabricController.getAll);

// GET FABRIC BY ID
router.get('/fabric/:id', fabricController.getById);

module.exports = router;
