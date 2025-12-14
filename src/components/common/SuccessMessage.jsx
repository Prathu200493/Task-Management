/**
 * Reusable success message component
 * Displays success messages with dismiss option
 */
function SuccessMessage({ message, onDismiss, className = '' }) {
  if (!message) return null

  return (
    <div
      className={`bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded-lg ${className}`}
    >
      <div className="flex items-start justify-between">
        <div className="flex items-start">
          <svg
            className="h-5 w-5 text-green-400 mr-2 mt-0.5 flex-shrink-0"
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path>
          </svg>
          <div className="flex-1">
            <p className="font-medium">Success</p>
            <p className="text-sm mt-1">{message}</p>
          </div>
        </div>
        {onDismiss && (
          <button
            onClick={onDismiss}
            className="ml-4 text-green-400 hover:text-green-600 transition-colors"
            aria-label="Dismiss message"
          >
            <svg
              className="h-5 w-5"
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path d="M6 18L18 6M6 6l12 12"></path>
            </svg>
          </button>
        )}
      </div>
    </div>
  )
}

export default SuccessMessage

