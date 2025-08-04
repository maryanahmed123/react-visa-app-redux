import { createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";

interface PassportForm {
  name: string;
  passportNumber: string;
  nationality: string;
  expiryDate: string; // <-- New field for passport expiration date
  purpose: string;
}

interface PassportState {
  applicant: PassportForm;
  submitted: boolean;
}

const initialState: PassportState = {
  applicant: {
    name: "",
    passportNumber: "",
    nationality: "",
    expiryDate: "", // initialize expiryDate empty
    purpose: "",
  },
  submitted: false,
};

const passportSlice = createSlice({
  name: "passport",
  initialState,
  reducers: {
    updateField: (
      state,
      action: PayloadAction<{ field: keyof PassportForm; value: string }>
    ) => {
      state.applicant[action.payload.field] = action.payload.value;
    },
    submitApplication: (state) => {
      state.submitted = true;
    },
    resetForm: () => initialState,
  },
});

export const { updateField, submitApplication, resetForm } =
  passportSlice.actions;
export default passportSlice.reducer;
export type { PassportForm };
