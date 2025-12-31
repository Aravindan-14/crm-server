const sequelize = require("../config/database");

const db = {};
db.sequelize = sequelize;
db.Lead = require("./lead.model")(sequelize);

module.exports = db;
