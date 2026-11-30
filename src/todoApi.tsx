import type { Todo, TodoCreate } from './types';

import { constants } from './constants';
const { failedTo, fetchUrl } = constants;

const jsonApplication = 'application/json';

export const getTodos = () => {
    return fetch(fetchUrl).then((response) => {
      if (!response.ok) throw new Error(failedTo.load + response.status);
      return response.json() as Promise<Todo[]>;
    });
}

export async function addTodo(newTodo: TodoCreate): Promise<Todo> {
  const response = await fetch(fetchUrl, {
    method: 'POST',
    headers: {
      'Content-Type': jsonApplication,
      Prefer: 'return=representation',
    },
    body: JSON.stringify(newTodo),
  });

  if (!response.ok) {
    throw new Error(`Create todo failed: HTTP ${response.status}`);
  }

  const rows: Todo[] = await response.json();
  const created = rows[0];

  if (!created) {
    throw new Error('API returned an empty array');
  }

  return created;
}

export const deleteTodo = async (id: number) => {
  const response = await fetch(`${fetchUrl}?id=eq.${id}`, {
    method: 'DELETE',
  })
  if (!response.ok) {
    throw new Error(`Delete todo failed: HTTP ${response.status}`)
  }
}
