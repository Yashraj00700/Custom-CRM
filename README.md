# Customer Journey CRM & Employee Reward System

Welcome to the **Customer Journey CRM**, a modern, high-performance platform designed to track customer interactions and incentivize team performance.

## 🌟 Project Overview

This CRM is built with a focus on **Visual Customer Journeys**, **Advanced Analytics**, and a unique **Employee Reward System**. It provides a premium experience for sales teams, account managers, and executives.

![CRM Mindmap](docs/images/crm_mindmap.png)

---

## 🚀 Key Features

### 🛤️ Customer Journey Mapping
Visualize every stage of the customer lifecycle—from lead generation to retention. Identify friction points and optimize communication flows.

![Customer Journey Flow](docs/images/customer_journey_flow.png)

### 📊 Advanced Analytics & KPIs
Real-time dashboards providing deep insights into conversion trends, revenue summaries, and engagement scores.

### 🏆 Employee Reward System
A gamified experience for your team. Track performance, grant badges, and manage point-based rewards to boost productivity.

![Employee Reward logic](docs/images/employee_reward_system.png)

### 📅 Task & Workflow Management
Automated workflow sequences and scheduled assignments to ensure no follow-up is ever missed.

---

## 🏗️ Technical Architecture

The project follows a modern full-stack architecture designed for scalability and real-time responsiveness.

![Architecture Diagram](docs/images/crm_architecture.png)

- **Frontend**: React 18, Vite, TailwindCSS, TypeScript.
- **Backend**: NestJS (Node.js framework), Prisma ORM.
- **Database**: PostgreSQL.
- **Real-time**: Socket.io for live updates and notifications.
- **Authentication**: JWT-based identity management.

---

## 🛠️ Getting Started

### Prerequisites
- Node.js (v18+)
- Docker (for database)
- PostgreSQL

### Installation

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd crm
   ```

2. **Backend Setup**
   ```bash
   cd backend
   npm install
   # Create .env and update DATABASE_URL
   npx prisma generate
   npx prisma db push
   npm run start:dev
   ```

3. **Frontend Setup**
   ```bash
   cd ../frontend
   npm install
   npm run dev
   ```

---

## 📄 Documentation

- [Design Specification Document](design%20doc.rtf)
- [PRD - Custom CRM with Employee Reward System](Custom%20Crm%20With%20Employee%20Reward%20System%20–%20Prd.pdf)
- [Tech Stack Details](tech%20stack.rtf)

---

Developed with ❤️ and AI enhancement.
