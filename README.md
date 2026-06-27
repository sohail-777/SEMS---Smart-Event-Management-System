# Smart Event Management & Seat Booking System (SEMS) | Full-Stack Web Application


"Plan. Book. Attend. Manage."

Full-stack app: **React + Vite + Tailwind** (futuristic neon/glass UI) on the
frontend (port **5555**), **Node.js + Express** REST API on the backend
(port **4444**), **MySQL** for storage.


Architected and developed a full-stack event management platform supporting role-based access control for admin and participant user types, with secure JWT authentication and bcrypt password hashing.
Designed a normalized relational database schema in MySQL with seven interrelated tables (users, events, seats, bookings, feedback, notifications, admin logs), enforcing referential integrity through foreign key constraints.
Implemented a transaction-safe seat booking engine using MySQL row-level locking (SELECT ... FOR UPDATE) to prevent race conditions and eliminate double-booking under concurrent requests.
Built an automated seat-generation system that dynamically provisions individual seat records (e.g., A1–J10) upon event creation, scaling to any configured seat count.
Developed a RESTful API with 25+ endpoints across nine resource modules (auth, events, seats, bookings, attendance, feedback, notifications, analytics, users), secured with middleware-based authentication and role authorization.
Created an admin analytics module with aggregated SQL queries powering real-time dashboards for event popularity, seat occupancy, monthly registration trends, and attendance rates.
Designed and implemented a responsive, custom UI design system in React with Tailwind CSS, featuring an interactive visual seat-map booking interface.
Enforced security best practices by hardcoding role assignment at the database-insert level, ensuring administrative access can only be provisioned through a controlled seed script — never through public registration.

A full-stack event management and seat-booking platform built with React, Node.js/Express, and MySQL. SEMS lets administrators create events with automatically generated seat inventories, while participants browse events and reserve specific seats through an interactive seat map. The backend enforces booking integrity through database transactions and row-level locking, preventing double-booked seats under concurrent traffic. Role-based access control restricts administrative functions — including event management, manual attendance marking, user administration, and an analytics dashboard — to a pre-provisioned admin account, with no public path to elevate a registered user's privileges.