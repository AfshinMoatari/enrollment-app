import { useEffect, useMemo, useState } from 'react'
import { COURSES, getSubjectsForCourse } from '../data'
import type { CourseId } from '@types'
import { useFormSubmission } from '@hooks/useFormSubmission'
import { ErrorDisplay } from './ErrorDisplay'
import { createEnrollmentSchema } from '@utils/enrollmentSchema'

export interface EnrollmentFormValues {
	studentName: string
	email: string
	courseId: CourseId | ''
	subjectIds: string[]
}

export interface EnrollmentFormProps {
	initialValues?: EnrollmentFormValues
	onSubmit: (values: EnrollmentFormValues) => Promise<void> | void
	existingEmails: string[]
}

export function EnrollmentForm({ initialValues, onSubmit, existingEmails }: EnrollmentFormProps) {
	const [values, setValues] = useState<EnrollmentFormValues>(
		initialValues ?? { studentName: '', email: '', courseId: '', subjectIds: [] }
	)
	const [errors, setErrors] = useState<Record<string, string>>({})

	const schema = useMemo(() => createEnrollmentSchema(existingEmails), [existingEmails])

	const { handleSubmit, isSubmitting, submitError, clearError } = useFormSubmission({
		onSubmit,
		onSuccess: () => {
			setValues({ studentName: '', email: '', courseId: '', subjectIds: [] })
		},
	})

	useEffect(() => {
		if (initialValues) setValues(initialValues)
		clearError()
	}, [initialValues, clearError])

    const availableSubjects = useMemo(() => {
        const subjects = values.courseId ? getSubjectsForCourse(values.courseId) : []
        return subjects
    }, [values.courseId])

    useEffect(() => {
		// When course changes, drop subjects that are not valid anymore
		if (!values.courseId) return
		const valid = new Set(availableSubjects.map((s) => s.id))
        setValues((prev) => ({ ...prev, subjectIds: prev.subjectIds.filter((id) => valid.has(id)) }))
	}, [values.courseId, availableSubjects])

	function update<K extends keyof EnrollmentFormValues>(key: K, val: EnrollmentFormValues[K]) {
		setValues((v) => ({ ...v, [key]: val }))
	}

	function toggleSubject(id: string) {
		setValues((v) =>
			v.subjectIds.includes(id)
				? { ...v, subjectIds: v.subjectIds.filter((x) => x !== id) }
				: { ...v, subjectIds: [...v.subjectIds, id] }
		)
	}

	async function validate(): Promise<boolean> {
        try {
			await schema.validate(values, { abortEarly: false })
			setErrors({})
			return true
		} catch (err) {
			if (err && typeof err === 'object' && 'inner' in err && Array.isArray(err.inner)) {
				const validationErrors: Record<string, string> = {}
				for (const error of err.inner) {
					if (error && typeof error === 'object' && 'path' in error && 'message' in error) {
						const path = error.path as string
						const message = error.message as string
						if (path) validationErrors[path] = message
					}
				}
                setErrors(validationErrors)
			}
			return false
		}
	}

    async function onFormSubmit(ev: React.FormEvent) {
		ev.preventDefault()
		const isValid = await validate()
        if (!isValid) return
		await handleSubmit(values)
	}

	return (
		<form onSubmit={onFormSubmit} className="space-y-6">
			<div className="space-y-2">
				<label htmlFor="studentName" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
					Student Name <span className="text-red-500 dark:text-red-400">*</span>
				</label>
				<input
					id="studentName"
					type="text"
					value={values.studentName}
					onChange={(e) => update('studentName', e.target.value)}
					aria-invalid={!!errors.studentName}
					aria-describedby="err-name"
					className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors ${
						errors.studentName
							? 'border-red-300 dark:border-red-600 bg-red-50 dark:bg-red-900/20 text-gray-900 dark:text-white'
							: 'border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white hover:border-gray-400 dark:hover:border-gray-500'
					}`}
					placeholder="Enter student name"
				/>
				{errors.studentName && (
					<p id="err-name" className="text-sm text-red-600 dark:text-red-400 mt-1 flex items-center gap-1">
						<span>⚠</span>
						{errors.studentName}
					</p>
				)}
			</div>

			<div className="space-y-2">
				<label htmlFor="email" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
					Email Address <span className="text-red-500 dark:text-red-400">*</span>
				</label>
				<input
					id="email"
					type="email"
					value={values.email}
					onChange={(e) => update('email', e.target.value)}
					aria-invalid={!!errors.email}
					aria-describedby="err-email"
					className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors ${
						errors.email
							? 'border-red-300 dark:border-red-600 bg-red-50 dark:bg-red-900/20 text-gray-900 dark:text-white'
							: 'border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white hover:border-gray-400 dark:hover:border-gray-500'
					}`}
					placeholder="student@example.com"
				/>
				{errors.email && (
					<p id="err-email" className="text-sm text-red-600 dark:text-red-400 mt-1 flex items-center gap-1">
						<span>⚠</span>
						{errors.email}
					</p>
				)}
			</div>

			<div className="space-y-2">
				<label htmlFor="courseId" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
					Course <span className="text-red-500 dark:text-red-400">*</span>
				</label>
				<select
					id="courseId"
					value={values.courseId}
					onChange={(e) => update('courseId', e.target.value as CourseId | '')}
					aria-invalid={!!errors.courseId}
					aria-describedby="err-course"
					className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors ${
						errors.courseId
							? 'border-red-300 dark:border-red-600 bg-red-50 dark:bg-red-900/20 text-gray-900 dark:text-white'
							: 'border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white hover:border-gray-400 dark:hover:border-gray-500'
					}`}
				>
					<option value="">Select a course</option>
					{COURSES.map((c) => (
						<option key={c.id} value={c.id} className="bg-white dark:bg-gray-700">
							{c.name}
						</option>
					))}
				</select>
				{errors.courseId && (
					<p id="err-course" className="text-sm text-red-600 dark:text-red-400 mt-1 flex items-center gap-1">
						<span>⚠</span>
						{errors.courseId}
					</p>
				)}
			</div>

			<div className="space-y-2">
				<fieldset className="border border-gray-300 dark:border-gray-600 rounded-lg p-4 focus-within:ring-2 focus-within:ring-blue-500 focus-within:border-blue-500 dark:focus-within:border-blue-500 transition-colors bg-gray-50/50 dark:bg-gray-800/50">
					<legend className="px-2 text-sm font-medium text-gray-700 dark:text-gray-300">
						Subjects <span className="text-red-500 dark:text-red-400">*</span> (Select at least 3)
						{values.subjectIds.length > 0 && (
							<span
								className={`ml-2 px-2 py-0.5 rounded-full text-xs font-semibold ${
									values.subjectIds.length >= 3
										? 'bg-green-100 dark:bg-green-900/50 text-green-800 dark:text-green-300'
										: 'bg-yellow-100 dark:bg-yellow-900/50 text-yellow-800 dark:text-yellow-300'
								}`}
							>
								{values.subjectIds.length}/3
							</span>
						)}
					</legend>
					{values.courseId ? (
						<div className="mt-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
							{availableSubjects.map((s) => (
								<label
									key={s.id}
									className={`flex items-center space-x-2 p-3 rounded-lg border cursor-pointer transition-all ${
										values.subjectIds.includes(s.id)
											? 'border-blue-500 dark:border-blue-400 bg-blue-50 dark:bg-blue-900/30'
											: 'border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600'
									}`}
								>
									<input
										type="checkbox"
										checked={values.subjectIds.includes(s.id)}
										onChange={() => toggleSubject(s.id)}
										className="w-4 h-4 text-blue-600 dark:text-blue-400 border-gray-300 dark:border-gray-600 rounded focus:ring-blue-500 cursor-pointer bg-white dark:bg-gray-700"
									/>
									<span className="text-sm text-gray-700 dark:text-gray-300">{s.name}</span>
								</label>
							))}
						</div>
					) : (
						<div className="mt-4 text-sm text-gray-500 dark:text-gray-400 italic">Choose a course to pick subjects.</div>
					)}
					{errors.subjectIds && (
						<p className="text-sm text-red-600 dark:text-red-400 mt-2 flex items-center gap-1">
							<span>⚠</span>
							{errors.subjectIds}
						</p>
					)}
				</fieldset>
			</div>

			{submitError && <ErrorDisplay message={submitError} onDismiss={clearError} />}

			<button
				type="submit"
				disabled={isSubmitting}
				className="w-full sm:w-auto px-8 py-3 bg-blue-600 dark:bg-blue-500 text-white font-medium rounded-lg hover:bg-blue-700 dark:hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 dark:focus:ring-offset-gray-800 disabled:opacity-50 disabled:cursor-not-allowed transition-colors shadow-md hover:shadow-lg"
			>
				{isSubmitting ? (
					<span className="flex items-center justify-center gap-2">
						<svg
							className="animate-spin h-5 w-5"
							xmlns="http://www.w3.org/2000/svg"
							fill="none"
							viewBox="0 0 24 24"
						>
							<circle
								className="opacity-25"
								cx="12"
								cy="12"
								r="10"
								stroke="currentColor"
								strokeWidth="4"
							></circle>
							<path
								className="opacity-75"
								fill="currentColor"
								d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
							></path>
						</svg>
						Submitting…
					</span>
				) : (
					'Enroll Student'
				)}
			</button>
		</form>
	)
}
