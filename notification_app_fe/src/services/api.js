
import axios from "axios";

export const fetchNotifications = async () => {
  const response = await axios.get(
    "http://localhost:5000/notifications"
  );

  return response.data;
};
