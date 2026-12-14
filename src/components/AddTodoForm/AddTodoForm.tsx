import './AddTodoForm.css';
import type { Dispatch, SetStateAction } from 'react';
import { useActionState, useState } from 'react';

import type { FormState, Todo } from '../../types';
import { emptyFormValues } from '../../types';
import { addTodo } from '../../todoApi';

import AddButton from '../AddButton/AddButton';

import { constants } from '../../constants';
import { getString, getStringOrNull } from '../../formData';
import ErrorMessage from '../ErrorMessage/ErrorMessage';
const {
    maxTitleLength,

    todoFormInterfaceClassName,
    todoFormClassName,

    titleInputClassName,
    titleInputPlaceholder,
    titleInputAriaLabel,

    dueDateInputClassName,
    dueDateAriaLabel,

    contentInputClassName,
    contentInputPlaceholder,
    contentInputAriaLabel,

    errorMessage,
    failedTo,
    hasErrorClassName,
} = constants;

type Props = {
    setTodos?: Dispatch<SetStateAction<Todo[]>>;
    deleteError?: string | null;
    updateError?: string | null;

    action?: (FormData: FormData) => Promise<void>;
    initialTodo?: Todo;
    onCancel?: () => void;
};

const AddTodoForm = ({ setTodos, deleteError, action, initialTodo, updateError }: Props) => {
    const initialValues = initialTodo ? { title: initialTodo.title, due_date: initialTodo.due_date ?? '', content: initialTodo.content }
        : emptyFormValues;

    const today = new Date().toLocaleDateString('en-CA');

    const [isTypingTitle, setIsTypingTitle] = useState(false)
    const [isTypingDate, setIsTypingDate] = useState(false)

    const [formState, formAction, isPending] = useActionState<FormState, FormData>(
        async (_previousState, formData) => {
            setIsTypingTitle(false)
            setIsTypingDate(false)

            const title = getString(formData, 'title');
            const due_date = getStringOrNull(formData, 'due_date');
            const content = getString(formData, 'content');

            const dueDateInPast = due_date && due_date < today
            const values = { title, due_date: due_date ?? '', content };

            if (!title) {
                if (dueDateInPast) return { error: errorMessage.inputs, values }
                return { error: errorMessage.title, values };
            }

            if (title.length > maxTitleLength) {
                if (dueDateInPast) return { error: errorMessage.lengthAndDate, values };
                return { error: errorMessage.length, values }
            }

            if (dueDateInPast) {
                return { error: errorMessage.dueDate, values };
            }

            try {
                if (action) {
                    await action(formData)
                    return { error: null, values: initialValues }
                } else {
                    const createdTodo = await addTodo({ title, due_date, content });
                    if (!createdTodo) {
                        return { error: errorMessage.add, values }
                    }
                    setTodos!((prev) => [...prev, createdTodo]);

                    return { error: null, values: emptyFormValues }; // clear the form and return no error
                }
            } catch (error) {
                console.error(failedTo.add, error)
                return { error: errorMessage.add, values };      // keep the form and return the error
            }
        },
        { error: null, values: initialValues },
    );

    const hasTitleError = !isTypingTitle && (
        formState.error === errorMessage.title ||
        formState.error === errorMessage.inputs ||
        formState.error === errorMessage.length ||
        formState.error === errorMessage.lengthAndDate
    );

    const hasDateError = !isTypingDate && (
        formState.error === errorMessage.dueDate ||
        formState.error === errorMessage.inputs ||
        formState.error === errorMessage.lengthAndDate
    );

    return (
        <form action={formAction}>
            <ErrorMessage errors={[formState.error, deleteError, updateError]} />

            <div
                className={todoFormInterfaceClassName}>
                <div className={todoFormClassName}>
                    <input
                        className={`${titleInputClassName} ${hasTitleError ? hasErrorClassName : ''}`}
                        placeholder={titleInputPlaceholder}
                        name={'title'}

                        disabled={isPending}
                        aria-label={titleInputAriaLabel}
                        maxLength={maxTitleLength}
                        defaultValue={formState.values.title}
                        onChange={(e) => { setIsTypingTitle(e.target.value.trim().length > 0) }}
                    />
                    <input
                        type="date"
                        className={`${dueDateInputClassName} ${hasDateError ? hasErrorClassName : ''}`}
                        name={'due_date'}

                        disabled={isPending}
                        aria-label={dueDateAriaLabel}
                        defaultValue={formState.values.due_date}
                        min={today}

                        onChange={(e) => { setIsTypingDate(e.target.value >= today) }}
                    />
                    {initialTodo ? (
                        <button type="submit" disabled={isPending}>Save</button>
                    ) : (
                        <AddButton />
                    )}

                </div>
                <textarea
                    className={contentInputClassName}
                    placeholder={contentInputPlaceholder}
                    name={'content'}
                    disabled={isPending}
                    defaultValue={formState.values.content}
                    aria-label={contentInputAriaLabel}
                />
            </div>
        </form>
    );
};

export default AddTodoForm;
