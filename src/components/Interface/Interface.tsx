import "./Interface.css";
import type { Todo } from "../../types";

import { useState } from "react";

import AddTodoForm from "../AddTodoForm/AddTodoForm";
import TodoList from "../TodoList/TodoList";

import { constants } from "../../constants";
const { todoInterfaceClassName, dividerClassName } = constants;

type Props = {
  initialTodos: Todo[];
};

const Interface = ({ initialTodos }: Props) => {
  const [todos, setTodos] = useState<Todo[]>(initialTodos);

  return (
    <section>
      <h1>React Todo</h1>
      <div>
        <div className={todoInterfaceClassName}>
          <AddTodoForm setTodos={setTodos} />
          <hr className={dividerClassName}/>
          <TodoList todos={todos} setTodos={setTodos} />
        </div>
      </div>
    </section>
  );
};

export default Interface;