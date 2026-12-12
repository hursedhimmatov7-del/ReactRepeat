import { createAsyncThunk, createSlice, isFulfilled, isPending, isRejected } from '@reduxjs/toolkit'

const api = 'https://6aaa5efdff4dd5698b4e7685.mockapi.io/panel'

async function request(path = '', method = 'GET', user = undefined) {
    const options = user
        ? { method, headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(user) }
        : { method }

    const response = await fetch(api + path, options)
    if (!response.ok) throw new Error('MockAPI: HTTP ' + response.status)
    if (method !== 'DELETE') return response.json()
}

const fromApi = ({ avatar, role, ...user }) => ({ ...user, img: avatar, job: role })
const toApi = ({ img, job, name, status }) => ({ avatar: img ?? undefined, role: job, name, status })
const requestOptions = { condition: (_, { getState }) => !getState().asyncData.loading }

export const getUsers = createAsyncThunk('asyncData/getUsers', async () => {
    const users = await request()
    return users.map(fromApi)
}, requestOptions)

export const addUserAsync = createAsyncThunk('asyncData/addUser', async (user) => {
    return fromApi(await request('', 'POST', toApi(user)))
}, requestOptions)

export const editUserAsync = createAsyncThunk('asyncData/editUser', async (user) => {
    return fromApi(await request('/' + user.id, 'PUT', toApi(user)))
}, requestOptions)

export const dltUserAsync = createAsyncThunk('asyncData/dltUser', async (id) => {
    await request('/' + id, 'DELETE')
    return id
}, requestOptions)

export const chekFuncAsync = createAsyncThunk('asyncData/chekFunc', async ({ id, status }) => {
    return fromApi(await request('/' + id, 'PUT', { status: !status }))
}, requestOptions)

function replaceUser(state, { payload }) {
    state.data = state.data.map((user) => user.id === payload.id ? payload : user)
}

const asyncData = createSlice({
    name: 'asyncData',
    initialState: { data: [], loading: false, error: null },
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(getUsers.fulfilled, (state, { payload }) => {
                state.data = payload
            })
            .addCase(addUserAsync.fulfilled, (state, { payload }) => {
                state.data.push(payload)
            })
            .addCase(editUserAsync.fulfilled, replaceUser)
            .addCase(chekFuncAsync.fulfilled, replaceUser)
            .addCase(dltUserAsync.fulfilled, (state, { payload }) => {
                state.data = state.data.filter((user) => user.id !== payload)
            })
            .addMatcher(isPending, (state) => {
                state.loading = true
                state.error = null
            })
            .addMatcher(isFulfilled, (state) => {
                state.loading = false
            })
            .addMatcher(isRejected, (state, action) => {
                state.loading = false
                state.error = action.error.message
            })
    },
})

export default asyncData.reducer
