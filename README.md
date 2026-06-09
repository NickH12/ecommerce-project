# E-Commerce Project

A full-stack e-commerce application built with React, Node.js, Express, and MySQL.

## Project Structure

```
ecommerce-project/
├── backend/                 # Backend API (Node.js + Express)
│   ├── src/
│   │   ├── config/         # Configuration files
│   │   ├── middleware/     # Express middleware
│   │   ├── routes/         # API routes
│   │   ├── controllers/    # Request handlers
│   │   ├── services/       # Business logic
│   │   ├── repositories/   # Database operations
│   │   ├── validators/     # Input validation
│   │   ├── utils/          # Utility functions
│   │   |── app.js          # Application entry point
│   ├── package.json
│   |── Dockerfile
├── frontend/               # Frontend application (React + Vite)
│   ├── src/
│   │   ├── api/           # API client functions
│   │   ├── components/    # Reusable components
│   │   ├── pages/         # Page components
│   │   ├── layouts/       # Layout components
│   │   ├── hooks/         # Custom React hooks
│   │   ├── context/       # React context providers
│   │   ├── utils/         # Utility functions
│   │   ├── routes/        # Route configuration
│   │   ├── App.jsx        # Main App component
│   │   |── main.jsx       # Application entry point
│   ├── package.json
│   |── Dockerfile
├── database/              # Database schema and seeds
│   ├── schema.sql        # Database schema
│   |── seed.sql          # Sample data
├── docs/                 # Documentation
├── tests/                # Test files
├── docker-compose.yml    # Docker Compose configuration
└── README.md            # This file
```

## Technology Stack

### Backend
- **Runtime:** Node.js
- **Framework:** Express.js
- **Database:** MySQL 8.0
- **Authentication:** JWT + bcrypt
- **Validation:** express-validator

### Frontend
- **Framework:** React 18
- **Build Tool:** Vite
- **Routing:** React Router v6
- **HTTP Client:** Axios
- **Notifications:** React Toastify

### DevOps
- **Containerization:** Docker & Docker Compose
- **Database:** MySQL 8.0

## Getting Started

### Prerequisites
- Docker and Docker Compose installed on your machine
- No other services running on ports 5173, 3001, or 3306

### Quick Start

1. **Clone the repository** (or navigate to the project directory)

2. **Start the application:**
   ```bash
   docker compose up
   ```

   This single command will:
   - Start MySQL database
   - Create database schema
   - Seed sample data (15+ products)
   - Start the backend API on port 3001
   - Start the frontend on port 5173

3. **Access the application:**
   - Frontend: http://localhost:5173
   - Backend API: http://localhost:3001
   - Database: localhost:3306

### Stopping the Application

```bash
docker compose down
```

To remove volumes (database data):
```bash
docker compose down -v
```

## Architecture

### Backend Architecture

The backend follows a layered architecture pattern:

- **Routes:** Handle HTTP requests and route them to controllers
- **Controllers:** Process requests and responses
- **Services:** Contain business logic
- **Repositories:** Handle database operations
- **Middleware:** Authentication, error handling, validation

### Frontend Architecture

The frontend follows a component-based architecture:

- **Pages:** Top-level route components
- **Components:** Reusable UI components
- **Context:** Global state management
- **API Layer:** Centralized API calls
- **Hooks:** Custom React hooks for shared logic

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/profile` - Get user profile (protected)

### Products
- `GET /api/products` - Get all products
- `GET /api/products/:id` - Get product by ID

### Cart
- `GET /api/cart` - Get user's cart (protected)
- `POST /api/cart/items` - Add item to cart (protected)
- `PUT /api/cart/items/:id` - Update cart item (protected)
- `DELETE /api/cart/items/:id` - Remove item from cart (protected)
- `DELETE /api/cart` - Clear cart (protected)

### Orders
- `POST /api/orders` - Create order (protected)
- `GET /api/orders` - Get user's orders (protected)
- `GET /api/orders/:id` - Get order by ID (protected)

## Database Schema

### Tables
- **users:** User accounts with authentication
- **products:** Product catalog
- **cart_items:** Shopping cart items
- **orders:** Order records
- **order_items:** Items in each order

All tables include proper foreign keys, indexes, and constraints.

## Development Guidelines

Please refer to:
 `engineering-guidelines.md` for:
- Code structure and organization
- Naming conventions
- Error handling patterns
- Authentication requirements
- UI/UX guidelines


## Environment Variables

Backend environment variables are configured in `docker-compose.yml`. For local development without Docker, create a `.env` file in the backend directory based on `.env.example`.

### Required Environment Variables:
- `PORT=3001` - Backend server port
- `MYSQL_HOST=mysql` - MySQL host
- `MYSQL_PORT=3306` - MySQL port
- `MYSQL_DATABASE=ecommerce_db` - Database name
- `MYSQL_USER=ecommerce_user` - Database user
- `MYSQL_PASSWORD=ecommerce_password` - Database password
- `JWT_SECRET` - Secret key for JWT tokens
- `CORS_ORIGIN=http://localhost:5173` - Frontend URL

## Current Status

### Implemented Features

#### Authentication

* User Registration
* User Login
* JWT Authentication
* Password Hashing using bcrypt
* Session Persistence
* Protected Routes

#### Products

* Product Catalog
* Product Details Page
* Product Retrieval from MySQL Database

#### Shopping Cart

* Add To Cart
* Update Item Quantity
* Remove Item
* Clear Cart
* Cart Total Calculation

#### Checkout & Orders

* Checkout Page
* Shipping Address Form
* Order Creation
* Order History
* Order Details
* Automatic Cart Clearing After Successful Checkout

#### Infrastructure

* Docker Compose Deployment
* MySQL 8.0 Integration
* React + Vite Frontend
* Node.js + Express Backend
* Layered Backend Architecture

---

## AI Usage Summary

AI tools were used throughout the project lifecycle for:

* Architecture planning
* Project scaffolding
* Docker configuration
* Database migration from PostgreSQL to MySQL
* Authentication implementation
* Product catalog implementation
* Shopping cart implementation
* Checkout and order management implementation
* Project auditing and validation

Detailed interaction logs are available in:

`docs/AI_INTERACTIONS.md`

---

## Manual Interventions

### Manual Requirement Review

Issue:
The initial AI-generated project used PostgreSQL and incorrect application ports.

Expected:
The assignment required MySQL, backend port 3001, and frontend port 5173.

Manual Action:
The generated project was manually reviewed against the assignment requirements. The mismatch was identified before continuing feature implementation.

Resolution:
A focused correction prompt was issued to update the project from PostgreSQL to MySQL and align all ports and configuration files.

Reason:
The AI generated a strong architecture, but drifted from explicit technical requirements.

---

### Manual Runtime Verification

Action:
The application was manually tested using:

```bash
docker compose up --build

## Future Improvements

* Product Search and Filtering
* User Profile Management
* Responsive UI Enhancements
* Improved Validation Messages
* Automated Testing
* Admin Product Management
* Enhanced Error Handling

