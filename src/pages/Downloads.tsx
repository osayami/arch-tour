import { issues } from "../data/issues";

export default function Downloads() {
  return (
    <main className="max-w-4xl mx-auto p-6 space-y-8">
      <h2 className="text-2xl font-bold">Downloads</h2>

      {issues.map((issue) => (
        <div
          key={issue.id}
          className="border rounded p-4 flex justify-between items-center"
        >
          <div>
            <h3 className="font-semibold">{issue.title}</h3>
            <p className="text-sm text-gray-500">
              Available in Arabic & English
            </p>
          </div>

          <div className="flex gap-2">
            <a
              href={issue.pdf.ar}
              download
              className="px-3 py-1 border rounded"
            >
              العربية
            </a>
            <div></div>
            <a
              href={issue.pdf.en}
              download
              className="px-3 py-1 border rounded"
            >
              English
            </a>
          </div>
        </div>
      ))}
    </main>
  );
}
