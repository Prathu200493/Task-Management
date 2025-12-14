# Task Management Application

A modern React application built with Vite, React Router DOM, Axios, and Tailwind CSS.

## Features

- ⚡️ Vite for fast development and building
- ⚛️ React 18 with modern hooks
- 🧭 React Router DOM for navigation
- 📡 Axios for HTTP requests
- 🎨 Tailwind CSS for styling
- 📁 Clean, scalable project structure

## Project Structure

```
src/
├── assets/          # Static assets (images, fonts, etc.)
├── components/      # Reusable React components
│   ├── auth/       # Authentication components
│   ├── common/     # Shared components (Button, Modal, etc.)
│   └── dashboard/  # Dashboard components
├── constants/       # Application constants
├── context/         # React Context providers
├── hooks/          # Custom React hooks
├── lib/            # Third-party library configurations
│   └── axios.js    # Axios instance with interceptors
├── pages/          # Page components (route components)
│   ├── auth/       # Authentication pages
│   └── dashboard/  # Dashboard pages
├── routes/         # Route configuration
├── services/       # API service functions
├── utils/          # Utility functions
├── App.jsx         # Main app component
├── main.jsx        # Application entry point
└── index.css       # Global styles with Tailwind directives
```

📖 **For detailed folder structure documentation, see [FOLDER_STRUCTURE.md](./FOLDER_STRUCTURE.md)**

## Getting Started

### Install Dependencies

```bash
npm install
```

### Development

```bash
npm run dev
```

The application will be available at `http://localhost:5173`

### Build

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

## Configuration

### Environment Variables

Create a `.env` file in the root directory:

```env
VITE_API_BASE_URL=http://localhost:3000/api
```

### Axios Configuration

The Axios instance is configured in `src/lib/axios.js` with:
- Default base URL
- Request/response interceptors
- Automatic token injection from localStorage

### Tailwind CSS

Tailwind is configured and ready to use. The configuration file is `tailwind.config.js`.

## Technologies

- **Vite** - Next generation frontend tooling
- **React** - UI library
- **React Router DOM** - Client-side routing
- **Axios** - HTTP client
- **Tailwind CSS** - Utility-first CSS framework

