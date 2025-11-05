import type { CourseId } from './course'

export interface Subject {
	id: string
	name: string
	courses: CourseId[]
}
