import './AddTodoForm.css';
import type { Dispatch, SetStateAction } from 'react';
import { useActionState } from 'react';

import type { FormState, Todo } from '../../types';
import { emptyFormValues } from '../../types';
import { addTodo } from '../../todoApi';

import AddButton from '../AddButton/AddButton';

import { constants } from '../../constants';
import { getString, getStringOrNull } from '../../formData';
const {
    emptyValue,
    maxTitleLength,

    todoFormInterfaceClassName,
    todoFormClassName,

    titleInputClassName,
    titleInputPlaceholder,
    titleInputAriaLabel,

    dueDateClassName,
    dueDateAriaLabel,

    contentInputClassName,
    contentInputPlaceholder,
    contentInputAriaLabel,

    errorMessage,
    errorMessageClassName,
} = constants;

type Props = {
    setTodos: Dispatch<SetStateAction<Todo[]>>;
    deleteError: string | null;
};

const AddTodoForm = ({ setTodos, deleteError }: Props) => {
    const [formState, formAction, isPending] = useActionState<
        FormState,
        FormData
    >(
        async (_previousState, formData) => {
            const title = getString(formData, 'title');
            const due_date = getStringOrNull(formData, 'due_date');
            const content = getString(formData, 'content');

            const values = { title, due_date: due_date ?? emptyValue, content };

            if (!title) {
                return { error: errorMessage.title, values };
            }

            if (title.length > maxTitleLength) {
                return { error: errorMessage.lengthError, values };
            }

            if (due_date && due_date < today) {
                return { error: errorMessage.dueDate, values };
            }

            try {
                const createdTodo = await addTodo({ title, due_date, content });
                setTodos((prev) => [...prev, createdTodo]);

                return { error: null, values: emptyFormValues }; // clear the form and return no error
            } catch (error) {
                return { error: errorMessage.add, values }; // keep the form and return the error
            }
        },
        { error: null, values: emptyFormValues },
    );

    const today = new Date().toLocaleDateString('en-CA');

    const errorMessageDisplay =formState.error || deleteError

    return (
        <form action={formAction}>
            {errorMessageDisplay && (
                <p className={errorMessageClassName} role="alert">
                    {errorMessageDisplay}
                </p>
            )}
            <div className={todoFormInterfaceClassName}>
                <div className={todoFormClassName}>
                    <input
                        className={titleInputClassName}
                        placeholder={titleInputPlaceholder}
                        name={'title'}
                        disabled={isPending}
                        defaultValue={formState.values.title}
                        aria-label={titleInputAriaLabel}
                        maxLength={maxTitleLength}
                    />
                    <input
                        type="date"
                        className={dueDateClassName}
                        name={'due_date'}
                        disabled={isPending}
                        defaultValue={formState.values.due_date}
                        aria-label={dueDateAriaLabel}
                        min={today}
                    />
                    <AddButton />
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
