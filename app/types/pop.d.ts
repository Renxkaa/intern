export interface PopDTO {
  pid: number
  age: number
  dateOfBirth: number
  firstName: string
  hid: number
  lastName: string
  middleName: string
  nationality: {
    code: number
    description: string
  }
  popStatus: {
    code: number
    description: string
  }
  sex: {
    code: number
    description: string
  }
  title: {
    code: number
    description: string
    titleSex: number
    titleMonkDescription: string
  }
  blood: {
    code: number
    description: string
  }
  addDate: number
  addStatus: {
    code: number
    description: string
  }
}
