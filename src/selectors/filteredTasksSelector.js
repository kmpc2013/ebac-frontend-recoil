import { selector } from 'recoil';
import { tasksAtom } from '../atoms/tasksAtom';
import { filterAtom, FILTERS } from '../atoms/filterAtom';

export const filteredTasksSelector = selector({
    key: 'filteredTasksSelector',
    get: ({ get }) => {
        const tasks = get(tasksAtom);
        const filter = get(filterAtom);

        if (filter === FILTERS.COMPLETED) {
            return tasks.filter((task) => task.completed);
        }

        if (filter === FILTERS.PENDING) {
            return tasks.filter((task) => !task.completed);
        }

        return tasks;
    },
});
