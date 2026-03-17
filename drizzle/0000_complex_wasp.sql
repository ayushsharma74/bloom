CREATE TABLE `bouquets` (
	`id` text PRIMARY KEY NOT NULL,
	`flowers` text NOT NULL,
	`arrangement` text NOT NULL,
	`wrapping` text NOT NULL,
	`theme_id` text NOT NULL,
	`letter` text,
	`recipient_name` text,
	`sender_name` text,
	`created_at` integer NOT NULL
);
