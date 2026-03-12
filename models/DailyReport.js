const { DataTypes } = require("sequelize")
const { sequelize } = require("../config/db")

const DailyReport = sequelize.define("DailyReport", {

  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true
  },

  project_id: DataTypes.INTEGER,

  user_id: DataTypes.INTEGER,

  date: DataTypes.DATE,

  work_description: DataTypes.TEXT,

  weather: DataTypes.STRING,

  worker_count: DataTypes.INTEGER

})

module.exports = DailyReport