const { DataTypes } = require("sequelize")
const { sequelize } = require("../config/db")

const Project = sequelize.define("Project", {

  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true
  },

  name: DataTypes.STRING,

  description: DataTypes.TEXT,

  start_date: DataTypes.DATE,

  end_date: DataTypes.DATE,

  status: {
    type: DataTypes.ENUM("planned", "active", "completed"),
    defaultValue: "planned"
  },

  created_by: DataTypes.INTEGER

})

module.exports = Project