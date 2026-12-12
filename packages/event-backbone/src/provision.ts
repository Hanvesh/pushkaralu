import { connect } from 'nats';

const servers = process.env.NATS_SERVERS ?? 'nats://localhost:4222';
const connection = await connect({ servers, name: 'pushkaralu-stream-provisioner' });
const manager = await connection.jetstreamManager();

async function ensureStream(name: string, subjects: string[]) {
  try { await manager.streams.info(name); console.log(`Stream ${name} already exists.`); }
  catch { await manager.streams.add({ name, subjects, max_msgs_per_subject: 10000, duplicate_window: 120_000_000_000 }); console.log(`Created stream ${name}.`); }
}

await ensureStream('PUSHKARALU_OPERATIONS', ['pushkaralu.>']);
await ensureStream('PUSHKARALU_DLQ', ['deadletter.>']);
await connection.drain();
