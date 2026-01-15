import { db } from '../lib/database';
import { ValidationError } from '../lib/validation';
import { UserSchema, CreateUserInput, UpdateUserInput, UserResponse } from './user.schema';

export class UserService {
	async createUser(input: CreateUserInput): Promise<UserResponse> {
		const existingUser = await db.findByEmail(input.email);
		if (existingUser) {
			throw new ValidationError('User already exists');
		}

		const user = await db.create(input);
		return UserSchema.toResponse(user);
	}

	async getUser(id: string): Promise<UserResponse> {
		const user = await db.get(id);
		if (!user) {
			throw new ValidationError('User not found');
		}
		return UserSchema.toResponse(user);
	}

	async getAllUsers(): Promise<UserResponse[]> {
		const users = await db.getAll();
		return users.map(UserSchema.toResponse);
	}
	async updateUser(id: string, input: UpdateUserInput): Promise<UserResponse> {
		const user = await db.update(id, input);
		if (!user) {
			throw new ValidationError('User not found');
		}
		return UserSchema.toResponse(user);
	}

	async deleteUser(id: string): Promise<{ success: boolean }> {
		const deleted = await db.delete(id);
		if (!deleted) {
			throw new ValidationError('User not found');
		}
		return { success: true };
	}
}

export const userService = new UserService();
