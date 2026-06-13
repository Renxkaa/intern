// ── /api/users types ──
export interface UserDTOType {
  userId: number
  fullName: string
  email?: string
  role?: string
  createdAt?: string
}

// ── /api/sso/login/v1/info response types ──

export interface TitleDescription {
  shortPrint: string
  fullPrint: string
}

export interface TitleLocalized {
  thai: TitleDescription
  english: TitleDescription
}

export interface TitleInfo {
  description: TitleLocalized
  titleSex: number
}

export interface SSOUser {
  personalID: number
  chipID: string
  firstName: string
  middleName: string
  lastName: string
  sex: number
  title: TitleInfo
}

export interface BranchInfo {
  code: string
  description: {
    thai: string
    english: string
  }
  type: number
}

export interface RcodeInfo {
  code: string
  description: {
    thai: string
    english: string
  }
  idCardDate: number
  parentRcode: number
  regionCode: number
  project3Date: number
  branch: BranchInfo
}

export interface WorkplaceInfo {
  code: string
  description: string
}

export interface BoraEmployee {
  rcode: RcodeInfo
  job: number
  level: number
  db: string
  place: string
  position: string
  positionManagement: string
  workplace: WorkplaceInfo
}

export interface SSOLoginInfo {
  user: SSOUser
  boraEmployee: BoraEmployee
}
