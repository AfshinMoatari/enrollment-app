import type { Enrollment, CourseId } from '@types'
import type { EnrollmentFormValues } from '@components/EnrollmentForm'
import { AppError } from '@utils/errorHandling'

/**
 * Fake HTTP request to save enrollment.
 */
export async function saveEnrollment(_values: EnrollmentFormValues): Promise<void> {
	return new Promise((resolve, reject) => {
		setTimeout(() => {
			// Simulate failures (10% chance here)
			if (Math.random() < 0.1) {
				reject(
					new AppError('Failed to save enrollment. Please try again.', 'ENROLLMENT_SAVE_FAILED')
				)
			} else {
				resolve(undefined)
			}
		}, 200)
	})
}

export function createEnrollmentFromValues(values: EnrollmentFormValues, id: string): Enrollment {
	return {
		id,
		studentName: values.studentName,
		email: values.email,
		courseId: values.courseId as CourseId,
		subjectIds: values.subjectIds,
	}
}

