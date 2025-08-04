import { Link } from "react-router-dom";

export default function HomePage() {
  return (
    <div className="text-center p-10 ">
      <h1 className="text-3xl font-bold mb-4">
        Welcome to the Visa Application Portal
      </h1>
      <Link to="/form" className="bg-blue-600 text-white px-4 py-2 rounded">
        Start Application
      </Link>
      
      <br />

      <Link to="/form_passport" className="bg-blue-600 text-white px-4 py-2 rounded">
       form passport
      </Link>
    </div>
  );
}
