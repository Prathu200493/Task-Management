import { useState, useEffect } from 'react'
import { taskService } from '../../services'
import { getErrorMessage } from '../../utils'
import Button from '../common/Button'
import ErrorMessage from '../common/ErrorMessage'
import SuccessMessage from '../common/SuccessMessage'

function TaskForm({ onSuccess, taskToEdit, onCancel, onError }) {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
  })
  const [errors, setErrors] = useState({})
  const [apiError, setApiError] = useState('')
  const [successMessage, setSuccessMessage] = useState('')
  const [isLoading, setIsLoading] = useState(false)

  const isEditMode = !!taskToEdit

  // Prefill form when editing
  useEffect(() => {
    if (taskToEdit) {
      setFormData({
        title: taskToEdit.title || '',
        description: taskToEdit.description || '',
      })
    } else {
      // Reset form when switching to create mode
      setFormData({
        title: '',
        description: '',
      })
    }
    // Clear messages when switching modes
    setApiError('')
    setSuccessMessage('')
    setErrors({})
  }, [taskToEdit])

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
    // Clear error for this field when user starts typing
    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: '',
      }))
    }
    // Clear API error when user starts typing
    if (apiError) {
      setApiError('')
    }
    // Clear success message when user starts typing
    if (successMessage) {
      setSuccessMessage('')
    }
  }

  const validateForm = () => {
    const newErrors = {}

    // Title validation
    if (!formData.title.trim()) {
      newErrors.title = 'Title is required'
    } else if (formData.title.trim().length < 3) {
      newErrors.title = 'Title must be at least 3 characters'
    } else if (formData.title.trim().length > 100) {
      newErrors.title = 'Title must be less than 100 characters'
    }

    // Description validation (optional but if provided, validate length)
    if (formData.description && formData.description.length > 500) {
      newErrors.description = 'Description must be less than 500 characters'
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setApiError('')
    setSuccessMessage('')

    // Client-side validation
    if (!validateForm()) {
      return
    }

    setIsLoading(true)

    try {
      if (isEditMode) {
        // Optimistic update - update UI immediately before API call
        const optimisticTask = {
          ...taskToEdit,
          title: formData.title.trim(),
          description: formData.description.trim() || undefined,
        }
        
        // Update UI immediately (optimistic)
        if (onSuccess) {
          onSuccess(optimisticTask, isEditMode)
        }

        // Update existing task via API
        const response = await taskService.updateTask(taskToEdit.id || taskToEdit._id, {
          title: formData.title.trim(),
          description: formData.description.trim() || undefined,
        })

        // Show success message
        setSuccessMessage('Task updated successfully!')

        // Update with actual response data (in case server added/modified fields)
        if (onSuccess) {
          const updatedTask = response.data?.task || response.data || optimisticTask
          onSuccess(updatedTask, isEditMode)
        }

        // Clear edit mode after successful update
        if (onCancel) {
          setTimeout(() => {
            onCancel()
          }, 1000)
        }
      } else {
        // Create new task
        const response = await taskService.createTask({
          title: formData.title.trim(),
          description: formData.description.trim() || undefined,
        })

        // Show success message
        setSuccessMessage('Task created successfully!')

        // Reset form
        setFormData({
          title: '',
          description: '',
        })

        // Refresh task list after a short delay
        if (onSuccess) {
          setTimeout(() => {
            onSuccess(null, isEditMode)
          }, 500)
        }
      }
    } catch (error) {
      // Revert optimistic update on error
      if (isEditMode && onError) {
        onError()
      }

      // Use error handler utility for user-friendly messages
      const defaultMessage = isEditMode
        ? 'Failed to update task. Please try again.'
        : 'Failed to create task. Please try again.'
      setApiError(getErrorMessage(error, defaultMessage))
    } finally {
      setIsLoading(false)
    }
  }

  const handleCancel = () => {
    if (onCancel) {
      onCancel()
    }
    // Reset form
    setFormData({
      title: '',
      description: '',
    })
    setErrors({})
    setApiError('')
    setSuccessMessage('')
  }

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <h2 className="text-xl font-semibold text-gray-900 mb-4">
        {isEditMode ? 'Edit Task' : 'Add New Task'}
      </h2>

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Success Message */}
        <SuccessMessage
          message={successMessage}
          onDismiss={() => setSuccessMessage('')}
        />

        {/* API Error Message */}
        <ErrorMessage
          message={apiError}
          onDismiss={() => setApiError('')}
        />

        {/* Title Field */}
        <div>
          <label
            htmlFor="title"
            className="block text-sm font-medium text-gray-700 mb-2"
          >
            Title <span className="text-red-500">*</span>
          </label>
          <input
            id="title"
            name="title"
            type="text"
            value={formData.title}
            onChange={handleChange}
            className={`appearance-none relative block w-full px-3 py-2 border ${
              errors.title
                ? 'border-red-300 focus:ring-red-500 focus:border-red-500'
                : 'border-gray-300 focus:ring-blue-500 focus:border-blue-500'
            } placeholder-gray-500 text-gray-900 rounded-lg focus:outline-none focus:ring-1 sm:text-sm transition`}
            placeholder="Enter task title"
            disabled={isLoading}
            readOnly={isLoading}
            maxLength={100}
          />
          {errors.title && (
            <p className="mt-1 text-sm text-red-600">{errors.title}</p>
          )}
          <p className="mt-1 text-xs text-gray-500">
            {formData.title.length}/100 characters
          </p>
        </div>

        {/* Description Field */}
        <div>
          <label
            htmlFor="description"
            className="block text-sm font-medium text-gray-700 mb-2"
          >
            Description
          </label>
          <textarea
            id="description"
            name="description"
            rows={4}
            value={formData.description}
            onChange={handleChange}
            className={`appearance-none relative block w-full px-3 py-2 border ${
              errors.description
                ? 'border-red-300 focus:ring-red-500 focus:border-red-500'
                : 'border-gray-300 focus:ring-blue-500 focus:border-blue-500'
            } placeholder-gray-500 text-gray-900 rounded-lg focus:outline-none focus:ring-1 sm:text-sm transition resize-none`}
            placeholder="Enter task description (optional)"
            disabled={isLoading}
            readOnly={isLoading}
            maxLength={500}
          />
          {errors.description && (
            <p className="mt-1 text-sm text-red-600">{errors.description}</p>
          )}
          <p className="mt-1 text-xs text-gray-500">
            {formData.description.length}/500 characters
          </p>
        </div>

        {/* Submit and Cancel Buttons */}
        <div className="flex justify-end space-x-3">
          {isEditMode && (
            <Button
              type="button"
              variant="secondary"
              onClick={handleCancel}
              disabled={isLoading}
            >
              Cancel
            </Button>
          )}
          <Button
            type="submit"
            variant="primary"
            className="min-w-[120px]"
            disabled={isLoading}
            loading={isLoading}
          >
            {isEditMode ? 'Update Task' : 'Create Task'}
          </Button>
        </div>
      </form>
    </div>
  )
}

export default TaskForm

