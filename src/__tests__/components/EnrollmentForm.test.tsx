import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { EnrollmentForm } from '../../components/EnrollmentForm'
import { ThemeProvider } from '../../hooks/useTheme'
import type { EnrollmentFormValues } from '../../components/EnrollmentForm'

describe('EnrollmentForm Component', () => {
	const mockOnSubmit = jest.fn()
	const existingEmails: string[] = []

	const renderForm = (initialValues?: EnrollmentFormValues) => {
		return render(
			<ThemeProvider>
				<EnrollmentForm
					initialValues={initialValues}
					onSubmit={mockOnSubmit}
					existingEmails={existingEmails}
				/>
			</ThemeProvider>
		)
	}

	beforeEach(() => {
		mockOnSubmit.mockClear()
	})

	describe('Form Fields', () => {
		it('should render all required form fields', () => {
			renderForm()

			expect(screen.getByLabelText(/student name/i)).toBeInTheDocument()
			expect(screen.getByLabelText(/email/i)).toBeInTheDocument()
			expect(screen.getByLabelText(/course/i)).toBeInTheDocument()
			expect(screen.getAllByText(/subjects/i)[0]).toBeInTheDocument()
			expect(screen.getByRole('button', { name: /enroll student/i })).toBeInTheDocument()
		})
	})

	describe('Form Validation', () => {
		it('should prevent submission with empty fields', async () => {
			const user = userEvent.setup()
			renderForm()

			await user.click(screen.getByRole('button', { name: /enroll student/i }))

			expect(mockOnSubmit).not.toHaveBeenCalled()
		})

		it('should require at least 3 subjects', async () => {
			const user = userEvent.setup()
			renderForm()

			await user.type(screen.getByLabelText(/student name/i), 'teststudent1')
			await user.type(screen.getByLabelText(/email/i), 'teststudent1@example.com')
			await user.selectOptions(screen.getByLabelText(/course/i), 'computer-science')

			// Select only 2 subjects (should fail)
			await user.click(screen.getByLabelText(/Algorithms/i))
			await user.click(screen.getByLabelText(/Databases/i))

			await user.click(screen.getByRole('button', { name: /enroll student/i }))

			expect(mockOnSubmit).not.toHaveBeenCalled()
		})
	})

	describe('Course Selection', () => {
		it('should update available subjects when course changes', async () => {
			const user = userEvent.setup()
			renderForm()

			await user.selectOptions(screen.getByLabelText(/course/i), 'computer-science')

			// Computer Science subjects should appear
			expect(screen.getByLabelText(/Algorithms/i)).toBeInTheDocument()
			expect(screen.getByLabelText(/Databases/i)).toBeInTheDocument()

			await user.selectOptions(screen.getByLabelText(/course/i), 'business')

			// Business subjects should appear instead
			expect(screen.getByLabelText(/Marketing/i)).toBeInTheDocument()
			expect(screen.getByLabelText(/Finance/i)).toBeInTheDocument()
		})
	})
})

