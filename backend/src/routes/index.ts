import { Router } from 'express';
import eventsRouter from './events';
import bookingsRouter from './bookings';

const router = Router();

router.get('/health', (_req, res) => {
  res.json({ success: true, status: 'ok' });
});

router.use('/events', eventsRouter);
router.use('/bookings', bookingsRouter);

export default router;