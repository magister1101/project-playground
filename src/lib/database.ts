export interface User {
	id: string;
	email: string;
	name: string;
	age?: number;
	createdAt: string;
	updatedAt: string;
}

const users = new Map<string, User>();

export const db = {
	//create a new user
	async create(user: Omit<User, 'id' | 'createdAt' | 'updatedAt'>): Promise<User> {
		const id = crypto.randomUUID();
		const now = new Date().toISOString();

		const newUser: User = {
			id,
			...user,
			createdAt: now,
			updatedAt: now,
		};

		users.set(id, newUser);
		return newUser;
	},

	// get user by ID
	async get(id: string): Promise<User | undefined> {
		return users.get(id);
	},

	// get all users
	async getAll(): Promise<User[]> {
		return Array.from(users.values());
	},

	// update user
	async update(id: string, updates: Partial<Omit<User, 'id' | 'updatedAt'>>): Promise<User | undefined> {
		const user = users.get(id);
		if (!user) return undefined;

		const updatedUser: User = {
			...user,
			...updates,
			updatedAt: new Date().toISOString(),
		};

		users.set(id, updatedUser);
		return updatedUser;
	},

	// delete user
	async delete(id: string): Promise<boolean> {
		return users.delete(id);
	},

	// find user by email
	async findByEmail(email: string): Promise<User | undefined> {
		for (const user of users.values()) {
			if (user.email === email) return user;
		}
		return undefined;
	},
};
