import './TodoItem.css';

import type { Todo } from '../../types';

import { constants } from '../../constants';
const {
  todoItemClassName,
  noDueDateText,
  dueDateClassName,
  todoItemAriaLabel,
} = constants;

type Props = {
  todo: Todo;
};

export const TodoItem = ({ todo }: Props) => {
  const { title, due_date, content } = todo;

  return (
    <li className={todoItemClassName} aria-label={todoItemAriaLabel}>
      <div>
        <span>{title}</span>
        {content ? <p>{content}</p> : null}
      </div>
      {due_date ? (
        <p className={dueDateClassName}>{due_date}</p>
      ) : (
        <p>{noDueDateText}</p>
      )}
    </li>
  );
};
