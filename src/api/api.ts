import axios from "axios"


const  api = 'https://to-dos-api.softclub.tj/api/todos'

export async function getData() {
    try {
        const data = await axios.get(api)
        return data.data
    } catch (error) {
        console.log(error)
    }
}

export async function deleteUSer(id : number) {
    try {
        await axios.delete(`${api}/${id}`)
    } catch (error) {
        console.log(error)
    }
}

export async function addFunc(user) {
    try {
       const {data} =  await axios.post(api, user)
        return data.data
    } catch (error) {
        console.log(error)
    }
}


export async function getDataten() {
    try {
        const data = await axios.get("https://to-dos-api.softclub.tj/api/mock/todos")
        return data.data
    } catch (error) {
        console.log(error)
    }
}

