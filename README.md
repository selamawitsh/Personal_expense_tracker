# Personal Expense Tracker

A full-stack web application for tracking personal expenses, managing budgets, and visualizing financial reports.

## Features

- User registration and login (JWT authentication)
- Add, edit, delete, and filter transactions
- Categorize expenses and income
- Dashboard with summary cards and transaction list
- Visual financial reports (pie and bar charts)
- Responsive design with Tailwind CSS

## Tech Stack

- **Frontend:** React, Vite, Tailwind CSS, Recharts, Axios, React Router
- **Backend:** Node.js, Express, MongoDB, Mongoose, JWT, bcrypt

## Getting Started

### Prerequisites

- Node.js & npm
- MongoDB (local or Atlas)

### Setup

#### 1. Clone the repository

```sh
git clone https://github.com/selamawitsh/Personal_expense_tracker.git
cd personal_expense_tracker
```

#### 2. Install dependencies

```sh
cd server
npm install

cd ../client
npm install
```

#### 3. Configure environment variables

Create a `.env` file in the `server` folder:

```
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
PORT=4000
```

#### 4. Start the backend server

```sh
cd server
npm run dev
```

#### 5. Start the frontend

```sh
cd client
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

## Folder Structure

```
personal_expense_tracker/
  client/    # React frontend
  server/    # Express backend
```

## API Endpoints

- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/transactions` - Get user's transactions
- `POST /api/transactions/add-transaction` - Add transaction
- `PUT /api/transactions/update-transaction/:id` - Update transaction
- `DELETE /api/transactions/delete-transaction/:id` - Delete transaction

