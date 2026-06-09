# Engineering Guidelines

## General Principles

* Prioritize readability and maintainability over clever code.
* Follow separation of concerns.
* Keep business logic independent from route handlers.
* Avoid code duplication.
* Use reusable components and utilities whenever possible.
* All code must be production-oriented.

## Backend Architecture

Structure:

```txt
backend/src/
├── config/
├── middleware/
├── routes/
├── controllers/
├── services/
├── repositories/
├── validators/
├── utils/
└── app.js
```

Rules:

* Routes only handle HTTP concerns.
* Controllers handle request/response logic.
* Services contain business logic.
* Repositories handle database operations.
* Database queries must never appear inside routes.

## Frontend Architecture

Structure:

```txt
frontend/src/
├── api/
├── components/
├── pages/
├── layouts/
├── hooks/
├── context/
├── utils/
├── routes/
└── App.jsx
```

Rules:

* Pages compose components.
* Components should remain reusable.
* API calls must be centralized.
* No direct fetch calls inside UI components.

## Naming Conventions

Components:

* PascalCase

Examples:

* ProductCard.jsx
* CheckoutPage.jsx

Variables:

* camelCase

Constants:

* UPPER_SNAKE_CASE

## Error Handling

Backend:

* Use a global error middleware.
* Never expose stack traces.
* Return consistent error responses.

Example:

```json
{
  "success": false,
  "message": "Unauthorized"
}
```

Frontend:

* Show user-friendly toast notifications.
* Never display raw backend errors.

## Authentication

* JWT authentication.
* bcrypt password hashing.
* Protected routes require authentication middleware.
* Passwords must never be stored in plain text.

## Database

Tables:

* users
* products
* cart_items
* orders
* order_items

Rules:

* Use foreign keys.
* Use indexes where appropriate.
* Seed at least 15 sample products.

## UI Guidelines

* Responsive design first.
* Premium eCommerce appearance.
* Consistent spacing.
* Loading states.
* Empty states.
* Error states.
* Mobile support.

## Docker Requirements

The entire application must run with:

```bash
docker compose up
```

No manual setup allowed.
