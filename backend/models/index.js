// const { DataTypes } = require('sequelize');
// const sequelize = require('../config/db');

// const User = sequelize.define('User', {
//   name: { type: DataTypes.STRING(60), allowNull: false },
//   email: { type: DataTypes.STRING, allowNull: false, unique: true },
//   password: { type: DataTypes.STRING, allowNull: false },
//   address: { type: DataTypes.STRING(400), allowNull: false },
//   role: { type: DataTypes.ENUM('Admin', 'User', 'StoreOwner'), defaultValue: 'User' }
// });

// const Store = sequelize.define('Store', {
//   name: { type: DataTypes.STRING, allowNull: false },
//   email: { type: DataTypes.STRING, allowNull: false, unique: true },
//   address: { type: DataTypes.STRING(400), allowNull: false }
// });

// const Rating = sequelize.define('Rating', {
//   rating: { type: DataTypes.INTEGER, allowNull: false, validate: { min: 1, max: 5 } }
// });

// // Relationships
// User.hasOne(Store, { foreignKey: 'owner_id', as: 'managedStore' });
// Store.belongsTo(User, { foreignKey: 'owner_id', as: 'owner' });

// User.hasMany(Rating, { foreignKey: 'user_id' });
// Rating.belongsTo(User, { foreignKey: 'user_id', as: 'user' });

// Store.hasMany(Rating, { foreignKey: 'store_id' });
// Rating.belongsTo(Store, { foreignKey: 'store_id', as: 'store' });

// module.exports = { sequelize, User, Store, Rating };



import { DataTypes } from 'sequelize';
import sequelize from '../config/db.js';

const User = sequelize.define('User', {
  name: { type: DataTypes.STRING(60), allowNull: false },
  email: { type: DataTypes.STRING, allowNull: false, unique: true },
  password: { type: DataTypes.STRING, allowNull: false },
  address: { type: DataTypes.STRING(400), allowNull: false },
  role: { type: DataTypes.ENUM('Admin', 'User', 'StoreOwner'), defaultValue: 'User' }
});

const Store = sequelize.define('Store', {
  name: { type: DataTypes.STRING, allowNull: false },
  email: { type: DataTypes.STRING, allowNull: false, unique: true },
  address: { type: DataTypes.STRING(400), allowNull: false }
});

const Rating = sequelize.define('Rating', {
  rating: { type: DataTypes.INTEGER, allowNull: false, validate: { min: 1, max: 5 } }
});

// Relationships
User.hasOne(Store, { foreignKey: 'owner_id', as: 'managedStore' });
Store.belongsTo(User, { foreignKey: 'owner_id', as: 'owner' });

User.hasMany(Rating, { foreignKey: 'user_id' });
Rating.belongsTo(User, { foreignKey: 'user_id', as: 'user' });

Store.hasMany(Rating, { foreignKey: 'store_id' });
Rating.belongsTo(Store, { foreignKey: 'store_id', as: 'store' });

export { sequelize, User, Store, Rating };