export class AppError extends Error {
	public readonly code?: string

	constructor(message: string, code?: string) {
		super(message)
		this.name = 'AppError'
		this.code = code
	}
}

export function extractErrorMessage(error: unknown): string {
	if (error instanceof AppError) {
		return error.message
	}
	if (error instanceof Error) {
		return error.message
	}
	return 'An unexpected error occurred. Please try again.'
}

export function isError(error: unknown): error is Error {
	return error instanceof Error
}

