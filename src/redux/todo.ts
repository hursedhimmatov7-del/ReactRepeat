import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'
import type { Itodo } from '../api';

export const todoApi = createApi({
  reducerPath: 'todoApi',
  baseQuery: fetchBaseQuery({ baseUrl: 'https://to-dos-api.softclub.tj/api/todos' }),
  tagTypes: ['ToDo'],
  endpoints: (build) => ({
    getTodos: build.query<Itodo, null>({
      query: () => ``,
      providesTags: ['ToDo'],
    }),
    getfullToDo: build.infiniteQuery<Itodo, null, number>({
        infiniteQueryOptions: {
          initialPageParam: 1,
          getNextPageParam: (LastPage , allPages, lastPageParam, allPageParams) =>
            lastPageParam + 1,
        },
        providesTags: ['ToDo'],
        query({  pageParam }) {
          return `?page=${pageParam}`
        },  
      }),
      dltToDo: build.mutation<null, number>({
        query: (id) => ({
          url: `/${id}`,
          method: 'DELETE'
        }),
        invalidatesTags: ['ToDo'],
      }),
  }),
})


export const { useGetTodosQuery , useDltToDoMutation, useGetfullToDoInfiniteQuery } = todoApi