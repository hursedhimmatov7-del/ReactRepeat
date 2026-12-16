import { useRef, useState } from 'react'
import type { FormEvent } from 'react'
import type { Idata, Idatas } from './api'
import {
  useAddUserMutation,
  useDltUserMutation,
  useEditStatusMutation,
  useGetUsersQuery,
  useUpdateUserMutation
} from './redux/users'
import { Todo } from './Todo'

const App = () => {
  const { data, isLoading } = useGetUsersQuery()
  const [deletedata] = useDltUserMutation()
  const [addData] = useAddUserMutation()
  const [updateUser] = useUpdateUserMutation()
  const [editChek] = useEditStatusMutation()
  const addModal = useRef<HTMLDialogElement>(null)

  const [editingUser, setEditingUser] = useState<Idatas | null>(null)

  const openAdd = () => {
    setEditingUser(null)
    addModal.current?.showModal()
  }

  const editFunc = (user: Idatas) => {
    setEditingUser(user)
    addModal.current?.showModal()
  }

  const addFunc = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const formData = new FormData(e.currentTarget)

    const newObj: Idata = {
      name: String(formData.get('name')),
      age: Number(formData.get('age')),
      status: formData.get('status') === 'true'
    }

    if (editingUser) {
      updateUser({ id: editingUser.id, body: newObj })
    } else {
      addData(newObj)
    }

    addModal.current?.close()
  }

  return (
    <main className='mx-auto max-w-6xl px-5 py-10 sm:px-8'>
      <section className='space-y-4' aria-labelledby='users-title'>
        <div className='section-header'>
          <h1 id='users-title' className='section-title'>Users</h1>
          <button className='primary' onClick={openAdd}>Add user</button>
        </div>

        {isLoading && <p role='status'>Loading users…</p>}
        <div className='cards'>
          {data?.data?.map((elem) => (
            <article className='card' key={elem.id}>
              <h2>{elem.name}</h2>
              <p>{elem.age} years old · ID {elem.id}</p>
              <label className='checkbox'>
                <input
                  type='checkbox'
                  checked={elem.status}
                  onChange={(e) => editChek({ id: elem.id, status: e.target.checked })}
                />
                {elem.status ? 'Online' : 'Offline'}
              </label>
              <div className='actions'>
                <button onClick={() => deletedata(elem.id)}>Delete</button>
                <button onClick={() => editFunc(elem)}>Edit</button>
              </div>
            </article>
          ))}
        </div>
      </section>

      <Todo />

      <dialog
        ref={addModal}
        aria-labelledby='user-form-title'
        onClose={(e) => e.currentTarget.querySelector('form')?.reset()}
      >
        <h2 id='user-form-title'>{editingUser ? 'Edit user' : 'Add user'}</h2>
        <form key={editingUser?.id ?? 'add'} onSubmit={addFunc}>
          <label>Name <input name='name' defaultValue={editingUser?.name} autoFocus required /></label>
          <label>Age <input name='age' type='number' defaultValue={editingUser?.age} required /></label>
          <label>Status
            <select name='status' defaultValue={String(editingUser?.status ?? true)}>
              <option value='true'>Online</option>
              <option value='false'>Offline</option>
            </select>
          </label>
          <div className='actions'>
            <button className='primary'>{editingUser ? 'Save changes' : 'Add'}</button>
            <button type='button' onClick={() => addModal.current?.close()}>Cancel</button>
          </div>
        </form>
      </dialog>
    </main>
  )
}

export default App
