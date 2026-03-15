import {
  integer,
  pgEnum,
  pgTable,
  real,
  text,
  timestamp,
  uuid,
  varchar,
} from "drizzle-orm/pg-core";

export const roastModeEnum = pgEnum("roast_mode", ["honest", "sarcastic"]);

export const submissions = pgTable("submissions", {
  id: uuid("id").primaryKey().defaultRandom(),
  code: text("code").notNull(),
  language: varchar("language", { length: 50 }).notNull(),
  score: integer("score").notNull(),
  feedback: text("feedback").notNull(),
  roastMode: roastModeEnum("roast_mode").notNull().default("honest"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

export const leaderboard = pgTable("leaderboard", {
  id: uuid("id").primaryKey().defaultRandom(),
  language: varchar("language", { length: 50 }).notNull(),
  totalSubmissions: integer("total_submissions").notNull().default(0),
  averageScore: real("average_score").notNull().default(0),
  bestScore: integer("best_score").notNull().default(0),
  worstScore: integer("worst_score").notNull().default(0),
  createdAt: timestamp("created_at").notNull().defaultNow(),
  updatedAt: timestamp("updated_at").notNull().defaultNow(),
});
