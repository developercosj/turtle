import client from './client'
import type { User } from '../types'

export interface SignupData {
  email: string
  password: string
  name: string
  department: string
  gender: string
  age: number
  position: string
  nickname: string
}

export interface AuthResponse {
  token: string
  user: User
}

export const signup = (data: SignupData) =>
  client.post<AuthResponse>('/auth/signup', data).then((r) => r.data)

export const login = (email: string, password: string) =>
  client.post<AuthResponse>('/auth/login', { email, password }).then((r) => r.data)

export const getMe = () =>
  client.get<User>('/auth/me').then((r) => r.data)
