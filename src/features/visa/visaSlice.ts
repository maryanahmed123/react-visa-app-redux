import { createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";
interface VisaForm {
  name: string;
  passportNumber: string;
  nationality: string;
  purpose: string;
}

interface VisaState {
  applicant: VisaForm;
  submitted: boolean;
}

const initialState: VisaState = {
  applicant: {
    name: "",
    passportNumber: "",
    nationality: "",
    purpose: "",
  },
  submitted: false,
};

const visaSlice = createSlice({
  name: "visa",
  initialState,
  reducers: {
    updateField: (
      state,
      action: PayloadAction<{ field: keyof VisaForm; value: string }>
    ) => {
      state.applicant[action.payload.field] = action.payload.value;
    },
    submitApplication: (state) => {
      state.submitted = true;
    },
    resetForm: () => initialState,
  },
});

export const { updateField, submitApplication, resetForm } = visaSlice.actions;
export default visaSlice.reducer;
export type { VisaForm };