import { useRef, useState } from 'react'
import type { FormEvent } from 'react'
import { skipToken } from '@reduxjs/toolkit/query'
import type { Itodos, TodoPriority, UpdateTodo } from './api'
import {
  useAddTodoImagesMutation,
  useAddTodoMutation,
  useDltTodoImageMutation,
  useDltToDoMutation,
  useEditTodoStatusMutation,
  useGetfullToDoInfiniteQuery,
  useGetTodoQuery,
  useLazyGetTodoStatsQuery,
  useUpdateTodoMutation
} from './redux/todo'

export const Todo = () => {
  const { data, fetchNextPage, refetch, hasNextPage, isLoading, isFetching, isError } = useGetfullToDoInfiniteQuery(null)
  const [dltToDo, { isLoading: deleting, isError: deleteError }] = useDltToDoMutation()
  const [editTodoStatus, { isLoading: changingStatus, isError: statusError }] = useEditTodoStatusMutation()
  const [addTodo, { isLoading: adding }] = useAddTodoMutation()
  const [updateTodo, { isLoading: updating }] = useUpdateTodoMutation()
  const [addTodoImages, { isLoading: uploading }] = useAddTodoImagesMutation()
  const [dltTodoImage, { isLoading: deletingImage }] = useDltTodoImageMutation()
  const [getTodoStats, { data: stats, isFetching: statsLoading, isError: statsError }] = useLazyGetTodoStatsQuery()

  const addModal = useRef<HTMLDialogElement>(null)
  const detailsModal = useRef<HTMLDialogElement>(null)
  const statsModal = useRef<HTMLDialogElement>(null)

  const [editingTodo, setEditingTodo] = useState<Itodos | null>(null)
  const [todoId, setTodoId] = useState<number | null>(null)
  const [formError, setFormError] = useState(false)
  const [imageError, setImageError] = useState('')
  const { currentData: todo, isError: detailsError, isFetching: detailsLoading } = useGetTodoQuery(todoId ?? skipToken)

  const saving = adding || updating
  const changingTodo = deleting || changingStatus || isFetching
  const changingImages = uploading || deletingImage

  const openForm = (elem: Itodos | null) => {
    setEditingTodo(elem)
    setFormError(false)
    addModal.current?.showModal()
  }

  const openDetails = (id: number) => {
    setTodoId(id)
    setImageError('')
    detailsModal.current?.showModal()
  }

  const openStats = () => {
    getTodoStats(undefined)
    statsModal.current?.showModal()
  }

  const addFunc = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const formData = new FormData(e.currentTarget)
    setFormError(false)

    try {
      if (editingTodo) {
        const newObj: UpdateTodo = {
          name: String(formData.get('name')),
          description: String(formData.get('description')),
          priority: formData.get('priority') as TodoPriority,
          dueDate: String(formData.get('dueDate')) || null,
          userId: Number(formData.get('userId'))
        }

        await updateTodo({ id: editingTodo.id, body: newObj }).unwrap()
      } else {
        if (!formData.get('dueDate')) formData.delete('dueDate')
        await addTodo(formData).unwrap()
      }

      addModal.current?.close()
    } catch {
      setFormError(true)
    }
  }

  const addImagesFunc = async (e: FormEvent<HTMLFormElement>, id: number) => {
    e.preventDefault()
    const form = e.currentTarget
    setImageError('')

    try {
      await addTodoImages({ id, body: new FormData(form) }).unwrap()
      form.reset()
    } catch {
      setImageError('Could not add images. Check the file limits and try again.')
    }
  }

  const dltImageFunc = async (id: number) => {
    setImageError('')

    try {
      await dltTodoImage(id).unwrap()
    } catch {
      setImageError('Could not delete the image.')
    }
  }

  return (
    <section className='mt-12 space-y-4' aria-labelledby='todo-title'>
      <div className='section-header'>
        <h2 id='todo-title' className='section-title'>TODO</h2>
        <div className='actions'>
          <button onClick={openStats}>Stats</button>
          <button className='primary' onClick={() => openForm(null)}>Add todo</button>
        </div>
      </div>

      {isLoading && <p role='status'>Loading tasks…</p>}
      {isError && <p role='alert'>Could not load tasks.</p>}
      {data && !data.pages[0]?.totalCount && !isError && <p>No tasks yet.</p>}
      {deleteError && <p role='alert'>Could not delete the task.</p>}
      {statusError && <p role='alert'>Could not change the task status.</p>}

      <div className='cards'>
        {data?.pages.map((page) => page.data.map((elem) => (
          <article className='card' key={elem.id}>
            <h3>{elem.name}</h3>
            {elem.description && <p>{elem.description}</p>}
            <label className='checkbox'>
              <input
                type='checkbox'
                checked={elem.isCompleted}
                disabled={changingTodo}
                onChange={() => editTodoStatus(elem.id)}
              />
              {elem.isCompleted ? 'Done' : 'Not completed'}
            </label>
            <div className='actions'>
              <button onClick={() => openDetails(elem.id)}>Details</button>
              <button onClick={() => openForm(elem)}>Edit</button>
              <button disabled={changingTodo} onClick={() => dltToDo(elem.id)}>Delete</button>
            </div>
          </article>
        )))}
      </div>

      <div className='actions'>
        {hasNextPage && <button disabled={isFetching} onClick={() => fetchNextPage()}>Fetch more</button>}
        <button disabled={isFetching} onClick={() => refetch()}>Refetch</button>
      </div>

      <dialog
        ref={addModal}
        aria-labelledby='todo-form-title'
        onClose={(e) => e.currentTarget.querySelector('form')?.reset()}
        onCancel={(e) => { if (saving) e.preventDefault() }}
      >
        <h3 id='todo-form-title'>{editingTodo ? 'Edit todo' : 'Add todo'}</h3>
        <form key={editingTodo?.id ?? 'add'} onSubmit={addFunc}>
          <label>Name <input name='name' defaultValue={editingTodo?.name} maxLength={100} autoFocus required /></label>
          <label>Description
            <textarea name='description' defaultValue={editingTodo?.description ?? ''} maxLength={1000} required />
          </label>
          <label>User ID
            <input name='userId' type='number' min={1} max={2147483647} defaultValue={editingTodo?.userId ?? ''} required />
          </label>
          <label>Priority
            <select name='priority' defaultValue={editingTodo?.priority ?? 'medium'}>
              <option value='low'>Low</option>
              <option value='medium'>Medium</option>
              <option value='high'>High</option>
            </select>
          </label>
          <label>Due date <input name='dueDate' type='date' defaultValue={editingTodo?.dueDate ?? ''} /></label>
          {!editingTodo && (
            <label>Images
              <input name='images' type='file' accept='.jpg,.jpeg,.png,.webp,.gif' multiple required />
              <small>Up to 5 images, 5 MB each.</small>
            </label>
          )}
          {formError && <p role='alert'>Could not save the task. Check the fields and try again.</p>}
          <div className='actions'>
            <button className='primary' disabled={saving}>{saving ? 'Saving…' : 'Save'}</button>
            <button type='button' disabled={saving} onClick={() => addModal.current?.close()}>Cancel</button>
          </div>
        </form>
      </dialog>

      <dialog
        ref={detailsModal}
        aria-labelledby='todo-details-title'
        onClose={() => setTodoId(null)}
        onCancel={(e) => { if (changingImages) e.preventDefault() }}
      >
        <h3 id='todo-details-title'>{todo?.name ?? 'Todo details'}</h3>
        {!todo && !detailsError && <p role='status'>Loading task…</p>}
        {detailsError && <p role='alert'>Could not load the task.</p>}
        {todo && (
          <div className='space-y-3'>
            {todo.description && <p>{todo.description}</p>}
            <p>{todo.isCompleted ? 'Done' : 'Not completed'} · {todo.priority}</p>
            <p>{todo.owner?.name ?? 'No owner'}{todo.dueDate && ` · Due ${todo.dueDate}`}</p>
            {todo.images.length > 0 && (
              <ul className='grid grid-cols-2 gap-3'>
                {todo.images.map((image, index) => (
                  <li className='space-y-2' key={image.id}>
                    <img className='todo-image' src={image.url} alt={`Attachment ${index + 1}`} />
                    <button disabled={changingImages || detailsLoading} onClick={() => dltImageFunc(image.id)}>Delete image</button>
                  </li>
                ))}
              </ul>
            )}
            {todo.images.length < 10 ? (
              <form onSubmit={(e) => addImagesFunc(e, todo.id)}>
                <label>Images
                  <input name='images' type='file' accept='.jpg,.jpeg,.png,.webp,.gif' multiple required />
                  <small>Up to {Math.min(5, 10 - todo.images.length)} images, 5 MB each.</small>
                </label>
                <div><button disabled={changingImages || detailsLoading}>Add images</button></div>
              </form>
            ) : <p>This task has reached its limit of 10 images.</p>}
            {imageError && <p role='alert'>{imageError}</p>}
          </div>
        )}
        <button className='mt-4' disabled={changingImages} onClick={() => detailsModal.current?.close()}>Close</button>
      </dialog>

      <dialog ref={statsModal} aria-labelledby='todo-stats-title'>
        <h3 id='todo-stats-title'>Todo stats</h3>
        {statsLoading && !stats && <p role='status'>Loading stats…</p>}
        {statsError && <p role='alert'>Could not load stats.</p>}
        {stats && (
          <div className='space-y-2'>
            <p>Total {stats.total} · Done {stats.completed} · Active {stats.active} · Overdue {stats.overdue}</p>
            <p>Low {stats.byPriority.low} · Medium {stats.byPriority.medium} · High {stats.byPriority.high}</p>
          </div>
        )}
        <button className='mt-4' onClick={() => statsModal.current?.close()}>Close</button>
      </dialog>
    </section>
  )
}
