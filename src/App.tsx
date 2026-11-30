import './App.css'

import { Suspense, use } from "react";

import Interface from "./components/Interface/Interface";
import Spinner from "./components/Spinner/Spinner";
import { constants } from "./constants";
import type { Todo } from "./types";

const { fetchUrl, failedTo, mainClassName } = constants;

let fetchTodos: Promise<Todo[]> | null = null;
function getTodos(): Promise<Todo[]> {
  
  if (!fetchTodos) {
    fetchTodos = fetch(fetchUrl).then((response) => {
      if (!response.ok) {
        throw new Error(failedTo.load + response.status);
      }
      return response.json() as Promise<Todo[]>;
    });
  }
  return fetchTodos;
}

const AppContent = () => {
  const initialTodos = use(getTodos());

  return <Interface initialTodos={initialTodos}/>
}

const App = () => {

  return (
    <main className={mainClassName}>

      <Suspense fallback={<Spinner />}>
        <AppContent />
      </Suspense>
    </main>
  );
}

export default App;
