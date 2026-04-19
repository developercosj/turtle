export interface User {
  id: number
  email: string
  name: string
  department: string
  gender: string
  age: number
  position: string
  nickname: string
  profileImage: string
  role: 'USER' | 'ADMIN'
  emailVerified: boolean
}

export interface Product {
  id: number
  name: string
  description: string
  estimatedPrice: number
  imageUrl: string
  emoji: string
  category: string
  tags: string[]
  likeCount: number
  likedByMe: boolean
  createdAt: string
  updatedAt: string
}

export interface ProductPage {
  content: Product[]
  totalElements: number
  totalPages: number
  currentPage: number
  size: number
}

export interface Comment {
  id: number
  content: string
  authorName: string
  authorNickname: string
  authorDepartment: string
  authorProfileImage: string
  replies: Comment[]
  createdAt: string
  updatedAt: string
  isOwner: boolean
}

export const CATEGORIES = ['의류', '생활용품', '문구/오피스', '식품', '전자기기', '뷰티', '스포츠', '기타']
