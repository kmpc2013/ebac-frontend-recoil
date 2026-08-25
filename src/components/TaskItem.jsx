import { memo } from 'react';
import { useSetRecoilState } from 'recoil';
import { tasksAtom } from '../atoms/tasksAtom';

function TaskItem({ task }) {
    const setTasks = useSetRecoilState(tasksAtom);

    function toggleCompleted() {
        setTasks((prevTasks) =>
            prevTasks.map((prevTask) =>
                prevTask.id === task.id ? { ...prevTask, completed: !prevTask.completed } : prevTask
            )
        );
    }

    function removeTask() {
        setTasks((prevTasks) => prevTasks.filter((prevTask) => prevTask.id !== task.id));
    }

    return (
        <li className={`task-item${task.completed ? ' completed' : ''}`}>
            <span>{task.text}</span>
            <div className="task-item-actions">
                <button type="button" onClick={toggleCompleted}>
                    {task.completed ? 'Reabrir' : 'Concluir'}
                </button>
                <button type="button" onClick={removeTask}>Remover</button>
            </div>
        </li>
    );
}

export default memo(TaskItem);
