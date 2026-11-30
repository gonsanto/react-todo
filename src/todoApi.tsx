import type { Todo, TodoCreate } from "./types";

const url = "https://api.todos.in.jt-lab.ch/todos";
const jsonApplication = "application/json";

export async function addTodo(newTodo: TodoCreate): Promise<Todo> {
  const response = await fetch(url, {
    method: "POST",
    headers: {
      "Content-Type": jsonApplication,
      Prefer: "return=representation",
    },
    body: JSON.stringify(newTodo),
  });

  if (!response.ok) {
    throw new Error(`Create todo failed: HTTP ${response.status}`);
  }

  const rows = await response.json() as Todo[];
  const created = rows[0];

  if (!created) {
    throw new Error("API returned an empty array");
  }

  return created;
}