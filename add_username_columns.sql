-- SQL script to add username column to all tables
-- Run this in MySQL Workbench or your MySQL client

USE lf_frontdeskdb;

-- Add username column to enrollment table
ALTER TABLE enrollment 
ADD COLUMN username VARCHAR(255) NULL;

-- Add username column to document_request table
ALTER TABLE document_request 
ADD COLUMN username VARCHAR(255) NULL;

-- Add username column to career_guidance_request table
ALTER TABLE career_guidance_request 
ADD COLUMN username VARCHAR(255) NULL;

-- Add username column to mental_health_support_request table
ALTER TABLE mental_health_support_request 
ADD COLUMN username VARCHAR(255) NULL;

-- Verify columns were added
SELECT COLUMN_NAME, DATA_TYPE 
FROM INFORMATION_SCHEMA.COLUMNS 
WHERE TABLE_SCHEMA = 'lf_frontdeskdb' 
AND COLUMN_NAME = 'username';

