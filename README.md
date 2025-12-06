# 🍽️ Delicious — Food Delivery Application

Delicious is a modern, smooth, and responsive Food Delivery App built with
React + Spring Boot + MySQL.
Users can browse food items, add them to the cart, place orders, and all order details will be securely stored in MySQL.

This project provides a fast, clean, and seamless experience across both frontend and backend — perfect for learning or production use.

---

## 🌟 Features

✔ Browse and view available food items

✔ Add items to the cart

✔ Place orders with customer details

✔ Orders saved directly into MySQL

✔ Fast backend API using Spring Boot

✔ Modern UI built with React + Vite

✔ Fully responsive and lightweight

✔ Instant cart update and bill calculation

✔ Easy to set up and run

---

## 🛠️ Technologies Used

### Frontend

- React JS

- Axios

- React Router DOM

- CSS

### Backend

- Spring Boot

- Spring Web

- JPA + Hibernate

- Lombok

### Database

- MySQL 8+

---




# ⚙️ Setup Guide — How to Run Delicious App

Follow these steps to run the project on your system.

---

## 🗄️ 1. Create Database in MySQL

Open MySQL and create the required database:

```sql
CREATE DATABASE deliciousdb;
```
---

## ⚙️ 2. Configure Backend (Spring Boot)

Open the backend project in IntelliJ IDEA.

Navigate to:
```
src/main/resources/application.properties
```

Add your MySQL username and password:
```
spring.datasource.url=jdbc:mysql://localhost:3306/deliciousdb
spring.datasource.username=YOUR_MYSQL_USERNAME
spring.datasource.password=YOUR_MYSQL_PASSWORD
```
---

## ▶️ 3. Run the Backend

In IntelliJ IDEA:

- Open the main Spring Boot application file

- Click Run

Your backend will start at:
```
http://localhost:8080
```
---

## 💻 4. Setup Frontend (React)

Open the frontend folder in VS Code or terminal:
```
cd frontend
```

Install dependencies:
```
npm install
```

Start the development server:
```
npm run dev
```

The frontend runs at:
```
http://localhost:5173
```
---

## 🍔 5. Launch the Application

Open the frontend URL in your browser — your app is now ready to use!

You can now:

- Add food items to the cart

- Enter details and place an order

- Your order will be saved in MySQL automatically
---

## ⭐ Why Choose Delicious?

🍽️ Smooth User Experience
Simple, clean, and fast for users to order food seamlessly.

⚡ Fast Performance
React + Vite ensures instant rendering and updates.

🧩 Reliable Backend
Spring Boot provides a secure and scalable API.

🗄️ Persistent Storage
All orders are saved in MySQL for future access.

🎨 Modern & Attractive UI
Designed to give the feel of a real food delivery app.

















