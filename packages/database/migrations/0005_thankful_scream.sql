PRAGMA foreign_keys=OFF;--> statement-breakpoint
CREATE TABLE `__new_sessions` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`started_at` integer DEFAULT (cast(unixepoch('subsec') * 1000 as integer)) NOT NULL,
	`ended_at` integer,
	`status` text DEFAULT 'recording' NOT NULL
);
--> statement-breakpoint
INSERT INTO `__new_sessions`("id", "started_at", "ended_at", "status") SELECT "id", "started_at", "ended_at", "status" FROM `sessions`;--> statement-breakpoint
DROP TABLE `sessions`;--> statement-breakpoint
ALTER TABLE `__new_sessions` RENAME TO `sessions`;--> statement-breakpoint
PRAGMA foreign_keys=ON;--> statement-breakpoint
CREATE TABLE `__new_transcriptions` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`segment_id` integer NOT NULL,
	`language` text,
	`reliability` real,
	`transcription` text,
	`created_at` integer DEFAULT (cast(unixepoch('subsec') * 1000 as integer)) NOT NULL,
	FOREIGN KEY (`segment_id`) REFERENCES `segments`(`id`) ON UPDATE no action ON DELETE cascade
);
--> statement-breakpoint
INSERT INTO `__new_transcriptions`("id", "segment_id", "language", "reliability", "transcription", "created_at") SELECT "id", "segment_id", "language", "reliability", "transcription", "created_at" FROM `transcriptions`;--> statement-breakpoint
DROP TABLE `transcriptions`;--> statement-breakpoint
ALTER TABLE `__new_transcriptions` RENAME TO `transcriptions`;--> statement-breakpoint
CREATE UNIQUE INDEX `transcriptions_segment_id_unique` ON `transcriptions` (`segment_id`);--> statement-breakpoint
ALTER TABLE `segments` ADD `started_at` integer NOT NULL;