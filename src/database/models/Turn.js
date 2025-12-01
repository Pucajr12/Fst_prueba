module.exports = (sequelize, dataTypes) => {
    let alias = 'Turn';
    let columns = {
        id: {
            type: dataTypes.INTEGER(11),
            primaryKey: true,
            autoIncrement: true,
            allowNull: false,
        },
        userId: {
            type: dataTypes.INTEGER(11),
            allowNull: true,
        },
        client_name: {
            type: dataTypes.STRING(60),
            allowNull: true,
        },
        client_telephone: {
            type: dataTypes.STRING(20),
            allowNull: true,
        },
        client_email: {
            type: dataTypes.STRING(100),
            allowNull: true,
        },
        //comun a todos los turnos
        id_service: {
            type: dataTypes.INTEGER(11),
            allowNull: false,
        },
        date: {
            type: dataTypes.DATE,
            allowNull: false,
        },
        hour: {
            type: dataTypes.TIME,
            allowNull: false,
        },

    };
    let configs = {
        timestamps: true,
        createdAt: 'created_at',
        updatedAt: 'updated_at',
        deletedAt: 'deleted_at',
    };

    const Turn = sequelize.define(alias,columns, configs);

    Turn.associate = function(models) {
        Turn.belongsTo(models.User, {
            as: 'user',
            foreignKey: 'userId'
        }),
        Turn.belongsTo(models.Service, {
            as: 'service',
            foreignKey: 'id_service'
        })
    }


    return Turn;
}