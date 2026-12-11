export type TodoFields = {
  title: string;
  content: string;
  due_date: string | null;
};

// Read type: what the API returns
export type Todo = TodoFields & {
  id: number;
  done: boolean;
};

// Create type: what you send to the API
export type TodoCreate = TodoFields;

export type FormState = {
  error: string | null;
  values: {
    title: string;
    content: string;
    due_date: string;
  };
};

export const emptyFormValues: FormState['values'] = {
  title: '',
  due_date: '',
  content: '',
};
