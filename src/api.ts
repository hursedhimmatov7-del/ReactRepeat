export interface Iuser {
    data : Idatas[] ,
     page: number,
  pageSize: number,
  totalCount: number,
  totalPages: number
}

export type Idatas = {
     id: number,
      name: string,
      age: number,
      status: boolean,
      createdAt: string
}

export type EditStatus = {
  id: number
  status: boolean
}

export interface Itodo {
  data: Itodos[]
  page: number
  pageSize: number
  totalCount: number
  totalPages: number
}

export type Itodos = {  
    id: number
    name: string
    description: string
    isCompleted: boolean
    priority: string
    dueDate: string | null
    createdAt: string
    updatedAt: string
    userId: number
    owner: {
      id: number
      name: string
    }
    images: {
      id: number
      url: string
    }
}