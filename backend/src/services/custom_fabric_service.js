
const db = require('../models');

const CustomFabric = db.CustomFabric;
const CustomProductCategory = db.CustomFabricCategory;

const { Op } = require('sequelize');

class CustomFabricService {

    // VALIDATE MULTIPLE CATEGORIES
    async validateCategories(categoryIds) {
        if (!Array.isArray(categoryIds) || categoryIds.length === 0) {
            throw new Error('category_id must be a non-empty array');
        }

        const ids = [...new Set(categoryIds.map(Number))];

        if (ids.some(id => !Number.isInteger(id) || id <= 0)) {
            throw new Error('Invalid category IDs');
        }

        const categories = await CustomProductCategory.findAll({
            where: {
                id: {
                    [Op.in]: ids
                }
            }
        });

        if (categories.length !== ids.length) {
            throw new Error('One or more custom product categories not found');
        }

        return categories;
    }

    // VALIDATE FABRIC DATA
    validateFabricData(data) {
        const { name, price, waistcoat_price, trouser_price } = data;

        if (name !== undefined && (
            typeof name !== 'string' || !name.trim()
        )) {
            throw new Error('Fabric name cannot be empty');
        }

        if (price !== undefined) {
            const parsedPrice = Number(price);

            if (!Number.isFinite(parsedPrice) || parsedPrice < 0) {
                throw new Error('Price must be a valid non-negative number');
            }
        }

        if (waistcoat_price !== undefined && waistcoat_price !== null && waistcoat_price !== '') {
            const parsedPrice = Number(waistcoat_price);
            if (!Number.isFinite(parsedPrice) || parsedPrice < 0) {
                throw new Error('Waistcoat price must be a valid non-negative number');
            }
        }

        if (trouser_price !== undefined && trouser_price !== null && trouser_price !== '') {
            const parsedPrice = Number(trouser_price);
            if (!Number.isFinite(parsedPrice) || parsedPrice < 0) {
                throw new Error('Trouser price must be a valid non-negative number');
            }
        }
    }

    normalizeWaistcoatPrice(value) {
        if (value === undefined) return undefined;
        if (value === null || value === '') return null;
        return Number(value);
    }

    normalizeTrouserPrice(value) {
        if (value === undefined) return undefined;
        if (value === null || value === '') return null;
        return Number(value);
    }

    validateWaistcoatCategoryPrice(price, categories) {
        if (price != null && !categories.some((category) => ['Customized Suit', 'Customized Waist Coat'].includes(category.name))) {
            throw new Error('Waistcoat price can only be set for fabrics linked to a suit or waistcoat category');
        }
    }

    validateTrouserCategoryPrice(price, categories) {
        if (price != null && !categories.some((category) => category.name === 'Customized Trousers')) {
            throw new Error('Trouser price can only be set for fabrics linked to a trousers category');
        }
    }

    // CREATE CUSTOM FABRIC
    async create(data, userId) {
        const {
            name,
            image,
            price,
            waistcoat_price,
            trouser_price,
            category_id,
            is_available_for_coller
        } = data;

        if (!name || !name.trim()) {
            throw new Error('Fabric name is required');
        }

        if (price === undefined || price === null || price === '') {
            throw new Error('Price is required');
        }

        if (!image) {
            throw new Error('Fabric image is required');
        }

        this.validateFabricData(data);

        const categories = await this.validateCategories(category_id);
        const waistcoatPrice = this.normalizeWaistcoatPrice(waistcoat_price);
        this.validateWaistcoatCategoryPrice(waistcoatPrice, categories);
        const trouserPrice = this.normalizeTrouserPrice(trouser_price);
        this.validateTrouserCategoryPrice(trouserPrice, categories);

        return await CustomFabric.create({
            name: name.trim(),
            image: image || null,
            price,
            waistcoat_price: waistcoatPrice ?? null,
            trouser_price: trouserPrice ?? null,
            category_id: categories.map(category => category.id),
            is_available_for_coller: is_available_for_coller ?? false
        });
    }

    // GET ALL CUSTOM FABRICS
    async findAll(query) {
        const {
            page = 1,
            limit = 20,
            category_id,
            name
        } = query;

        const currentPage = Math.max(1, parseInt(page, 10) || 1);

        const pageSize = Math.min(
            100,
            Math.max(1, parseInt(limit, 10) || 20)
        );

        const where = {};

        // FILTER BY CATEGORY ID INSIDE JSON ARRAY
        if (category_id !== undefined && category_id !== '') {
            const categoryId = Number(category_id);

            if (!Number.isInteger(categoryId) || categoryId <= 0) {
                throw new Error('Invalid category_id');
            }

            where.category_id = {
                [Op.contains]: [categoryId]
            };
        }

        if (name) {
            where.name = {
                [Op.like]: `%${name}%`
            };
        }

        const { rows, count } = await CustomFabric.findAndCountAll({
            where,
            limit: pageSize,
            offset: (currentPage - 1) * pageSize,
            order: [['createdAt', 'DESC']]
        });

        // FETCH ASSOCIATED CATEGORIES
        const data = await Promise.all(
            rows.map(async fabric => {
                const fabricData = fabric.toJSON();

                const categories = await CustomProductCategory.findAll({
                    where: {
                        id: {
                            [Op.in]: fabricData.category_id || []
                        }
                    },
                    attributes: [
                        'id',
                        'name',
                        'description',
                        'price'
                    ]
                });

                fabricData.categories = categories;

                return fabricData;
            })
        );

        return {
            data,
            pagination: {
                total: count,
                page: currentPage,
                pages: Math.ceil(count / pageSize),
                limit: pageSize
            }
        };
    }

    // GET CUSTOM FABRIC BY ID
    async findById(id) {
        const fabric = await CustomFabric.findByPk(id);

        if (!fabric) {
            throw new Error('Custom fabric not found');
        }

        const fabricData = fabric.toJSON();

        fabricData.categories = await CustomProductCategory.findAll({
            where: {
                id: {
                    [Op.in]: fabricData.category_id || []
                }
            },
            attributes: [
                'id',
                'name',
                'description',
                'price'
            ]
        });

        return fabricData;
    }

    // UPDATE CUSTOM FABRIC
    async update(id, data, userId) {
        const fabric = await CustomFabric.findByPk(id);

        if (!fabric) {
            throw new Error('Custom fabric not found');
        }

        const {
            name,
            image,
            price,
            waistcoat_price,
            trouser_price,
            category_id,
            is_available_for_coller
        } = data;

        this.validateFabricData(data);

        let categoryIds;

        if (category_id !== undefined) {
            const categories = await this.validateCategories(category_id);
            categoryIds = categories.map(category => category.id);
        }

        const effectiveCategories = categoryIds !== undefined
            ? await this.validateCategories(categoryIds)
            : await this.validateCategories(fabric.category_id);
        const normalizedWaistcoatPrice = this.normalizeWaistcoatPrice(waistcoat_price);
        const nextWaistcoatPrice = normalizedWaistcoatPrice !== undefined
            ? normalizedWaistcoatPrice
            : categoryIds !== undefined && !effectiveCategories.some((category) => ['Customized Suit', 'Customized Waist Coat'].includes(category.name))
                ? null
                : undefined;
        this.validateWaistcoatCategoryPrice(nextWaistcoatPrice, effectiveCategories);

        const normalizedTrouserPrice = this.normalizeTrouserPrice(trouser_price);
        const nextTrouserPrice = normalizedTrouserPrice !== undefined
            ? normalizedTrouserPrice
            : categoryIds !== undefined && !effectiveCategories.some((category) => category.name === 'Customized Trousers')
                ? null
                : undefined;
        this.validateTrouserCategoryPrice(nextTrouserPrice, effectiveCategories);

        await fabric.update({
            ...(name !== undefined && { name: name.trim() }),
            ...(image !== undefined && { image }),
            ...(price !== undefined && { price }),
            ...(nextWaistcoatPrice !== undefined && { waistcoat_price: nextWaistcoatPrice }),
            ...(nextTrouserPrice !== undefined && { trouser_price: nextTrouserPrice }),
            ...(categoryIds !== undefined && { category_id: categoryIds }),
            ...(is_available_for_coller !== undefined && {
                is_available_for_coller
            })
        });

        return await this.findById(id);
    }

    // DELETE CUSTOM FABRIC
    async delete(id) {
        const fabric = await CustomFabric.findByPk(id);

        if (!fabric) {
            throw new Error('Custom fabric not found');
        }

        await fabric.destroy();

        return true;
    }
}

module.exports = new CustomFabricService();
