import { Timestamp } from 'firebase/firestore';
import { CareTask } from './firestore';

/**
 * Sample care tasks for development and testing
 */
export const dummyCareTasks: Omit<CareTask, 'uid'>[] = [
  {
    id: "task-001",
    title: "Care Task #1",
    description: "Perform caregiving task #1 like assisting with walking or medication.",
    date: Timestamp.fromDate(new Date()),
    time: "08:00 AM",
    priority: "low" as const,
    completed: false,
    createdAt: Timestamp.fromDate(new Date())
  },
  {
    id: "task-002",
    title: "Care Task #2",
    description: "Perform caregiving task #2 like assisting with walking or medication.",
    date: Timestamp.fromDate(new Date()),
    time: "10:00 AM",
    priority: "medium" as const,
    completed: false,
    createdAt: Timestamp.fromDate(new Date())
  },
  {
    id: "task-003",
    title: "Care Task #3",
    description: "Perform caregiving task #3 like assisting with walking or medication.",
    date: Timestamp.fromDate(new Date()),
    time: "12:00 PM",
    priority: "high" as const,
    completed: false,
    createdAt: Timestamp.fromDate(new Date())
  },
  {
    id: "task-004",
    title: "Care Task #4",
    description: "Perform caregiving task #4 like assisting with walking or medication.",
    date: Timestamp.fromDate(new Date()),
    time: "02:00 PM",
    priority: "medium" as const,
    completed: false,
    createdAt: Timestamp.fromDate(new Date())
  },
  {
    id: "task-005",
    title: "Care Task #5",
    description: "Perform caregiving task #5 like assisting with walking or medication.",
    date: Timestamp.fromDate(new Date()),
    time: "04:00 PM",
    priority: "high" as const,
    completed: false,
    createdAt: Timestamp.fromDate(new Date())
  }
];

/**
 * Sample family notes for development and testing
 */
export const dummyFamilyNotes = [
  {
    id: "note-001",
    uid: "uid-1",
    authorName: "Jamie Smith",
    content: "Mom had a great day today! She ate well and was very engaged during our afternoon walk.",
    createdAt: "2025-04-24T10:15:00.000Z"
  },
  {
    id: "note-002",
    uid: "uid-2",
    authorName: "Alex Johnson",
    content: "I noticed Dad was a bit confused this morning. Might be worth checking if he took his medication correctly.",
    createdAt: "2025-04-24T14:30:00.000Z"
  },
  {
    id: "note-003",
    uid: "uid-3",
    authorName: "Taylor Wilson",
    content: "Physical therapist stopped by and said progress is good. New exercises have been added to the chart.",
    createdAt: "2025-04-24T16:45:00.000Z"
  }
];