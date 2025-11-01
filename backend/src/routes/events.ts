import { Router } from 'express';
import { z } from 'zod';
import { prisma } from '../db/prisma';

const router = Router();

const createEventSchema = z.object({
  title: z.string().min(2),
  description: z.string().optional(),
  date: z.string().transform((str) => new Date(str)),
  venue: z.string().min(2),
  totalTickets: z.number().int().positive(),
});

router.get('/', async (_req, res) => {
  const events = await prisma.event.findMany({ orderBy: { date: 'asc' } });
  res.json({ success: true, data: events });
});

router.post('/', async (req, res) => {
  const parsed = createEventSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ success: false, error: parsed.error.flatten() });
  }

  const { title, description, date, venue, totalTickets } = parsed.data;

  const event = await prisma.event.create({
    data: {
      title,
      description,
      date,
      venue,
      totalTickets,
      ticketsAvailable: totalTickets,
    },
  });
  res.status(201).json({ success: true, data: event });
});

router.get('/:id', async (req, res) => {
  const id = Number(req.params.id);
  if (Number.isNaN(id)) {
    return res.status(400).json({ success: false, error: 'Invalid event id' });
  }
  const event = await prisma.event.findUnique({ where: { id } });
  if (!event) return res.status(404).json({ success: false, error: 'Not found' });
  res.json({ success: true, data: event });
});

export default router;