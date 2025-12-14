# AuthContext Documentation

The AuthContext provides centralized authentication state management for the application.

## Features

- ✅ Store user authentication state
- ✅ Handle login and logout
- ✅ Expose `isAuthenticated` flag
- ✅ Sync state with localStorage
- ✅ Listen for storage changes (multi-tab support)
- ✅ Automatic token verification on mount

## Usage

### Setup

The `AuthProvider` is already set up in `App.jsx`:

```jsx
import { AuthProvider } from './context/AuthContext'

function App() {
  return (
    <AuthProvider>
      {/* Your app components */}
    </AuthProvider>
  )
}
```

### Using in Components

```jsx
import { useAuth } from '../context/AuthContext'

function MyComponent() {
  const { user, isAuthenticated, loading, login, logout } = useAuth()

  if (loading) {
    return <div>Loading...</div>
  }

  return (
    <div>
      {isAuthenticated ? (
        <div>
          <p>Welcome, {user?.name || user?.email}!</p>
          <button onClick={logout}>Logout</button>
        </div>
      ) : (
        <p>Please log in</p>
      )}
    </div>
  )
}
```

## API Reference

### `useAuth()` Hook

Returns an object with the following properties:

#### State

- **`user`** (object | null): Current user data
- **`isAuthenticated`** (boolean): Whether the user is authenticated
- **`loading`** (boolean): Whether auth status is being checked

#### Methods

- **`login(credentials)`**: Login user
  - Parameters: `{ email: string, password: string }`
  - Returns: `Promise<{ success: boolean, error?: string }>`
  - Automatically stores token in localStorage and updates state

- **`register(userData)`**: Register new user
  - Parameters: `{ name: string, email: string, password: string }`
  - Returns: `Promise<{ success: boolean, error?: string }>`
  - Automatically stores token in localStorage and updates state

- **`logout()`**: Logout user
  - Clears token from localStorage and resets auth state
  - Calls logout API if token exists

- **`updateUser(userData)`**: Update user data in context
  - Parameters: `object` - User data to merge with existing user

- **`checkAuthStatus()`**: Manually check authentication status
  - Verifies token and updates state

## Examples

### Login Example

```jsx
import { useState } from 'react'
import { useAuth } from '../context/AuthContext'

function LoginForm() {
  const { login } = useAuth()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  const handleSubmit = async (e) => {
    e.preventDefault()
    const result = await login({ email, password })
    
    if (!result.success) {
      setError(result.error)
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      <input
        type="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />
      {error && <p>{error}</p>}
      <button type="submit">Login</button>
    </form>
  )
}
```

### Logout Example

```jsx
import { useAuth } from '../context/AuthContext'

function Header() {
  const { user, logout } = useAuth()

  return (
    <header>
      <p>Welcome, {user?.name}</p>
      <button onClick={logout}>Logout</button>
    </header>
  )
}
```

### Protected Content Example

```jsx
import { useAuth } from '../context/AuthContext'

function Dashboard() {
  const { isAuthenticated, loading, user } = useAuth()

  if (loading) {
    return <div>Loading...</div>
  }

  if (!isAuthenticated) {
    return <div>Please log in</div>
  }

  return <div>Welcome to Dashboard, {user?.name}!</div>
}
```

## How It Works

1. **On Mount**: Checks localStorage for token and verifies it with the API
2. **Login/Register**: Stores token in localStorage and updates state
3. **Logout**: Removes token from localStorage and resets state
4. **Storage Listener**: Listens for storage changes (e.g., logout in another tab)
5. **Token Verification**: Automatically verifies token validity on mount

## localStorage Sync

The AuthContext automatically syncs with localStorage:

- **Token Storage**: Token is stored in `localStorage.getItem('token')`
- **Auto-sync**: State updates when token is added/removed
- **Multi-tab**: Changes in one tab reflect in other tabs via storage events

## Error Handling

All methods return a result object:

```jsx
const result = await login(credentials)

if (result.success) {
  // Login successful
} else {
  // Handle error
  console.error(result.error)
}
```

## Best Practices

1. **Always use `useAuth()` hook**: Don't access localStorage directly
2. **Check loading state**: Show loading indicator while checking auth
3. **Handle errors**: Always check `result.success` after login/register
4. **Use `isAuthenticated`**: Check authentication status before showing protected content
5. **Update user data**: Use `updateUser()` when user profile is updated

