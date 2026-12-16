import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'
import type { Itodo, Itodos, TodoParams, TodoReset, TodoStats, UpdateTodo } from '../api'

export const todoApi = createApi({
  reducerPath: 'todoApi',
  baseQuery: fetchBaseQuery({ baseUrl: 'https://to-dos-api.softclub.tj/api' }),
  tagTypes: ['ToDo'],
  endpoints: (build) => ({
    getTodos: build.query<Itodo, TodoParams | null>({
      query: (params) => ({ url: '/todos', params: params ?? undefined }),
      providesTags: ['ToDo'],
    }),

    getfullToDo: build.infiniteQuery<Itodo, Omit<TodoParams, 'page'> | null, number>({
      infiniteQueryOptions: {
        initialPageParam: 1,
        getNextPageParam: (lastPage) =>
          lastPage.page < lastPage.totalPages ? lastPage.page + 1 : undefined,
      },
      query: ({ queryArg, pageParam }) => ({
        url: '/todos',
        params: { ...queryArg, page: pageParam }
      }),
      providesTags: ['ToDo'],
    }),

    getTodo: build.query<Itodos, number>({
      query: (id) => `/todos/${id}`,
      providesTags: ['ToDo'],
    }),

    getTodoStats: build.query<TodoStats, number | void>({
      query: (userId) => ({ url: '/todos/stats', params: { userId } }),
      providesTags: ['ToDo'],
    }),

    addTodo: build.mutation<Itodos, FormData>({
      query: (body) => ({
        url: '/todos',
        method: 'POST',
        body
      }),
      invalidatesTags: ['ToDo'],
    }),

    updateTodo: build.mutation<Itodos, { id: number; body: UpdateTodo }>({
      query: ({ id, body }) => ({
        url: `/todos/${id}`,
        method: 'PUT',
        body
      }),
      invalidatesTags: ['ToDo'],
    }),

    dltToDo: build.mutation<null, number>({
      query: (id) => ({
        url: `/todos/${id}`,
        method: 'DELETE'
      }),
      invalidatesTags: ['ToDo'],
    }),

    editTodoStatus: build.mutation<Itodos, number>({
      query: (id) => ({
        url: `/todos/${id}/status`,
        method: 'PATCH'
      }),
      invalidatesTags: ['ToDo'],
    }),

    addTodoImages: build.mutation<Itodos, { id: number; body: FormData }>({
      query: ({ id, body }) => ({
        url: `/todos/${id}/images`,
        method: 'POST',
        body
      }),
      invalidatesTags: ['ToDo'],
    }),

    dltTodoImage: build.mutation<null, number>({
      query: (id) => ({
        url: `/todos/images/${id}`,
        method: 'DELETE'
      }),
      invalidatesTags: ['ToDo'],
    }),

    addMockTodos: build.mutation<Itodos[], void>({
      query: () => ({
        url: '/mock/todos',
        method: 'POST'
      }),
      invalidatesTags: ['ToDo'],
    }),

    resetTodos: build.mutation<TodoReset, string>({
      query: (password) => ({
        url: '/reset/todos',
        method: 'DELETE',
        headers: { 'x-reset-password': password }
      }),
      invalidatesTags: ['ToDo'],
    }),
  }),
})


export const {
  useGetTodosQuery,
  useGetfullToDoInfiniteQuery,
  useGetTodoQuery,
  useGetTodoStatsQuery,
  useLazyGetTodoStatsQuery,
  useAddTodoMutation,
  useUpdateTodoMutation,
  useDltToDoMutation,
  useEditTodoStatusMutation,
  useAddTodoImagesMutation,
  useDltTodoImageMutation,
  useAddMockTodosMutation,
  useResetTodosMutation
} = todoApi
