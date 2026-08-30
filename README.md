# 📱 Client Hub Directory (Auth & Redux Architecture Edition)

A modern, responsive workspace contact management dashboard built with **React**, **Redux Toolkit**, **React Router**, **Redux Persist**, **Formik**, and **Tailwind CSS**. The application features full JWT user authentication, persistent sessions, route protection, CRUD operations via REST API, real-time filtering, and JSON backup controls.

![React](https://img.shields.io/badge/React-18-blue?style=for-the-badge&logo=react)
![Redux Toolkit](https://img.shields.io/badge/Redux_Toolkit-2.0-593D88?style=for-the-badge&logo=redux&logoColor=white)
![React Router](https://img.shields.io/badge/React_Router-6.0-CA4245?style=for-the-badge&logo=react-router&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.0-38B2AC?style=for-the-badge&logo=tailwind-css)
![Vite](https://img.shields.io/badge/Vite-5.0-646CFF?style=for-the-badge&logo=vite)

---

## ✨ Features

- **JWT Authentication Flow:** User registration, login, logout, and automatic session restoration (`refreshUser`) via HTTP Headers.
- **Protected Routing:** Restricted access to private workspace sections using custom `PrivateRoute` and `RestrictedRoute` wrappers.
- **Persistent Auth State:** Saved user credentials and tokens powered by **Redux Persist**.
- **Asynchronous Global State:** Centralized state architecture managed by **Redux Toolkit** and asynchronous operations (`createAsyncThunk`).
- **REST API Integration:** Full CRUD contacts synchronization with backend API services via **Axios**.
- **Data Import / Export:** Backup current contact list to JSON or import external datasets directly into the backend.
- **Advanced Category & Search Filtering:** Real-time search by name and category tags (Work, Personal, Lead) using memoized selectors (`createSelector`).
- **Form Validation:** Seamless validation logic handled by **Formik** and **Yup**.
- **Modern UI / UX:** Dark-themed dashboard UI styled with **Tailwind CSS**, supplemented by toast alerts (**react-hot-toast**).

---

## 🛠️ Tech Stack

- **Core:** React 18, JavaScript (ES6+), Vite
- **Routing:** React Router v6
- **State Management:** Redux Toolkit, React-Redux, Redux Persist
- **HTTP Client:** Axios
- **Styling:** Tailwind CSS
- **Forms & Validation:** Formik, Yup
- **UI Notifications:** `react-hot-toast`

---

## 📂 Project Structure

```text
src/
├── components/         # Reusable UI elements & layout wrappers
│   ├── AppBar/         # Main navigation bar with responsive controls
│   ├── AuthNav/        # Authentication links (Login / Register)
│   ├── Contact/        # Individual contact item card
│   ├── ContactForm/    # Add new contact form
│   ├── ContactList/    # Rendered list of contacts
│   ├── Layout/         # Root layout with Suspense fallback & Header
│   ├── LoginForm/      # User login form
│   ├── Navigation/     # Main page links (Home, Contacts)
│   ├── PrivateRoute/   # Protected route wrapper for authenticated users
│   ├── RegistrationForm/# User signup form
│   ├── RestrictedRoute/# Route wrapper for guest-only access
│   ├── SearchBox/      # Filter input and category selector
│   └── UserMenu/       # Authenticated user status bar & Logout
├── pages/              # Application views / routes
│   ├── ContactsPage.jsx # Main workspace directory dashboard
│   ├── HomePage.jsx     # System overview landing view
│   ├── LoginPage.jsx    # User sign-in page
│   └── RegistrationPage.jsx # User sign-up page
├── redux/              # Slice states, operations & selectors
│   ├── auth/           # Auth state, thunks (login, logout, refresh), and selectors
│   ├── contacts/       # Contacts CRUD operations & slice
│   ├── filters/        # Search query and category filter slice
│   └── store.js        # Redux Store setup with Redux Persist
├── App.jsx             # Top-level routing & session refresh logic
└── main.jsx            # React root entry point wrapped in Provider, PersistGate, & BrowserRouter
```
