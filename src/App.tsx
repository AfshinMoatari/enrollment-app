import { useMemo, useState, useEffect } from 'react'
import type { CourseId, Enrollment } from '@types'
import { EnrollmentForm } from '@components/EnrollmentForm'
import type { EnrollmentFormValues } from '@components/EnrollmentForm'
import { EnrollmentTable } from './components/EnrollmentTable'
import { saveEnrollment, createEnrollmentFromValues } from './services/enrollmentService'
import { ThemeToggle } from './components/ThemeToggle'
import { NotificationProvider, useNotification } from './components/Notification'
import { ConfirmDialog } from './components/ConfirmDialog'

function generateId(): string {
	return Math.random().toString(36).slice(2, 10)
}

function AppContent() {
    const [enrollments, setEnrollments] = useState<Enrollment[]>([])
	const [editingId, setEditingId] = useState<string | null>(null)
	const [deletingId, setDeletingId] = useState<string | null>(null)
	const { showNotification } = useNotification()

    useEffect(() => {}, [])

	const existingEmails = useMemo(() => {
		const emails = enrollments
			.filter((e) => (editingId ? e.id !== editingId : true))
			.map((e) => e.email.trim().toLowerCase())
		return emails
	}, [enrollments, editingId])

	const initialValues: EnrollmentFormValues | undefined = useMemo(() => {
		if (!editingId) return undefined
		const e = enrollments.find((x) => x.id === editingId)
        if (!e) return undefined
		return {
			studentName: e.studentName,
			email: e.email,
			courseId: e.courseId,
			subjectIds: e.subjectIds,
		}
	}, [editingId, enrollments])

    async function handleSubmit(values: EnrollmentFormValues) {

		await saveEnrollment(values)

        if (editingId) {

			setEnrollments((prev) =>
				prev.map((e) =>
					e.id === editingId
						? {
								...e,
								studentName: values.studentName,
								email: values.email,
								courseId: values.courseId as CourseId,
								subjectIds: values.subjectIds,
							}
						: e
				)
			)
			setEditingId(null)
            showNotification('Enrollment updated successfully!', 'success')
		} else {
			const newItem = createEnrollmentFromValues(values, generateId())

			setEnrollments((prev) => [newItem, ...prev])
			showNotification('Student enrolled successfully!', 'success')
		}
	}

    function handleDelete(id: string) {
        setDeletingId(id)
    }

	function confirmDelete() {
		if (!deletingId) return
		const enrollment = enrollments.find((e) => e.id === deletingId)

		setEnrollments((prev) => prev.filter((e) => e.id !== deletingId))
		setDeletingId(null)
		showNotification(`Enrollment for ${enrollment?.studentName} deleted successfully`, 'success')
	}

	return (
		<>
			<ThemeToggle />
			<div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800 py-8 px-4 sm:px-6 lg:px-8 transition-colors duration-200">
				<div className="max-w-4xl mx-auto">
					<div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg dark:shadow-xl dark:shadow-gray-900/50 p-6 sm:p-8 lg:p-10 mb-8 border border-gray-200 dark:border-gray-700 transition-colors duration-200">
						<h1 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-2">Course Enrollment</h1>
						<p className="text-gray-600 dark:text-gray-300 text-sm sm:text-base">
							App for enrolling students into courses.
						</p>
					</div>

					{editingId && (
						<div className="bg-blue-50 dark:bg-blue-900/30 border border-blue-200 dark:border-blue-700 rounded-lg p-4 mb-6 flex items-center justify-between transition-colors duration-200">
							<span className="text-blue-800 dark:text-blue-200 font-medium">Editing existing enrollment…</span>
							<button
								onClick={() => setEditingId(null)}
								className="px-4 py-2 text-sm font-medium text-blue-700 dark:text-blue-300 bg-white dark:bg-gray-800 border border-blue-300 dark:border-blue-600 rounded-md hover:bg-blue-50 dark:hover:bg-blue-900/50 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 dark:focus:ring-offset-gray-800 transition-colors"
							>
								Cancel
							</button>
						</div>
					)}

					<div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg dark:shadow-xl dark:shadow-gray-900/50 p-6 sm:p-8 lg:p-10 mb-8 border border-gray-200 dark:border-gray-700 transition-colors duration-200">
						<EnrollmentForm
							key={editingId ?? 'new'}
							initialValues={initialValues}
							onSubmit={handleSubmit}
							existingEmails={existingEmails}
						/>
					</div>

					<div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg dark:shadow-xl dark:shadow-gray-900/50 p-6 sm:p-8 lg:p-10 border border-gray-200 dark:border-gray-700 transition-colors duration-200">
						<h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Submissions</h2>
						<EnrollmentTable items={enrollments} onEdit={(id) => setEditingId(id)} onDelete={handleDelete} />
					</div>
				</div>
			</div>

			<ConfirmDialog
				isOpen={deletingId !== null}
				title="Delete Enrollment"
				message={`Are you sure you want to delete the enrollment for ${enrollments.find((e) => e.id === deletingId)?.studentName || 'this student'}? This action cannot be undone.`}
				confirmText="Delete"
				cancelText="Cancel"
				onConfirm={confirmDelete}
				onCancel={() => setDeletingId(null)}
				type="danger"
			/>
		</>
	)
}

export function App() {
	return (
		<NotificationProvider>
			<AppContent />
		</NotificationProvider>
	)
}
