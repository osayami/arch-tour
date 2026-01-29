export default function Footer() {
  return (
    <footer className="mt-16 border-t">
      <div className="max-w-4xl mx-auto p-6 text-sm text-gray-600 flex flex-col gap-4">
        {/* Project info */}
        <div>
          <p className="font-semibold text-gray-800">Architectural Tour</p>
          <p>
            A monthly magazine documenting architecture and monuments in Sudan.
          </p>
        </div>

        {/* Links */}
        <div className="flex flex-wrap gap-4">
          <a
            href="https://instagram.com/archit_tour"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:underline"
          >
            Instagram
          </a>

          <a
            href="https://www.facebook.com/7wama/"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:underline"
          >
            Facebook
          </a>

          <a
            href="mailto:architecturetour@gmail.com"
            className="hover:underline"
          >
            Contact
          </a>
        </div>

        {/* Credits */}
        <div className="text-xs text-gray-500">
          <p>
            © {new Date().getFullYear()} Architectural Tour. Published
            independently.
          </p>
          <p>Built with open-source tools. Hosted on GitHub Pages.</p>
        </div>
      </div>
    </footer>
  );
}
