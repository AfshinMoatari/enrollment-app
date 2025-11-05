import { useEffect, useState, createContext, useContext } from 'react'
import type { ReactNode } from 'react'

export type NotificationType = 'success' | 'error' | 'info'

interface NotificationProps {
	message: string
	type: NotificationType
	onClose: () => void
	autoClose?: number
}

function Notification({ message, type, onClose, autoClose = 3000 }: NotificationProps) {
    useEffect(() => {
		if (autoClose > 0) {
			const timer = setTimeout(() => {
				onClose()
			}, autoClose)
			return () => clearTimeout(timer)
		}
	}, [autoClose, onClose, type, message])

	const colors = {
		success: 'bg-green-50 dark:bg-green-900/30 border-green-200 dark:border-green-800 text-green-800 dark:text-green-200',
		error: 'bg-red-50 dark:bg-red-900/30 border-red-200 dark:border-red-800 text-red-800 dark:text-red-200',
		info: 'bg-blue-50 dark:bg-blue-900/30 border-blue-200 dark:border-blue-800 text-blue-800 dark:text-blue-200',
	}

	const icons = {
		success: '✓',
		error: '✕',
		info: 'ℹ',
	}

	return (
		<div
			className={`fixed bottom-4 right-4 z-50 p-4 rounded-lg border shadow-lg animate-slide-in-right ${colors[type]} min-w-[300px] max-w-md`}
			role="alert"
		>
			<div className="flex items-start gap-3">
				<span className="text-xl font-bold">{icons[type]}</span>
				<div className="flex-1">
					<p className="text-sm font-medium">{message}</p>
				</div>
				<button
					onClick={onClose}
					className="text-current opacity-70 hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-current rounded p-1 transition-opacity"
					aria-label="Close notification"
				>
					<svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
						<path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
					</svg>
				</button>
			</div>
		</div>
	)
}

interface NotificationContextType {
	showNotification: (message: string, type: NotificationType) => void
}

const NotificationContext = createContext<NotificationContextType | undefined>(undefined)

export function useNotification() {
	const context = useContext(NotificationContext)
	if (!context) {
		throw new Error('useNotification must be used within NotificationProvider')
	}
	return context
}

export function NotificationProvider({ children }: { children: ReactNode }) {
	const [notification, setNotification] = useState<{ message: string; type: NotificationType } | null>(null)

    const showNotification = (message: string, type: NotificationType) => {
        setNotification({ message, type })
    }

    const closeNotification = () => {
        setNotification(null)
    }

	return (
		<NotificationContext.Provider value={{ showNotification }}>
			{children}
			{notification && (
				<Notification message={notification.message} type={notification.type} onClose={closeNotification} />
			)}
		</NotificationContext.Provider>
	)
}

