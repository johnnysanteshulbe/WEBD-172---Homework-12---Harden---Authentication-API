# WEBD 172 — Week 12 Secure Express API Demo

This project extends the Week 11C JWT demo and adds Helmet, CORS, environment configuration, server-side validation, and centralized error handling.

## Setup

1. Run `npm install`.
2. Copy `.env.example` to `.env`.
3. Add a long value for `JWT_SECRET`. node -e "console.log(require('crypto').randomBytes(64).toString('hex'))"
4. Make sure MongoDB is running locally.
5. Run `npm start` or `npm run dev`.

The API runs at `http://localhost:3000`.

### Invalid registration test

POST `/api/register`

```json
{
  "name": "",
  "email": "not-an-email",
  "password": "123"
}
```

Expected: `400 Bad Request`.

```json
{
  "errors": [
    {
      "type": "field",
      "value": "",
      "msg": "Name is required",
      "path": "name",
      "location": "body"
    },
    {
      "type": "field",
      "value": "not-an-email",
      "msg": "A valid email is required",
      "path": "email",
      "location": "body"
    },
    {
      "type": "field",
      "value": "123",
      "msg": "Password must be at least 8 characters",
      "path": "password",
      "location": "body"
    }
  ]
}
```

### Valid registration test

```json
{
  "name": "Test Student 1",
  "email": "student1@example.com",
  "password": "mesa12345"
}
```

```json
{
  "name": "Test Student 2",
  "email": "student2@example.com",
  "password": "mesa23456"
}
```

```json
{
  "name": "Test Student 3",
  "email": "student3@example.com",
  "password": "mesa34567"
}
```

### Login

POST `/api/login`

```json
{
  "email": "student1@example.com",
  "password": "mesa12345"
}
```

Copy the returned JWT.

### Protected route

GET `/api/profile`

Without a token: `401 Unauthorized`.

```json
{
  "message": "Access token required"
}
```

With this header:

`Authorization: Bearer YOUR_TOKEN_HERE`

the profile should load without the password field.

## Final Pipeline

Request → Helmet → CORS → JSON Parsing → Validation → Authentication when required → Route → MongoDB → Central Error Handler → Response

This is an instructional security demo, not a complete production-security architecture.

## create a new repository on the command line

```text
echo "# WEBD-172---Homework-12---Harden---Authentication-API" >> README.md
git init
git add README.md
git commit -m "Security Pipeline"
git branch -M main
git remote add origin https://github.com/johnnysanteshulbe/WEBD-172---Homework-12---Harden---Authentication-API.git
git push -u origin main
```

## GitHub repository URL

```text
https://github.com/johnnysanteshulbe/WEBD-172---Homework-12---Harden---Authentication-API
```
