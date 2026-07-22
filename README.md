# 🚛 Mana Lorry - Smart Fleet & Logistics Management System

A full-stack Fleet & Logistics Management System developed using React.js, Node.js, Express.js, MySQL, and Bootstrap. The application helps transport companies efficiently manage lorries, drivers, cleaners, trips, customers, fuel, maintenance, payments, and reports through separate Admin, Driver, and Cleaner portals.

---

## ✨ Features

### 🔐 Authentication & Security
- User Login & Registration
- JWT-based Authentication
- Role-Based Access Control
- Protected Routes
- Forgot Password
- User Profile Management

### 👨‍💼 Admin Portal
- Dashboard with Statistics
- Driver Management
- Cleaner Management
- Lorry Management
- Customer Management
- Trip Management
- Fuel Management
- Maintenance Management
- Expense Management
- Payment Management
- Reports & Analytics
- Notifications
- Settings

### 🚚 Driver Portal
- Driver Dashboard
- Assigned Trips
- Trip History
- Live Trip Status
- Fuel Details
- Earnings
- Driver Profile
- Driver Settings

### 🧹 Cleaner Portal
- Cleaner Dashboard
- Assigned Trips
- Trip History
- Daily Tasks
- Attendance
- Notifications
- Cleaner Profile
- Cleaner Settings

### 🌍 Additional Features
- English & Telugu Language Support
- Dark & Light Theme
- Responsive Design
- Dashboard Charts
- Real-time Notifications
- Mobile Friendly UI
- Search & Filters
- Export Reports (PDF & Excel)

---

# 🛠 Technologies Used

## Frontend
- React.js
- React Router DOM
- Bootstrap 5
- Bootstrap Icons
- React Icons
- Axios
- CSS3
- HTML5
- JavaScript (ES6)

## Backend
- Node.js
- Express.js
- MySQL
- JWT Authentication
- bcrypt.js
- CORS
- dotenv

## Database
- MySQL

## Tools
- VS Code
- Git
- GitHub
- Postman
- XAMPP

---

# 📁 Project Structure

```
ManaLorry/
│
├── client/
│   ├── src/
│   │   ├── components/
│   │   ├── context/
│   │   ├── pages/
│   │   │   ├── admin/
│   │   │   ├── driver/
│   │   │   ├── cleaner/
│   │   │   └── common/
│   │   ├── services/
│   │   ├── styles/
│   │   ├── locales/
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── i18n.js
│   │
│   └── package.json
│
├── server/
│   ├── controllers/
│   ├── middleware/
│   ├── routes/
│   ├── config/
│   ├── db.js
│   ├── server.js
│   └── package.json
│
├── README.md
└── .gitignore
```

---

# ⚙ Installation

## Clone the repository

```bash
git clone https://github.com/YOUR_GITHUB_USERNAME/ManaLorry.git
```

## Navigate to the project folder

```bash
cd ManaLorry
```

---

# 📦 Install Frontend Dependencies

```bash
cd client

npm install
```

---

# 📦 Install Backend Dependencies

```bash
cd ../server

npm install
```

---

# 🗄 Configure Database

1. Open XAMPP.
2. Start Apache & MySQL.
3. Create a database named:

```text
mana_lorry
```

4. Import the SQL file into MySQL.

5. Update your `.env` file:

```env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=
DB_NAME=mana_lorry

JWT_SECRET=your_secret_key

PORT=5000
```

---

# ▶ Run Backend

```bash
cd server

npm run dev
```

Backend runs at:

```
http://localhost:5000
```

---

# ▶ Run Frontend

```bash
cd client

npm run dev
```

Frontend runs at:

```
http://localhost:5173
```

---

# 👤 Default Login Credentials

### Admin

```
Username : admin
Password : admin123
```

### Driver

```
Username : driver1
Password : driver123
```

### Cleaner

```
Username : cleaner1
Password : cleaner123
```

---

# 🌐 Upcoming Features

- 📍 Live GPS Vehicle Tracking
- 📱 Android Mobile Application
- 🌍 English & Telugu Language Switching
- 🌙 Dark & Light Theme
- 📄 PDF Invoice Generation
- 📊 Advanced Dashboard Analytics
- 🔔 Push Notifications
- 💬 Driver & Admin Chat
- 📸 Upload Driver Documents
- ⛽ Fuel Consumption Analytics
- 🛠 Vehicle Service Reminders
- 📦 Booking Management
- 💳 Online Payments
- ☁ Cloud Deployment
- 🤖 AI Route Optimization
- 📈 Predictive Maintenance

---

# 📸 Screenshots

- Landing Page
- Login Page
- Admin Dashboard
- Driver Dashboard
- Cleaner Dashboard
- Drivers Management
- Lorry Management
- Trip Management
- Reports
- Settings

*(Add screenshots after deployment.)*

---

# 👩‍💻 Author

**Nandini Manikyam**

GitHub:
https://github.com/nandini281105

Email:
(nandinimanikyam32@gmail.com)
---

# ⭐ Support

If you like this project, don't forget to ⭐ star the repository on GitHub.

---

## 🚛 Mana Lorry - Smart Fleet & Logistics Management System

**"Simplifying Fleet Operations with Smart Technology."**
