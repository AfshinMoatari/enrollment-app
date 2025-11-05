import type { Course, CourseId, Subject } from '@types'

export const COURSES: Course[] = [
	{ id: 'computer-science', name: 'Computer Science' },
	{ id: 'business', name: 'Business' },
	{ id: 'design', name: 'Design' },
]

export const SUBJECTS: Subject[] = [
	{ id: 'algorithms', name: 'Algorithms', courses: ['computer-science'] },
	{ id: 'databases', name: 'Databases', courses: ['computer-science', 'business'] },
	{ id: 'web-ui', name: 'Web UI', courses: ['computer-science', 'design'] },
	{ id: 'finance-101', name: 'Finance 101', courses: ['business'] },
	{ id: 'marketing', name: 'Marketing Fundamentals', courses: ['business', 'design'] },
	{ id: 'ux', name: 'User Experience', courses: ['design'] },
	{ id: 'project-mgmt', name: 'Project Management', courses: ['business', 'computer-science', 'design'] },
]

export function getSubjectsForCourse(courseId: CourseId): Subject[] {
	return SUBJECTS.filter((s) => s.courses.includes(courseId))
}
