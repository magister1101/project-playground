export class ValidationError extends Error {
	constructor(message: string) {
		super(message);
		this.name = 'ValidationError';
	}
}

export function validateEmail(email: string): boolean {
	const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
	return emailRegex.test(email);
}

export function validateRequired(value: any, fieldName: string): void {
	if (value === null || value === undefined || value === '') {
		throw new ValidationError(`${fieldName} is required`);
	}
}

export function validateString(value: any, fieldName: string): void {
	if (typeof value !== 'string') {
		throw new ValidationError(`${fieldName} must be a string`);
	}
}

export function validateNumber(value: any, fieldName: string): void {
	if (typeof value !== 'number') {
		throw new ValidationError(`${fieldName} must be a number`);
	}
}

export function validateAge(value: any): void {
	if (typeof value !== 'number' || value < 18) {
		throw new ValidationError(`Age must be at least 18 years old`);
	}
}
