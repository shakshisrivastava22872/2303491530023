# Campus Notifications Priority Inbox System (Stage 1)

## 📌 Problem Statement
The campus notification system was generating a high volume of notifications, causing students to miss important updates.

To solve this, a Priority Inbox is implemented that displays the top 10 most important unread notifications.

---

## 🚀 Solution Approach

Each notification is ranked based on two factors:

### 1. Weight (Priority Type)
- Placement → 3
- Result → 2
- Event → 1

### 2. Recency
- Newer notifications are given higher priority within the same category.

---

## 🧮 Priority Formula
- Weight ensures category importance (Placement > Result > Event)
- Timestamp ensures recent notifications are prioritized

---

## ⚙️ Algorithm Used

1. Each notification is assigned a priority score
2. Notifications are sorted in descending order of score
3. Top 10 notifications are selected using:
4. ### Alternative Optimization (for real-time systems)
A Min Heap of size 10 can be used to efficiently maintain top notifications with:
- Insertion complexity: O(log 10) ≈ O(1)

---

## 📂 Project Structure
---

## 📸 Output Screenshot

All execution output screenshots are stored inside the `/screenshots` folder.

---

## 🔥 Future Improvements

For handling continuous incoming notifications efficiently:

- Maintain a Min Heap of size 10
- Insert new notifications in O(log K)
- Always keep only the top 10 notifications in memory

This ensures scalability and real-time performance.

---

## 👨‍💻 Tech Stack
- JavaScript (Node.js)
- Git & GitHub

---

## ✅ Status
- Stage 1 Completed
- Priority Inbox Implemented
- GitHub Submission Ready
