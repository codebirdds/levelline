
'use strict';

const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
    class CustomFabric extends Model {
        static associate(models) {
            CustomFabric.belongsTo(models.CustomFabricCategory, {
                foreignKey: 'category_id',
                as: 'category'
            });
        }
    }

    CustomFabric.init(
        {
            name: {
                type: DataTypes.STRING(150),
                allowNull: false
            },

            image: {
                type: DataTypes.STRING(255),
                allowNull: true
            },

            price: {
                type: DataTypes.DECIMAL(10, 2),
                allowNull: false,
                defaultValue: 0.00
            },

            waistcoat_price: {
                type: DataTypes.DECIMAL(10, 2),
                allowNull: true,
                defaultValue: null
            },

            trouser_price: {
                type: DataTypes.DECIMAL(10, 2),
                allowNull: true,
                defaultValue: null
            },

            category_id: {
                type: DataTypes.JSON,
                allowNull: false
            },

            is_available_for_coller: {
                type: DataTypes.BOOLEAN,
                allowNull: false,
                defaultValue: false
            }

        },
        {
            sequelize,
            modelName: 'CustomFabric',
            tableName: 'custom_fabrics',
            timestamps: true,
            indexes: [
                {
                    fields: ['category_id'],
                    name: 'idx_custom_fabrics_category'
                },
                {
                    fields: ['name'],
                    name: 'idx_custom_fabrics_name'
                }
            ]
        }
    );

    return CustomFabric;
};
