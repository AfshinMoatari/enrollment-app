interface ConfirmDialogProps {
	isOpen: boolean
	title: string
	message: string
	confirmText?: string
	cancelText?: string
	onConfirm: () => void
	onCancel: () => void
	type?: 'danger' | 'warning'
}

export function ConfirmDialog({
	isOpen,
	title,
	message,
	confirmText = 'Confirm',
	cancelText = 'Cancel',
	onConfirm,
	onCancel,
	type = 'danger',
}: ConfirmDialogProps) {
	if (!isOpen) return null

	const colors =
		type === 'danger'
			? 'bg-red-600 hover:bg-red-700 dark:bg-red-500 dark:hover:bg-red-600'
			: 'bg-yellow-600 hover:bg-yellow-700 dark:bg-yellow-500 dark:hover:bg-yellow-600'

	return (
		<div
			className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 dark:bg-black/70 backdrop-blur-sm animate-fade-in"
			onClick={onCancel}
		>
			<div
				className="bg-white dark:bg-gray-800 rounded-lg shadow-xl p-6 max-w-md w-full mx-4 border border-gray-200 dark:border-gray-700 animate-scale-in"
				onClick={(e) => e.stopPropagation()}
			>
				<h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">{title}</h3>
				<p className="text-sm text-gray-600 dark:text-gray-300 mb-6">{message}</p>
				<div className="flex gap-3 justify-end">
					<button
						onClick={onCancel}
						className="px-4 py-2 text-sm font-medium text-gray-700 dark:text-gray-300 bg-gray-100 dark:bg-gray-700 rounded-md hover:bg-gray-200 dark:hover:bg-gray-600 focus:outline-none focus:ring-2 focus:ring-gray-500 transition-colors"
					>
						{cancelText}
					</button>
					<button
						onClick={onConfirm}
						className={`px-4 py-2 text-sm font-medium text-white rounded-md focus:outline-none focus:ring-2 focus:ring-offset-2 dark:focus:ring-offset-gray-800 transition-colors ${colors}`}
					>
						{confirmText}
					</button>
				</div>
			</div>
		</div>
	)
}

