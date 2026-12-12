# 🚀 Full-Stack Post Web Application

Yeh project ek full-stack web application hai jo modern technologies aur libraries ko use kar ke banayi gayi hai. Isme Backend par Node.js/Express aur Frontend par Vite + React ka setup hai.

---

## 🛠️ Tech Stack & Dependencies

### **Backend:**
* **Express.js:** Web framework backend routing aur APIs ke liye.
* **Mongoose:** MongoDB database ke sath connect karne aur data modeling ke liye.
* **CORS:** Cross-Origin Resource Sharing handle karne ke liye.
* **ImageKit:** Images upload aur manage karne ke liye cloud service.
* **Multer:** File uploads handle karne ke liye (middleware).
* **Dotenv:** Environment variables secure rakhne ke liye.

### **Frontend:**
* **Vite:** Fast and modern frontend build tool.
* **React:** UI (User Interface) banane ke liye.
* **React Router DOM:** Single Page Application (SPA) mein routing aur navigation ke liye.

---

## 📁 Project Structure

```text
root-directory/
│
├── backend/          # Express.js Server & APIs
│   ├── models/       # Mongoose Schemas
│   ├── routes/       # API Routes
│   ├── .env          # Backend Environment Variables
│   └── server.js     # Entry point
│
└── frontend/         # Vite + React App
    ├── src/          # Components, Pages, Router setup
    ├── .env          # Frontend Environment Variables
    └── package.json