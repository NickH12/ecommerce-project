# Project Initials

## Project Overview
This project is an AI-driven full-stack eCommerce platform generated and developed using a structured AI orchestration process.
The goal is to build a complete online store with authentication, product browsing, cart management, checkout, order history, and account management.

## Purpose
The purpose of this project is to demonstrate how Generative AI can be used as a force multiplier in software engineering.
Instead of only generating code, the project focuses on creating an AI Blueprint that defines engineering guidelines, architectural constraints, reusable capabilities, and an initial bootstrap prompt that guides the AI toward producing a maintainable production-grade application.

## Key Features
<!-- List the main features of your project -->
1.User authentication with sign-up, login, JWT authorization, and bcrypt password hashing
2.Product catalog with search, filtering, product cards, and product detail pages
3.Persistent shopping cart for logged-in users
4.Multi-step checkout flow
5.Order creation, order history, and order details
6.User profile management
7.Premium responsive React UI
8.REST API backend using Express
9.MySQL database with schema and seed data
10.Full Docker Compose runtime

## Technology Stack
<!-- List the technologies, frameworks, and tools used -->
SStack: JavaScript + Node.js + Express + MySQL + React + Vite
Design: Tailwind CSS for modern UI/UX
Module system: ES modules
Backend port: 3001
Frontend port: 5173
Authentication: JWT + bcrypt password hashing
Runtime: Docker Compose

## Project Structure
<!-- Describe the organization of your project files and directories -->
```
/project-root
 ├── frontend/
  │ ├── src/ 
  │ ├── public/ 
  │ ├── Dockerfile 
  │ └── package.json 
  ├── backend/ 
  │ ├── src/ 
  │ ├── Dockerfile 
  │ └── package.json 
  ├── database/ 
  │ ├── init.sql 
  │ └── seed.sql 
  ├── ai/ 
  │ ├── initial.md 
  │ ├── engineering-guidelines.md 
  │ ├── capabilities.md 
  │ └── ui-guidelines.md 
  ├── docs/ 
  │ └── AI_INTERACTIONS.md 
  ├── docker-compose.yml 
  ├── .env.example 
  └── README.md
```

## Setup Instructions
<!-- Provide step-by-step instructions for setting up the project -->
The project must run with a single command:
docker compose up
No manual dependency installation, database migration, seed execution, or environment configuration should be required after cloning the repository.

## Dependencies
<!-- List major dependencies and their versions -->
Major frontend dependencies:
React
Vite
React Router
Axios
Tailwind CSS
Framer Motion
Lucide React


Major backend dependencies:
Express
MySQL2
bcrypt
jsonwebtoken
cors
dotenv
nodemon

## Configuration
The project uses environment variables through .env.example.
Required configuration includes:
MYSQL_HOST=mysql
MYSQL_PORT=3306
MYSQL_DATABASE=ecommerce_db
MYSQL_USER=ecommerce_user
MYSQL_PASSWORD=ecommerce_password
JWT_SECRET=change_me_in_production
BACKEND_PORT=3001
FRONTEND_PORT=5173

## Usage
After running:
docker compose up
The application should be available at:
Frontend: http://localhost:5173
Backend API: http://localhost:3001
MySQL: localhost:3306
The database should be initialized automatically with tables and seed products.

## Development Guidelines
1.Use JavaScript across the entire stack
2.Use ES modules
3.Keep backend routes, controllers, services, and database access separated
4.Use centralized error handling middleware in Express
5.Use JWT middleware for protected routes
6.Use reusable React components
7.Keep API calls inside a centralized frontend API client
8.Use clear naming conventions
9.Avoid duplicate business logic
10.Keep UI responsive, modern, and premium-looking
11.Document every manual intervention and AI limitation

## Testing
Testing should focus on:
1.Authentication flow
2.Product API
3.Cart API
4.Checkout and order creation
5.Protected routes
6.Basic frontend user flows

Recommended tools:
Postman or Thunder Client for API testing
Manual browser testing for UI flows
Optional automated tests using Vitest or Jest

## Deployment
The required deployment/runtime target for this assignment is local Docker Compose.
The entire system must be runnable with:
docker compose up

## Known Issues
Known issues should be documented during development in the README file.
Each issue should include:
What happened
Why it happened
Whether it was fixed by AI prompting or manual intervention

## Future Enhancements
Possible future improvements:
1.Admin dashboard
2.Product management
3.Real payment integration
4.Email order confirmations
5.Wishlist feature
6.Product reviews and ratings
7.Advanced search and sorting
8.Automated test coverage
9.CI/CD pipeline

## Contributors
Nick Haimov

## License
This project is created for an AI-focused full-stack developer assignment.

## Contact Information
nickhaimov@gmail.com

## Additional Notes
This project intentionally documents the AI-assisted development process.
The repository should include the final working code, the AI boilerplate files, the README, and full AI interaction documentation.
