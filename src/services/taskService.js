import { get, post, put, del } from './api'

export const taskService = {
  /**
   * Get all tasks
   * @param {object} params - Query parameters (optional)
   * @returns {Promise} Response with tasks array
   */
  async getAllTasks(params = {}) {
    return get('/tasks', { params })
  },

  /**
   * Get task by ID
   * @param {string|number} id - Task ID
   * @returns {Promise} Response with task data
   */
  async getTaskById(id) {
    return get(`/tasks/${id}`)
  },

  /**
   * Create a new task
   * @param {object} taskData - Task data
   * @returns {Promise} Response with created task
   */
  async createTask(taskData) {
    return post('/tasks', taskData)
  },

  /**
   * Update a task
   * @param {string|number} id - Task ID
   * @param {object} taskData - Updated task data
   * @returns {Promise} Response with updated task
   */
  async updateTask(id, taskData) {
    return put(`/tasks/${id}`, taskData)
  },

  /**
   * Delete a task
   * @param {string|number} id - Task ID
   * @returns {Promise} Response
   */
  async deleteTask(id) {
    return del(`/tasks/${id}`)
  },
}

