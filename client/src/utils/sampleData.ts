import { Timestamp } from "firebase/firestore";

// Sample family notes
export const sampleFamilyNotes = [
  {
    id: "note-1",
    uid: "sample-user-1",
    authorName: "Francis Rutledge III",
    content: "Mom skipped breakfast this morning.",
    createdAt: Timestamp.fromDate(new Date("2025-05-07T14:30:00")),
    updatedAt: Timestamp.fromDate(new Date("2025-05-07T14:30:00"))
  },
  {
    id: "note-2",
    uid: "sample-user-1",
    authorName: "Francis Rutledge III",
    content: "Dad mentioned feeling dizzy after his walk.",
    createdAt: Timestamp.fromDate(new Date("2025-05-07T07:30:00")),
    updatedAt: Timestamp.fromDate(new Date("2025-05-07T07:30:00"))
  },
  {
    id: "note-3",
    uid: "sample-user-1",
    authorName: "Francis Rutledge III",
    content: "Checked blood pressure, it was within normal range.",
    createdAt: Timestamp.fromDate(new Date("2025-05-07T01:30:00")),
    updatedAt: Timestamp.fromDate(new Date("2025-05-07T01:30:00"))
  }
];

// Sample care tasks with correct typing
export const sampleCareTasks = [
  {
    id: "task-1",
    title: "Take morning medication",
    priority: "high" as "high",  // Type assertion to match enum
    date: Timestamp.fromDate(new Date("2025-05-08")),
    time: "8:00 AM",
    completed: false,
    createdAt: Timestamp.fromDate(new Date())
  },
  {
    id: "task-2",
    title: "Stretching exercises",
    priority: "medium" as "medium",  // Type assertion to match enum
    date: Timestamp.fromDate(new Date("2025-05-08")),
    time: "10:00 AM",
    completed: false,
    createdAt: Timestamp.fromDate(new Date())
  },
  {
    id: "task-3",
    title: "Prepare lunch",
    priority: "low" as "low",  // Type assertion to match enum
    date: Timestamp.fromDate(new Date("2025-05-08")),
    time: "12:00 PM",
    completed: false, 
    createdAt: Timestamp.fromDate(new Date())
  },
  {
    id: "task-4",
    title: "Take afternoon medication",
    priority: "high" as "high",  // Type assertion to match enum
    date: Timestamp.fromDate(new Date("2025-05-08")),
    time: "2:00 PM",
    completed: false,
    createdAt: Timestamp.fromDate(new Date())
  },
  {
    id: "task-5",
    title: "Evening walk",
    priority: "medium" as "medium",  // Type assertion to match enum
    date: Timestamp.fromDate(new Date("2025-05-08")),
    time: "5:30 PM",
    completed: false,
    createdAt: Timestamp.fromDate(new Date())
  }
];