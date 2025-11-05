interface ErrorDisplayProps {
	message: string
	onDismiss?: () => void
}

export function ErrorDisplay({ message, onDismiss }: ErrorDisplayProps) {
	return (
		<div
			className="bg-red-50 dark:bg-red-900/30 border border-red-200 dark:border-red-800 rounded-lg p-4 flex items-start justify-between gap-4"
			role="alert"
		>
			<div className="flex items-start gap-2 flex-1">
				<span className="text-red-600 dark:text-red-400 text-lg">⚠️</span>
				<span className="text-red-800 dark:text-red-200 text-sm">{message}</span>
			</div>
			{onDismiss && (
				<button
					type="button"
					onClick={onDismiss}
					className="text-red-600 dark:text-red-400 hover:text-red-800 dark:hover:text-red-300 focus:outline-none focus:ring-2 focus:ring-red-500 rounded p-1 transition-colors"
					aria-label="Dismiss error"
				>
					<svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
						<path
							strokeLinecap="round"
							strokeLinejoin="round"
							strokeWidth={2}
							d="M6 18L18 6M6 6l12 12"
						/>
					</svg>
				</button>
			)}
		</div>
	)
}

