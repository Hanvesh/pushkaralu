import { PrismaClient } from './generated/prisma';
import { EventBackbone } from '@pushkaralu/event-backbone';
import type { OperationalCloudEvent, OperationalEventData } from '@pushkaralu/contracts';

async function main() {
  const prisma = new PrismaClient();
  const backbone = await EventBackbone.connect();
  try {
    const pending = await prisma.outboxEvent.findMany({ where: { publishedAt: null }, orderBy: { occurredAt: 'asc' }, take: 100 });
    for (const record of pending) {
      try {
        await backbone.publish(record.payload as unknown as OperationalCloudEvent<OperationalEventData>);
        await prisma.outboxEvent.update({ where: { id: record.id }, data: { publishedAt: new Date(), attempts: { increment: 1 } } });
        console.log(`Published ${record.id}.`);
      } catch (error) {
        await prisma.outboxEvent.update({ where: { id: record.id }, data: { attempts: { increment: 1 } } });
        console.error(`Failed to publish ${record.id}:`, error);
      }
    }
  } finally { await backbone.close(); await prisma.$disconnect(); }
}
void main();
