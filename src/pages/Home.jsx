function Home() {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">
          Welcome to Task Management
        </h1>
        <p className="text-lg text-gray-600 mb-6">
          Your React application is set up and ready to go!
        </p>
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-2xl font-semibold text-gray-800 mb-4">
            Setup Complete ✓
          </h2>
          <ul className="space-y-2 text-gray-700">
            <li className="flex items-center">
              <span className="text-green-500 mr-2">✓</span>
              React with Vite
            </li>
            <li className="flex items-center">
              <span className="text-green-500 mr-2">✓</span>
              React Router DOM
            </li>
            <li className="flex items-center">
              <span className="text-green-500 mr-2">✓</span>
              Axios
            </li>
            <li className="flex items-center">
              <span className="text-green-500 mr-2">✓</span>
              Tailwind CSS
            </li>
          </ul>
        </div>
      </div>
    </div>
  )
}

export default Home

