export type ContactFormState = {
  status: "idle" | "success" | "error";
  message: string;
  fieldErrors?: Partial<Record<string, string>>;
};

export const initialContactFormState: ContactFormState = { status: "idle", message: "" };
