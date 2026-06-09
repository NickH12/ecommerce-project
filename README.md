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
│   │   [PERSON_NAME]── app.js          # Application entry point
│   ├── package.json
│   [PERSON_NAME]── Dockerfile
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
│   │   [PERSON_NAME]── main.jsx       # Application entry point
│   ├── package.json
│   [PERSON_NAME]── Dockerfile
├── database/              # Database schema and seeds
│   ├── schema.sql        # Database schema
│   [PERSON_NAME]── seed.sql          # Sample data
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

Please refer to `engineering-guidelines.md` for:
- Code structure and organization
- Naming conventions
- Error handling patterns
- Authentication requirements
- UI/UX guidelines

## Features (To Be Implemented)

- [ ] User registration and authentication
- [ ] Product browsing and search
- [ ] Shopping cart management
- [ ] Checkout process
- [ ] Order history
- [ ] User profile management
- [ ] Responsive design
- [ ] Loading and error states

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

## Notes

- This is the **foundation structure only**
- Features are not yet implemented
- All files contain stubs and placeholders
- Ready for feature implementation
- Database uses MySQL 8.0 with mysql2 driver
- Backend runs on port 3001
- Frontend runs on port 5173

## Next Steps

1. Implement authentication logic
2. Implement product listing and details
3. Implement cart functionality
4. Implement checkout process
5. Add proper styling and UI components
6. Add form validation
7. Add error handling
8. Add loading states
9. Add tests

## License

[Specify your license here]
