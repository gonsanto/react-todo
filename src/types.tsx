export type TodoFields = {
  title: string;
  due_date: string | null;
  content: string;
};

// Read type: what the API returns
export type Todo = TodoFields & {
  id: number;
};

// Create type: what you send to the API
export type TodoCreate = TodoFields;

export type FormState = {
  error: string | null;
  values: {
    title: string;
    due_date: string;
    content: string;
  };
};

export const emptyFormValues: FormState['values'] = {
  title: '',
  due_date: '',
  content: '',
};
