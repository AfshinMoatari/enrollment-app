import type { Enrollment } from '@types'
import { COURSES, SUBJECTS } from '../data'

export interface EnrollmentTableProps {
	items: Enrollment[]
	onEdit: (id: string) => void
	onDelete: (id: string) => void
}

export function EnrollmentTable({ items, onEdit, onDelete }: EnrollmentTableProps) {
	if (items.length === 0) {
		return (
			<div className="text-center py-12 text-gray-500 dark:text-gray-400">
				<p className="text-lg">No enrollments yet.</p>
				<p className="text-sm mt-2">Submit the form above to create your first enrollment.</p>
			</div>
		)
	}

	function getCourseName(courseId: string): string {
		return COURSES.find((c) => c.id === courseId)?.name ?? courseId
	}

	function getSubjectNames(subjectIds: string[]): string {
		return subjectIds
			.map((id) => SUBJECTS.find((s) => s.id === id)?.name ?? id)
			.join(', ')
	}

	return (
		<div className="overflow-x-auto">
			<table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
				<thead className="bg-gray-50 dark:bg-gray-900">
					<tr>
						<th className="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
							Name
						</th>
						<th className="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
							Email
						</th>
						<th className="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
							Course
						</th>
						<th className="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider hidden md:table-cell">
							Subjects
						</th>
						<th className="px-4 py-3 text-right text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
							Actions
						</th>
					</tr>
				</thead>
				<tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
					{items.map((e, index) => (
						<tr
							key={e.id}
							className="hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors animate-slide-in-up"
							style={{ animationDelay: `${index * 50}ms` }}
						>
							<td className="px-4 py-4 whitespace-nowrap">
								<div className="text-sm font-medium text-gray-900 dark:text-white">{e.studentName}</div>
							</td>
							<td className="px-4 py-4 whitespace-nowrap">
								<div className="text-sm text-gray-600 dark:text-gray-300">{e.email}</div>
							</td>
							<td className="px-4 py-4 whitespace-nowrap">
								<span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 dark:bg-blue-900/50 text-blue-800 dark:text-blue-300">
									{getCourseName(e.courseId)}
								</span>
							</td>
							<td className="px-4 py-4 hidden md:table-cell">
								<div className="text-sm text-gray-600 dark:text-gray-300 max-w-xs truncate" title={getSubjectNames(e.subjectIds)}>
									{getSubjectNames(e.subjectIds)}
								</div>
							</td>
							<td className="px-4 py-4 whitespace-nowrap text-right text-sm font-medium">
								<div className="flex items-center justify-end gap-2">
									<button
										onClick={() => onEdit(e.id)}
										className="text-blue-600 dark:text-blue-400 hover:text-blue-900 dark:hover:text-blue-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 dark:focus:ring-offset-gray-800 rounded px-3 py-1 transition-colors"
									>
										Edit
									</button>
									<button
										onClick={() => onDelete(e.id)}
										className="text-red-600 dark:text-red-400 hover:text-red-900 dark:hover:text-red-300 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2 dark:focus:ring-offset-gray-800 rounded px-3 py-1 transition-colors"
									>
										Delete
									</button>
								</div>
							</td>
						</tr>
					))}
				</tbody>
			</table>
		</div>
	)
}
