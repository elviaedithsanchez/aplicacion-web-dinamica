const { DataTypes } = require('sequelize');
const sequelize = require('../database');

const Favorite = sequelize.define('Favorite', {
  externalId: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
  title: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  body: {
    type: DataTypes.TEXT,
    allowNull: false,
  },
  claps: {
    type: DataTypes.INTEGER,
    defaultValue: 0,
  }
});

module.exports = Favorite;
