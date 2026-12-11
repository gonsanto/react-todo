export const constants = {
  maxTitleLength: 250,
  today: new Date().toLocaleDateString('en-CA'),

  fetchUrl: 'https://api.todos.in.jt-lab.ch/todos',
  jsonApplication: 'application/json',

  // App

  mainClassName: 'background',

  // Interface

  todoInterfaceClassName: 'todo-interface',

  noTaskClassName: 'no-task',
  dividerClassName: 'divider',

  errorBoundaryClassName: 'todos-load--error',

  errorBoundaryFallback: 'Failed to load todos.',
  suspenseFallback: 'Loading todos...',

  // Spinner

  overlayClassName: 'overlay',
  spinnerClassName: 'spinner',


  // ErrorMessage

  // AddTodoForm

  errorMessageClassName: 'error-message',
  hasErrorClassName: 'input--error',

  todoFormInterfaceClassName: 'input-interface',
  todoFormClassName: 'todo-form',

  titleInputClassName: 'title-input',
  dueDateInputClassName: 'due-date-input',
  contentInputClassName: 'content-input',

  titleInputPlaceholder: 'Enter task title..',
  contentInputPlaceholder: 'Add details (optional)',

  titleInputAriaLabel: 'text input',
  dueDateInputAriaLabel: 'date input',
  contentInputAriaLabel: 'task description',

  noDueDateText: 'no due date',

  // AddButton

  addButtonClassName: 'add-button',
  addButtonAriaLabel: 'add todo button',
  addButtonText: 'Add',
  addButtonPendingText: 'Saving...',

  // TodoList
  todoListClassName: 'todo-list',

  noTaskText: 'Add a new task to start your todo list.',


  // TodoItem
  todoItemClassName: 'todo-item',
  isEditingClassName: '--edit',

  titleValueName: 'title',
  dueDateValueName: 'due_date',
  contentValueName: 'content',

  titleClassName: 'todo-title',
  dueDateClassName: 'due-date',
  contentClassName: 'content-text',
  checkboxClassName: 'checkbox',

  titleAriaLabel: 'task title',
  dueDateAriaLabel: 'task due date',
  contentAriaLabel: 'task details',

  emptyContentPlaceholder: 'Add details...',

  // DeleteButton

  deleteButtonClassName: 'delete-button',
  deleteButtonAriaLabel: 'delete task button',
  deleteButtonText: 'x',

  // Error messages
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
    update: 'Failed to update todo:',
  },

  api: {
    POST: 'Create todo failed: HTTP:',
    emptyArray: 'API returned an empty array',
    DELETE: 'Delete todo failed: HTTP:',
    PATCH: 'Update todo failed: HTTP:',
  },
};
