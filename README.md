# 🚖 Real-Time Vehicle Booking System (Like Ola/Uber)

A Node.js + MongoDB based backend that simulates a real-time vehicle booking platform (similar to Ola/Uber).  
It supports **CRUD APIs**, **real-time driver tracking**, and **analytics with MongoDB aggregation**.

---

## 📌 Features

### 🔹 APIs (CRUD)
- **Vehicles**: Add, update, delete, and list vehicles.
- **Drivers**: Register and manage drivers.
- **Riders**: Register and manage riders.
- **Trips**: Create and manage trips (book, start, complete).

### 🔹 Real-Time
- **Driver location tracking**: Live updates via **Socket.IO**.
- **Trip status updates**: Riders and drivers see real-time changes (booked → started → completed).

### 🔹 Aggregation (Analytics)
- **Revenue per driver**: Total earnings of each driver.
- **Peak booking times**: Most frequent booking hours.
- **Popular routes**: Most common pickup → drop combinations.

---

## 🛠 Tech Stack
- **Node.js (Express.js)** – Backend framework
- **MongoDB + Mongoose** – Database & ODM
- **Socket.IO** – Real-time communication
- **REST API** – For CRUD operations

---

## 🚀 Setup Instructions

### 1. Clone repo
```bash
git clone https://github.com/your-username/vehicle-booking-system.git
cd vehicle-booking-system
