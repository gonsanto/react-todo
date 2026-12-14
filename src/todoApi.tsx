import type { Todo, TodoCreate } from './types';

import { constants } from './constants';
const { failedTo, fetchUrl, api } = constants;

const jsonApplication = 'application/json';
const preferReturn = 'return=representation'

export const getTodos = () => {
    return fetch(fetchUrl).then((response) => {
      if (!response.ok) throw new Error(failedTo.load + response.status);
      return response.json() as Promise<Todo[]>;
    });
}

export const addTodo = async (newTodo: TodoCreate): Promise<Todo | null> => {
  try {
    const response = await fetch(fetchUrl, {
      method: 'POST',
      headers: {
        'Content-Type': jsonApplication,
        Prefer: preferReturn,
      },
      body: JSON.stringify(newTodo),
    });

    if (!response.ok) {
      throw new Error(`${api.POST} ${response.status}`);
    }

    const rows: Todo[] = await response.json();
    const created = rows[0];

    if (!created) {
      throw new Error(api.emptyArray);
    }

    return created;
  } catch (error) {
    console.error(api.POST, error)
    return null
  }
}

export const updateTodo = async (
  id: number,
  update: Partial<Todo>
) => {
    const response = await fetch(`${fetchUrl}?id=eq.${id}`, {
      method: 'PATCH',
      headers: {
        'Content-Type': jsonApplication,
        Prefer: preferReturn
      },
      body: JSON.stringify(update)
    })
    if (!response.ok) {
      throw new Error(`${api.PATCH} ${response.status}`)
    }
    const rows: Todo[] = await response.json()
    const updatedTodo = rows[0]

    if (!updatedTodo) throw new Error(api.emptyArray)
    return updatedTodo
}

export const deleteTodo = async (id: number) => {
  const response = await fetch(`${fetchUrl}?id=eq.${id}`, {
    method: 'DELETE',
  })
  if (!response.ok) {
    throw new Error(`${api.DELETE} ${response.status}`)
  }
}
