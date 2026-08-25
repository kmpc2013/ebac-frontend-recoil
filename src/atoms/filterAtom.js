import { atom } from 'recoil';

export const FILTERS = {
    ALL: 'all',
    COMPLETED: 'completed',
    PENDING: 'pending',
};

export const filterAtom = atom({
    key: 'filterAtom',
    default: FILTERS.ALL,
});
