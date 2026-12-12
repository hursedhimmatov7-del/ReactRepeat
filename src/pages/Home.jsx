import { useRef, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { dataJotai, useTodo, deleteJotai, deleteUser, addUserRedux, addUserJotai } from '@/reducers/counter'
import { useAtom } from 'jotai'

const inputClass = 'h-8 w-full min-w-0 rounded-lg border border-neutral-200 bg-transparent px-2.5 py-1 text-base outline-none focus-visible:border-neutral-400 focus-visible:ring-3 focus-visible:ring-neutral-400/50 md:text-sm'
const headingClass = 'h-10 px-2 text-left align-middle font-medium whitespace-nowrap'
const cellClass = 'p-2 align-middle whitespace-nowrap'

const Home = () => {
  const { data } = useSelector((store) => store.todo)
  const [data1] = useAtom(dataJotai)
  const [, deleteUserJotai] = useAtom(deleteJotai)
  const [, addUserJotaai] = useAtom(addUserJotai)
  const dispatch = useDispatch()
  const { data2, deleteUserZustand, addUserZustand } = useTodo()
  const [search, setSearch] = useState('')
  const modal = useRef(null)
  const datagl = []

  for (let i = 0; i < data.length; i++) {
    for (let j = 0; j < data1.length; j++) {
      for (let t = 0; t < data2.length; t++) {
        if (data[i].id === data1[j].id && data1[j].id == data2[t].id) {
          datagl.push({
            ...data[i],
            ...data1[j],
            ...data2[t],
          })
        }
      }
    }
  }

  function handleSubmit(event) {
    event.preventDefault()
    const form = event.currentTarget
    const fields = new FormData(form)
    const id = Date.now()

    addUserZustand({ id, age: fields.get('age') })
    dispatch(addUserRedux({ id, name: fields.get('name') }))
    addUserJotaai({ id, job: fields.get('job') })
    form.reset()
    modal.current.close()
  }

  return (
    <div className='p-4'>
      <input
        aria-label='Search by name'
        className={inputClass + ' block max-w-[300px]'}
        value={search}
        onChange={(event) => setSearch(event.target.value)}
      />
      <button
        type='button'
        aria-haspopup='dialog'
        className='mt-2 bg-green-500 p-2 text-white'
        onClick={() => {
          modal.current.querySelector('form').reset()
          modal.current.showModal()
        }}
      >
        Open
      </button>

      <dialog
        ref={modal}
        aria-labelledby='add-user-title'
        className='m-auto w-[calc(100%_-_2rem)] max-w-sm rounded-xl bg-white p-0 text-sm text-neutral-950 ring-1 ring-black/10 backdrop:bg-black/40'
        onClick={(event) => {
          if (event.target === event.currentTarget) modal.current.close()
        }}
      >
        <div className='relative flex flex-col gap-2 p-4'>
          <h2 id='add-user-title' className='pr-7 text-base leading-none font-medium'>
            Are you absolutely sure?
          </h2>
          <form onSubmit={handleSubmit} className='flex flex-col gap-2 text-neutral-500'>
            <input name='name' aria-label='Name' placeholder='Name' className={inputClass} />
            <input name='job' aria-label='Job' placeholder='Job' className={inputClass} />
            <input name='age' aria-label='Age' placeholder='Age' className={inputClass} />
            <button type='submit'>submit</button>
          </form>
          <button
            type='button'
            aria-label='Close'
            className='absolute top-2 right-2 grid size-7 place-items-center rounded-lg text-lg leading-none hover:bg-neutral-100'
            onClick={() => modal.current.close()}
          >
            ×
          </button>
        </div>
      </dialog>

      <div className='relative w-full overflow-x-auto'>
        <table className='w-full caption-bottom text-sm'>
          <caption className='mt-4 text-sm text-neutral-500'>A list of your recent invoices.</caption>
          <thead>
            <tr className='border-b border-neutral-200 transition-colors hover:bg-neutral-100/50'>
              <th scope='col' className={headingClass}>Name</th>
              <th scope='col' className={headingClass}>Job</th>
              <th scope='col' className={headingClass}>Age</th>
              <th scope='col' className={headingClass}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {datagl.filter((el) => el.name.toLowerCase().includes(search.toLowerCase())).map((el) => (
              <tr key={el.id} className='border-b border-neutral-200 transition-colors last:border-0 hover:bg-neutral-100/50'>
                <td className={cellClass}>{el.name}</td>
                <td className={cellClass}>{el.job}</td>
                <td className={cellClass}>{el.age}</td>
                <td className={cellClass}>
                  <button type='button' onClick={() => {
                    deleteUserJotai(el.id)
                    dispatch(deleteUser(el.id))
                    deleteUserZustand(el.id)
                  }}>
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default Home
