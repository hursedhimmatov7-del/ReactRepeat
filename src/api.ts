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

export type Idata = Pick<Idatas, 'name' | 'age' | 'status'>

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
    description: string | null
    isCompleted: boolean
    priority: TodoPriority
    dueDate: string | null
    createdAt: string
    updatedAt: string
    userId: number | null
    owner: {
      id: number
      name: string
    } | null
    images: {
      id: number
      url: string
    }[]
}

export type TodoPriority = 'low' | 'medium' | 'high'

export type TodoParams = {
  userId?: number
  search?: string
  isCompleted?: boolean
  priority?: TodoPriority
  sortBy?: 'createdAt' | 'name' | 'dueDate' | 'priority'
  sortOrder?: 'asc' | 'desc'
  page?: number
  pageSize?: number
}

export type UpdateTodo = {
  name: string
  description: string
  priority?: TodoPriority | null
  dueDate?: string | null
  userId: number
}

export type TodoStats = {
  total: number
  completed: number
  active: number
  overdue: number
  byPriority: {
    low: number
    medium: number
    high: number
  }
}

export type TodoReset = {
  deleted: number
}
