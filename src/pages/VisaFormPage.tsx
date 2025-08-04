import React from "react";
import { useDispatch, useSelector } from "react-redux";
import type { RootState } from "../app/store";
import type { VisaForm } from "../features/visa/visaSlice";
import { updateField } from "../features/visa/visaSlice";

import { useNavigate } from "react-router-dom";

export default function VisaFormPage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const applicant = useSelector((state: RootState) => state.visa.applicant);

  // This handler has no 'any'
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    // Cast the input's name as a key of VisaForm (strict typing)
    const field = e.target.name as keyof VisaForm;
    const value = e.target.value;
    dispatch(updateField({ field, value }));
  };

  return (
    <div className="max-w-md mx-auto p-6">
      <h2 className="text-xl font-bold mb-4">Visa Application Form</h2>

      <input
        name="name"
        value={applicant.name}
        onChange={handleChange}
        placeholder="Full Name"
        className="w-full mb-3 p-2 border rounded"
      />

      <input
        name="passportNumber"
        value={applicant.passportNumber}
        onChange={handleChange}
        placeholder="Passport Number"
        className="w-full mb-3 p-2 border rounded"
      />

      <input
        name="nationality"
        value={applicant.nationality}
        onChange={handleChange}
        placeholder="Nationality"
        className="w-full mb-3 p-2 border rounded"
      />

      <input
        name="purpose"
        value={applicant.purpose}
        onChange={handleChange}
        placeholder="Purpose of Visit"
        className="w-full mb-3 p-2 border rounded"
      />

      <button
        onClick={() => navigate("/review")}
        className="bg-blue-500 text-white px-4 py-2 rounded"
      >
        Review
      </button>
    </div>
  );
}
