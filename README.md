# Recipe Search Frontend Application

A modern, responsive React application for searching and exploring recipes with full-text search capabilities. Built with Atomic Design principles, featuring client-side sorting, filtering, and lazy loading.

## 🚀 Features

- **Google-like Search**: Intuitive search bar with minimum 3-character search
- **Full-Text Search**: Search recipes by name, cuisine, or ingredients
- **Client-Side Sorting**: Sort by cook time, rating, or name without API calls
- **Client-Side Filtering**: Filter recipes by tags dynamically
- **Responsive Design**: Mobile-first design that works on all devices
- **Lazy Loading**: Code-split routes and lazy-loaded images for optimal performance
- **JWT Authentication**: Secure login/register with token-based authentication
- **Atomic Design**: Scalable component architecture (Atoms → Molecules → Organisms → Templates → Pages)

## 📋 Prerequisites

- Node.js 16+ and npm 8+
- Backend API running on `http://localhost:8080`

## 🛠️ Technology Stack

| Technology | Version | Purpose |
|------------|---------|---------|
| React | 18.2.0 | UI Framework |
| React Router | 6.20.0 | Client-side routing |
| Native Fetch API | - | HTTP requests |
| CSS Modules | - | Component styling |
| React Testing Library | 14.1.2 | Unit testing |


### 2. Install Dependencies

npm install


### 3. Configure Environment

Create `.env` file in project root:

REACT_APP_API_BASE_URL=http://localhost:8080
REACT_APP_API_TIMEOUT=10000
REACT_APP_ITEMS_PER_PAGE=20


### 4. Start Development Server

npm start


