import type { Todo } from './types';

export type FilterBy = string;

export function filterTodos(todos: Todo[], filterBy: FilterBy): Todo[] {
    const copy = [...todos];

    if (filterBy === 'none') {
        return copy.sort((a, b) =>
            b.id - a.id
        );
    }

    if (filterBy === 'undone') {
        return copy.filter((todo) => todo.done == false)
    }

    return copy.filter((todo) => todo.done == true)
}