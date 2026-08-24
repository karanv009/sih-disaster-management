require('dotenv').config();
const app = require("./src/app.js");
const connectDB = require("./src/config/database.js");

const PORT = process.env.PORT || 5000;

connectDB()
  .then(() => {
    app.listen(PORT, () => {
      console.log(`Server is running on port ${PORT}`);
    });
  })
  .catch((error) => {
    console.error("Unable to connect to MongoDB:", error.message);
    process.exitCode = 1;
  });
