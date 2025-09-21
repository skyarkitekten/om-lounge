export default function Pricing() {
  return (
    <main className="max-w-3xl mx-auto px-4 py-16">
      <h1 className="text-4xl font-bold text-gray-900 mb-4">Pricing</h1>
      <p className="text-lg text-gray-600 mb-8">
        Choose a plan that fits your needs.
      </p>
      <div className="grid gap-6 md:grid-cols-3">
        {[
          {
            name: "Starter",
            price: "$0",
            desc: "Great for trying things out.",
          },
          { name: "Pro", price: "$19", desc: "For growing projects." },
          { name: "Enterprise", price: "Custom", desc: "Tailored solutions." },
        ].map((tier) => (
          <div
            key={tier.name}
            className="bg-white rounded-lg shadow-sm border border-gray-100 p-5 flex flex-col"
          >
            <h2 className="text-xl font-semibold text-gray-800">{tier.name}</h2>
            <p className="text-3xl font-bold text-blue-600 mt-2">
              {tier.price}
            </p>
            <p className="text-gray-600 text-sm mt-2 flex-1">{tier.desc}</p>
            <button className="mt-4 inline-flex justify-center items-center rounded-md bg-blue-600 text-white px-4 py-2 text-sm font-medium hover:bg-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:ring-offset-2">
              Select
            </button>
          </div>
        ))}
      </div>
    </main>
  );
}
