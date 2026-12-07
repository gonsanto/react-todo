import './Interface.css';
import type { Todo } from '../../types';

import { useState } from 'react';

import AddTodoForm from '../AddTodoForm/AddTodoForm';
import TodoList from '../TodoList/TodoList';

import { constants } from '../../constants';
import { deleteTodo } from '../../todoApi';
import { getString } from '../../formData';
const { todoInterfaceClassName, dividerClassName, failedTo, errorMessage } = constants;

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

  return (
    <section>
      <h1>React Todo</h1>
      <div>
        <div className={todoInterfaceClassName}>
          <AddTodoForm setTodos={setTodos} deleteError={deleteError} />
          <hr className={dividerClassName} />
          <TodoList todos={todos} onDelete={onDelete} />
        </div>
      </div>
    </section>
  );
};

export default Interface;
