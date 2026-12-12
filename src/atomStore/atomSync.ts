import { atom } from 'jotai'

export const dataAtom = atom([
    { id: 1, name: 'Alex', role: 'Teacher', status: true },
    { id: 2, name: 'John', role: 'Racer', status: false },
    { id: 3, name: 'Will', role: 'Coder', status: true },
])

export const addUserAtom = atom(null, (get, set, user) => {
    set(dataAtom, (users) => [...users, { ...user, id: Date.now(), status: false }])
})

export const deleteUserAtom = atom(null, (get, set, id) => {
    set(dataAtom, (users) => users.filter((user) => user.id !== id))
})

export const editUserAtom = atom(null, (get, set, changes) => {
    set(dataAtom, (users) => users.map((user) => user.id === changes.id ? { ...user, ...changes } : user))
})

export const checkUserAtom = atom(null, (get, set, id) => {
    set(dataAtom, (users) => users.map((user) => user.id === id ? { ...user, status: !user.status } : user))
})
