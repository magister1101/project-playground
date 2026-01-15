import { Hono } from 'hono';
import userRoutes from './user.routes';

export const userRouter = userRoutes;

export function createUserRouter(options?: { prefix?: string }) {
	const router = new Hono();

	if (options?.prefix) {
		router.route(options.prefix, userRoutes);
	} else {
		router.route('/', userRoutes);
	}

	return router;
}
