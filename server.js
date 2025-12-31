const app = require("./src/app");
const db = require("./src/models");

const PORT = process.env.PORT || 5000;

(async () => {
  try {
    await db.sequelize.sync();
    console.log("Database connected");

    app.listen(PORT, () =>
      console.log(`Server running on port ${PORT}`)
    );
  } catch (error) {
    console.error("Error:", error);
  }
})();
