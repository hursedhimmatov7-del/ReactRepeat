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