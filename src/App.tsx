import './App.css';
import { Suspense, use, useState, startTransition } from 'react';
import { ErrorBoundary } from 'react-error-boundary';

import type { Todo } from './types';

import Interface from './components/Interface/Interface';
import Spinner from './components/Spinner/Spinner';

import { getTodos } from './todoApi';

import { constants } from './constants';
const { mainClassName, errorMessage, errorBoundaryClassName } = constants;

const AppContent = ({ todosPromise }: { todosPromise: Promise<Todo[]> }) => {
  const initialTodos = use(todosPromise);
  return <Interface initialTodos={initialTodos} />;
};

const App = () => {
  const [todosPromise, setTodosPromise] = useState(() => getTodos());

  const handleRetry = () => {
    startTransition(() => {
      setTodosPromise(getTodos());
    });
  };

  return (
    <main className={mainClassName}>
      <ErrorBoundary
        resetKeys={[todosPromise]}
        fallbackRender={() => (
          <div className={errorBoundaryClassName}>
            <p>{errorMessage.load} </p>
            <button onClick={handleRetry}>Try again</button>
          </div>
        )}
      >
        <Suspense fallback={<Spinner />}>
          <AppContent todosPromise={todosPromise} />
        </Suspense>
      </ErrorBoundary>
    </main>
  );
};

export default App;
