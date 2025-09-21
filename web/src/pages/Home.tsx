export default function Home() {
  return (
    <main id="main-content" className="min-h-[60vh] py-16">
      <div className="max-w-3xl mx-auto px-4 text-center">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">
          Welcome to Om Lounge
        </h1>
        <p className="text-lg text-gray-600 mb-8">
          A lightweight React + Vite + Tailwind starter now with navigation.
        </p>
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-xl font-semibold text-gray-800 mb-3">
            Included Features
          </h2>
          <ul className="text-left text-gray-600 space-y-2 list-disc list-inside">
            <li>React 19</li>
            <li>TypeScript</li>
            <li>Tailwind CSS</li>
            <li>ESLint</li>
            <li>Vite</li>
            <li>Client-side Routing</li>
          </ul>
        </div>
      </div>
    </main>
  );
}
