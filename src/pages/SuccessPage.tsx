import { Link } from "react-router-dom";

export default function SuccessPage() {
  return (
    <div className="text-center p-10">
      <h1 className="text-2xl font-bold text-green-600 mb-4">
        🎉 Application Submitted!
      </h1>
      <Link to="/" className="text-blue-600 underline">
        Go Home
      </Link>
    </div>
  );
}
