import type { Todo } from './types';

export type SortBy = string;

export function sortTodos(todos: Todo[], sortBy: SortBy): Todo[] {
    const copy = [...todos];

    if (sortBy === 'none') {
        return copy.sort((a, b) =>
            b.id - a.id
        );
    }

    if (sortBy === 'name') {
        return copy.sort((a, b) =>
            a.title.localeCompare(b.title)
        );
    }

    return copy.sort((a, b) => {
        if (!a.due_date && !b.due_date) return 0;
        if (!a.due_date) return 1;
        if (!b.due_date) return -1;
        return a.due_date.localeCompare(b.due_date);
    });
}