import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { 
  insertUserSchema, 
  insertCareTaskSchema, 
  insertSharedNoteSchema,
  insertAppointmentSchema 
} from "@shared/schema";
import { db } from "./db";
import { eq } from "drizzle-orm";
import { 
  users, 
  careTasks, 
  sharedNotes, 
  appointments 
} from "@shared/schema";
import { z } from "zod";
// Epic FHIR API router will be imported dynamically in registerRoutes

export async function registerRoutes(app: Express): Promise<Server> {
  // Import and mount the Epic FHIR API router at /api/epic-fhir
  try {
    const epicModule = await import("./epicFhir.js");
    app.use('/api/epic-fhir', epicModule.default);
    console.log('Epic FHIR API router mounted successfully');
  } catch (error) {
    console.error('Failed to import Epic FHIR API router:', error);
  }
  
  // API Routes - prefixed with /api
  
  // Create a new user
  app.post("/api/users", async (req, res) => {
    try {
      const validatedData = insertUserSchema.parse(req.body);
      const user = await storage.createUser(validatedData);
      res.status(201).json(user);
    } catch (error) {
      if (error instanceof z.ZodError) {
        res.status(400).json({ message: "Invalid user data", errors: error.errors });
      } else {
        console.error("Error creating user:", error);
        res.status(500).json({ message: "Failed to create user" });
      }
    }
  });

  // Get user by ID
  app.get("/api/users/:id", async (req, res) => {
    try {
      const userId = parseInt(req.params.id);
      const user = await storage.getUser(userId);
      
      if (!user) {
        return res.status(404).json({ message: "User not found" });
      }
      
      res.json(user);
    } catch (error) {
      console.error("Error getting user:", error);
      res.status(500).json({ message: "Failed to get user" });
    }
  });

  // Get user by UID
  app.get("/api/users/uid/:uid", async (req, res) => {
    try {
      const uid = req.params.uid;
      const user = await storage.getUserByUid(uid);
      
      if (!user) {
        return res.status(404).json({ message: "User not found" });
      }
      
      res.json(user);
    } catch (error) {
      console.error("Error getting user:", error);
      res.status(500).json({ message: "Failed to get user" });
    }
  });

  // ----- CARE TASKS ENDPOINTS -----

  // Get all care tasks for a user
  app.get("/api/users/:userId/tasks", async (req, res) => {
    try {
      const userId = parseInt(req.params.userId);
      
      // Verify user exists
      const user = await storage.getUser(userId);
      if (!user) {
        return res.status(404).json({ message: "User not found" });
      }
      
      // Get user's tasks
      const tasks = await db.select().from(careTasks).where(eq(careTasks.userId, userId));
      res.json(tasks);
    } catch (error) {
      console.error("Error fetching tasks:", error);
      res.status(500).json({ message: "Failed to fetch tasks" });
    }
  });

  // Create a new care task
  app.post("/api/tasks", async (req, res) => {
    try {
      const validatedData = insertCareTaskSchema.parse(req.body);
      
      // Verify user exists
      const user = await storage.getUser(validatedData.userId);
      if (!user) {
        return res.status(404).json({ message: "User not found" });
      }
      
      // Create the task
      const [task] = await db.insert(careTasks).values(validatedData).returning();
      res.status(201).json(task);
    } catch (error) {
      if (error instanceof z.ZodError) {
        res.status(400).json({ message: "Invalid task data", errors: error.errors });
      } else {
        console.error("Error creating task:", error);
        res.status(500).json({ message: "Failed to create task" });
      }
    }
  });

  // Update a care task
  app.patch("/api/tasks/:id", async (req, res) => {
    try {
      const taskId = parseInt(req.params.id);
      
      // Check if task exists
      const [existingTask] = await db.select().from(careTasks).where(eq(careTasks.id, taskId));
      if (!existingTask) {
        return res.status(404).json({ message: "Task not found" });
      }
      
      // Update the task
      const [updatedTask] = await db
        .update(careTasks)
        .set({ ...req.body, updatedAt: new Date() })
        .where(eq(careTasks.id, taskId))
        .returning();
      
      res.json(updatedTask);
    } catch (error) {
      console.error("Error updating task:", error);
      res.status(500).json({ message: "Failed to update task" });
    }
  });

  // Delete a care task
  app.delete("/api/tasks/:id", async (req, res) => {
    try {
      const taskId = parseInt(req.params.id);
      
      // Check if task exists
      const [existingTask] = await db.select().from(careTasks).where(eq(careTasks.id, taskId));
      if (!existingTask) {
        return res.status(404).json({ message: "Task not found" });
      }
      
      // Delete the task
      await db.delete(careTasks).where(eq(careTasks.id, taskId));
      
      res.status(204).end();
    } catch (error) {
      console.error("Error deleting task:", error);
      res.status(500).json({ message: "Failed to delete task" });
    }
  });

  // ----- SHARED NOTES ENDPOINTS -----

  // Get all shared notes
  app.get("/api/notes", async (req, res) => {
    try {
      const patientId = req.query.patientId as string | undefined;
      
      let query = db.select().from(sharedNotes);
      if (patientId) {
        query = query.where(eq(sharedNotes.patientId, patientId));
      }
      
      const notes = await query;
      res.json(notes);
    } catch (error) {
      console.error("Error fetching notes:", error);
      res.status(500).json({ message: "Failed to fetch notes" });
    }
  });

  // Create a new shared note
  app.post("/api/notes", async (req, res) => {
    try {
      const validatedData = insertSharedNoteSchema.parse(req.body);
      
      // Verify user exists
      const user = await storage.getUser(validatedData.userId);
      if (!user) {
        return res.status(404).json({ message: "User not found" });
      }
      
      // Create the note
      const [note] = await db.insert(sharedNotes).values(validatedData).returning();
      res.status(201).json(note);
    } catch (error) {
      if (error instanceof z.ZodError) {
        res.status(400).json({ message: "Invalid note data", errors: error.errors });
      } else {
        console.error("Error creating note:", error);
        res.status(500).json({ message: "Failed to create note" });
      }
    }
  });

  // Update a shared note
  app.patch("/api/notes/:id", async (req, res) => {
    try {
      const noteId = parseInt(req.params.id);
      
      // Check if note exists
      const [existingNote] = await db.select().from(sharedNotes).where(eq(sharedNotes.id, noteId));
      if (!existingNote) {
        return res.status(404).json({ message: "Note not found" });
      }
      
      // Update the note
      const [updatedNote] = await db
        .update(sharedNotes)
        .set({ ...req.body, updatedAt: new Date() })
        .where(eq(sharedNotes.id, noteId))
        .returning();
      
      res.json(updatedNote);
    } catch (error) {
      console.error("Error updating note:", error);
      res.status(500).json({ message: "Failed to update note" });
    }
  });

  // Delete a shared note
  app.delete("/api/notes/:id", async (req, res) => {
    try {
      const noteId = parseInt(req.params.id);
      
      // Check if note exists
      const [existingNote] = await db.select().from(sharedNotes).where(eq(sharedNotes.id, noteId));
      if (!existingNote) {
        return res.status(404).json({ message: "Note not found" });
      }
      
      // Delete the note
      await db.delete(sharedNotes).where(eq(sharedNotes.id, noteId));
      
      res.status(204).end();
    } catch (error) {
      console.error("Error deleting note:", error);
      res.status(500).json({ message: "Failed to delete note" });
    }
  });

  // ----- APPOINTMENTS ENDPOINTS -----

  // Get all appointments for a user
  app.get("/api/users/:userId/appointments", async (req, res) => {
    try {
      const userId = parseInt(req.params.userId);
      
      // Verify user exists
      const user = await storage.getUser(userId);
      if (!user) {
        return res.status(404).json({ message: "User not found" });
      }
      
      // Get user's appointments
      const userAppointments = await db.select().from(appointments).where(eq(appointments.userId, userId));
      res.json(userAppointments);
    } catch (error) {
      console.error("Error fetching appointments:", error);
      res.status(500).json({ message: "Failed to fetch appointments" });
    }
  });

  // Create a new appointment
  app.post("/api/appointments", async (req, res) => {
    try {
      const validatedData = insertAppointmentSchema.parse(req.body);
      
      // Verify user exists
      const user = await storage.getUser(validatedData.userId);
      if (!user) {
        return res.status(404).json({ message: "User not found" });
      }
      
      // Create the appointment
      const [appointment] = await db.insert(appointments).values(validatedData).returning();
      res.status(201).json(appointment);
    } catch (error) {
      if (error instanceof z.ZodError) {
        res.status(400).json({ message: "Invalid appointment data", errors: error.errors });
      } else {
        console.error("Error creating appointment:", error);
        res.status(500).json({ message: "Failed to create appointment" });
      }
    }
  });

  // Update an appointment
  app.patch("/api/appointments/:id", async (req, res) => {
    try {
      const appointmentId = parseInt(req.params.id);
      
      // Check if appointment exists
      const [existingAppointment] = await db.select().from(appointments).where(eq(appointments.id, appointmentId));
      if (!existingAppointment) {
        return res.status(404).json({ message: "Appointment not found" });
      }
      
      // Update the appointment
      const [updatedAppointment] = await db
        .update(appointments)
        .set({ ...req.body, updatedAt: new Date() })
        .where(eq(appointments.id, appointmentId))
        .returning();
      
      res.json(updatedAppointment);
    } catch (error) {
      console.error("Error updating appointment:", error);
      res.status(500).json({ message: "Failed to update appointment" });
    }
  });

  // Delete an appointment
  app.delete("/api/appointments/:id", async (req, res) => {
    try {
      const appointmentId = parseInt(req.params.id);
      
      // Check if appointment exists
      const [existingAppointment] = await db.select().from(appointments).where(eq(appointments.id, appointmentId));
      if (!existingAppointment) {
        return res.status(404).json({ message: "Appointment not found" });
      }
      
      // Delete the appointment
      await db.delete(appointments).where(eq(appointments.id, appointmentId));
      
      res.status(204).end();
    } catch (error) {
      console.error("Error deleting appointment:", error);
      res.status(500).json({ message: "Failed to delete appointment" });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
