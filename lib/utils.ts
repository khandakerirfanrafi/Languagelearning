import { type ClassValue, clsx } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs))
}

export function formatDate(date: Date | string): string {
    const d = typeof date === 'string' ? new Date(date) : date
    return d.toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    })
}

export function calculateBandScore(score: number, maxScore: number): number {
    const percentage = (score / maxScore) * 100

    if (percentage >= 90) return 9.0
    if (percentage >= 82) return 8.5
    if (percentage >= 75) return 8.0
    if (percentage >= 67) return 7.5
    if (percentage >= 60) return 7.0
    if (percentage >= 52) return 6.5
    if (percentage >= 45) return 6.0
    if (percentage >= 37) return 5.5
    if (percentage >= 30) return 5.0
    if (percentage >= 22) return 4.5
    if (percentage >= 15) return 4.0
    if (percentage >= 10) return 3.5
    if (percentage >= 5) return 3.0
    return 2.5
}

export function formatDuration(seconds: number): string {
    const hours = Math.floor(seconds / 3600)
    const minutes = Math.floor((seconds % 3600) / 60)
    const secs = seconds % 60

    if (hours > 0) {
        return `${hours}:${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`
    }
    return `${minutes}:${secs.toString().padStart(2, '0')}`
}
