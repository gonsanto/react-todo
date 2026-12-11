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

    await updateTodo(id, { done: updatedDone })

    setTodos((prev) =>
      prev.map((t) => (t.id === id ? { ...t, done: updatedDone } : t))
    );
  }

  const onUpdate = async (formData: FormData) => {
    const id = getNumber(formData, 'id');
    const title = getString(formData, titleValueName);
    const due_date = getStringOrNull(formData, dueDateValueName);
    const content = getString(formData, contentValueName);

    try {
      const updatedTodo = await updateTodo(id, { title: title, due_date: due_date, content: content });
      setTodos((prev) => prev.map((t) => (t.id === id ? updatedTodo : t)));
    } catch (error) {
      console.error(`${failedTo.update} ${error}`);
    }
  }

  return (
    <section>
      <h1>React Todo</h1>
      <div>
        <div className={todoInterfaceClassName}>
          {<AddTodoForm setTodos={setTodos} deleteError={deleteError} />}

          <hr className={dividerClassName} />
          <TodoList todos={todos}
            onDelete={onDelete}
            onToggle={onToggle}
            onUpdate={onUpdate} />
        </div>
      </div>
    </section>
  );
};

export default Interface;
