# API Service Documentation

This document explains how to use the centralized Axios API service.

## Overview

The API service provides a centralized way to make HTTP requests with:
- Automatic JWT token attachment from localStorage
- Global error handling
- Base URL configuration
- Reusable API methods

## Configuration

### Base URL

The base URL is configured in `src/lib/axios.js` and can be set via environment variable:

```env
VITE_API_BASE_URL=http://localhost:3000/api
```

If not set, it defaults to `http://localhost:3000/api`.

## Features

### 1. Automatic JWT Token Attachment

The request interceptor automatically attaches the JWT token from `localStorage` to all requests:

```javascript
// Token is automatically added to headers
Authorization: Bearer <token>
```

### 2. Global Error Handling

The response interceptor handles common HTTP errors globally:

- **401 Unauthorized**: Clears token and redirects to login
- **403 Forbidden**: Logs access denied error
- **404 Not Found**: Logs resource not found error
- **422 Validation Error**: Logs validation error
- **500 Server Error**: Logs server error
- **Network Errors**: Handles connection issues

## Usage

### Import API Methods

```javascript
import { get, post, put, patch, del } from '../services'
// or
import { get, post, put, patch, del } from '../services/api'
```

### Using Reusable API Methods

#### GET Request

```javascript
import { get } from '../services'

// Simple GET
const response = await get('/users/profile')

// GET with query parameters
const response = await get('/users', {
  params: { page: 1, limit: 10 }
})

// GET with custom config
const response = await get('/users', {
  headers: { 'Custom-Header': 'value' }
})
```

#### POST Request

```javascript
import { post } from '../services'

// POST with data
const response = await post('/auth/login', {
  email: 'user@example.com',
  password: 'password123'
})

// POST with custom config
const response = await post('/users', userData, {
  headers: { 'Content-Type': 'multipart/form-data' }
})
```

#### PUT Request

```javascript
import { put } from '../services'

const response = await put('/users/profile', {
  name: 'John Doe',
  email: 'john@example.com'
})
```

#### PATCH Request

```javascript
import { patch } from '../services'

const response = await patch('/users/123', {
  name: 'Jane Doe'
})
```

#### DELETE Request

```javascript
import { del } from '../services'

const response = await del('/users/123')
```

### Using Service Files

Create service files for specific domains:

```javascript
// src/services/taskService.js
import { get, post, put, del } from './api'

export const taskService = {
  async getAllTasks() {
    return get('/tasks')
  },

  async getTaskById(id) {
    return get(`/tasks/${id}`)
  },

  async createTask(taskData) {
    return post('/tasks', taskData)
  },

  async updateTask(id, taskData) {
    return put(`/tasks/${id}`, taskData)
  },

  async deleteTask(id) {
    return del(`/tasks/${id}`)
  },
}
```

### Using in Components

```javascript
import { useState, useEffect } from 'react'
import { taskService } from '../services'

function TaskList() {
  const [tasks, setTasks] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const fetchTasks = async () => {
      try {
        const response = await taskService.getAllTasks()
        setTasks(response.data)
      } catch (err) {
        setError(err.response?.data?.message || 'Failed to fetch tasks')
      } finally {
        setLoading(false)
      }
    }

    fetchTasks()
  }, [])

  // ... rest of component
}
```

### Error Handling

Errors are handled globally, but you can also handle them in your components:

```javascript
try {
  const response = await post('/api/endpoint', data)
  // Handle success
} catch (error) {
  // Error is already logged globally
  // Handle specific error cases
  if (error.response?.status === 401) {
    // User is unauthorized (already handled by interceptor)
  } else if (error.response?.status === 422) {
    // Validation errors
    const errors = error.response.data.errors
    // Display validation errors to user
  } else {
    // Other errors
    console.error('Request failed:', error.message)
  }
}
```

### Advanced Usage

For advanced use cases, you can use the `apiClient` directly:

```javascript
import { apiClient } from '../services'

// Custom request
const response = await apiClient.request({
  method: 'POST',
  url: '/custom-endpoint',
  data: { custom: 'data' },
  headers: { 'Custom-Header': 'value' }
})
```

## Best Practices

1. **Use Service Files**: Create service files for each domain (auth, users, tasks, etc.)
2. **Handle Errors Locally**: While errors are handled globally, handle specific cases in your components
3. **Use TypeScript**: Consider using TypeScript for better type safety
4. **Environment Variables**: Use environment variables for different API URLs (dev, staging, production)

## Example Service Structure

```
src/services/
├── api.js           # Reusable API methods
├── authService.js   # Authentication endpoints
├── userService.js   # User endpoints
├── taskService.js   # Task endpoints
└── index.js         # Central exports
```

