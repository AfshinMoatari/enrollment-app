import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { App } from '../App'
import { ThemeProvider } from '../hooks/useTheme'
import * as enrollmentService from '../services/enrollmentService'

// Mock the enrollment service
jest.mock('../services/enrollmentService', () => ({
	saveEnrollment: jest.fn().mockResolvedValue(undefined),
	createEnrollmentFromValues: jest.fn((values: any, id: string) => ({
		id,
		studentName: values.studentName,
		email: values.email,
		courseId: values.courseId,
		subjectIds: values.subjectIds,
	})),
}))

describe('App - Course Enrollment Integration', () => {
    beforeEach(() => {
        // Reset mocks
        jest.clearAllMocks()
    })

	describe('Form Submission Flow', () => {
		it('should submit a valid enrollment and display it in the table', async () => {
			const user = userEvent.setup()
			render(
				<ThemeProvider>
					<App />
				</ThemeProvider>
			)

			// Fill out the form
			await user.type(screen.getByLabelText(/student name/i), 'teststudent1')
			await user.type(screen.getByLabelText(/email/i), 'teststudent1@example.com')
			await user.selectOptions(screen.getByLabelText(/course/i), 'computer-science')

			// Select at least 3 subjects for Computer Science
			await user.click(screen.getByLabelText(/Algorithms/i))
			await user.click(screen.getByLabelText(/Databases/i))
			await user.click(screen.getByLabelText(/Web UI/i))

			// Submit the form
			await user.click(screen.getByRole('button', { name: /enroll student/i }))

			// Verify that saveEnrollment was called (mocked form submission)
			expect(enrollmentService.saveEnrollment).toHaveBeenCalledTimes(1)
			expect(enrollmentService.saveEnrollment).toHaveBeenCalledWith({
				studentName: 'teststudent1',
				email: 'teststudent1@example.com',
				courseId: 'computer-science',
				subjectIds: expect.arrayContaining(['algorithms', 'databases', 'web-ui']),
			})

			// Verify that the student's data appears correctly in the display table
			const row = await screen.findByRole('row', { name: /teststudent1/i })
			expect(within(row).getByText('teststudent1@example.com')).toBeInTheDocument()
			expect(within(row).getByText('Computer Science')).toBeInTheDocument()
		})
	})
})

