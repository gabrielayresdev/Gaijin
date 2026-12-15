CREATE TABLE `llm_settings` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`api_key_encripted` text,
	`api_key_last4` text,
	`provider` text,
	`model` text
);
--> statement-breakpoint
CREATE UNIQUE INDEX `llm_settings_provider_unique` ON `llm_settings` (`provider`);