
const express = require("express");
const axios = require("axios");
const router = express.Router();

const { sortNotifications } = require("../services/notificationService");

router.get("/", async (req, res) => {
  try {
    const response = await axios.get(
      "http://4.224.186.213/evaluation-service/notifications",
      {
        headers: {
          Authorization: `Bearer ${process.env.TOKEN}`
        }
      }
    );

    const notifications = response.data.notifications;

    const sorted = sortNotifications(notifications);

    res.json(sorted.slice(0, 10));
  } catch (error) {
    res.status(500).json({
      error: error.message
    });
  }
});

module.exports = router;
