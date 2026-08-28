# 📱 Phonebook App (Redux Architecture Edition)

A modern, responsive contact management application built with **React**, **Redux Toolkit**, **Formik**, and **Tailwind CSS**. The app allows users to add, search, and delete contacts with real-time validation, category filtering, and robust global state management with automatic data persistence.

![React](https://img.shields.io/badge/React-18-blue?style=for-the-badge&logo=react)
![Redux Toolkit](https://img.shields.io/badge/Redux_Toolkit-593D88?style=for-the-badge&logo=redux&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.0-38B2AC?style=for-the-badge&logo=tailwind-css)
![Vite](https://img.shields.io/badge/Vite-5.0-646CFF?style=for-the-badge&logo=vite)

---

## ✨ Features

- **Global State Management:** Predictable, centralized state architecture powered by **Redux Toolkit** (slices, reducers, and global store).
- **Contact Management:** Add new contacts with name, phone number, and assign them to specific categories (_Work_, _Personal_, _Lead_). Remove existing entries with delete confirmation.
- **Confirmation Dialogs:** Interactive delete protection modal dialogs built with **react-modal**.
- **Advanced Real-time Search:** Dynamic multi-layered filtering by contact name (case-insensitive) and category tags.
- **Form Validation:** Comprehensive client-side validation built with **Formik** and **Yup**.
- **Interactive Notifications:** Instant toast notifications on contact operations provided by **react-hot-toast**.
- **Data Persistence:** Automatic sync and rehydration with `localStorage` utilizing **Redux Persist**.
- **Responsive UI:** Clean, dark-mode inspired mobile-friendly design styled with **Tailwind CSS**.
- **Unique Key Generation:** Safe dynamic IDs using `nanoid`.

---

## 🛠️ Tech Stack

- **Core:** React 18, JavaScript (ES6+)
- **State Management:** Redux Toolkit, React-Redux, Redux Persist
- **Build Tool:** Vite
- **Styling:** Tailwind CSS
- **Form Handling & Validation:** Formik, Yup
- **Utilities & UI:** `nanoid`, `react-hot-toast`, `react-modal`

---

## 📂 Project Structure

```text
src/
├── assets/          # Static assets & icons
├── components/      # UI components (ContactForm, ContactList, SearchBox, Contact, ConfirmModal)
├── redux/           # Redux Toolkit store & slices
│   ├── contactsSlice.js
│   ├── filtersSlice.js
│   └── store.js
├── App.jsx          # Root application component
└── main.jsx         # Entry point with Redux Provider & PersistGate
```
