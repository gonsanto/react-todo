import "./TodoItem.css";

import type { Todo } from "../../types";

import DeleteButton from "../DeleteButton/DeleteButton";

import { constants } from "../../constants";
const {
  todoItemClassName,

  noDueDateText,
  dueDateClassName,

  todoItemAriaLabel,

} = constants;

type Props = {
  todo: Todo;
  onDelete: (formData: FormData) => Promise<void>
};

const formatDate = (date: string | null) => {
  if (date) {
    return date.split('-').reverse().join('-')
  }
  return null
}

export const TodoItem = ({ todo, onDelete }: Props) => {
  let { id, title, due_date, content } = todo;

  let formatedDate = formatDate(due_date)

  return (
    <li
      aria-label={todoItemAriaLabel}
    >
      <form action={onDelete} className={todoItemClassName}>
        <input type="hidden" name='id' value={id} />
        <div>
          <span>{title}</span>
          {content ? <p>{content}</p> : null}
        </div>
        {due_date ? <p className={dueDateClassName}>{formatedDate}</p> : <p>{noDueDateText}</p>}
        <DeleteButton />
      </form>
    </li>
  );
};