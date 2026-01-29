import { Link } from "react-router-dom";

export default function Home() {
  return (
    <main className="max-w-4xl mx-auto p-6 space-y-6">
      <h1 className="text-3xl font-bold">Architectural Tour</h1>

      <p className="text-gray-600">
        A monthly magazine documenting architecture, monuments, and urban
        history in Sudan.
      </p>

      <div className="flex gap-4">
        <Link to="/downloads" className="px-4 py-2 bg-black text-white rounded">
          Download Magazine
        </Link>
      </div>
    </main>
  );
}
