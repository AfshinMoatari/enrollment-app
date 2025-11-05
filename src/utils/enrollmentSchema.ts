import * as yup from 'yup'
import type { CourseId } from '@types'

export function createEnrollmentSchema(existingEmails: string[]) {
	return yup.object({
		studentName: yup.string().trim().required('Name is required'),
		email: yup
			.string()
			.trim()
			.required('Email is required')
			.email('Enter a valid email')
			.test('unique-email', 'Email already used', (value) => {
				if (!value) return true
				return !existingEmails.includes(value.toLowerCase())
			}),
		courseId: yup
			.string()
			.required('Choose a course')
			.oneOf(['computer-science', 'business', 'design'] as CourseId[], 'Choose a course'),
		subjectIds: yup
			.array()
			.of(yup.string())
			.min(3, 'Select at least 3 subjects')
			.required('Select at least 3 subjects'),
	})
}

export type EnrollmentSchema = ReturnType<typeof createEnrollmentSchema>

