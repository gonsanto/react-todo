import './TodoList.css';

import type { Todo } from '../../types';
import { TodoItem } from '../TodoItem/TodoItem';

import { constants } from '../../constants';
const { noTaskText, noTaskClassName, todoListClassName } = constants;

type Props = {
  todos: Todo[] | null;
  onDelete: (formData: FormData) => Promise<void>
  onToggle: (id: number, done: boolean) => Promise<void>  
  onUpdate: (formData: FormData) => Promise<void>

  editingId: number | null;
  setEditingId: (id: number | null) => void
  hasInvalidEdit: boolean;
  setHasInvalidEdit: (valid: boolean) => void

  updateError: string | null;
  setUpdateError: (error: string | null) => void
};

const TodoList = ({
  todos,
  onDelete,
  onToggle,
  onUpdate,
  editingId,
  setEditingId,
  hasInvalidEdit,
  setHasInvalidEdit,
  updateError,
  setUpdateError
}: Props) => {
  if (todos === null) {
    return <p className={noTaskClassName}>{noTaskText}</p>;
  }

  if (todos.length < 1) {
    return <p className={noTaskClassName}>{noTaskText}</p>;
  }

  return (
    <ul className={todoListClassName}>
      {todos.map((t) => (
        <TodoItem
          key={t.id}
          todo={t}
          onDelete={onDelete}
          onToggle={onToggle}
          onUpdate={onUpdate}
          editingId={editingId}
          setEditingId={setEditingId}
          hasInvalidEdit={hasInvalidEdit}
          setHasInvalidEdit={setHasInvalidEdit}
          updateError={updateError}
          setUpdateError={setUpdateError}

        />
      ))}
    </ul>
  );
};

export default TodoList;
