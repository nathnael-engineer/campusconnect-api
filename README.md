# CampusConnect Services API

A small, runnable Node.js + Express REST API created as a practical teaching demonstration for the **Senior MERN Stack Website and Mobile Application Development Instructor** interview at Sage Training Institute.

It demonstrates the core REST operations (GET, POST, PATCH, DELETE), JSON request parsing, input validation, HTTP status codes, route organization, error handling, and automated tests.

## 1. Requirements

- Node.js 20 or newer
- npm (included with Node.js)
- VS Code or another code editor
- curl or Postman for testing

Check your installation:

```bash
node --version
npm --version
```

## 2. Run locally

Extract the project ZIP, open a terminal in the `campusconnect-api` folder, then run:

```bash
npm install
npm run dev
```

Expected terminal output:

```text
CampusConnect API listening at http://localhost:5000
```

Keep this terminal open while testing.

## 3. Test the endpoints

### Health check

```bash
curl http://localhost:5000/api/health
```

### Get all services

```bash
curl http://localhost:5000/api/services
```

### Get one service

```bash
curl http://localhost:5000/api/services/1
```

### Create a service

```bash
curl -X POST http://localhost:5000/api/services \
  -H "Content-Type: application/json" \
  -d '{"title":"Photography","description":"Event photography","price":750,"category":"Creative"}'
```

### Update a service

```bash
curl -X PATCH http://localhost:5000/api/services/1 \
  -H "Content-Type: application/json" \
  -d '{"price":600,"description":"Updated service description"}'
```

### Delete a service

```bash
curl -X DELETE http://localhost:5000/api/services/2
```

### Try validation

The following should return HTTP 400:

```bash
curl -X POST http://localhost:5000/api/services \
  -H "Content-Type: application/json" \
  -d '{"title":"Hi","price":-10}'
```

### Try a missing record

```bash
curl http://localhost:5000/api/services/999
```

Expected: HTTP 404.

## 4. Run automated tests

Stop the dev server if desired, then run:

```bash
npm test
```

The tests use Node's built-in test runner and Supertest.

## 5. API summary

| Method | Endpoint | Purpose | Typical success |
| --- | --- | --- | --- |
| GET | `/api/health` | Check API status | 200 |
| GET | `/api/services` | List all services | 200 |
| GET | `/api/services/:id` | Get one service | 200 |
| POST | `/api/services` | Create a service | 201 |
| PATCH | `/api/services/:id` | Update selected fields | 200 |
| DELETE | `/api/services/:id` | Delete a service | 200 |

Example service:

```json
{
  "title": "Photography",
  "description": "Event photography",
  "price": 750,
  "category": "Creative"
}
```

## 6. Explain the architecture to students

```text
HTTP Client (curl / Postman / React)
              |
              v
        Express application
              |
       JSON body middleware
              |
              v
       /api/services routes
              |
              v
       In-memory service data
              |
              v
       JSON HTTP response
```

- `src/server.js` starts the HTTP server.
- `src/app.js` configures Express and mounts middleware/routes.
- `src/routes/services.js` contains the REST endpoints and request validation.
- `src/data.js` holds sample data.
- `src/middleware/errorHandlers.js` handles unknown routes and server errors.
- `test/services.test.js` checks key API behavior.

## 7. Important teaching note: why no MongoDB yet?

This first lesson deliberately uses an in-memory JavaScript array. It keeps the first practical session focused on HTTP, REST, Express routing, request/response handling and status codes.

**The data resets when the server restarts.** This is not production persistence.

In a later lesson, replace `src/data.js` with MongoDB and Mongoose. Explain that the route/controller responsibilities remain conceptually similar while the data-access layer changes.

For a production-ready application, also add persistent storage, authentication/authorization, stronger schema validation, rate limiting, secure configuration, logging, and deployment configuration.

## 8. Suggested 15-minute teaching demonstration

1. **0–2 min:** Present the CampusConnect problem: students need to publish and discover services.
2. **2–4 min:** Explain client → API → data → response.
3. **4–8 min:** Show `app.js`, then `services.js`. Explain `express.json()`, routes, `req.params`, `req.body`, and `res.status().json()`.
4. **8–10 min:** Run the API and test GET using curl.
5. **10–13 min:** Challenge students to implement or explain the POST endpoint.
6. **13–15 min:** Test validation and ask students why the API returns 400, 201, or 404.

### Questions to ask students

- What is the difference between GET and POST?
- What is the purpose of `express.json()`?
- What is the difference between `req.params` and `req.body`?
- Why does a successful creation return 201?
- Why should invalid input return 400?
- Why is an in-memory array unsuitable for production?

## 9. Push this project to your GitHub

First, create a **new empty repository** on GitHub named `campusconnect-services-api`. Do not initialize it with a README, license, or `.gitignore` because this project already contains those files.

Then, from the project folder:

```bash
git init
git add .
git commit -m "Build CampusConnect Express REST API teaching project"
git branch -M main
git remote add origin https://github.com/Nathnaelgithub/campusconnect-services-api.git
git push -u origin main
```

This command is already set to your GitHub username. Create the empty repository first, then run the commands.

If Git asks you to identify yourself, configure your Git name and email:

```bash
git config --global user.name "Your Name"
git config --global user.email "YOUR_GITHUB_EMAIL"
```

GitHub may ask you to authenticate through your browser or another configured Git credential method. Do not put passwords or access tokens in the repository or in the remote URL.

## 10. How to present this project

Say:

> "I use this small CampusConnect API to introduce students to backend development. I begin with a real problem, explain the client-server request lifecycle, demonstrate one endpoint, and then let students implement another endpoint. I assess them through the behavior of their API, input validation, correct HTTP status codes, and their ability to explain their implementation. Once they understand the fundamentals, I extend the same project with MongoDB, authentication, React integration and eventually the React Native client."

This repository is a teaching starter project, not a claim that the entire CampusConnect production platform is complete.
