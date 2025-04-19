import { pgTable, text, serial, integer, boolean, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: serial("id").primaryKey(),
  uid: text("uid").notNull().unique(),
  email: text("email").notNull().unique(),
  fullName: text("full_name").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const caregiverProfile = pgTable("caregiver_profile", {
  id: serial("id").primaryKey(),
  userId: integer("user_id").references(() => users.id).notNull(),
  careType: text("care_type"),
  relationshipToPatient: text("relationship_to_patient"),
  bio: text("bio"),
});

export const careTasks = pgTable("care_tasks", {
  id: serial("id").primaryKey(),
  userId: integer("user_id").references(() => users.id).notNull(),
  title: text("title").notNull(),
  description: text("description"),
  date: timestamp("date").notNull(),
  completed: boolean("completed").default(false),
});

export const healthMetrics = pgTable("health_metrics", {
  id: serial("id").primaryKey(),
  userId: integer("user_id").references(() => users.id).notNull(),
  metricType: text("metric_type").notNull(),
  value: text("value").notNull(),
  unit: text("unit"),
  recordedAt: timestamp("recorded_at").defaultNow().notNull(),
});

// Insert Schemas
export const insertUserSchema = createInsertSchema(users).omit({
  id: true,
  createdAt: true,
});

export const insertCaregiverProfileSchema = createInsertSchema(caregiverProfile).omit({
  id: true,
});

export const insertCareTaskSchema = createInsertSchema(careTasks).omit({
  id: true,
});

export const insertHealthMetricSchema = createInsertSchema(healthMetrics).omit({
  id: true,
});

// Export Types
export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;

export type InsertCaregiverProfile = z.infer<typeof insertCaregiverProfileSchema>;
export type CaregiverProfile = typeof caregiverProfile.$inferSelect;

export type InsertCareTask = z.infer<typeof insertCareTaskSchema>;
export type CareTask = typeof careTasks.$inferSelect;

export type InsertHealthMetric = z.infer<typeof insertHealthMetricSchema>;
export type HealthMetric = typeof healthMetrics.$inferSelect;
