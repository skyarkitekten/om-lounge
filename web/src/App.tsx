function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center">
      <div className="max-w-md mx-auto text-center">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">Hello World</h1>
        <p className="text-lg text-gray-600 mb-8">
          Welcome to your new React 19 application with Tailwind CSS!
        </p>
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-xl font-semibold text-gray-800 mb-3">
            🚀 Features Included
          </h2>
          <ul className="text-left text-gray-600 space-y-2">
            <li>✅ React 19.1.1</li>
            <li>✅ TypeScript</li>
            <li>✅ Tailwind CSS</li>
            <li>✅ ESLint Configuration</li>
            <li>✅ Vite for Development</li>
          </ul>
        </div>
      </div>
    </div>
  );
}

export default App;
