import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="text-center mt-20">
      <h1 className="text-5xl font-bold text-gray-800">404</h1>
      <p className="mt-3 text-gray-500">Page not found</p>
      <Link to="/" className="mt-5 inline-block text-cyan-700 hover:underline">
        Back to home
      </Link>
    </div>
  );
}
