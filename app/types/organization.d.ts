export interface OrganizationDTO {
  organizeID: number
  organizeType: string
  organizeName: string
  department: string
  ministry: string
  authorizedPID: number
  authorizedFullname: string
  position: string
  addressName: string
  addressDesc: string
  ccDesc: string
  aaDesc: string
  ttDesc: string
  telephone: string
  email: string
  documentNo: string
  documentFile: string
  active: number
  addDate: string
  updDate: string | null
  addEmp: number
  updEmp: number
  addDateEmp: string
  updDateEmp: string | null
  requestPID: number
  updatePID: number
  coPID: number
  coEmail: string
  coTel: string
}

export {};
