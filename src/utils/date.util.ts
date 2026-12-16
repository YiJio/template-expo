export const DateUtil = {
	formatDate(date: Date) {
		return date.toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' });
	},
	formatTime(date: Date) {
		return date.toLocaleTimeString(undefined, { hour: 'numeric', minute: '2-digit' });
	},
}
