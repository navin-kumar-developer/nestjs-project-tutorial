# ProductHub – Inventory Management System

A full-stack inventory management application built using **React, NestJS, TypeScript, and Firebase Firestore**. ProductHub helps users manage products, monitor stock levels, search inventory, and view inventory statistics through a dashboard.

## 🚀 Features

### Frontend
- Responsive dashboard UI.
- View all products.
- Add new products.
- Update existing products.
- Delete products.
- Search products by name and category.
- Dashboard statistics.
- Low-stock indicators.
- Backend connection status indicator.
- Toast notifications for user feedback.

### Backend
- RESTful API built with NestJS.
- Modular architecture using Modules, Controllers, and Services.
- DTO-based request data structure.
- Product CRUD operations.
- Firebase Firestore integration.
- Backend health-check endpoint.
- Asynchronous database operations.

### Database
- Firebase Cloud Firestore.
- Products stored in a `products` collection.
- Each product contains:
  - `name`
  - `price`
  - `category`
  - `stock`

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| React 19 | Frontend UI |
| Vite | Frontend development and build tool |
| Tailwind CSS v4 | Styling |
| Axios | API communication |
| NestJS | Backend framework |
| TypeScript | Backend programming language |
| Firebase Firestore | Database |
| Firebase Admin SDK | Backend Firebase integration |
| React Hot Toast | Notifications |

## 📁 Project Structure

```text
Item-manager/
│
├── Backend/
│   ├── src/
│   │   ├── firebase/
│   │   │   ├── firebase.module.ts
│   │   │   └── firebase.service.ts
│   │   │
│   │   ├── products/
│   │   │   ├── dto/
│   │   │   │   └── create-product.dto.ts
│   │   │   ├── products.controller.ts
│   │   │   ├── products.module.ts
│   │   │   └── products.service.ts
│   │   │
│   │   ├── app.controller.ts
│   │   ├── app.module.ts
│   │   ├── app.service.ts
│   │   └── main.ts
│   │
│   ├── test/
│   └── package.json
│
├── Frontend/
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   │   └── Dashboard/
│   │   │       └── DashboardStats.jsx
│   │   ├── App.jsx
│   │   ├── App.css
│   │   ├── index.css
│   │   └── main.jsx
│   │
│   └── package.json
│
└── README.md
```

## ⚙️ Installation and Setup

### Prerequisites

Make sure you have installed:

- Node.js
- npm
- Git
- A Firebase project with Cloud Firestore enabled

### 1. Clone the repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

```bash
cd Item-manager
```

### 2. Setup the Backend

Open a terminal:

```bash
cd Backend
```

Install dependencies:

```bash
npm install
```

Configure Firebase Admin SDK credentials.

**Important
