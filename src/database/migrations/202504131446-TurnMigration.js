"use strict"; // This migration file is used to create the 'turns' table in the database

module.exports = {
    up: async (queryInterface, Sequelize) => {
        await queryInterface.createTable('turns', {
            id: {
                type: Sequelize.INTEGER(11),
                primaryKey: true,
                autoIncrement: true,
                allowNull: false,
            },
            userId: {
                type: Sequelize.INTEGER(11),
                allowNull: true,
                references: {
                    model: {
                        tableName: 'users',
                    },
                    key: 'id',
                }
            },
            client_name: {
                type: Sequelize.STRING(60),
                allowNull: true,
            },
            client_telephone: {
                type: Sequelize.STRING(20),
                allowNull: true,
            },
            client_email: {
                type: Sequelize.STRING(100),
                allowNull: true,
            },
            id_service: {
                type: Sequelize.INTEGER(11),
                allowNull: false,
                references: {
                    model: {
                        tableName: 'services',
                    },
                    key: 'id',
                }
            },
            date: {
                type: Sequelize.DATE,
                allowNull: false,
            },
            hour: {
                type: Sequelize.TIME,
                allowNull: false,
            },
            created_at: {
                type: Sequelize.DATE,
                allowNull: false,
            },
            updated_at: {
                type: Sequelize.DATE,
                allowNull: false,
            },
        })
    }
}