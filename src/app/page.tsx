// app/page.tsx

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-gray-100 p-8">
      {/* Heading */}
      <h1 className="text-5xl font-bold text-gray-900 mb-4">
        Life in the City
      </h1>

      {/* Subtext */}
      <p className="text-lg text-gray-700 mb-6 text-center max-w-xl">
        Experience the energy, lights, and endless opportunities of urban life.  
        The city never sleeps, and neither do your dreams.
      </p>

      {/* Picture */}
      <img
        src="/city.jpg"
        alt="City Life"
        className="max-w-3xl w-full rounded-2xl shadow-lg"
      />
    </main>
  );
}
