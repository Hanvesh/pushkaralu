import { PrismaClient } from './generated/prisma';
import { EventBackbone } from '@pushkaralu/event-backbone';
import type { OperationalCloudEvent, OperationalEventData } from '@pushkaralu/contracts';
async function main(){const prisma=new PrismaClient();const backbone=await EventBackbone.connect();try{for(const row of await prisma.outboxEvent.findMany({where:{publishedAt:null},orderBy:{occurredAt:'asc'},take:100})){try{await backbone.publish(row.payload as unknown as OperationalCloudEvent<OperationalEventData>);await prisma.outboxEvent.update({where:{id:row.id},data:{publishedAt:new Date()}});console.log(`Published ${row.id}.`)}catch(error){console.error(`Failed ${row.id}`,error)}}}finally{await backbone.close();await prisma.$disconnect();}}
void main();
