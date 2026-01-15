import { Hono } from 'hono';
import { userService } from './user.service';
import { UserSchema } from './user.schema';
import { ValidationError } from '../lib/validation';

const app = new Hono();

app.get('/', async (c) => {
	try {
		const user = await userService.getAllUsers();
		return c.json({ success: true, data: user });
	} catch (error) {
		console.error('Error fetching users:', error);
		return c.json({ success: false, error: 'Error fetching users' }, 500);
	}
});

app.get('/:id', async (c) => {
	const id = c.req.param('id');

	try {
		const user = await userService.getUser(id);
		return c.json({ success: true, data: user });
	} catch (error: any) {
		if (error.message === 'User not found') {
			return c.json({ success: false, error: 'User not found' }, 404);
		}
		console.error('Error fetching user:', error);
		return c.json({ success: false, error: 'Error fetching user' }, 500);
	}
});

app.post('/', async (c) => {
	try {
		const body = await c.req.json();
		const validatedInput = UserSchema.validateCreate(body);
		const user = await userService.createUser(validatedInput);

		return c.json(
			{
				success: true,
				data: user,
				message: 'User created successfully',
			},
			201
		);
	} catch (error: any) {
		if (error instanceof ValidationError) {
			return c.json({ success: false, error: error.message }, 400);
		}
		console.error('Error creating user:', error);
		return c.json({ success: false, error: 'Error creating user' }, 500);
	}
});

app.put('/:id', async (c) => {
	const id = c.req.param('id');

	try {
		const body = await c.req.json();
		const validatedInput = UserSchema.validateUpdate(body);
		const user = await userService.updateUser(id, validatedInput);

		return c.json(
			{
				success: true,
				data: user,
				message: 'User updated successfully',
			},
			200
		);
	} catch (error: any) {
		if (error instanceof ValidationError) {
			return c.json({ success: false, error: error.message }, 400);
		}
		if (error.message === 'User not found') {
			return c.json({ success: false, error: 'User not found' }, 404);
		}

		console.error('Error updating user:', error);
		return c.json({ success: false, error: 'Error updating user' }, 500);
	}
});

app.delete('/:id', async (c) => {
	const id = c.req.param('id');

	try {
		const result = await userService.deleteUser(id);
		return c.json({
			success: result.success,
			message: 'User deleted successfully',
		});
	} catch (error: any) {
		if (error.message == 'User not found') {
			return c.json({ success: false, error: 'User not found' }, 404);
		}
		console.error('Error deleting user:', error);
		return c.json({ success: false, error: 'Error deleting user' }, 500);
	}
});

export default app;
