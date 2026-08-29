# 📱 Phonebook App (Redux Architecture & REST API Edition)

A modern, responsive contact management application built with **React**, **Redux Toolkit**, **Axios**, **Formik**, and **Tailwind CSS**. The app allows users to perform full CRUD operations on contacts with asynchronous REST API integration, real-time validation, category filtering, and JSON data backup/import.

![React](https://img.shields.io/badge/React-18-blue?style=for-the-badge&logo=react)
![Redux Toolkit](https://img.shields.io/badge/Redux_Toolkit-593D88?style=for-the-badge&logo=redux&logoColor=white)
![Axios](https://img.shields.io/badge/Axios-5A29E4?style=for-the-badge&logo=axios&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.0-38B2AC?style=for-the-badge&logo=tailwind-css)
![Vite](https://img.shields.io/badge/Vite-5.0-646CFF?style=for-the-badge&logo=vite)

---

## ✨ Features

- **Asynchronous Global State:** Centralized state architecture powered by **Redux Toolkit** and asynchronous operations (`createAsyncThunk`) with `extraReducers`.
- **REST API Integration:** Full CRUD synchronization with MockAPI backend using **Axios**.
- **Contact Management:** Fetch, add, edit, and delete contacts with real-time UI updates.
- **Data Import / Export:** Export current contact list to a JSON file and batch-import external contacts directly to the backend.
- **Advanced Filtering:** Optimized memoized selectors (`createSelector`) for multi-layered search by name and category.
- **Edit & Update Flow:** Pre-filled interactive modal form allowing quick contact updates.
- **Form Validation:** Client-side validation using **Formik** and **Yup**.
- **Interactive UI:** Smooth toast notifications (**react-hot-toast**) and custom modal dialogs (**react-modal**).
- **Responsive Design:** Dark-mode inspired UI styled with **Tailwind CSS**.

---

## 🛠️ Tech Stack

- **Core:** React 18, JavaScript (ES6+)
- **State & HTTP:** Redux Toolkit, React-Redux, Axios
- **Build Tool:** Vite
- **Styling:** Tailwind CSS
- **Form Handling:** Formik, Yup
- **UI Components:** `react-hot-toast`, `react-modal`

---

## 📂 Project Structure

```text
src/
├── assets/          # Static assets & icons
├── components/      # UI components (ContactForm, ContactList, SearchBox, Contact, ConfirmModal, EditContactModal, BackupControls)
├── redux/           # Redux store, operations & selectors
│   ├── contactsOps.js   # Asynchronous thunks (fetchContacts, addContact, deleteContact, etc.)
│   ├── contactsSlice.js # Contacts reducer & extraReducers
│   ├── filtersSlice.js  # Filters reducer
│   ├── selectors.js     # Memoized selectors (createSelector)
│   └── store.js         # Redux store setup
├── App.jsx          # Root application component
└── main.jsx         # Entry point with Redux Provider
```
