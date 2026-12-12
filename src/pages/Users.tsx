import { useEffect, useRef, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { addUser, chekFunc, dltUser, editUser } from '../redux/data'
import { addUserAsync, chekFuncAsync, dltUserAsync, editUserAsync, getUsers } from '../redux/asyncData'

const emptyForm = { id: null, img: null, name: '', job: '', status: false }

const Users = ({ remote = false }) => {
    const { data, loading, error } = useSelector((store) => remote ? store.asyncData : store.dataSlice)
    const dispatch = useDispatch()
    const [form, setForm] = useState(emptyForm)
    const modal = useRef()

    useEffect(() => {
        if (remote) dispatch(getUsers())
    }, [dispatch, remote])

    const openForm = (user = emptyForm) => {
        modal.current.querySelector('form').reset()
        setForm(user)
        modal.current.showModal()
    }

    const handleSubmit = async (event) => {
        event.preventDefault()
        const formData = new FormData(event.currentTarget)
        const user = {
            ...form,
            id: form.id ?? Date.now(),
            name: formData.get('name'),
            job: formData.get('job'),
        }

        const add = remote ? addUserAsync : addUser
        const edit = remote ? editUserAsync : editUser
        const result = await dispatch(form.id === null ? add(user) : edit(user))
        if (!result.error) modal.current?.close()
    }

    return (
        <div className='my-15'>
            <div className='flex flex-col items-end gap-5'>
                <button className='border-2 rounded-xl p-2' disabled={loading} onClick={() => openForm()}>
                    Add User
                </button>
                {loading && <p role='status'>Loading...</p>}
                {error && <p role='alert'>{error}</p>}
                <div className='flex w-full flex-wrap gap-5'>
                    {!loading && !error && data.length === 0 && 'No Users Left'}
                    {data.map((elem) => (
                        <div key={elem.id} className='w-[32%] border-2 p-1 gap-5 rounded-2xl flex flex-col'>
                            {elem.img && <img src={elem.img} className='w-full h-50 rounded-2xl' alt='' />}
                            <div className='w-full p-5 gap-5 flex flex-col'>
                                <h1 className='w-full flex items-center justify-between'>Name : <span>{elem.name}</span></h1>
                                <h1 className='w-full flex items-center justify-between'>Job : <span>{elem.job}</span></h1>
                                <label className='w-full flex items-center justify-between'>
                                    Status
                                    <span className='flex items-center gap-4'>
                                        <input
                                            checked={elem.status}
                                            disabled={loading}
                                            onChange={() => dispatch(remote ? chekFuncAsync(elem) : chekFunc(elem.id))}
                                            type='checkbox'
                                        />
                                        {elem.status ? 'online' : 'offline'}
                                    </span>
                                </label>
                            </div>
                            <div className='w-full flex items-center p-5 justify-between'>
                                <button className='w-[32%] border-2 rounded-xl p-2 text-center' disabled={loading}
                                    onClick={() => dispatch(remote ? dltUserAsync(elem.id) : dltUser(elem.id))}>
                                    Delete
                                </button>
                                <button className='w-[32%] border-2 rounded-xl p-2 text-center' disabled={loading}
                                    onClick={() => openForm(elem)}>
                                    Edit
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            <dialog className='m-auto' ref={modal}>
                <form key={form.id} onSubmit={handleSubmit}>
                    <h1>{form.id === null ? 'Add User' : 'Edit User'}</h1>
                    <input defaultValue={form.name} type='text' placeholder='name ...' name='name' required />
                    <input defaultValue={form.job} type='text' placeholder='job ...' name='job' required />
                    <button type='submit' disabled={loading}>{form.id === null ? 'Add' : 'Edit'}</button>
                    {error && <p role='alert'>{error}</p>}
                </form>
            </dialog>
        </div>
    )
}

export default Users

