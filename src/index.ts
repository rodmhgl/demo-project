import express, { Request, Response } from 'express';
import usersRouter from './api/users';
import { login } from './auth/login';
import { LoginRequest } from './types';

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

app.get('/health', (_req: Request, res: Response) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

app.use('/api/users', usersRouter);

app.post('/api/login', (req: Request, res: Response) => {
  const credentials = req.body as LoginRequest;
  const result = login(credentials);

  if (!result) {
    res.status(401).json({ error: 'Invalid credentials' });
    return;
  }

  res.json(result);
});

// TODO: Add graceful shutdown handling
const server = app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});

export { app, server };
