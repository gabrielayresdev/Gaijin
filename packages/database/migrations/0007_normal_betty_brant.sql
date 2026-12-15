CREATE TABLE `app_settings` (
	`id` integer PRIMARY KEY DEFAULT 1 NOT NULL,
	`active_llm_setting_id` integer,
	FOREIGN KEY (`active_llm_setting_id`) REFERENCES `llm_settings`(`id`) ON UPDATE no action ON DELETE set null,
	CONSTRAINT "app_settings_singleton" CHECK("app_settings"."id" = 1)
);
