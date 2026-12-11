import "./TodoItem.css";
import type { Todo } from "../../types";
import DeleteButton from "../DeleteButton/DeleteButton";
import { constants } from "../../constants";
import { startTransition, useOptimistic, useState, type KeyboardEvent } from "react";

const {
  todoItemClassName,
  noDueDateText,
  emptyContentPlaceholder,
  errorMessage,
  isEditingClassName,
  today,

  titleValueName,
  dueDateValueName,
  contentValueName,

  titleClassName,
  dueDateClassName,
  contentClassName,
  checkboxClassName,

  titleAriaLabel,
  dueDateAriaLabel,
  contentAriaLabel,
} = constants;

type Props = {
  todo: Todo;
  onToggle: (id: number, done: boolean) => Promise<void>;
  onDelete: (formData: FormData) => Promise<void>;
  onUpdate: (formData: FormData) => Promise<void>;
};

export const TodoItem = ({ todo, onDelete, onToggle, onUpdate }: Props) => {
  const [editingField, setEditingField] = useState<'title' | 'content' | 'due_date' | null>(null);

  const [optimisticIsDone, setOptimisticIsDone] = useOptimistic(
    todo.done,
    (_, newState: boolean) => newState
  );

  const handleToggle = () => {
    startTransition(async () => {
      setOptimisticIsDone(!optimisticIsDone);
      await onToggle(todo.id, todo.done);
    });
  };

  // Save on blur
  const handleSave = (e: React.FocusEvent<HTMLInputElement>) => {
    const currentValue = e.currentTarget.value.trim()
    const currentName = e.currentTarget.name
    
    if (currentValue === '' && currentName === titleValueName) {
      console.error(errorMessage.title)
    } else if (currentValue < today && currentName === dueDateValueName) {
      console.error(errorMessage.dueDate)
    } else {
      console.log(e.target.value)
      e.currentTarget.form?.requestSubmit();
    }
    setEditingField(null)
  };

  const onKeyDown = (e: KeyboardEvent<HTMLInputElement> ) => {
    if (e.key === 'Enter') {
      handleSave(e)
      setEditingField(null)
    }
    e.key === 'Escape' && setEditingField(null)
  }

  const isInputHidden = (inputName: string, inputValue: string | null) => {
    if (editingField === inputName || typeof inputValue !== 'string') return null
    return <input type='hidden' name={inputName} value={inputValue} />
  }

  const hiddenInputs = (
    <>
      <input type="hidden" name="id" value={todo.id} />
      {isInputHidden(titleValueName, todo.title)}
      {isInputHidden(contentValueName, todo.content)}
      {isInputHidden(dueDateValueName, todo.due_date)}
    </>
  );

  return (
    <li className={`${todoItemClassName} ${editingField ? isEditingClassName : ''}`}>
      <input
        type="checkbox"
        className={checkboxClassName}
        checked={optimisticIsDone}
        onChange={handleToggle}
      />

      <div>
        {editingField === titleValueName ? (
          <form action={onUpdate} className={titleClassName} aria-label={titleAriaLabel}>
            {hiddenInputs}
            <input
              name={titleValueName}
              defaultValue={todo.title}
              autoFocus

              onBlur={handleSave}
              onKeyDown={onKeyDown}
            />
          </form>
        ) : (
          <span className={titleClassName} onClick={() => setEditingField('title')} aria-label={titleAriaLabel}>
            {todo.title}
          </span>
        )}
        {editingField === contentValueName ? (
          <form action={onUpdate} className={contentClassName} aria-label={contentAriaLabel}>
            {hiddenInputs}
            <input
              name={contentValueName}
              defaultValue={todo.content}
              placeholder={emptyContentPlaceholder}
              autoFocus

              onBlur={handleSave}
              onKeyDown={onKeyDown}
            />
          </form>
        ) : (
          <p
            onClick={() => setEditingField('content')}
            className={contentClassName}
            aria-label={contentAriaLabel}
          >
            {todo.content || emptyContentPlaceholder}
          </p>
        )}
      </div>
      {editingField === dueDateValueName ? (
        <form action={onUpdate} className={dueDateClassName} aria-label={dueDateAriaLabel}>
          {hiddenInputs}
          <input
            type="date"
            name={dueDateValueName}
            aria-label={dueDateAriaLabel}
            defaultValue={todo.due_date || ''}
            autoFocus

            onBlur={handleSave}
            onKeyDown={onKeyDown}
          />
        </form>
      ) : (
        <p className={dueDateClassName} onClick={() => setEditingField('due_date')} aria-label={dueDateAriaLabel}>
          {todo.due_date ? todo.due_date : noDueDateText}
        </p>
      )}

      <form action={onDelete}>
        <input type="hidden" name="id" value={todo.id} />
        <DeleteButton />
      </form>

    </li>
  );
};