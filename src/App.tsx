import { useRef, useState } from 'react'
import type { FormEvent } from 'react'
import Skeleton from '@mui/material/Skeleton';
import Stack from '@mui/material/Stack';

import {
  useAddUserMutation,
  useDltUserMutation,
  useEditStatusMutation,
  useGetUsersQuery,
  useUpdateUserMutation
} from './redux/users'
import { Todo } from './Todo';

export type NewUser = {
  name: string
  age: number
  status: boolean
}

export type User = NewUser & {
  id: number
}

type FormValues = {
  name: string
  age: string
  status: string
}

const initialForm: FormValues = {
  name: '',
  age: '',
  status: 'true'
}

const App = () => {

  const { data , isLoading } = useGetUsersQuery()

  const [deletedata] = useDltUserMutation()
  const [addData] = useAddUserMutation()
  const [updateUser] = useUpdateUserMutation()
  const[editChek] = useEditStatusMutation()
  const addModal = useRef<HTMLDialogElement>(null)

  const [editingId, setEditingId] = useState<number | null>(null)

  const [form, setForm] = useState<FormValues>(initialForm)

  const openAdd = () => {
    setEditingId(null)
    setForm({ ...initialForm })
    addModal.current?.showModal()
  }

  const editFunc = (user: User) => {
    setEditingId(user.id)

    setForm({
      name: user.name,
      age: String(user.age),
      status: String(user.status)
    })

    addModal.current?.showModal()
  }

  const addFunc = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()

    const newObj: NewUser = {
      name: form.name,
      age: Number(form.age),
      status: form.status === 'true'
    }

    if (editingId !== null) {
      updateUser({
        id: editingId,
        body: newObj
      })
    } else {
      addData(newObj)
    }

    setForm({ ...initialForm })
    setEditingId(null)

    addModal.current?.close()
  }

  const cancelFunc = () => {
    setEditingId(null)
    setForm({ ...initialForm })
    addModal.current?.close()
  }


  return (
    <div>
      <div className='w-325 m-auto my-10 flex flex-col items-start gap-7'>

        <h1>Users</h1>
        <button
          onClick={openAdd}
          className='self-end border p-3 rounded-md w-30 uppercase transform hover:-translate-y-0.5 duration-300'
        >
          Add
        </button>

        <div className='flex flex-wrap gap-8 w-full'>

          {data?.data?.map((elem) => (
            <div className='border p-4 w-[31%] rounded-xl' key={elem.id}>

              <h1>{elem.name}</h1>
              <h1>{elem.age}</h1>

              <h1>{elem.status ? 'online' : 'offline'}</h1>

              <input
  type="checkbox"
  checked={elem.status}
  onChange={(e) => editChek({
    id: elem.id,
    status: e.target.checked
  })}
/>

              <button onClick={() => deletedata(elem.id)}>
                Delete
              </button>
               

              <button onClick={() => editFunc(elem)}>
                Edit
              </button>

            </div>
          ))}

        </div>
      </div>

      <Todo/>

      <dialog className='m-auto p-6 rounded-lg' ref={addModal}>

        <form onSubmit={addFunc} className='flex flex-col gap-3'>

          <input
            name='name'
            type='text'
            placeholder='name...'
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            required
          />

          <input
            name='age'
            type='number'
            placeholder='age...'
            value={form.age}
            onChange={(e) => setForm({ ...form, age: e.target.value })}
            required
          />

          <select
            name='status'
            value={form.status}
            onChange={(e) => setForm({ ...form, status: e.target.value })}
          >
            <option value='true'>Online</option>
            <option value='false'>Offline</option>
          </select>

          <div className='flex gap-2'>

            <button type='submit'>
              {editingId !== null ? 'SAVE CHANGES' : 'ADD'}
            </button>

            <button type='button' onClick={cancelFunc}>
              CANCEL
            </button>

          </div>

        </form>

      </dialog>
    </div>
  )
}

export default App