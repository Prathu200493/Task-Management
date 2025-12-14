# Frontend Folder Structure

This document explains the scalable folder structure for the React application with authentication and dashboard features.

## 📁 Project Structure

```
src/
├── assets/              # Static assets (images, fonts, icons, etc.)
├── components/          # Reusable React components
│   ├── auth/           # Authentication-related components
│   ├── common/         # Shared/common components (Button, Modal, etc.)
│   └── dashboard/      # Dashboard-specific components
├── constants/          # Application constants and configuration
├── context/            # React Context API providers
├── hooks/              # Custom React hooks
├── lib/                # Third-party library configurations
├── pages/              # Page components (route components)
│   ├── auth/           # Authentication pages (Login, Register)
│   └── dashboard/      # Dashboard pages
├── routes/             # Route configuration and protected routes
├── services/           # API service functions
├── utils/              # Utility functions and helpers
├── App.jsx             # Main app component
├── main.jsx            # Application entry point
└── index.css           # Global styles
```

## 📂 Folder Descriptions

### **pages/**
Contains page-level components that correspond to routes in your application.

- **Purpose**: Page components represent full views/screens in your app
- **Structure**: Organized by feature (auth, dashboard, etc.)
- **Examples**: `Login.jsx`, `Dashboard.jsx`, `Profile.jsx`
- **Usage**: These are the main components rendered by React Router

**Subfolders:**
- `auth/` - Authentication pages (Login, Register, ForgotPassword)
- `dashboard/` - Dashboard and protected pages

---

### **components/**
Contains reusable UI components that can be used across multiple pages.

- **Purpose**: Build a component library of reusable UI elements
- **Structure**: Organized by feature or type
- **Examples**: `Button.jsx`, `Modal.jsx`, `Card.jsx`, `Input.jsx`
- **Usage**: Import and use in pages or other components

**Subfolders:**
- `common/` - Shared components used throughout the app (Button, LoadingSpinner, etc.)
- `auth/` - Authentication-specific components (LoginForm, RegisterForm)
- `dashboard/` - Dashboard-specific components (Sidebar, Header, StatsCard)

---

### **services/**
Contains API service functions that handle all HTTP requests.

- **Purpose**: Centralize all API calls and business logic for data fetching
- **Structure**: One file per resource/domain (authService, userService, taskService)
- **Examples**: `authService.js`, `userService.js`, `taskService.js`
- **Usage**: Import services in components/hooks to make API calls

**Benefits:**
- Single source of truth for API endpoints
- Easy to mock for testing
- Consistent error handling
- Reusable across components

---

### **routes/**
Contains route configuration, protected route components, and route definitions.

- **Purpose**: Centralize routing logic and protect routes based on authentication
- **Structure**: Main route file with protected/public route wrappers
- **Examples**: `index.jsx` (main routes), `ProtectedRoute.jsx`
- **Usage**: Define all routes in one place with authentication guards

**Features:**
- Protected routes (require authentication)
- Public routes (redirect if authenticated)
- Route guards and navigation logic

---

### **hooks/**
Contains custom React hooks for reusable stateful logic.

- **Purpose**: Extract and reuse stateful logic across components
- **Structure**: One hook per file, named with `use` prefix
- **Examples**: `useLocalStorage.js`, `useDebounce.js`, `useAuth.js`
- **Usage**: Import and use in components to share logic

**Common Hooks:**
- `useLocalStorage` - Sync state with localStorage
- `useDebounce` - Debounce values for search/input
- `useFetch` - Data fetching with loading/error states
- `useAuth` - Authentication state and methods

---

### **context/**
Contains React Context providers for global state management.

- **Purpose**: Share state across multiple components without prop drilling
- **Structure**: One context per domain (AuthContext, ThemeContext, etc.)
- **Examples**: `AuthContext.jsx`, `ThemeContext.jsx`
- **Usage**: Wrap app with providers, use hooks to access context

**Common Contexts:**
- `AuthContext` - User authentication state
- `ThemeContext` - Dark/light mode
- `NotificationContext` - Toast notifications

---

### **utils/**
Contains pure utility functions and helpers.

- **Purpose**: Reusable functions that don't depend on React
- **Structure**: One file per utility category or one function per file
- **Examples**: `formatDate.js`, `validateEmail.js`, `formatCurrency.js`
- **Usage**: Import and use anywhere in the application

**Common Utilities:**
- Date formatting
- Email/phone validation
- String manipulation
- Number formatting
- Data transformation

---

### **constants/**
Contains application-wide constants and configuration values.

- **Purpose**: Store magic strings, configuration, and constants in one place
- **Structure**: Organized by domain (routes, API endpoints, etc.)
- **Examples**: `routes.js`, `api.js`, `config.js`
- **Usage**: Import constants instead of hardcoding strings

**Common Constants:**
- Route paths
- API endpoints
- Error messages
- Configuration values
- Status codes

---

### **lib/**
Contains configurations and setups for third-party libraries.

- **Purpose**: Configure external libraries in one place
- **Structure**: One file per library
- **Examples**: `axios.js` (Axios instance), `firebase.js`
- **Usage**: Import configured instances instead of raw libraries

---

### **assets/**
Contains static files like images, fonts, icons, and other media.

- **Purpose**: Store static assets used in the application
- **Structure**: Organized by type (images/, fonts/, icons/)
- **Examples**: Logo images, custom fonts, SVG icons
- **Usage**: Import assets in components or reference in CSS

---

## 🎯 Best Practices

1. **Keep components small and focused** - Each component should have a single responsibility
2. **Use index.js files** - Create barrel exports for cleaner imports
3. **Organize by feature** - Group related files together (auth, dashboard, etc.)
4. **Consistent naming** - Use PascalCase for components, camelCase for utilities
5. **Separate concerns** - Keep business logic in services, UI in components
6. **Reusability** - Extract common patterns into hooks and utilities
7. **Type safety** - Consider using TypeScript for larger projects

---

## 📦 Example Import Patterns

```javascript
// Pages
import Dashboard from './pages/dashboard/Dashboard'

// Components
import Button from './components/common/Button'
import LoginForm from './components/auth/LoginForm'

// Services
import { authService } from './services'

// Hooks
import { useLocalStorage } from './hooks'

// Context
import { useAuth } from './context'

// Utils
import { formatDate, validateEmail } from './utils'

// Constants
import { ROUTES, API_ENDPOINTS } from './constants'
```

---

This structure scales well as your application grows and makes it easy for team members to find and organize code.

