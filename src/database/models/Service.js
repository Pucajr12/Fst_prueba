module.exports = (sequelize, dataTypes) => {
    let alias = 'Service';
    let columns = {
        id: {
            type: dataTypes.INTEGER(11),
            primaryKey: true,
            autoIncrement: true,
            allowNull: false,
        },
        name: {
            type: dataTypes.STRING(60),
            allowNull: false,
        },
        price: {
            type: dataTypes.DECIMAL(10, 2),
            allowNull: false,
        }
    };
    let configs = {
        timestamps: true,
        createdAt: 'created_at',
        updatedAt: 'updated_at',
        deletedAt: 'deleted_at',
    };

    const Service = sequelize.define(alias,columns, configs);


    Service.associate = function(models) {
        Service.hasMany(models.Turn, {
            as: 'turns',
            foreignKey: 'id_service'
        })
    }

    return Service;
}



