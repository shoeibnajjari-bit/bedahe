# Bedahe — Laravel migration foundation

## Technology
- PHP 8.2+
- Laravel 12
- MariaDB/MySQL from XAMPP, managed through phpMyAdmin
- Persian/English locale foundation
- Light/dark theme preference saved in the browser

## Local setup (Windows + XAMPP)
1. Install XAMPP with PHP 8.2+ and enable pdo_mysql, mbstring, openssl, fileinfo, tokenizer, xml, ctype, curl, and bcmath.
2. Install Composer 2.
3. Place this repository at C:\\xampp\\htdocs\\bedahe.
4. Start Apache and MySQL from XAMPP Control Panel.
5. Open http://localhost/phpmyadmin, create database bedahe, and choose collation utf8mb4_unicode_ci.
6. Open a terminal in the project directory and run: composer install
7. Ensure Apache can write to storage and bootstrap/cache.
8. Visit http://localhost/bedahe/install, complete database details, and create the first administrator account.
9. Sign in at http://localhost/bedahe/login. Admin dashboard: http://localhost/bedahe/admin.

The installer copies .env.example if needed, writes local configuration, checks the DB connection, runs migrations, creates the administrator, and writes an installation lock. Never expose .env or use development credentials in production.

## Current implementation boundary
This is the first Laravel foundation slice. It includes the installer, first administrator, authentication entry, locale/theme foundation, and an initial protected dashboard. Product, cart/order, buyer account, courses, CMS content management, and full admin CRUD remain to be implemented in later MVP steps.
