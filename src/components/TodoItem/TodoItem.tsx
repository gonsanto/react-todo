import "./TodoItem.css";
import type { Todo } from "../../types";
import DeleteButton from "../DeleteButton/DeleteButton";
import { constants } from "../../constants";
import { startTransition, useOptimistic, useState } from "react";

const {
  emptyContentPlaceholder,
  isEditing,
  inputDivClassName,
  todoItemClassName,

  maxTitleLength,

  titleValueName,
  titleClassName,
  titleAriaLabel,

  noDueDateText,
  dueDateValueName,
  dueDateClassName,
  dueDateAriaLabel,

  contentValueName,
  contentClassName,
  contentAriaLabel,

  checkboxClassName,
  checkboxAriaLabel,

  errorMessage,
  updateErrorMessage,
  failedTo,
} = constants;

type Props = {
  todo: Todo;
  onToggle: (id: number, done: boolean) => Promise<void>;
  onDelete: (formData: FormData) => Promise<void>;
  onUpdate: (formData: FormData) => Promise<void>;
  editingId: number | null;
  setEditingId: (id: number | null) => void;
  hasInvalidEdit: boolean;
  setHasInvalidEdit: (v: boolean) => void

  updateError: string | null;
  setUpdateError: (error: string | null) => void
};

export const TodoItem = ({ todo, onDelete, onToggle, onUpdate, editingId, setEditingId, hasInvalidEdit, setHasInvalidEdit, updateError, setUpdateError }: Props) => {
  const [editingField, setEditingField] = useState<'title' | 'content' | 'due_date' | null>(null);

  const [optimisticIsDone, setOptimisticIsDone] = useOptimistic(
    todo.done,
    (_, newState: boolean) => newState
  );

  useState
  const isThisTodoEditing = editingId === todo.id;
  const today = new Date().toLocaleDateString('en-CA')

  const handleToggle = () => {
    setUpdateError(null)
    startTransition(async () => {
      try {
        setOptimisticIsDone(!optimisticIsDone);
        await onToggle(todo.id, todo.done);
      } catch (error) {
        setOptimisticIsDone(!optimisticIsDone);
        console.error(failedTo.update, error)
        setUpdateError(errorMessage.update)
      }
    });
  };

  const onBlur = (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    handleSave(e.currentTarget)
  }

  const editing = (field: 'title' | 'content' | 'due_date') => {
    if (hasInvalidEdit) return;

    setEditingId(todo.id)
    setEditingField(field)
  }

  const stopEditing = () => {
    if (hasInvalidEdit && editingField === titleValueName) return;

    setEditingId(null)
    setEditingField(null)
  }

  const handleSave = (e: HTMLInputElement | HTMLTextAreaElement) => {
    const currentValue = e.value.trim()
    const currentName = e.name


    const isTitleEmpty = currentValue === '' && currentName === titleValueName
    const isTitleTooLong = currentValue.length > 250 && currentName === titleValueName
    const isNewDateinPast = currentValue !== '' && currentValue < today && currentName === dueDateValueName

    if (isTitleEmpty) {
      console.error(errorMessage.title)
      setHasInvalidEdit(true)
      e.focus()
      setUpdateError(updateErrorMessage.title)
      return
    }

    if (isTitleTooLong) {
      console.error(errorMessage.length)
      setHasInvalidEdit(true)
      e.focus()
      setUpdateError(updateErrorMessage.length)
    }

    if (isNewDateinPast) {
      console.error(errorMessage.dueDate)
      setHasInvalidEdit(true)
      setUpdateError(updateErrorMessage.dueDate)
      return
    }

    e.form?.requestSubmit()
    setHasInvalidEdit(false)
    setUpdateError(null)
    stopEditing()
  }

  const onKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      e.preventDefault()
      handleSave(e.currentTarget)
    }
    if (e.key === 'Escape') { stopEditing() }
  }

  const hiddenId = <input type="hidden" name="id" value={todo.id} />;

  return (
    <li className={`${todoItemClassName} ${editingField ? isEditing : ''} ${updateError && isThisTodoEditing ? '--invalid' : ''}`}>
      {/* Checkbox */}
      <input
        type="checkbox"
        className={checkboxClassName}
        checked={optimisticIsDone}
        onChange={handleToggle}
        aria-label={checkboxAriaLabel}
      />
      {/* Title */}
      <div className={inputDivClassName}>
        {isThisTodoEditing && editingField === titleValueName ? (
          <form action={onUpdate} className={titleClassName} aria-label={titleAriaLabel}>
            {hiddenId}
            <input
              name={titleValueName}
              defaultValue={todo.title}
              maxLength={maxTitleLength}
              autoFocus
              onBlur={onBlur}
              onKeyDown={onKeyDown}
            />
          </form>
        ) : (
          <button className={titleClassName} onClick={() => editing('title')} aria-label={titleAriaLabel}>
            {todo.title}
          </button>
        )}
        {/* Content */}
        {isThisTodoEditing && editingField === contentValueName ? (
          <form action={onUpdate} className={contentClassName} aria-label={contentAriaLabel}>
            {hiddenId}
            <input
              name={contentValueName}
              defaultValue={todo.content}
              placeholder={emptyContentPlaceholder}
              autoFocus
              onBlur={onBlur}
              onKeyDown={onKeyDown}
            />
          </form>
        ) : (
          <button onClick={() => editing('content')} className={contentClassName} aria-label={contentAriaLabel}>
            {todo.content || emptyContentPlaceholder}
          </button>
        )}
      </div>
      {/* Due date */}
      {isThisTodoEditing && editingField === dueDateValueName ? (
        <form action={onUpdate} className={dueDateClassName} aria-label={dueDateAriaLabel}>
          {hiddenId}
          <input
            type="date"
            name={dueDateValueName}
            aria-label={dueDateAriaLabel}
            defaultValue={todo.due_date || ''}
            min={today}
            autoFocus
            onBlur={onBlur}
            onKeyDown={onKeyDown}
          />
        </form>
      ) : (
        <button className={dueDateClassName} onClick={() => editing('due_date')} aria-label={dueDateAriaLabel}>
          {todo.due_date ? todo.due_date : noDueDateText}
        </button>
      )}

      <form action={onDelete}>
        <input type="hidden" name="id" value={todo.id} />
        <DeleteButton />
      </form>

    </li>
  );
};