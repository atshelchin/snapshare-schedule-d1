PRAGMA foreign_keys=OFF;--> statement-breakpoint
CREATE TABLE `__new_files` (
	`channel_id` text,
	`file_key` text PRIMARY KEY NOT NULL,
	`file_name` text,
	`file_type` text,
	`file_size` integer,
	`uploader_hash_ip` text,
	`created_at` integer
);
--> statement-breakpoint
INSERT INTO `__new_files`("channel_id", "file_key", "file_name", "file_type", "file_size", "uploader_hash_ip", "created_at") SELECT "channel_id", "file_key", "file_name", "file_type", "file_size", "uploader_hash_ip", "created_at" FROM `files`;--> statement-breakpoint
DROP TABLE `files`;--> statement-breakpoint
ALTER TABLE `__new_files` RENAME TO `files`;--> statement-breakpoint
PRAGMA foreign_keys=ON;--> statement-breakpoint
CREATE INDEX `channel_id_idx` ON `files` (`channel_id`);--> statement-breakpoint
CREATE INDEX `uploader_hash_ip_idx` ON `files` (`uploader_hash_ip`);