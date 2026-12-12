import { useRef, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { dataJotai, useTodo, deleteJotai, deleteUser, addUserRedux, addUserJotai, editUserRedux, editUserJotai } from '@/reducers/counter'
import { useAtom } from 'jotai'

function mergeUsers(data, data1, data2) {
  const dataS = []

  for (const user of data) {
    for (const job of data1) {
      for (const age of data2) {
        if (user.id === job.id && job.id == age.id) {
          dataS.push({ ...user, ...job, ...age })
        }
      }
    }
  }
  console.log(dataS)

  return dataS
}

const Home = () => {
  const { data } = useSelector((store) => store.todo)
  const [data1] = useAtom(dataJotai)
  const [, deleteUserJotai] = useAtom(deleteJotai)
  const [, addUserJotaai] = useAtom(addUserJotai)
  const [, editUserJotaai] = useAtom(editUserJotai)
  const dispatch = useDispatch()
  const { data2, deleteUserZustand, addUserZustand, editUserZustand } = useTodo()
  const [search, setSearch] = useState("")
  const [sortByStatus, setSortByStatus] = useState("")
  const [editId, setEditId] = useState(null)
  const [info, setInfo] = useState(null)
  const modal = useRef(null)
  const infoModal = useRef(null)
  const formRef = useRef(null)
  const nameRef = useRef(null)
  const jobRef = useRef(null)
  const ageRef = useRef(null)
  const arrays = [data, data1, data2]

  
  const dataS = mergeUsers(...arrays)


  const filtereddata = dataS.filter((el) =>
    el.name.toLowerCase().includes(search.toLowerCase()) &&
    (!sortByStatus || sortByStatus === (el.status ? "online" : "offline"))
  )


  function handleSubmit(e) {
    e.preventDefault()
    let idx = Date.now()
    let newUser1 = {
      id: idx,
      name: e.target.name.value,
      status: false,
    }
    let newUser2 = {
      id: idx,
      job: e.target.job.value
    }
    let newUser3 = {
      id: idx,
      age: e.target.age.value
    }
    addUserZustand(newUser3)
    dispatch(addUserRedux(newUser1))
    addUserJotaai(newUser2)
    e.target.reset()
    modal.current.close()
  }

  function openAdd() {
    setEditId(null)
    formRef.current.reset()
    modal.current.showModal()
  }

  function openEdit(el) {
    setEditId(el.id)
    nameRef.current.value = el.name
    jobRef.current.value = el.job
    ageRef.current.value = el.age
    modal.current.showModal()
  }

  function handleEdit(e) {
    e.preventDefault()
    dispatch(editUserRedux({ id: editId, name: e.target.name.value }))
    editUserJotaai({ id: editId, job: e.target.job.value })
    editUserZustand({ id: editId, age: e.target.age.value })
    modal.current.close()
  }

  function openInfo(el) {
    setInfo(el)
    infoModal.current.showModal()
  }

  return (
    <main className="bg-white p-8 font-[family-name:system-ui] text-black md:p-12">
      <div className="mb-5 flex flex-wrap gap-2">
        <input
          type="search"
          aria-label="Search by name"
          className="w-full max-w-[300px] rounded-[8px] border border-zinc-300 px-3 py-2 outline-none focus:border-black"
          value={search}
          placeholder='Search'
          onChange={(e) => setSearch(e.target.value)}
        />
        <select
          aria-label="Sort by status"
          className="rounded-[8px] border border-zinc-300 bg-white px-3 py-2 outline-none focus:border-black"
          value={sortByStatus}
          onChange={(e) => setSortByStatus(e.target.value)}
        >
          <option value="">Sort by status</option>
          <option value="online">Online </option>
          <option value="offline">Offline </option>
        </select>
      </div>

      <div className="mb-10 flex items-center justify-between gap-3">
        <h1 className="text-3xl font-bold">Users</h1>
        <button
          type="button"
          className="rounded-[8px] bg-black px-5 py-3 text-white"
          onClick={openAdd}
        >
          + Add User
        </button>
      </div>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
        {filtereddata.map((el) => {
          return (
            <article key={el.id} className="rounded-[12px] border border-zinc-200 p-6">
              <h2 className="text-xl font-semibold">{el.name}</h2>
              <p className="mt-2 text-zinc-500">{el.age} years</p>
              <p className="mt-4 text-sm text-zinc-600">{el.job}</p>
              <label className="mt-4 flex w-fit items-center gap-2 text-sm text-zinc-600">
                <input
                  type="checkbox"
                  aria-label={el.name + ' online'}
                  className="h-4 w-4 cursor-pointer accent-black"
                  checked={Boolean(el.status)}
                  onChange={(e) => dispatch(editUserRedux({ id: el.id, status: e.target.checked }))}
                />
                {el.status ? 'Online' : 'Offline'}
              </label>
              <div className="mt-6 flex flex-wrap gap-2">
                <button type="button" className="rounded-[8px] border border-zinc-300 px-3 py-2 text-sm" onClick={() => openInfo(el)}>
                  Info
                </button>
                <button type="button" className="rounded-[8px] border border-zinc-300 px-3 py-2 text-sm" onClick={() => openEdit(el)}>
                  Edit
                </button>
                <button
                  type="button"
                  className="rounded-[8px] bg-black px-3 py-2 text-sm text-white"
                  onClick={() => {
                    deleteUserJotai(el.id)
                    dispatch(deleteUser(el.id))
                    deleteUserZustand(el.id)
                  }}
                >
                  Delete
                </button>
              </div>
            </article>
          )
        })}
      </div>

      <dialog
        ref={modal}
        aria-labelledby="user-form-title"
        className="m-auto w-80 max-w-[320px] rounded-[12px] bg-white p-0 text-black shadow-xl backdrop:bg-black/40"
        onClick={(e) => {
          if (e.target === e.currentTarget) modal.current.close()
        }}
      >
        <div className="p-7">
          <h2 id="user-form-title" className="mb-6 text-xl font-bold">{editId === null ? 'Add User' : 'Edit User'}</h2>
          <form ref={formRef} onSubmit={editId === null ? handleSubmit : handleEdit}>
            <input ref={nameRef} name="name" aria-label="Name" placeholder="Name" className="mb-3 w-full rounded-[8px] border border-zinc-300 p-3 outline-none focus:border-black" />
            <input ref={jobRef} name="job" aria-label="Job" placeholder="Job" className="mb-3 w-full rounded-[8px] border border-zinc-300 p-3 outline-none focus:border-black" />
            <input ref={ageRef} name="age" aria-label="Age" placeholder="Age" className="mb-5 w-full rounded-[8px] border border-zinc-300 p-3 outline-none focus:border-black" />
            <div className="flex gap-2">
              <button type="submit" className="rounded-[8px] bg-black px-4 py-2 text-white">{editId === null ? 'Add' : 'Save'}</button>
              <button type="button" className="rounded-[8px] border border-zinc-300 px-4 py-2" onClick={() => modal.current.close()}>
                Close
              </button>
            </div>
          </form>
        </div>
      </dialog>

      <dialog
        ref={infoModal}
        aria-labelledby="user-info-title"
        className="m-auto w-80 max-w-[320px] rounded-[12px] bg-white p-0 text-black shadow-xl backdrop:bg-black/40"
        onClick={(e) => {
          if (e.target === e.currentTarget) infoModal.current.close()
        }}
      >
        <div className="p-7">
          <h2 id="user-info-title" className="mb-6 text-xl font-bold">User Info</h2>
          {info && (
            <>
              <p className="text-lg">{info.name}</p>
              <p>Age: {info.age}</p>
              <p>Job: {info.job}</p>
              <p>Status: {info.status ? 'Online' : 'Offline'}</p>
            </>
          )}
          <button type="button" className="mt-6 rounded-[8px] bg-black px-4 py-2 text-white" onClick={() => infoModal.current.close()}>
            Close
          </button>
        </div>
      </dialog>
    </main>
  )
}

export default Home
