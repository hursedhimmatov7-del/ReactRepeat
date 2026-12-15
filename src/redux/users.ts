import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'
import type { Idata, Idatas, Iuser } from '../api'

type EditStatus = {
  id: number
  status: boolean
}

export const usersApi = createApi({
  reducerPath: 'usersApi',

  baseQuery: fetchBaseQuery({
    baseUrl: 'https://to-dos-api.softclub.tj/api/users'
  }),

  tagTypes: ['Users'],

  endpoints: (builder) => ({
    getUsers: builder.query<Idatas, void>({
      query: () => '',
      providesTags: ['Users']
    }),
     getName: builder.query<Idatas, string>({
      query: (name) => `?search=${name}`,
      providesTags: ['Users']
    }),

    addUser: builder.mutation<null, Idata>({
      query: (newObj) => ({
        url: '',
        method: 'POST',
        body: newObj
      }),
      invalidatesTags: ['Users']
    }),

    dltUser: builder.mutation<null, number>({
      query: (id) => ({
        url: `/${id}`,
        method: 'DELETE'
      }),
      invalidatesTags: ['Users']
    }),

    updateUser: builder.mutation<null, { id: number; body: Idata }>({
      query: ({ id, body }) => ({
        url: `/${id}`,
        method: 'PUT',
        body
      }),
      invalidatesTags: ['Users']
    }),

 editStatus: builder.mutation<null, EditStatus>({
  query: ({ id, status }) => ({
    url: `/${id}/status`,
    method: 'PATCH',
    body: { status }
  }),
  invalidatesTags: ['Users']
})
  })
})

export const {
  useGetUsersQuery,
  useAddUserMutation,
  useDltUserMutation,
  useUpdateUserMutation,
  useEditStatusMutation,
  useGetNameQuery
} = usersApi