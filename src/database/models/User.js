module.exports = (sequelize, dataTypes) => {
    let alias = 'User';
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
        telephone: {
            type: dataTypes.STRING(20),
            allowNull: false,

        },
        email: {
            type: dataTypes.STRING(100),
            allowNull: false,
            unique: true,
        },
        password: {
            type: dataTypes.STRING(255),
            allowNull: false,
        },
        role: {
            type: dataTypes.ENUM('admin', 'user'),
            allowNull: false,
            defaultValue: 'user',
        },
    };
    let configs = {
        timestamps: true,
        createdAt: 'created_at',
        updatedAt: 'updated_at',
        deletedAt: 'deleted_at',
    };

    const User = sequelize.define(alias,columns, configs);


    User.associate = function(models) {
        User.hasMany(models.Turn, {
            as: 'turns',
            foreignKey: 'userId'
        })
    }


    return User;
}

