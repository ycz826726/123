import { pgTable, serial, text, timestamp, integer } from "drizzle-orm/pg-core"
import { sql } from "drizzle-orm"


export const healthCheck = pgTable("health_check", {
	id: serial().notNull(),
	updatedAt: timestamp("updated_at", { withTimezone: true, mode: 'string' }).defaultNow(),
});

// 博客文章表
export const blogPosts = pgTable("blog_posts", {
	id: serial().primaryKey(),
	title: text("title").notNull(),
	summary: text("summary").notNull(),
	content: text("content").notNull(),
	createdAt: timestamp("created_at", { withTimezone: true, mode: 'string' }).defaultNow(),
});

// 用户表
export const users = pgTable("users", {
	id: serial().primaryKey(),
	username: text("username").notNull().unique(),
	password: text("password").notNull(),
	createdAt: timestamp("created_at", { withTimezone: true, mode: 'string' }).defaultNow(),
});

// 答题记录表
export const gameRecords = pgTable("game_records", {
	id: serial().primaryKey(),
	userId: integer("user_id").notNull(),
	scenario: text("scenario").notNull(),
	finalScore: integer("final_score").notNull(),
	result: text("result").notNull(), // 'passed' 或 'failed'
	playedAt: timestamp("played_at", { withTimezone: true, mode: 'string' }).defaultNow(),
});