# 💰 Personal Finance Tracker

A modern, full-stack web application for managing personal finances. Track your income, expenses, budgets, and view detailed transaction history with interactive visualizations.

![Java](https://img.shields.io/badge/Java-21-orange?style=flat&logo=java)
![Spring Boot](https://img.shields.io/badge/Spring%20Boot-3.4.2-brightgreen?style=flat&logo=spring)
![React](https://img.shields.io/badge/React-18.x-blue?style=flat&logo=react)
![MySQL](https://img.shields.io/badge/MySQL-8.0-blue?style=flat&logo=mysql)
![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-3.x-38B2AC?style=flat&logo=tailwind-css)

## 📋 Table of Contents

- [Features](#-features)
- [Tech Stack](#-tech-stack)
- [Architecture](#-architecture)
- [Prerequisites](#-prerequisites)
- [Installation](#-installation)
- [Configuration](#-configuration)
- [Running the Application](#-running-the-application)
- [API Documentation](#-api-documentation)
- [Project Structure](#-project-structure)
- [Screenshots](#-screenshots)
- [Future Enhancements](#-future-enhancements)
- [Contributing](#-contributing)
- [License](#-license)

## ✨ Features

### 🔐 Authentication & Security

- User registration and login
- JWT-based authentication
- BCrypt password hashing
- Protected routes and API endpoints
- Session management

### 💵 Budget Management

- Create and manage monthly budgets
- Set budget limits for different categories
- Visual budget progress tracking
- Budget vs actual spending comparison

### 📊 Expense Tracking

- Add, edit, and delete expenses
- Categorize expenses
- Filter by date range and category
- Detailed expense analytics

### 💰 Income Management

- Track multiple income sources
- Record income transactions
- View income history
- Calculate total earnings

### 📈 Dashboard & Analytics

- Financial overview summary
- Interactive charts and visualizations
- Recent transaction display
- Budget progress indicators
- Income vs Expense comparison

### 📜 Transaction History

- Complete transaction log
- Advanced filtering options
- Search functionality
- Export capabilities (coming soon)

## 🛠 Tech Stack

### Backend

- **Framework:** Spring Boot 3.4.2
- **Language:** Java 21
- **Database:** MySQL 8.0
- **ORM:** Spring Data JPA (Hibernate)
- **Security:** Spring Security, JWT (JJWT 0.11.5)
- **Password Encryption:** BCrypt
- **Build Tool:** Maven

### Frontend

- **Framework:** React 18.x
- **Build Tool:** Vite
- **Routing:** React Router v6
- **Styling:** Tailwind CSS
- **HTTP Client:** Axios
- **Charts:** Chart.js / Recharts
- **State Management:** React Context API

## 🏗 Architecture

```
┌─────────────────────────────────────────┐
│     PRESENTATION LAYER                  │
│   React + Tailwind CSS                  │
│   Components, Pages, Context, Routing   │
└─────────────────┬───────────────────────┘
                  │
                  │ HTTP/REST API (Axios)
                  │
┌─────────────────▼───────────────────────┐
│     BUSINESS LOGIC LAYER                │
│   Spring Boot + Spring Security         │
│   Controllers, Services, DTOs, JWT      │
└─────────────────┬───────────────────────┘
                  │
                  │ JPA/Hibernate
                  │
┌─────────────────▼───────────────────────┐
│     DATA LAYER                          │
│   MySQL Database                        │
│   User, Budget, Expense, Income Tables  │
└─────────────────────────────────────────┘
```

## 📦 Prerequisites

Before you begin, ensure you have the following installed:

- **Java Development Kit (JDK)** 21 or higher
- **Maven** 3.6 or higher
- **Node.js** 18.x or higher
- **npm** or **yarn**
- **MySQL** 8.0 or higher

## 🚀 Installation

### 1. Clone the Repository

```bash
git clone https://github.com/yourusername/personal-finance-tracker.git
cd personal-finance-tracker
```

### 2. Database Setup

Create a MySQL database:

```sql
CREATE DATABASE finance_tracker;
```

### 3. Backend Setup

Navigate to the backend directory:

```bash
cd PersonalFinanceTracker
```

Update `src/main/resources/application.properties` with your MySQL credentials:

```properties
spring.datasource.url=jdbc:mysql://localhost:3306/finance_tracker
spring.datasource.username=your_username
spring.datasource.password=your_password
```

Install dependencies and build:

```bash
mvn clean install
```

### 4. Frontend Setup

Navigate to the frontend directory:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
# or
yarn install
```

Update the API base URL in `src/API/axiosInstance.js` if needed:

```javascript
const axiosInstance = axios.create({
  baseURL: "http://localhost:8080",
});
```

## ⚙️ Configuration

### Backend Configuration

Edit `src/main/resources/application.properties`:

```properties
# Database Configuration
spring.application.name=PersonalFinanceTracker
spring.datasource.url=jdbc:mysql://localhost:3306/finance_tracker
spring.datasource.username=root
spring.datasource.password=your_password

# JPA Configuration
spring.jpa.hibernate.ddl-auto=update
spring.jpa.show-sql=true

# Server Configuration
server.port=8080

# JWT Configuration
jwt.secret=MySuperSecretKeyForJWT1234567890
jwt.expiration=86400000
```

### Frontend Configuration

Create a `.env` file in the frontend directory (optional):

```env
VITE_API_BASE_URL=http://localhost:8080
```

## 🏃 Running the Application

### Start Backend Server

From the backend directory:

```bash
mvn spring-boot:run
```

The backend server will start on `http://localhost:8080`

### Start Frontend Development Server

From the frontend directory:

```bash
npm run dev
# or
yarn dev
```

The frontend will start on `http://localhost:5173`

### Access the Application

Open your browser and navigate to:

```
http://localhost:5173
```

## 📚 API Documentation

### Base URL

```
http://localhost:8080
```

### Authentication Endpoints

#### Register User

```http
POST /auth/signup
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123"
}

Response: "Signup successful"
```

#### Login

```http
POST /auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "password123"
}

Response:
{
  "token": "eyJhbGciOiJIUzI1NiJ9...",
  "id": 1,
  "name": "John Doe",
  "email": "john@example.com"
}
```

### Protected Endpoints

All other endpoints require JWT token in the Authorization header:

```
Authorization: Bearer {your-jwt-token}
```

#### Budget Endpoints

- `GET /budgets` - Get all budgets for user
- `POST /budgets` - Create new budget
- `PUT /budgets/{id}` - Update budget
- `DELETE /budgets/{id}` - Delete budget

#### Expense Endpoints

- `GET /expenses` - Get all expenses for user
- `POST /expenses` - Create new expense
- `PUT /expenses/{id}` - Update expense
- `DELETE /expenses/{id}` - Delete expense

#### Income Endpoints

- `GET /incomes` - Get all income records for user
- `POST /incomes` - Create new income
- `PUT /incomes/{id}` - Update income
- `DELETE /incomes/{id}` - Delete income

#### Transaction History

- `GET /history` - Get complete transaction history

## 📁 Project Structure

### Backend Structure

```
src/main/java/com/suman/PersonalFinanceTracker/
├── config/
│   ├── CorsConfig.java
│   └── SecurityConfig.java
├── controller/
│   ├── AuthController.java
│   ├── BudgetController.java
│   ├── ExpenseController.java
│   └── IncomeController.java
├── dto/
│   ├── AuthResponse.java
│   ├── LoginRequest.java
│   └── SignupRequest.java
├── entity/
│   ├── Budget.java
│   ├── Expense.java
│   ├── Income.java
│   └── User.java
├── repository/
│   ├── BudgetRepository.java
│   ├── ExpenseRepository.java
│   ├── IncomeRepository.java
│   └── UserRepository.java
├── service/
│   └── AuthService.java
└── util/
    └── JwtUtil.java
```

### Frontend Structure

```
src/
├── API/
│   ├── authApi.js
│   ├── axiosInstance.js
│   ├── budgetApi.js
│   ├── expenseApi.js
│   ├── historyApi.js
│   └── incomeApi.js
├── Components/
│   ├── Charts/
│   │   └── BudgetProgressBar.jsx
│   ├── Common/
│   │   ├── Loader.jsx
│   │   ├── Navbar.jsx
│   │   ├── ProtectedRoute.jsx
│   │   └── Sidebar.jsx
│   └── Tables/
│       └── TransactionTable.jsx
├── Context/
│   └── AuthContext.jsx
├── Layout/
│   └── DashboardLayout.jsx
├── Pages/
│   ├── Auth/
│   │   ├── Login.jsx
│   │   └── Signup.jsx
│   ├── Budgets/
│   │   └── Budgets.jsx
│   ├── Dashboard/
│   │   └── Dashboard.jsx
│   ├── Expense/
│   │   └── Expenses.jsx
│   ├── History/
│   │   └── TransactionHistory.jsx
│   └── Income/
│       └── Income.jsx
├── Utils/
│   ├── dateUtils.js
│   └── formatUtils.js
├── App.css
├── App.jsx
└── main.jsx
```

## 📸 Screenshots

### Login Page

![Login Page](screenshots/login.png)

### Dashboard

![Dashboard](screenshots/dashboard.png)

### Budget Management

![Budget Management](screenshots/budgets.png)

### Expense Tracking

![Expense Tracking](screenshots/expenses.png)

### Transaction History

![Transaction History](screenshots/history.png)

## 🔮 Future Enhancements

- [ ] Data export to CSV/PDF
- [ ] Email notifications for budget alerts
- [ ] Recurring transactions
- [ ] Multi-currency support
- [ ] Advanced analytics and reports
- [ ] Mobile application (React Native)
- [ ] Budget recommendations using AI
- [ ] Receipt scanning and OCR
- [ ] Bank account integration
- [ ] Investment tracking

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a new branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 👨‍💻 Author

**Suman**

- GitHub: [@yourusername](https://github.com/yourusername)
- LinkedIn: [Your LinkedIn](https://linkedin.com/in/yourprofile)

## 🙏 Acknowledgments

- Spring Boot Documentation
- React Documentation
- Tailwind CSS
- JWT.io
- MySQL Community

---

<div align="center">
  
**⭐ Star this repository if you find it helpful!**

Made with ❤️ by Suman

</div>
