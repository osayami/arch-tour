import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="flex justify-between items-center p-4 border-b">
      <Link to="/" className="font-bold text-lg">
        Arch Tour
      </Link>

      <div className="flex gap-4">
        <Link to="/downloads">Downloads</Link>
      </div>
    </nav>
  );
}
