
# CRUD API

## Overview

This is a simple RESTful API built with Node.js and Express.js that performs basic CRUD (Create, Read, Update, Delete) operations on a user resource. It uses MongoDB as the database, with Mongoose as the ODM (Object Data Modeling) library for streamlined data interaction.

## Features

* **Create:** Add new users to the database.
* **Read:** Retrieve all users or a single user by ID.
* **Update:** Modify an existing user's information.
* **Delete:** Remove a user from the database.
* **RESTful Routing:** Organized routes for a clean API design.

## Technologies Used

* **Node.js:** The JavaScript runtime environment.
* **Express.js:** A minimal and flexible Node.js web application framework.
* **MongoDB:** A NoSQL database for storing user data.
* **Mongoose:** An ODM for MongoDB and Node.js.
* **dotenv:** For managing environment variables.
* **Nodemon:** To automatically restart the server during development.

## Setup and Usage

1. **Clone the repository:**
   ```bash
   git clone https://github.com/juto-shogan/crudAPI.git
   cd crudAPI
   ```
2. **Install dependencies:**
   ```bash
   npm install
   ```
3. **Create a `.env` file:**
   In the root directory, create a `.env` file and add your MongoDB connection string:
   ```
   MONGODB_URI=your_mongodb_connection_string
   ```
4. **Run the development server:**
   ```bash
   npm run dev
   ```
