# AI Interactions Documentation

## Interaction #1

Date: 2026-06-09

Model:
GPT-5 (ChatGPT)

Objective:
Analyze the assignment requirements and create a development strategy.

Reason For Using AI:
The assignment focuses on AI orchestration and documentation. The goal was to understand the required deliverables and define an implementation roadmap before generating code.

Discussion Topics:

* Assignment analysis
* Required repository structure
* AI Boilerplate files
* Engineering Guidelines
* Documentation requirements
* Docker Compose requirements
* AI orchestration strategy

Result:
Planned and drafted the following project documents:

* ai/initial.md
* ai/engineering-guidelines.md

Defined:

* Project architecture
* Documentation strategy
* Development workflow

Manual Intervention:
The generated recommendations were reviewed and adapted before implementation.

Lessons Learned:
Breaking the project into architecture, database, backend, frontend, and deployment phases provides better control over AI-generated output.

---

## Interaction #2

Date: 2026-06-09

Model:
Claude Sonnet 4.6 (Cursor)

Objective:
Generate the initial project architecture and foundation.

Prompt Summary:

Read:

* ai/initial.md
* ai/engineering-guidelines.md

Generate:

* Project structure
* Frontend architecture
* Backend architecture
* Database layer
* Docker configuration
* Environment configuration

Do not focus on feature implementation.

Reason For Using AI:
To automate creation of the initial project structure and establish a scalable architecture.

Result:

Generated:

* Frontend structure
* Backend structure
* Docker configuration
* Database schema
* API structure
* React routing structure
* Authentication scaffolding
* Cart scaffolding
* Order scaffolding

Manual Intervention:
Reviewed the generated project structure before proceeding with implementation.

Lessons Learned:
The AI generated significantly more than the requested foundation and proactively created application scaffolding.

---

## Interaction #3

Date: 2026-06-09

Model:
GPT-5 (ChatGPT)

Objective:
Review the generated architecture and identify deviations from project requirements.

Reason For Using AI:
To validate the generated project before continuing implementation.

Issues Identified:

* PostgreSQL was generated instead of MySQL.
* Backend port configured as 5000 instead of 3001.
* Frontend port configured as 3000 instead of 5173.

Action Taken:

Prepared and submitted a correction prompt instructing the AI to:

* Replace PostgreSQL with MySQL.
* Update Docker configuration.
* Update environment variables.
* Update README and documentation.
* Verify compliance with the original requirements.

Result:
Prepared a correction plan before feature development continues.

Manual Intervention:

Reviewed the generated architecture and identified deviations from the project requirements before proceeding with implementation.

The generated project used:
- PostgreSQL instead of MySQL
- Backend port 5000 instead of 3001
- Frontend port 3000 instead of 5173

A correction phase was planned before continuing feature development.

Lessons Learned:
AI-generated architecture should always be validated against the original requirements before implementation proceeds.

---

## Interaction #4

Date: 2026-06-09

Model:
Claude Sonnet 4.6 (Cursor)

Objective:
Fix generated project mismatches and align the foundation with the assignment requirements.

Reason For Using AI:
The initial generated foundation contained configuration mismatches. Instead of manually rewriting the project, a correction prompt was used to guide the AI to update all affected files consistently.

Issues Fixed:

- Replaced PostgreSQL with MySQL.
- Replaced `pg` dependency with `mysql2`.
- Updated backend port from 5000 to 3001.
- Updated frontend port from 3000 to 5173.
- Updated database port from 5432 to 3306.
- Updated Docker Compose configuration.
- Updated database connection configuration.
- Updated README documentation.

Result:

The AI modified the generated foundation and reported that 11 files were updated to match the required stack and ports.

Manual Intervention:

Reviewed the AI-generated mismatch report and initiated a correction phase before continuing to feature implementation.

Lessons Learned:

AI can generate a strong foundation but still drift from explicit technical requirements. A review-and-correct phase is necessary before building business features.

---

## Interaction #5

Date: 2026-06-09

Model:
Claude Sonnet 4.6 (Cursor)

Objective:
Audit the generated project foundation.

Reason For Using AI:
Before implementing business features, an audit was requested to understand which parts of the generated project were functional and which remained placeholders.

Result:
The audit revealed that:
- Infrastructure and architecture were fully generated.
- Database schema and seed data were complete.
- Backend routes, controllers, services, and repositories existed as placeholders.
- Frontend pages and contexts existed as placeholders.
- No business logic had been implemented yet.

Manual Intervention:
Reviewed the audit results and adjusted the implementation strategy to focus on an MVP instead of the full roadmap.

Lessons Learned:
A generated project structure can appear complete while still containing placeholder implementations. Auditing generated code before development is essential.

---

## Interaction #6

Date: 2026-06-09

Model:
Cursor Agent

Objective:
Implement authentication only.

Result:
Implemented registration, login, bcrypt password hashing, JWT generation, MySQL user queries, token persistence, session restore, and Login/Register pages.

Modified files:
- backend/src/repositories/authRepository.js
- backend/src/services/authService.js
- backend/src/controllers/authController.js
- frontend/src/context/AuthContext.jsx
- frontend/src/pages/LoginPage.jsx
- frontend/src/pages/RegisterPage.jsx

Manual Intervention:
Scoped the request down from full MVP to authentication only due to time constraints and previous provider blocking.

Lessons Learned:
Smaller feature-scoped prompts produced faster and more reliable results than a large MVP prompt.

---

## Interaction #7

Date: 2026-06-09

Model:
Cursor Agent

Objective:
Implement product catalog.

Result:
Implemented backend MySQL product queries, product list endpoint, product detail endpoint, reusable ProductCard component, ProductsPage, and ProductDetailPage.

Manual Intervention:
Verified product API returned 18 seeded products and confirmed 404 handling.

Lessons Learned:
Feature-scoped prompts allowed the AI to implement product functionality without modifying unrelated modules.

---

## Interaction #8

Date: 2026-06-09

Model:
Cursor Agent

Objective:
Implement shopping cart feature.

Result:
Implemented cart backend queries, cart business logic, all cart endpoints, CartContext methods, CartPage UI, Add to Cart buttons, quantity updates, remove item, clear cart, and cart totals.

Manual Intervention:
Verified cart flow through the running application.

Lessons Learned:
After authentication and products were stable, the cart feature could be implemented safely as a focused module without modifying unrelated features.

---

## Interaction #9

Date: 2026-06-09

Model:
Cursor Agent

Objective:
Implement checkout and orders.

Result:
Implemented order creation from cart, transactional order creation, order item snapshots, cart clearing after checkout, order history, order details, CheckoutPage, and OrdersPage.

Modified files:
- backend/src/repositories/orderRepository.js
- backend/src/services/orderService.js
- backend/src/controllers/orderController.js
- frontend/src/pages/CheckoutPage.jsx
- frontend/src/pages/OrdersPage.jsx

Manual Intervention:
Verified the checkout flow and confirmed that orders are created from cart items.

Lessons Learned:
Once authentication, products, and cart were stable, checkout could be implemented as the final end-to-end business flow.

---

## Interaction #10

Date: 2026-06-09

Model:
Cursor Agent

Objective:
Fix missing checkout navigation from the cart page.

Result:
Added a "Proceed to Checkout" button to CartPage.jsx that appears only when the cart contains items and navigates to `/checkout`.

Modified files:
- frontend/src/pages/CartPage.jsx

Manual Intervention:
Identified the missing checkout button during manual UI testing.

Lessons Learned:
Even when backend functionality works, manual user-flow testing is necessary to catch missing UX actions.


--

## Models and Tools Used

### ChatGPT GPT-5
Used for:
- Assignment analysis
- Architecture planning
- Project auditing
- Documentation review
- Requirement validation

### Claude Sonnet 4.6 (Cursor Agent)
Used for:
- Project scaffolding
- Authentication implementation
- Product catalog implementation
- Shopping cart implementation
- Checkout and orders implementation
- Configuration corrections

### Tools Used

- ChatGPT
- Cursor Agent
- Claude Sonnet 4.6
- Docker Compose
- Git
- MySQL
- React
- Node.js
- Express