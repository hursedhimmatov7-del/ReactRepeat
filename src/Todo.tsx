import React from 'react'
import { useDltToDoMutation, useGetfullToDoInfiniteQuery, useGetTodosQuery } from './redux/todo';

export const Todo = () => {
  
  const { data , fetchNextPage , refetch } = useGetfullToDoInfiniteQuery(null)
  const [dltToDo] = useDltToDoMutation()
   const handleNextPage = async () => {
    await fetchNextPage()
  }

  const handleRefetch = async () => {
    await refetch()
  }

  return (
    <div>
     <div className='flex flex-col items-start w-325 m-auto gap-7 my-10'>
        <h1>TODO</h1>
      <div className='w-full flex flex-wrap gap-6'>
     {
        data?.pages.map((page) => ( 
            page.data.map((elem , index) => (
                <div className='w-[30%] border border-gray-300 rounded-md p-4' key={elem.id}>
                    <h1>{index + 1}</h1>
                    <h1>{elem.name}</h1>
                    <h1>{elem.description}</h1>
                    <h1>{elem.isCompleted ? 'Done' : 'Not Completed'}</h1>
                    <button onClick={() => dltToDo(elem.id)}>Delete</button>
                </div>
            ))
        ))
     }
      </div>
      <button onClick={() => handleNextPage()}>Fetch More</button>
      <button onClick={() => handleRefetch()}>Refetch</button>
    </div>
  </div>
);
};
