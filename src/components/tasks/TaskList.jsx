import { useState, useEffect, useImperativeHandle, forwardRef, useMemo } from 'react'
import { taskService } from '../../services'
import { getErrorMessage } from '../../utils'
import LoadingSpinner from '../common/LoadingSpinner'
import ConfirmDialog from '../common/ConfirmDialog'
import ErrorMessage from '../common/ErrorMessage'
import Button from '../common/Button'
import useDebounce from '../../hooks/useDebounce'

const TaskList = forwardRef(function TaskList({ onEditTask }, ref) {
  const [tasks, setTasks] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [taskToDelete, setTaskToDelete] = useState(null)
  const [deletingTaskId, setDeletingTaskId] = useState(null)
  const [searchQuery, setSearchQuery] = useState('')
  const [statusFilter, setStatusFilter] = useState('all') // 'all', 'completed', 'pending'

  // Debounce search query for better performance
  const debouncedSearchQuery = useDebounce(searchQuery, 300)

  const fetchTasks = async () => {
    try {
      setLoading(true)
      setError(null)

      const response = await taskService.getAllTasks()
      const tasksData = response.data?.tasks || response.data || []

      setTasks(Array.isArray(tasksData) ? tasksData : [])
    } catch (err) {
      setError(getErrorMessage(err, 'Failed to load tasks. Please try again.'))
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchTasks()
  }, [])

  // Optimistic update function
  const updateTaskOptimistically = (updatedTask) => {
    setTasks((prevTasks) =>
      prevTasks.map((task) => {
        const taskId = task.id || task._id
        const updatedTaskId = updatedTask.id || updatedTask._id
        return taskId === updatedTaskId ? { ...task, ...updatedTask } : task
      })
    )
  }

  // Delete task function
  const handleDeleteTask = async (taskId) => {
    try {
      setDeletingTaskId(taskId)

      // Optimistically remove task from UI
      setTasks((prevTasks) =>
        prevTasks.filter((task) => {
          const id = task.id || task._id
          return id !== taskId
        })
      )

      // Call delete API
      await taskService.deleteTask(taskId)

      // Task already removed optimistically, no need to do anything else
    } catch (err) {
      // Revert optimistic update on error - refresh from server
      fetchTasks()

      // Show error message
      setError(getErrorMessage(err, 'Failed to delete task. Please try again.'))
    } finally {
      setDeletingTaskId(null)
      setTaskToDelete(null)
    }
  }

  const handleDeleteClick = (task) => {
    setTaskToDelete(task)
  }

  const handleConfirmDelete = () => {
    if (taskToDelete) {
      const taskId = taskToDelete.id || taskToDelete._id
      handleDeleteTask(taskId)
    }
  }

  const handleCancelDelete = () => {
    setTaskToDelete(null)
  }

  // Efficient frontend filtering using useMemo
  const filteredTasks = useMemo(() => {
    return tasks.filter((task) => {
      // Search filter - match title (case-insensitive)
      const matchesSearch =
        !debouncedSearchQuery ||
        (task.title &&
          task.title.toLowerCase().includes(debouncedSearchQuery.toLowerCase()))

      // Status filter
      const matchesStatus =
        statusFilter === 'all' ||
        (statusFilter === 'completed' && task.status === 'completed') ||
        (statusFilter === 'pending' &&
          (task.status === 'pending' || !task.status || task.status === 'in-progress'))

      return matchesSearch && matchesStatus
    })
  }, [tasks, debouncedSearchQuery, statusFilter])

  // Expose refresh and update functions via ref
  useImperativeHandle(ref, () => ({
    refresh: fetchTasks,
    updateTask: updateTaskOptimistically,
  }))

  // Loading state
  if (loading) {
    return (
      <div className="bg-white rounded-lg shadow-md p-6">
        <div className="flex justify-center items-center py-12">
          <LoadingSpinner size="lg" />
        </div>
      </div>
    )
  }

  // Error state
  if (error) {
    return (
      <div className="bg-white rounded-lg shadow-md p-6">
        <ErrorMessage
          message={error}
          onDismiss={() => setError(null)}
        />
        <div className="mt-4">
          <Button
            variant="primary"
            onClick={fetchTasks}
            className="w-full sm:w-auto"
          >
            Retry
          </Button>
        </div>
      </div>
    )
  }

  // Empty state (no tasks at all)
  if (tasks.length === 0) {
    return (
      <div className="bg-white rounded-lg shadow-md p-6">
        <div className="text-center py-12">
          <div className="text-gray-400 text-6xl mb-4">📋</div>
          <h3 className="text-lg font-medium text-gray-900 mb-2">
            No tasks found
          </h3>
          <p className="text-gray-500">
            Get started by creating your first task.
          </p>
        </div>
      </div>
    )
  }

  // No results after filtering
  if (filteredTasks.length === 0 && (debouncedSearchQuery || statusFilter !== 'all')) {
    return (
      <>
        {/* Search and Filter Controls */}
        <div className="bg-white rounded-lg shadow-md p-4 mb-4">
          <div className="flex flex-col md:flex-row gap-4">
            {/* Search Input */}
            <div className="flex-1">
              <input
                type="text"
                placeholder="Search tasks by title..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition"
              />
            </div>

            {/* Status Filter */}
            <div className="md:w-48">
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition"
              >
                <option value="all">All Status</option>
                <option value="completed">Completed</option>
                <option value="pending">Pending</option>
              </select>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="text-center py-12">
            <div className="text-gray-400 text-6xl mb-4">🔍</div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">
              No tasks match your filters
            </h3>
            <p className="text-gray-500">
              Try adjusting your search or filter criteria.
            </p>
          </div>
        </div>
      </>
    )
  }

  // Task list/table
  return (
    <>
      {/* Delete Confirmation Dialog */}
      <ConfirmDialog
        isOpen={!!taskToDelete}
        onClose={handleCancelDelete}
        onConfirm={handleConfirmDelete}
        title="Delete Task"
        message={`Are you sure you want to delete "${taskToDelete?.title || 'this task'}"? This action cannot be undone.`}
        confirmText="Delete"
        cancelText="Cancel"
        variant="danger"
      />

      {/* Search and Filter Controls */}
      <div className="bg-white rounded-lg shadow-md p-4 mb-4">
        <div className="flex flex-col md:flex-row gap-4">
          {/* Search Input */}
          <div className="flex-1">
            <div className="relative">
              <input
                type="text"
                placeholder="Search tasks by title..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full px-4 py-2 pl-10 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition"
              />
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <svg
                  className="h-5 w-5 text-gray-400"
                  fill="none"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path>
                </svg>
              </div>
            </div>
          </div>

          {/* Status Filter */}
          <div className="md:w-48">
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition bg-white"
            >
              <option value="all">All Status</option>
              <option value="completed">Completed</option>
              <option value="pending">Pending</option>
            </select>
          </div>
        </div>

        {/* Results count */}
        {(debouncedSearchQuery || statusFilter !== 'all') && (
          <div className="mt-3 text-sm text-gray-600">
            Showing {filteredTasks.length} of {tasks.length} tasks
          </div>
        )}
      </div>

      <div className="bg-white rounded-lg shadow-md overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Title
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Status
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Priority
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Due Date
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Created
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filteredTasks.map((task) => {
                const taskId = task.id || task._id
                const isDeleting = deletingTaskId === taskId

                return (
                  <tr
                    key={taskId}
                    className={`hover:bg-gray-50 ${
                      isDeleting ? 'opacity-50' : ''
                    }`}
                  >
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm font-medium text-gray-900">
                        {task.title || 'Untitled Task'}
                      </div>
                      {task.description && (
                        <div className="text-sm text-gray-500 truncate max-w-xs">
                          {task.description}
                        </div>
                      )}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span
                        className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                          task.status === 'completed'
                            ? 'bg-green-100 text-green-800'
                            : task.status === 'in-progress'
                            ? 'bg-blue-100 text-blue-800'
                            : 'bg-yellow-100 text-yellow-800'
                        }`}
                      >
                        {task.status
                          ? task.status.charAt(0).toUpperCase() +
                            task.status.slice(1)
                          : 'Pending'}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span
                        className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                          task.priority === 'high'
                            ? 'bg-red-100 text-red-800'
                            : task.priority === 'medium'
                            ? 'bg-orange-100 text-orange-800'
                            : 'bg-gray-100 text-gray-800'
                        }`}
                      >
                        {task.priority
                          ? task.priority.charAt(0).toUpperCase() +
                            task.priority.slice(1)
                          : 'Low'}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {task.dueDate
                        ? new Date(task.dueDate).toLocaleDateString()
                        : 'No due date'}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {task.createdAt
                        ? new Date(task.createdAt).toLocaleDateString()
                        : 'N/A'}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                      <div className="flex items-center space-x-3">
                        <button
                          onClick={() => onEditTask && onEditTask(task)}
                          className="text-blue-600 hover:text-blue-900 transition-colors"
                          disabled={isDeleting}
                        >
                          Edit
                        </button>
                        <button
                          onClick={() => handleDeleteClick(task)}
                          className="text-red-600 hover:text-red-900 transition-colors"
                          disabled={isDeleting}
                        >
                          {isDeleting ? 'Deleting...' : 'Delete'}
                        </button>
                      </div>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </div>
    </>
  )
})

export default TaskList

