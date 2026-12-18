import { QueryClient, useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import React, { useRef } from 'react'
import { addFunc, deleteUSer, getData } from './api/api'



const Users = () => {

    const addModal = useRef<HTMLDialogElement>(null)
    const formRef = useRef<HTMLFormElement>(null)

    const queryClient = useQueryClient()

   const {data , isPending } = useQuery({ queryKey: ['todos'], queryFn: getData })
    const dltmutation = useMutation({
    mutationFn: deleteUSer,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['todos'] })
    },
  })

  

   const addmutation = useMutation({
    mutationFn: addFunc,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['todos'] })
    },
  })

const addMod = (e: React.FormEvent<HTMLFormElement>) => {
  e.preventDefault()

  const formdata = new FormData(e.currentTarget)

  addmutation.mutate(formdata, )
  formRef.current?.reset()
      addModal.current?.close()
}

  const closeModal = () => {
    formRef.current?.reset()
    addModal.current?.close()
  }

   if(isPending){
    return <h1>loading....</h1>
   }


  return (
    <div>

        <button onClick={() => addModal.current?.showModal()} >Add User</button>
      {
        data?.data?.map((elem) => {
            return <div key={elem.id}>
                <h1 className='flex items-center gap-10'>Name : {elem.name}</h1>
                <button   onClick={()=> dltmutation.mutate(elem.id)}>{dltmutation.isPending ? 'deletingg....' : 'delete'}</button>
            </div>
        })
      }

      <dialog ref={addModal} className='m-auto'>
        <form ref={formRef} onSubmit={addMod} className='flex flex-col items-start gap-5'>
            <input type="file"  name='images' multiple/>
            <input type="text" placeholder='name' name='name' />
            <input type="text"  placeholder='description...' name='description' />
            <input type="number" placeholder='userid..' name='userId' />
            <button type='submit'>addd</button>
            <button onClick={closeModal} type='button'>cancel</button>
        </form>
      </dialog>

      
    </div>

    
  )
}

export default Users
