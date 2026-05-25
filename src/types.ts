export interface Link {
  id: string
  title: string
  url: string
  description: string
  tags: string[]
  createdAt: number
  updatedAt: number
}

export type SortOption = 'newest' | 'oldest' | 'title'
