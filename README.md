# DRB Route Scheduler

A small REST API built with **Node.js, Express, and MongoDB** for managing drivers and routes with scheduling logic.

This project was developed as part of the **DRB Internship Backend Task**.

---

## Folder Structure

```
src/
│── config/          # Database connection
│── controllers/     # Request handlers (business flow)
│── middlewares/     # Validation & reusable middleware
│── models/          # Mongoose models (DB schemas)
│── routes/          # Express route definitions
│── services/        # Business logic (assignment, scheduling)
│── validations/     # Joi validation schemas
│── app.js           # Express app configuration
│── index.js         # Server entry point
```

---

## Setup Instructions

1. Clone the repo:

   ```bash
   git clone https://github.com/habiba-darwish/drb-route-scheduler.git
   cd drb-route-scheduler
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Create a `.env` file in the project root:

   ```env
   MONGODB_URI=mongodb://localhost:27017/drb-scheduler
   PORT=3000
   ```

4. Run the project with nodemon (dev mode):

   ```bash
   npm run dev
   ```

   Or with node (prod mode):

   ```bash
   npm start
   ```

---

## API Endpoints

### 1. **Add Route**

`POST /route`

```json
{
  "startLocation": "Cairo",
  "endLocation": "Alexandria",
  "distance": 220,
  "estimatedTime": "3h"
}
```

### 2. **Add Driver**

`POST /driver`

```json
{
  "name": "John Doe",
  "licenseType": "B",
  "availability": true
}
```

### 3. **Get Schedule (Driver ↔ Route mapping)**

`GET /schedule`

### 4. **Get Driver History**

`GET /driver/:id/history?page=1&limit=5`

---

## Business Logic (Scheduling)

- Each driver can only have **one active route** at a time.
- When a new route is added:

  - The **first available driver** (availability = true) is assigned.
  - If no drivers are available, the route is marked as **unassigned**.

- A driver becomes unavailable when assigned.
- **Planned extension**:

  - Releasing a driver when the route is completed (`status: completed`).
  - Assigning based on **experience (most completed trips)**.
  - Adding **ratings** for drivers → best-rated drivers get priority.

---

##  Assumptions

- Drivers start with `availability = true`.
- The **first available driver** is chosen (not based on distance/experience yet).
- "Unassigned" means no driver was available at the time of route creation.
- For simplicity, route completion logic is not yet implemented.
- Pagination is supported on driver history and schedules.

---

## Future Improvements

- Add **driver rating & experience scoring** for smarter assignment, where experience is calculated as the number of completed routes a driver has successfully made.
- Mark routes as **completed**, freeing up drivers automatically.
- Add **Swagger documentation** for easier API testing.
- Implement **authentication** for managing routes and drivers securely.

## API Documentation

You can explore and test the API endpoints using the Postman documentation below:

[![Postman Docs](https://img.shields.io/badge/Postman-Documentation-orange?logo=postman)](https://documenter.getpostman.com/view/47449582/2sB3QCRtHS)


---
