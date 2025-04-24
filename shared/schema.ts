import { pgTable, text, serial, integer, boolean, timestamp, pgEnum } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";
import { relations } from "drizzle-orm";

// Enums
export const priorityEnum = pgEnum('priority', ['high', 'medium', 'low']);
export const roleEnum = pgEnum('role', ['caregiver', 'family-member', 'admin']);

// Tables
export const users = pgTable("users", {
  id: serial("id").primaryKey(),
  uid: text("uid").notNull().unique(),
  email: text("email").notNull().unique(),
  username: text("username").unique(),
  fullName: text("full_name").notNull(),
  displayName: text("display_name"),
  photoURL: text("photo_url"),
  bio: text("bio"),
  phoneNumber: text("phone_number"),
  role: roleEnum("role").default('caregiver'),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// Caregiver profile relation with additional fields
export const caregiverProfile = pgTable("caregiver_profile", {
  id: serial("id").primaryKey(),
  userId: integer("user_id").references(() => users.id).notNull(),
  careType: text("care_type"),
  relationshipToPatient: text("relationship_to_patient"),
  bio: text("bio"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// Care tasks with priority
export const careTasks = pgTable("care_tasks", {
  id: serial("id").primaryKey(),
  userId: integer("user_id").references(() => users.id).notNull(),
  title: text("title").notNull(),
  description: text("description"),
  date: timestamp("date").notNull(),
  time: text("time"), // Adding time field as text to store formatted time
  completed: boolean("completed").default(false),
  priority: priorityEnum("priority").default('medium'),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// Family notes/updates for communication
export const sharedNotes = pgTable("shared_notes", {
  id: serial("id").primaryKey(),
  userId: integer("user_id").references(() => users.id).notNull(),
  authorName: text("author_name").notNull(),
  content: text("content").notNull(),
  patientId: text("patient_id"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// Appointments for scheduling
export const appointments = pgTable("appointments", {
  id: serial("id").primaryKey(),
  userId: integer("user_id").references(() => users.id).notNull(),
  title: text("title").notNull(),
  description: text("description"),
  location: text("location"),
  startTime: timestamp("start_time").notNull(),
  endTime: timestamp("end_time"),
  isAllDay: boolean("is_all_day").default(false),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// Health metrics for tracking
export const healthMetrics = pgTable("health_metrics", {
  id: serial("id").primaryKey(),
  userId: integer("user_id").references(() => users.id).notNull(),
  metricType: text("metric_type").notNull(),
  value: text("value").notNull(),
  unit: text("unit"),
  recordedAt: timestamp("recorded_at").defaultNow().notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// Relations
export const usersRelations = relations(users, ({ many }) => ({
  caregiverProfiles: many(caregiverProfile),
  careTasks: many(careTasks),
  sharedNotes: many(sharedNotes),
  appointments: many(appointments),
  healthMetrics: many(healthMetrics),
}));

export const caregiverProfileRelations = relations(caregiverProfile, ({ one }) => ({
  user: one(users, {
    fields: [caregiverProfile.userId],
    references: [users.id],
  }),
}));

export const careTasksRelations = relations(careTasks, ({ one }) => ({
  user: one(users, {
    fields: [careTasks.userId],
    references: [users.id],
  }),
}));

export const sharedNotesRelations = relations(sharedNotes, ({ one }) => ({
  user: one(users, {
    fields: [sharedNotes.userId],
    references: [users.id],
  }),
}));

export const appointmentsRelations = relations(appointments, ({ one }) => ({
  user: one(users, {
    fields: [appointments.userId],
    references: [users.id],
  }),
}));

export const healthMetricsRelations = relations(healthMetrics, ({ one }) => ({
  user: one(users, {
    fields: [healthMetrics.userId],
    references: [users.id],
  }),
}));

// Insert Schemas
export const insertUserSchema = createInsertSchema(users).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export const insertCaregiverProfileSchema = createInsertSchema(caregiverProfile).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export const insertCareTaskSchema = createInsertSchema(careTasks).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export const insertSharedNoteSchema = createInsertSchema(sharedNotes).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export const insertAppointmentSchema = createInsertSchema(appointments).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export const insertHealthMetricSchema = createInsertSchema(healthMetrics).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

// Export Types
export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;

export type InsertCaregiverProfile = z.infer<typeof insertCaregiverProfileSchema>;
export type CaregiverProfile = typeof caregiverProfile.$inferSelect;

export type InsertCareTask = z.infer<typeof insertCareTaskSchema>;
export type CareTask = typeof careTasks.$inferSelect;

export type InsertSharedNote = z.infer<typeof insertSharedNoteSchema>;
export type SharedNote = typeof sharedNotes.$inferSelect;

export type InsertAppointment = z.infer<typeof insertAppointmentSchema>;
export type Appointment = typeof appointments.$inferSelect;

export type InsertHealthMetric = z.infer<typeof insertHealthMetricSchema>;
export type HealthMetric = typeof healthMetrics.$inferSelect;
