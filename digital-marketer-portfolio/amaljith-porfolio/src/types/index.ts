export interface Project {
  id: number
  title: string
  category: string
  client: string
  result: string
  image: string
  tags: string[]
}

export interface Service {
  icon: any
  title: string
  description: string
  features: string[]
  color: string
}

export interface Testimonial {
  id: number
  name: string
  role: string
  company: string
  content: string
  avatar: string
  rating: number
}

export interface ContactFormData {
  name: string
  email: string
  company?: string
  message: string
}