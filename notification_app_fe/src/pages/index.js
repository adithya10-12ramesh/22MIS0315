
import { useEffect, useState } from "react";
import { Container, Typography } from "@mui/material";

import NotificationCard from "../components/NotificationCard";
import { fetchNotifications } from "../services/api";

export default function Home() {
  const [notifications, setNotifications] = useState([]);

  useEffect(() => {
    loadNotifications();
  }, []);

  async function loadNotifications() {
    const data = await fetchNotifications();
    setNotifications(data);
  }

  return (
    <Container sx={{ marginTop: 5 }}>
      <Typography variant="h4" gutterBottom>
        Campus Notifications
      </Typography>

      {notifications.map((item) => (
        <NotificationCard
          key={item.ID}
          item={item}
        />
      ))}
    </Container>
  );
}
