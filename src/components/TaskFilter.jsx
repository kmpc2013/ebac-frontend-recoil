import { useRecoilState } from 'recoil';
import { filterAtom, FILTERS } from '../atoms/filterAtom';

const FILTER_OPTIONS = [
    { value: FILTERS.ALL, label: 'Todas' },
    { value: FILTERS.COMPLETED, label: 'Concluídas' },
    { value: FILTERS.PENDING, label: 'Pendentes' },
];

function TaskFilter() {
    const [filter, setFilter] = useRecoilState(filterAtom);

    return (
        <div className="task-filter">
            {FILTER_OPTIONS.map(({ value, label }) => (
                <button
                    key={value}
                    type="button"
                    className={filter === value ? 'active' : ''}
                    onClick={() => setFilter(value)}
                >
                    {label}
                </button>
            ))}
        </div>
    );
}

export default TaskFilter;
