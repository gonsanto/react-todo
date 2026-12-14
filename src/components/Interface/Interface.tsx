import './Interface.css';
import type { Todo } from '../../types';

import { useState } from 'react';

import AddTodoForm from '../AddTodoForm/AddTodoForm';
import TodoList from '../TodoList/TodoList';

import { constants } from '../../constants';
import { deleteTodo, updateTodo } from '../../todoApi';
import { getNumber, getString, getStringOrNull } from '../../formData';
const {
  todoInterfaceClassName, dividerClassName, failedTo, errorMessage,
  titleValueName, dueDateValueName, contentValueName
} = constants;

type Props = {
  initialTodos: Todo[];
};

const Interface = ({ initialTodos }: Props) => {
  const [todos, setTodos] = useState<Todo[]>(initialTodos);
  const [deleteError, setDeleteError] = useState<string | null>(null)

  const [updateError, setUpdateError] = useState<string | null>(null)

  const [editingId, setEditingId] = useState<number | null>(null);
  const [hasInvalidEdit, setHasInvalidEdit] = useState(false)

  const onDelete = async (formData: FormData) => {
    setDeleteError(null)

    const idString = getString(formData, 'id')
    const id = Number(idString)

    try {
      await deleteTodo(id);
      setTodos(prev => prev.filter((todo) => todo.id !== id));
    } catch (error) {
      console.error(`${failedTo.delete} ${error}`)
      setDeleteError(errorMessage.delete)
    }
  }

  const onToggle = async (id: number, done: boolean) => {
    const updatedDone = !done

    const ok = await updateTodo(id, { done: updatedDone })
    if (ok) { setTodos((prev) => prev.map((t) => (t.id === id ? { ...t, done: updatedDone } : t))); }
  }

  const onUpdate = async (formData: FormData) => {
    const id = getNumber(formData, 'id');

    const updates: Partial<Todo> = {}
    if (formData.has(titleValueName)) { updates.title = getString(formData, titleValueName); }
    if (formData.has(dueDateValueName)) { updates.due_date = getStringOrNull(formData, dueDateValueName); }
    if (formData.has(contentValueName)) { updates.content = getString(formData, contentValueName); }

    try {
      const updatedTodo = await updateTodo(id, updates);
      setTodos((prev) => prev.map((t) => (t.id === id ? { ...t, ...updatedTodo } : t)));
      setEditingId(null)
      setHasInvalidEdit(false)
    } catch (error) {
      console.error(`${failedTo.update} ${error}`);
      setUpdateError(errorMessage.update)
    }
  }

  return (
    <section>
      <h1>React Todo</h1>
      <div>
        <div className={todoInterfaceClassName}>
          {<AddTodoForm setTodos={setTodos} deleteError={deleteError} updateError={updateError} />}

          <hr className={dividerClassName} />
          <TodoList todos={todos}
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
        </div>
      </div>
    </section>
  );
};

export default Interface;
