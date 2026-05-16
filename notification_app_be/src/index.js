
require("dotenv").config();

const express = require("express");
const cors = require("cors");

const notificationRoutes = require("./routes/notifications");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/notifications", notificationRoutes);

app.listen(process.env.PORT || 5000, () => {
  console.log("Backend running");
});
