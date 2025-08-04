import { useSelector, useDispatch } from "react-redux";
import type { RootState } from "../app/store";
import { submitApplication } from "../features/visa/visaSlice";
import { useNavigate } from "react-router-dom";

export default function ReviewPage() {
  const applicant = useSelector((state: RootState) => state.visa.applicant);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleSubmit = () => {
    dispatch(submitApplication());
    navigate("/success");
  };

  return (
    <div className="max-w-md mx-auto p-6">
      <h2 className="text-xl font-bold mb-4">Review Application</h2>
      <ul className="mb-4">
        {Object.entries(applicant).map(([key, value]) => (
          <li key={key}>
            <strong>{key}:</strong> {value}
          </li>
        ))}
      </ul>
      <button
        onClick={handleSubmit}
        className="bg-green-600 text-white px-4 py-2 rounded"
      >
        Submit
      </button>
    </div>
  );
}
