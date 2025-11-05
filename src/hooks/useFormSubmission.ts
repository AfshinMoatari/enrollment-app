import { useState, useCallback } from 'react'
import { extractErrorMessage } from '@utils/errorHandling'

interface UseFormSubmissionOptions<T> {
	onSubmit: (values: T) => Promise<void> | void
	onSuccess?: () => void
}

export function useFormSubmission<T>({ onSubmit, onSuccess }: UseFormSubmissionOptions<T>) {
	const [isSubmitting, setIsSubmitting] = useState(false)
	const [submitError, setSubmitError] = useState<string | null>(null)

	const handleSubmit = useCallback(
		async (values: T) => {
			setSubmitError(null)
			setIsSubmitting(true)

			try {
				await Promise.resolve(onSubmit(values))
				onSuccess?.()
			} catch (error) {
				setSubmitError(extractErrorMessage(error))
			} finally {
				setIsSubmitting(false)
			}
		},
		[onSubmit, onSuccess]
	)

	const clearError = useCallback(() => {
		setSubmitError(null)
	}, [])

	return {
		handleSubmit,
		isSubmitting,
		submitError,
		clearError,
	}
}

