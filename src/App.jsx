import { RecoilRoot } from 'recoil';
import TaskForm from './components/TaskForm';
import TaskFilter from './components/TaskFilter';
import TaskList from './components/TaskList';
import './App.css';

function App() {
  return (
    <RecoilRoot>
      <section className="app">
        <h1>To-do List</h1>
        <TaskForm />
        <TaskFilter />
        <TaskList />
      </section>
    </RecoilRoot>
  );
}

export default App;
