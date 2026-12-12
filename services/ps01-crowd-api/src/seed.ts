import { PrismaClient } from './generated/prisma';
const prisma = new PrismaClient();
async function main() {
  await prisma.zone.upsert({ where:{id:'CZ-GH04'}, update:{}, create:{id:'CZ-GH04',placeId:'GP27-GOD-NA03-C12-GH04',nameTe:'ఘాట్ 4 ప్రవేశ మార్గం',nameEn:'Ghat 4 approach',usableAreaSqm:850,jurisdictionCode:'NA03'} });
  await prisma.crowdObservation.create({data:{zoneId:'CZ-GH04',densityPerSqm:3.82,inflowPerMinute:72,outflowPerMinute:19,confidence:0.92,freshnessSeconds:8,observedAt:new Date(),sourceDeviceId:'edge-demo-NA03-GH04'}});
  await prisma.outboxEvent.upsert({ where:{id:'seed-crowd-alert-gh04'}, update:{publishedAt:null}, create:{id:'seed-crowd-alert-gh04',aggregateType:'crowd-zone',aggregateId:'CZ-GH04',eventType:'org.pushkaralu.crowd.alert.raised.v1',payload:{specversion:'1.0',id:'seed-crowd-alert-gh04',type:'org.pushkaralu.crowd.alert.raised.v1',source:'ps01-janapravaha',subject:'alert/seed-gh04',time:new Date().toISOString(),datacontenttype:'application/json',data:{eventVersion:'1.0',schemaVersion:'1.0',placeId:'GP27-GOD-NA03-C12-GH04',nagaraId:'NA03',classification:'aggregate',severity:'P1',confidence:0.92,freshnessSeconds:8,status:'open',summary:'Fictional local MVP crowd threshold event',actionUrl:'/zones/CZ-GH04'}}} });
  console.log('Seeded fictional PS-01 crowd zone, aggregate observation, and outbox event.');
}
main().finally(()=>prisma.$disconnect());
