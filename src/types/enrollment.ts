import type { CourseId } from './course'

export interface Enrollment {
	id: string
	studentName: string
	email: string
	courseId: CourseId
	subjectIds: string[]
}
