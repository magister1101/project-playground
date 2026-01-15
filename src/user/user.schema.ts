import { User } from '../lib/database';
import { validateEmail, validateRequired, validateString, validateAge, validateNumber, ValidationError } from '../lib/validation';

export interface CreateUserInput {
	email: string;
	name: string;
	age?: number;
}

export interface UpdateUserInput {
	name?: string;
	age?: number;
}

export interface UserResponse {
	id: string;
	email: string;
	name: string;
	age?: number;
	createdAt: string;
	updatedAt: string;
}

export class UserSchema {
	static validateCreate(input: any): CreateUserInput {
		validateRequired(input.email, 'email');
		validateRequired(input.name, 'name');

		validateString(input.email, 'email');
		validateString(input.name, 'name');

		if (!validateEmail(input.email)) {
			throw new ValidationError('email must be a valid email');
		}

		if (input.age !== undefined) {
			validateNumber(input.age, 'age');
			validateAge(input.age);
		}

		return {
			email: input.email,
			name: input.name,
			age: input.age,
		};
	}

	static validateUpdate(input: any): UpdateUserInput {
		const update: UpdateUserInput = {};

		if (input.name !== undefined) {
			validateString(input.name, 'name');
			update.name = input.name.trim();
		}

		if (input.age !== undefined) {
			validateNumber(input.age, 'age');
			validateAge(input.age);
			update.age = input.age;
		}

		if (Object.keys(update).length === 0) {
			throw new ValidationError('No fields to update');
		}

		return update;
	}

	static toResponse(user: any): UserResponse {
		return {
			id: user.id,
			email: user.email,
			name: user.name,
			age: user.age,
			createdAt: user.createdAt,
			updatedAt: user.updatedAt,
		};
	}
}
