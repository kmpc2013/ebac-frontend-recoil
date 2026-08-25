import { useState } from 'react';
import { useSetRecoilState } from 'recoil';
import { tasksAtom } from '../atoms/tasksAtom';

function TaskForm() {
    const setTasks = useSetRecoilState(tasksAtom);
    const [text, setText] = useState('');

    function handleSubmit(event) {
        event.preventDefault();

        const trimmedText = text.trim();
        if (!trimmedText) return;

        const newTask = { id: crypto.randomUUID(), text: trimmedText, completed: false };
        setTasks((prevTasks) => [...prevTasks, newTask]);
        setText('');
    }

    return (
        <form className="task-form" onSubmit={handleSubmit}>
            <input
                type="text"
                value={text}
                onChange={(event) => setText(event.target.value)}
                placeholder="Digite uma nova tarefa"
            />
            <button type="submit">Adicionar</button>
        </form>
    );
}

export default TaskForm;
