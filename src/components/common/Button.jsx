import LoadingSpinner from './LoadingSpinner'

function Button({
  children,
  variant = 'primary',
  className = '',
  disabled,
  loading = false,
  ...props
}) {
  const baseStyles = 'px-4 py-2 rounded-lg font-medium transition flex items-center justify-center'
  const variants = {
    primary: disabled || loading
      ? 'bg-blue-400 text-white cursor-not-allowed'
      : 'bg-blue-600 text-white hover:bg-blue-700',
    secondary: disabled || loading
      ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
      : 'bg-gray-200 text-gray-800 hover:bg-gray-300',
    danger: disabled || loading
      ? 'bg-red-400 text-white cursor-not-allowed'
      : 'bg-red-600 text-white hover:bg-red-700',
  }

  return (
    <button
      className={`${baseStyles} ${variants[variant]} ${className}`}
      disabled={disabled || loading}
      {...props}
    >
      {loading && (
        <span className="mr-2">
          <LoadingSpinner size="sm" />
        </span>
      )}
      {children}
    </button>
  )
}

export default Button

