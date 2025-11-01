import { Router } from 'express';
import { z } from 'zod';
import { prisma } from '../db/prisma';

const router = Router();

const createBookingSchema = z.object({
  eventId: z.number().int().positive(),
  userEmail: z.string().email(),
  quantity: z.number().int().positive(),
});

router.post('/', async (req, res) => {
  const parsed = createBookingSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ success: false, error: parsed.error.flatten() });
  }
  const { eventId, userEmail, quantity } = parsed.data;

  const result = await prisma.$transaction(async (tx) => {
    const event = await tx.event.findUnique({ where: { id: eventId } });
    if (!event) {
      return { status: 404, body: { success: false, error: 'Event not found' } };
    }
    if (event.ticketsAvailable < quantity) {
      return { status: 400, body: { success: false, error: 'Not enough tickets' } };
    }
    const updated = await tx.event.update({
      where: { id: eventId },
      data: { ticketsAvailable: event.ticketsAvailable - quantity },
    });

    const booking = await tx.booking.create({
      data: { eventId, userEmail, quantity, status: 'CONFIRMED' },
    });

    return { status: 201, body: { success: true, data: { booking, event: updated } } };
  });

  res.status(result.status).json(result.body);
});

export default router;