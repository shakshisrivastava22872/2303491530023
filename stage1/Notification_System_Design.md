# Notification Priority Inbox System Design

## Priority Logic

Priority is calculated using:

1. Weight
2. Recency

Weight Order:

Placement > Result > Event

Weights:

Placement = 3
Result = 2
Event = 1

## Priority Formula

Priority Score =
(Weight × 1000000) + Timestamp

## Top 10 Retrieval

Notifications are sorted according to priority score.

The first 10 notifications are displayed.

## Efficient Maintenance

For continuous incoming notifications:

Use a Min Heap of size 10.

When a new notification arrives:

- If heap size < 10 → Insert
- Else compare with minimum priority
- Replace minimum if new notification has higher priority

Complexity:

Insertion = O(log 10)

Approximately O(1)

## Benefits

- Fast
- Scalable
- Real-time friendly
- Memory efficient