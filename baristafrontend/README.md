# Quick Start Guide

## Installation

```bash
cd baristafrontend
npm install
```

## Run Development Server

```bash
npm run dev
```

Dashboard will be available at: **http://localhost:5173**

## Build for Production

```bash
npm run build
```

## Backend Configuration

Make sure your Spring Boot backend is running on:
- **URL**: `http://localhost:8080`
- **Required Endpoints**:
  - `GET /api/metrics/today`
  - `GET /api/baristas`
  - `GET /api/customers/waiting`
  - `GET /api/customers/serving`

## Features

✅ **Live Order Board** - Real-time order tracking with large order numbers  
✅ **Metrics Panel** - Avg/Max wait times, failures, timeouts, total orders  
✅ **Barista Monitor** - Status, workload, and availability tracking  
✅ **Auto-Refresh** - Updates every 5 seconds automatically  
✅ **Dark Mode** - Modern dark theme with glassmorphism effects  
✅ **Responsive** - Works on mobile, tablet, and desktop  
✅ **Error Handling** - Graceful error messages and loading states  

## Tech Stack

- React 18 (Vite)
- JavaScript
- Axios
- Tailwind CSS
