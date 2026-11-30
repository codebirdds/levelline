
'use strict';

const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
    class CustomFabricCategory extends Model {
        static associate(models) {
            CustomFabricCategory.hasMany(models.CustomFabric, {
                foreignKey: 'category_id',
                as: 'fabrics'
            });
        }
    }

    CustomFabricCategory.init(
        {
            id: {
                type: DataTypes.INTEGER,
                primaryKey: true,
                autoIncrement: true,
                allowNull: false
            },

            name: {
                type: DataTypes.STRING(150),
                allowNull: false,
                unique: true
            },

            description: {
                type: DataTypes.TEXT,
                allowNull: true
            },

            price: {
                type: DataTypes.DECIMAL(10, 2),
                allowNull: false,
                defaultValue: 0.00
            }
        },
        {
            sequelize,
            modelName: 'CustomFabricCategory',
            tableName: 'custom_product_categories',
            timestamps: true,
            indexes: [
                {
                    fields: ['name'],
                    name: 'idx_custom_product_category_name'
                }
            ]
        }
    );

    return CustomFabricCategory;
};
