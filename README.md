# Pinterest Clone

A Pinterest clone focused on backend development using Node.js, Express, MongoDB, Mongoose, EJS, and Passport.js.

## Tech Stack

- **Backend:** Node.js, Express
- **Database:** MongoDB, Mongoose
- **Authentication:** Passport.js (`passport-local`, `passport-local-mongoose`), `express-session`, `connect-flash`
- **File Uploads:** Multer, `uuid`
- **Views:** EJS, Bootstrap 5 (profile page), custom CSS

## Progress

- [x] **Part 1:** Data association models (`User` & `Post`), Passport authentication (register, login, logout, protected profile route), Register / Login / Profile / Feed views
- [x] **Part 2:** Login flash error messages, Multer + UUID image uploads, bidirectional `User` ↔ `Post` linking, and dynamic populated posts on the profile page
- [ ] **Part 3:** Dynamic feed, profile picture upload, navbar partials, and boards

## Getting Started

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Ensure MongoDB is running:**
   The app connects to `mongodb://127.0.0.1:27017/clone-pinterest`.

3. **Start the server:**
   ```bash
   npm start
   ```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Routes

| Method | Route | Description | Auth Required |
|--------|-------|-------------|---------------|
| `GET` | `/` | Register page | No |
| `POST` | `/register` | Create a new user account and log in | No |
| `GET` | `/login` | Login page | No |
| `POST` | `/login` | Authenticate an existing user | No |
| `GET` | `/profile` | User profile page with populated uploaded posts | Yes |
| `POST` | `/upload` | Upload an image pin with caption and link to user | Yes |
| `GET` | `/feed` | Pin feed page | No |
| `GET` | `/logout` | Log out current user | No |
