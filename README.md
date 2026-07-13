# 🚀 SyncSpace - Multi-Tenant Collaborative Platform

SyncSpace is a robust, production-ready multi-tenant collaboration platform designed for modern teams. It allows organizations to create isolated workspaces, manage tasks via an interactive Kanban board, and communicate in real-time. Built with **Next.js (App Router)**, **MongoDB**, and **Tailwind CSS**.

![Next.js](https://img.shields.io/badge/Next.js-14-black?logo=next.js)
![MongoDB](https://img.shields.io/badge/MongoDB-Mongoose-green?logo=mongodb)
![NextAuth](https://img.shields.io/badge/NextAuth.js-Secure-blue)
![TailwindCSS](https://img.shields.io/badge/TailwindCSS-Styled-38B2AC?logo=tailwind-css)
![License](https://img.shields.io/badge/license-MIT-lightgrey)

---

## 📖 Table of Contents

- [Features](#-features)
- [Architecture & Folder Structure](#️-architecture--folder-structure)
- [Tech Stack](#️-tech-stack)
- [Getting Started](#-getting-started)
- [Environment Variables](#-environment-variables)
- [Available Scripts](#-available-scripts)
- [Roadmap](#-roadmap)
- [Contributing](#-contributing)
- [License](#-license)

---

## ✨ Features

- **👥 Multi-Tenancy** — Isolated architecture allowing multiple organizations/workspaces to operate independently within a single deployment.
- **🔐 Secure Authentication** — Seamless login and session management powered by **NextAuth.js**.
- **📋 Real-time Kanban Board** — Create, update, and track tasks dynamically across workspaces.
- **💬 Team Chat** — Integrated messaging component (`ChatBox`) for workspace-wide collaboration.
- **⚡ Server Actions & Performance** — Leverages Next.js Server Actions for secure and fast data mutations, minimizing client-side overhead.
- **🎨 Modern, Responsive UI** — Sleek dashboard styled with **Tailwind CSS**, optimized for both desktop and mobile.

---

## 🏗️ Architecture & Folder Structure

The project follows the standard **Next.js App Router** architecture with a clean separation of concerns:

```text
syncspace/
├── src/
│   ├── app/            # App Routing, Pages, and Layouts
│   ├── actions/        # Next.js Server Actions (business logic)
│   ├── components/     # Reusable UI Components
│   ├── lib/             # DB connections & third-party configs
│   ├── models/          # MongoDB (Mongoose) Schemas
│   └── validations/      # Data schemas and validation logic
├── public/               # Static assets
├── .env.local            # Environment variables (not committed)
├── next.config.js
└── package.json
```

---

## 🛠️ Tech Stack

| Category            | Technology              |
|----------------------|--------------------------|
| Framework            | Next.js (App Router)    |
| Database             | MongoDB (with Mongoose) |
| Authentication       | NextAuth.js             |
| Styling              | Tailwind CSS             |
| Real-time Engine     | Pusher Channels          |

---

## 🚀 Getting Started

### Prerequisites

- Node.js `v18+`
- A MongoDB instance (local or [MongoDB Atlas](https://www.mongodb.com/atlas))
- A [Pusher](https://pusher.com/) account for real-time features

### 1. Clone the repository

```bash
git clone https://github.com/your-username/syncspace-collaboration-platform.git
cd syncspace-collaboration-platform
```

### 2. Install dependencies

```bash
npm install
```

### 3. Environment Setup

Create a `.env.local` file in the root directory (see [Environment Variables](#-environment-variables) below).

### 4. Run the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

---

## 🔑 Environment Variables

Create a `.env.local` file in the root directory and add the following:

```env
# Database
MONGODB_URI=your_mongodb_connection_string

# Authentication (NextAuth)
NEXTAUTH_SECRET=your_nextauth_secret
NEXTAUTH_URL=http://localhost:3000

# Real-time Chat (Pusher)
PUSHER_APP_ID=your_pusher_app_id
NEXT_PUBLIC_PUSHER_KEY=your_pusher_key
PUSHER_SECRET=your_pusher_secret
```

> ⚠️ **Note:** Never commit `.env.local` to version control. It is already excluded via `.gitignore`.

---

## 📜 Available Scripts

| Command           | Description                          |
|--------------------|----------------------------------------|
| `npm run dev`      | Runs the app in development mode      |
| `npm run build`    | Builds the app for production          |
| `npm run start`    | Runs the built app in production mode |
| `npm run lint`     | Runs ESLint checks                    |

---

## 🗺️ Roadmap

- [ ] File attachments in chat
- [ ] Role-based access control (RBAC) per workspace
- [ ] Notification center
- [ ] Public API for third-party integrations

---

## 🤝 Contributing

Contributions, issues, and feature requests are welcome!

1. Fork the project
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

Feel free to check the [issues page](../../issues).

---

## 📄 License

This project is licensed under the **MIT License** — see the `LICENSE` file for details.

---

<p align="center">Built with ❤️ using Next.js, MongoDB, and Tailwind CSS</p>