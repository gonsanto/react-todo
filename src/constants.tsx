export const constants = {
  emptyValue: '',
  maxTitleLength: 250,

  noTaskText: 'Add a new task to start your todo list.',
  suspenseFallback: 'Loading todos...',
  errorBoundaryFallback: 'Failed to load todos.',

  spinnerClassName: 'spinner',
  overlayClassName: 'overlay',
  errorMessageClassName: 'error-message',
  dividerClassName: 'divider',
  noTaskClassName: 'no-task',
  hasErrorClassName: 'input--error',

  fetchUrl: 'https://api.todos.in.jt-lab.ch/todos',
  jsonApplication: 'application/json',

  mainClassName: 'background',
  errorBoundaryClassName: 'todos-load--error',
  todoInterfaceClassName: 'todo-interface',
  todoFormInterfaceClassName: 'input-interface',
  todoFormClassName: 'todo-form',
  todoListClassName: 'todo-list',
  todoItemClassName: 'todo-item',

  titleInputClassName: 'title-input',
  dueDateInputClassName: 'due-date-input',
  dueDateClassName: 'due-date',
  contentInputClassName: 'content-input',
  addButtonClassName: 'add-button',
  deleteButtonClassName: 'delete-button',

  titleInputPlaceholder: 'Enter task title..',
  contentInputPlaceholder: 'Add details (optional)',

  titleInputAriaLabel: 'text input',
  dueDateAriaLabel: 'date input',
  addButtonAriaLabel: 'add todo button',
  contentInputAriaLabel: 'task description',
  todoItemAriaLabel: 'task title',
  deleteButtonAriaLabel: 'delete task button',

  noDueDateText: 'no due date',
  addButtonText: 'Add',
  addButtonPendingText: 'Saving...',
  deleteButtonText: 'x',

  errorMessage: {
    title: 'Title is required !',
    dueDate: 'Due date cannot be in the past !',
    inputs: 'Title is required ! Due date cannot be in the past !',
    lengthError: 'Title is too long (max 250 characters) !',
    lengthAndDate: 'Title is too long (max 250 characters) ! Due date cannot be in the past !',

    add: 'Could not add todo to the server.',
    load: 'Could not load todos from the server.',
    delete: 'Could not delete todos from the server.',
  },

  failedTo: {
    load: 'Failed to load todos from the server:',
    add: 'Failed to add todos to the server:',
    delete: 'Failed to delete todo:',
  },

  api: {
    POST: 'Create todo failed: HTTP:',
    emptyArray: 'API returned an empty array',
    DELETE: 'Delete todo failed: HTTP:',
  },
};
