export const constants = {
  maxTitleLength: 250,

  fetchUrl: 'https://api.todos.in.jt-lab.ch/todos',
  jsonApplication: 'application/json',

  // App

  mainClassName: 'background',

  // Interface

  todoInterfaceClassName: 'todo-interface',

  noTaskClassName: 'no-task',

  dividerClassName: 'divider',

  filterAndSortHolder: 'filter-sort-holder',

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

  titleInputAriaLabel: 'text input',
  titleInputClassName: 'title-input',
  titleInputPlaceholder: 'Enter task title..',

  noDueDateText: 'no due date',
  dueDateInputAriaLabel: 'date input',
  dueDateInputClassName: 'due-date-input',

  contentInputAriaLabel: 'task details',
  contentInputClassName: 'content-input',
  contentInputPlaceholder: 'Add details (optional)',

  // AddButton

  addButtonText: 'Add',
  addButtonPendingText: 'Saving',
  addButtonClassName: 'add-button',
  addButtonAriaLabel: 'add new todo button',

  // TodoList
  todoListClassName: 'todo-list',

  noTaskText: 'Add a new task to start your todo list.',

  // SortBUtton

  sortButtonText: 'Sort: ',
  sortButtonClassName: 'sort-button',
  sortButtonAriaLabel: 'Change sorting order of tasks',

  //FilterButton

  filterButtonText: 'Filter: ',
  filterButtonClassName: 'filter-button',
  filterButtonAriaLabel: 'Change filtering order of tasks',

  // TodoItem
  isEditing: '--edit',
  isInvalid: '--invalid',
  todoItemClassName: 'todo-item',
  inputDivClassName: 'input-holder',

  titleValueName: 'title',
  titleClassName: 'todo-title',
  titleAriaLabel: 'task title',

  dueDateValueName: 'due_date',
  dueDateClassName: 'due-date',
  dueDateAriaLabel: 'task due date',

  contentValueName: 'content',
  contentClassName: 'content-text',
  contentAriaLabel: 'task details',

  checkboxClassName: 'checkbox',
  checkboxAriaLabel: 'Mark task as done/undone',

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
    length: 'Title is too long (max 250 characters) !',
    lengthAndDate:
      'Title is too long (max 250 characters) ! Due date cannot be in the past !',

    add: 'Could not add todo to the server.',
    load: 'Could not load todos from the server.',
    update: 'Could not update todo to the server.',
    delete: 'Could not delete todos from the server.',
  },

  updateErrorMessage: {
    title: 'The new title cannot be empty !',
    dueDate: 'The new due date cannot be in the past !',
    checkbox: 'The task state could not be changed.',
    length: ' ',
  },

  failedTo: {
    add: 'Failed to add todos to the server:',
    load: 'Failed to load todos from the server:',
    update: 'Failed to update todo:',
    delete: 'Failed to delete todo:',
  },

  api: {
    POST: 'Create todo failed: HTTP:',
    GET: 'Load todos failed: HTTP:',
    PATCH: 'Update todo failed: HTTP:',
    DELETE: 'Delete todo failed: HTTP:',

    emptyArray: 'API returned an empty array',
  },
};
