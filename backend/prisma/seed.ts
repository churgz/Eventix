import { prisma } from '../src/db/prisma';

async function main() {
  const count = await prisma.event.count();
  if (count === 0) {
    await prisma.event.createMany({
      data: [
        {
          title: 'Tech Conference 2025',
          description: 'A conference about cutting-edge technology.',
          date: new Date(new Date().getTime() + 7 * 24 * 60 * 60 * 1000),
          venue: 'Main Hall',
          totalTickets: 200,
          ticketsAvailable: 200,
        },
        {
          title: 'Music Festival',
          description: 'Live performances across genres.',
          date: new Date(new Date().getTime() + 30 * 24 * 60 * 60 * 1000),
          venue: 'Open Grounds',
          totalTickets: 500,
          ticketsAvailable: 500,
        },
      ],
    });
    console.log('Seeded sample events');
  } else {
    console.log('Events already present, skipping seed');
  }
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });