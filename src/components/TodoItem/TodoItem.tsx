import "./TodoItem.css";

import type { Todo } from "../../types";

import { constants } from "../../constants";
const {
  todoItemClassName,
  noDueDateText,
  dueDateClassName,
  todoItemAriaLabel,
} = constants;

type Props = {
  todo: Todo;
};

const formatDate = (date: string | null) => {
  if (date) { 
    return date.split('-').reverse().join('-')
  }
  return null
}

export const TodoItem = ({ todo }: Props) => {
  let { title, due_date, content } = todo;

  let formatedDate = formatDate(due_date)

  return (
    <li
      className={todoItemClassName}
      aria-label={todoItemAriaLabel}
    >
      <div>
        <span>{title}</span>
        {content ? <p>{content}</p> : null}
      </div>
      {due_date ? <p className={dueDateClassName}>{formatedDate}</p> : <p>{noDueDateText}</p>}
    </li>
  );
};