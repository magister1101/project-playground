import { Hono } from 'hono';
import { userRoutes } from './user/user.index';

const app = new Hono();

app.get('/health', (c) => {
	return c.json({ status: 'ok', timestamp: new Date().toISOString() });
});

app.route('/users', userRoutes);

app.notFound((c) => {
	return c.json({ error: 'Not found' }, 404);
});

app.onError((err, c) => {
	console.error(err);
	return c.json({ error: 'Internal server error' }, 500);
});

export default app;
