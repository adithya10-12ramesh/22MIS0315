
const priorityMap = {
  Placement: 3,
  Result: 2,
  Event: 1
};

function sortNotifications(notifications) {
  return notifications.sort((a, b) => {
    const priorityDiff =
      priorityMap[b.Type] - priorityMap[a.Type];

    if (priorityDiff !== 0) {
      return priorityDiff;
    }

    return (
      new Date(b.Timestamp).getTime() -
      new Date(a.Timestamp).getTime()
    );
  });
}

module.exports = { sortNotifications };
