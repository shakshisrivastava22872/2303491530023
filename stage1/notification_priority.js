const notifications = [
  {
    id: 1,
    title: "Google Placement Drive",
    type: "placement",
    timestamp: "2026-06-11T09:00:00"
  },
  {
    id: 2,
    title: "Semester Result",
    type: "result",
    timestamp: "2026-06-11T08:00:00"
  },
  {
    id: 3,
    title: "Coding Contest",
    type: "event",
    timestamp: "2026-06-11T10:00:00"
  },
  {
    id: 4,
    title: "Amazon Placement Drive",
    type: "placement",
    timestamp: "2026-06-11T11:00:00"
  },
  {
    id: 5,
    title: "Hackathon",
    type: "event",
    timestamp: "2026-06-10T17:00:00"
  },
  {
    id: 6,
    title: "Mid Sem Result",
    type: "result",
    timestamp: "2026-06-10T18:00:00"
  },
  {
    id: 7,
    title: "Microsoft Placement Drive",
    type: "placement",
    timestamp: "2026-06-11T07:00:00"
  },
  {
    id: 8,
    title: "Workshop",
    type: "event",
    timestamp: "2026-06-11T06:00:00"
  },
  {
    id: 9,
    title: "Infosys Placement Drive",
    type: "placement",
    timestamp: "2026-06-11T05:00:00"
  },
  {
    id: 10,
    title: "Final Result",
    type: "result",
    timestamp: "2026-06-11T04:00:00"
  },
  {
    id: 11,
    title: "Sports Event",
    type: "event",
    timestamp: "2026-06-11T03:00:00"
  },
  {
    id: 12,
    title: "TCS Placement Drive",
    type: "placement",
    timestamp: "2026-06-11T12:00:00"
  }
];

const weights = {
  placement: 3,
  result: 2,
  event: 1
};

const top10 = notifications
  .map(notification => ({
    ...notification,
    score:
      weights[notification.type] * 1000000 +
      new Date(notification.timestamp).getTime()
  }))
  .sort((a, b) => b.score - a.score)
  .slice(0, 10);

console.log("TOP 10 PRIORITY NOTIFICATIONS\n");

top10.forEach((item, index) => {
  console.log(
    `${index + 1}. ${item.title} | ${item.type.toUpperCase()} | ${item.timestamp}`
  );
});