Customer Management Application
Table of Contents

1. Introduction

2. Tech Stack

3. Project Structure

4. Installation

5. Backend API

6. Frontend Features

7. Usage

Introduction

This is a full-stack Customer Management application that allows users to manage customer information and multiple addresses. Users can perform CRUD operations for both customers and addresses, search and filter data, and navigate easily between pages.

The project is designed to showcase proficiency in React JS (with React Router), Node.js with Express.js, and SQLite.

Tech Stack

Frontend: React JS, React Router

Backend: Node.js, Express.js

Database: SQLite

Other Libraries: cors (backend), Bootstrap (optional for UI styling)

Project Structure
customer-management-app/
├── client/         # React frontend
│   ├── src/
│   │   ├── components/
│   │   │   ├── CustomerList.js
│   │   │   ├── CustomerForm.js
│   │   │   ├── AddressList.js
│   │   │   └── AddressForm.js
│   │   ├── pages/
│   │   │   ├── CustomerListPage.js
│   │   │   ├── CustomerFormPage.js
│   │   │   └── CustomerDetailPage.js
│   │   ├── styles/
│   │   │   ├── globals.css
│   │   │   └── components.css
│   │   ├── App.js
│   │   └── index.js
├── server/         # Node.js backend
│   ├── index.js
│   └── customerManagement.db
└── README.md

Installation
Backend

Navigate to the server folder:

cd server


Install dependencies:

npm install express sqlite3 cors


Run the server:

node index.js


Server will run on http://localhost:8000.

Frontend

Navigate to the client folder:

cd client


Install dependencies:

npm install react-router-dom


Run the frontend:

npm start


Frontend will run on http://localhost:3000.

Backend API
Customers
Method	Endpoint	Description
POST	/api/customers	Create a new customer
GET	/api/customers	Get all customers (supports search_q)
GET	/api/customers/:id	Get single customer details
PUT	/api/customers/:id	Update a customer
DELETE	/api/customers/:id	Delete a customer
Addresses
Method	Endpoint	Description
POST	/api/customers/:id/addresses	Add a new address for a customer
GET	/api/customers/:id/addresses	Get all addresses of a customer
PUT	/api/addresses/:addressId	Update a specific address
DELETE	/api/addresses/:addressId	Delete a specific address
Frontend Features

Customer Management

Add, edit, view, and delete customer records

Search by first name or last name

Address Management

Add, edit, and delete multiple addresses for a customer

Navigation

React Router for page navigation between list, form, and detail views

UI

Simple, responsive design using CSS (or Bootstrap is included)

Validation

Client-side input validation in forms

Error Handling

Basic error messages displayed on API failures

Usage

Open http://localhost:3000 in your browser.

Navigate to the Customers List page to see all customers.

Use the Search input to filter by first or last name.

Click Add Customer to create a new customer.

Click Checkout Customer Details to view/edit customer and their addresses.