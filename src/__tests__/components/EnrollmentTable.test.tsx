import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { EnrollmentTable } from '../../components/EnrollmentTable'
import type { Enrollment } from '../../types'

describe('EnrollmentTable Component', () => {
	const mockEnrollments: Enrollment[] = [
		{
			id: '1',
			studentName: 'teststudent1',
			email: 'teststudent1@example.com',
			courseId: 'computer-science',
			subjectIds: ['algorithms', 'databases'],
		},
		{
			id: '2',
			studentName: 'teststudent2',
			email: 'teststudent2@example.com',
			courseId: 'business',
			subjectIds: ['marketing', 'finance'],
		},
	]

	const mockOnEdit = jest.fn()
	const mockOnDelete = jest.fn()

	beforeEach(() => {
		mockOnEdit.mockClear()
		mockOnDelete.mockClear()
	})

	describe('Empty State', () => {
		it('should display empty state message when no enrollments', () => {
			render(<EnrollmentTable items={[]} onEdit={mockOnEdit} onDelete={mockOnDelete} />)

			expect(screen.getByText(/no enrollments yet/i)).toBeInTheDocument()
		})
	})

	describe('Data Display', () => {
		it('should render all enrollment data correctly', () => {
			render(
				<EnrollmentTable items={mockEnrollments} onEdit={mockOnEdit} onDelete={mockOnDelete} />
			)

			expect(screen.getByText('teststudent1')).toBeInTheDocument()
			expect(screen.getByText('teststudent1@example.com')).toBeInTheDocument()
			expect(screen.getByText('teststudent2')).toBeInTheDocument()
			expect(screen.getByText('teststudent2@example.com')).toBeInTheDocument()
		})

		it('should render correct course names', () => {
			render(
				<EnrollmentTable items={mockEnrollments} onEdit={mockOnEdit} onDelete={mockOnDelete} />
			)

			expect(screen.getByText('Computer Science')).toBeInTheDocument()
			expect(screen.getByText('Business')).toBeInTheDocument()
		})
	})

	describe('Actions', () => {
		it('should call onEdit when edit button is clicked', async () => {
			const user = userEvent.setup()
			render(
				<EnrollmentTable items={mockEnrollments} onEdit={mockOnEdit} onDelete={mockOnDelete} />
			)

			const editButtons = screen.getAllByText(/edit/i)
			await user.click(editButtons[0])

			expect(mockOnEdit).toHaveBeenCalledWith('1')
		})

		it('should call onDelete when delete button is clicked', async () => {
			const user = userEvent.setup()
			render(
				<EnrollmentTable items={mockEnrollments} onEdit={mockOnEdit} onDelete={mockOnDelete} />
			)

			const deleteButtons = screen.getAllByText(/delete/i)
			await user.click(deleteButtons[0])

			expect(mockOnDelete).toHaveBeenCalledWith('1')
		})
	})
})

