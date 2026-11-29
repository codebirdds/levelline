
const customFabricService = require('../services/custom_fabric_service');

// PARSE REQUEST BODY
const parseFabricBody = (body) => {
    const data = { ...body };

    // Parse multiple category IDs
    if (data.category_id !== undefined) {
        try {
            data.category_id = Array.isArray(data.category_id)
                ? data.category_id
                : JSON.parse(data.category_id);
        } catch (error) {
            throw new Error('category_id must be a valid JSON array');
        }

        if (!Array.isArray(data.category_id)) {
            throw new Error('category_id must be an array'); 
        }
    }

    // Parse boolean from multipart/form-data 
    if (data.is_available_for_coller !== undefined) {
        data.is_available_for_coller =
            data.is_available_for_coller === true ||
            data.is_available_for_coller === 'true';
    }

    return data;
};

// CREATE CUSTOM FABRIC
exports.create = async (req, res) => {
    try {
        const body = parseFabricBody(req.body);

        if (req.file) {
            body.image = req.file.path;
        }

        const fabric = await customFabricService.create(
            body,
            req.user.id
        );

        return res.status(201).json({
            success: true,
            message: 'Custom fabric created successfully',
            data: fabric
        });

    } catch (error) {
        return res.status(400).json({
            success: false,
            message: error.message
        });
    }
};

// GET ALL CUSTOM FABRICS
exports.getAll = async (req, res) => {
    try {
        const result = await customFabricService.findAll(req.query);

        return res.status(200).json({
            success: true,
            ...result
        });

    } catch (error) {
        return res.status(400).json({
            success: false,
            message: error.message
        });
    }
};

// GET CUSTOM FABRIC BY ID
exports.getById = async (req, res) => {
    try {
        const fabric = await customFabricService.findById(
            req.params.id
        );

        return res.status(200).json({
            success: true,
            data: fabric
        });

    } catch (error) {
        return res.status(404).json({
            success: false,
            message: error.message
        });
    }
};

// UPDATE CUSTOM FABRIC
exports.update = async (req, res) => {
    try {
        const body = parseFabricBody(req.body);

        if (req.file) {
            body.image = req.file.path;
        }

        const fabric = await customFabricService.update(
            req.params.id,
            body,
            req.user.id
        );

        return res.status(200).json({
            success: true,
            message: 'Custom fabric updated successfully',
            data: fabric
        });

    } catch (error) {
        return res.status(400).json({
            success: false,
            message: error.message
        });
    }
};

// DELETE CUSTOM FABRIC
exports.remove = async (req, res) => {
    try {
        await customFabricService.delete(req.params.id);

        return res.status(200).json({
            success: true,
            message: 'Custom fabric deleted successfully'
        });

    } catch (error) {
        return res.status(400).json({
            success: false,
            message: error.message
        });
    }
};
