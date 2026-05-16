
# Notification System Design

## Stage 1
- Fetch notifications from API
- Sort using priority:
  Placement > Result > Event
- Then sort by latest timestamp
- Return top N notifications

## Stage 2
- React frontend using Material UI
- Pagination and filtering
- Viewed/unviewed notifications stored in localStorage
- Logging middleware integrated in frontend and backend
