import './TodoList.css';

import type { Todo } from '../../types';
import { TodoItem } from '../TodoItem/TodoItem';

import { constants } from '../../constants';
const { noTaskText, noTaskClassName, todoListClassName } = constants;

type Props = {
  todos: Todo[] | null;
};

const TodoList = ({ todos }: Props) => {
  if (todos === null) {
    return <p className={noTaskClassName}>{noTaskText}</p>;
  }

  if (todos.length < 1) {
    return <p className={noTaskClassName}>{noTaskText}</p>;
  }

  return (
    <ul className={todoListClassName}>
      {todos.map((t) => (
        <TodoItem key={t.id} todo={t} />
      ))}
    </ul>
  );
};

export default TodoList;
