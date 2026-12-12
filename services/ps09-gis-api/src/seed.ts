import { PrismaClient } from './generated/prisma';
const prisma=new PrismaClient();
const places=[
{id:'GP27-GOD-NA03',placeType:'nagara',nameTe:'నగరం 3',nameEn:'Nagara 3',accessClassification:'operational',lifecycleState:'operational',geometryGeoJson:{type:'Point',coordinates:[81.78,17.01]}},
{id:'GP27-GOD-NA03-C12-GH04',parentPlaceId:'GP27-GOD-NA03',placeType:'ghat',nameTe:'ఘాట్ 4',nameEn:'Ghat 4',accessClassification:'operational',lifecycleState:'operational',geometryGeoJson:{type:'Point',coordinates:[81.781,17.011]}},
{id:'GP27-GOD-NA03-P04',parentPlaceId:'GP27-GOD-NA03',placeType:'parking',nameTe:'పార్కింగ్ 4',nameEn:'Parking 4',accessClassification:'public',lifecycleState:'operational',geometryGeoJson:{type:'Point',coordinates:[81.783,17.012]}},
{id:'GP27-GOD-NA03-TB28',parentPlaceId:'GP27-GOD-NA03',placeType:'toilet_block',nameTe:'మరుగుదొడ్డి 28',nameEn:'Toilet block 28',accessClassification:'public',lifecycleState:'operational',geometryGeoJson:{type:'Point',coordinates:[81.782,17.010]}}
];
async function main(){for(const place of places)await prisma.place.upsert({where:{id:place.id},update:place,create:place});console.log(`Seeded ${places.length} fictional PS-09 places.`)}
main().finally(()=>prisma.$disconnect());
