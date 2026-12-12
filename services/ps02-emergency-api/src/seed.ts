import { PrismaClient } from './generated/prisma';
const prisma=new PrismaClient();
async function main(){
 const unit=await prisma.responderUnit.upsert({where:{id:'UNIT-NA03-AMB-01'},update:{status:'available'},create:{id:'UNIT-NA03-AMB-01',jurisdictionCode:'NA03',status:'available',skills:['medical','first-aid']}});
 await prisma.responderUnit.upsert({where:{id:'UNIT-NA03-POL-02'},update:{status:'available'},create:{id:'UNIT-NA03-POL-02',jurisdictionCode:'NA03',status:'available',skills:['police','crowd-support']}});
 await prisma.incident.upsert({where:{id:'INC-2027-00091'},update:{status:'open'},create:{id:'INC-2027-00091',placeId:'GP27-GOD-NA03-C12-GH04',jurisdictionCode:'NA03',incidentType:'medical',priority:'P1',status:'open'}});
 await prisma.outboxEvent.upsert({where:{id:'seed-emergency-dispatch-00091'},update:{publishedAt:null},create:{id:'seed-emergency-dispatch-00091',aggregateType:'incident',aggregateId:'INC-2027-00091',eventType:'org.pushkaralu.emergency.dispatch.assigned.v1',payload:{specversion:'1.0',id:'seed-emergency-dispatch-00091',type:'org.pushkaralu.emergency.dispatch.assigned.v1',source:'ps02-abhaya',subject:'incident/INC-2027-00091',time:new Date().toISOString(),datacontenttype:'application/json',data:{eventVersion:'1.0',schemaVersion:'1.0',placeId:'GP27-GOD-NA03-C12-GH04',nagaraId:'NA03',classification:'operational',severity:'P1',confidence:1,freshnessSeconds:0,status:'assigned',summary:'Fictional dispatcher-approved ambulance assignment',actionUrl:'/incidents/INC-2027-00091'}}}});
 console.log(`Seeded fictional PS-02 incident, responder ${unit.id}, and dispatch outbox event.`);
}
main().finally(()=>prisma.$disconnect());
