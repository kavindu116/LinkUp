# LinkUp - Real-Time Enterprise Chat Application 💬

LinkUp is a high-performance, cross-platform instant messaging application built to handle low-latency communication at scale. The system combines a responsive mobile frontend with a robust enterprise Java backend designed using asynchronous communication patterns and strict database performance tuning.

---

## 🛠️ Tech Stack & Architecture

- **Frontend:** React Native (Cross-platform UI)
- **Backend Architecture:** Jakarta EE / Java Servlets, MVC Architecture, Object-Oriented Design[cite: 4]
- **Real-Time Middleware:** WebSockets (Asynchronous full-duplex communication)[cite: 4]
- **Data Persistence:** Hibernate ORM, MySQL Relational Database[cite: 4]
- **Application Server:** Payara Enterprise Server / GlassFish[cite: 4]
- **Performance Testing:** Apache JMeter (Distributed Load Testing)[cite: 4]

---

## 🚀 Key Engineering Features

### 1. Low-Latency Messaging via Optimized WebSockets
- Replaced traditional HTTP polling with full-duplex **WebSockets** to achieve sub-millisecond real-time message delivery[cite: 4].
- Implemented an asynchronous connection manager to track active user sessions and broadcast messages dynamically without blocking the main execution thread.

### 2. Database Optimization & Persistence Tuning
- Utilizing **Hibernate ORM** over MySQL to decouple business logic from data access layers[cite: 4].
- Optimized entity mappings, lazy-loading fields, and custom session scopes to prevent the $N+1$ query problem and minimize runtime query latency[cite: 4].

### 3. Production Deployment & Server Hardening
- Deployed and configured the backend architecture on enterprise-grade **Payara Server**.
- Tuned thread pools and modified network socket bindings to optimize traffic handling on port `8080`, effectively avoiding port conflicts and resource starvation.
- Resolved secure connection issues by configuring proper public key retrieval mechanics during heavy database initializations.

---

## 📊 Performance Testing & Benchmarking (Apache JMeter)

To guarantee enterprise reliability, the application was subjected to rigorous load testing using **Apache JMeter** to identify system limits and eliminate performance bottlenecks.

### Test Scenarios Covered:
- Concurrent user authentication and session creation loops.
- High-frequency message broadcasting stress tests over multiple active chats.

### Bottleneck Resolution:
- **Challenge:** Initial load testing showed high latency spikes and column/mismatch formatting bugs under heavy multi-threaded concurrent loads.
- **Solution:** Analyzed JMeter CSV result logs, configured explicit **MySQL Connection Pooling** limits on Payara Server, and tuned Hibernate transaction isolation levels.
- **Result:** Drastically stabilized throughput, keeping the error rate at 0% even under simulated peak load conditions.

---

## ⚙️ Local Setup Instructions

### Prerequisites
- Java Development Kit (JDK 11 or higher)
- Apache Maven
- Payara Server / GlassFish Instance
- MySQL Server
- Node.js & React Native CLI

### Backend Configuration
1. Clone the repository and navigate to the backend folder.
2. Set up your MySQL schema and update the database configuration inside `hibernate.cfg.xml`.
   ```xml
   <property name="hibernate.connection.url">jdbc:mysql://localhost:3306/linkup_db?allowPublicKeyRetrieval=true&amp;useSSL=false</property>
