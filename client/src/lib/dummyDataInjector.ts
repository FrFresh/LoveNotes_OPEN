/**
 * Utility to inject dummy data into localStorage for development
 */

export interface CareTask {
  id: string;
  title: string;
  dueDate: string;
  priority: "High" | "Medium" | "Low";
  completed: boolean;
}

export interface FamilyNote {
  id: string;
  author: string;
  timestamp: string;
  message: string;
}

export const dummyCareTasks: CareTask[] = [
  {
    id: "task-001",
    title: "Take morning medication",
    dueDate: "2025-05-09",
    priority: "High",
    completed: false
  },
  {
    id: "task-002",
    title: "30-minute walk",
    dueDate: "2025-05-09",
    priority: "Medium",
    completed: false
  },
  {
    id: "task-003",
    title: "Stretching exercises",
    dueDate: "2025-05-09",
    priority: "Low",
    completed: false
  }
];

export const dummyFamilyNotes: FamilyNote[] = [
  {
    id: "note-001",
    author: "Francis Rutledge III",
    timestamp: "2025-05-08T08:45:00Z",
    message: "Dad seemed more alert this morning and finished his breakfast."
  },
  {
    id: "note-002",
    author: "Francis Rutledge III",
    timestamp: "2025-05-08T14:10:00Z",
    message: "Nurse mentioned scheduling a physical therapy assessment next week."
  }
];

/**
 * Injects dummy data into localStorage
 */
export function injectDummyData(): void {
  localStorage.setItem("careTasks", JSON.stringify(dummyCareTasks));
  localStorage.setItem("familyNotes", JSON.stringify(dummyFamilyNotes));
  console.log("✅ Dummy data injected into careTasks and familyNotes.");
}

/**
 * Gets dummy care tasks from localStorage
 */
export function getCareTasks(): CareTask[] {
  const tasks = localStorage.getItem("careTasks");
  if (tasks) {
    return JSON.parse(tasks) as CareTask[];
  }
  return [];
}

/**
 * Gets dummy family notes from localStorage
 */
export function getFamilyNotes(): FamilyNote[] {
  const notes = localStorage.getItem("familyNotes");
  if (notes) {
    return JSON.parse(notes) as FamilyNote[];
  }
  return [];
}

/**
 * Saves a care task to localStorage
 */
export function saveCareTask(task: CareTask): void {
  const tasks = getCareTasks();
  const updatedTasks = [task, ...tasks.filter(t => t.id !== task.id)];
  localStorage.setItem("careTasks", JSON.stringify(updatedTasks));
}

/**
 * Updates a care task in localStorage
 */
export function updateCareTask(taskId: string, updates: Partial<CareTask>): void {
  const tasks = getCareTasks();
  const updatedTasks = tasks.map(task => 
    task.id === taskId ? { ...task, ...updates } : task
  );
  localStorage.setItem("careTasks", JSON.stringify(updatedTasks));
}

/**
 * Saves a family note to localStorage
 */
export function saveFamilyNote(note: FamilyNote): void {
  const notes = getFamilyNotes();
  const updatedNotes = [note, ...notes];
  localStorage.setItem("familyNotes", JSON.stringify(updatedNotes));
}

// Initialize the dummy data by default
injectDummyData();