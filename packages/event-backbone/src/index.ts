import { JSONCodec, connect, type JetStreamClient, type NatsConnection } from 'nats';
import type { OperationalCloudEvent, OperationalEventData } from '@pushkaralu/contracts';

const codec = JSONCodec<OperationalCloudEvent<OperationalEventData>>();
const sourcePattern = /^ps(0[1-9]|1[0-2])-[a-z0-9-]+$/;

export function operationalSubject(event: OperationalCloudEvent<OperationalEventData>) {
  return `pushkaralu.${event.source}.${event.type.split('.').slice(-3, -1).join('.')}`;
}

/** Rejects events that cannot safely enter the shared operational stream. */
export function validateOperationalEvent(event: OperationalCloudEvent<OperationalEventData>): void {
  if (event.specversion !== '1.0' || !sourcePattern.test(event.source)) throw new Error('Invalid CloudEvent source or version.');
  if (!['public', 'aggregate', 'operational'].includes(event.data.classification)) throw new Error('Personal and restricted events are forbidden on shared operational topics.');
  if (!event.data.placeId || event.data.confidence < 0 || event.data.confidence > 1 || event.data.freshnessSeconds < 0) throw new Error('Invalid operational event data.');
}

export class EventBackbone {
  private constructor(private readonly connection: NatsConnection, private readonly jetstream: JetStreamClient) {}
  static async connect(servers = process.env.NATS_SERVERS ?? 'nats://localhost:4222') {
    const connection = await connect({ servers, name: 'pushkaralu-local-mvp' });
    return new EventBackbone(connection, connection.jetstream());
  }
  async publish(event: OperationalCloudEvent<OperationalEventData>) {
    validateOperationalEvent(event);
    const acknowledgement = await this.jetstream.publish(operationalSubject(event), codec.encode(event), { msgID: event.id });
    return { stream: acknowledgement.stream, sequence: acknowledgement.seq };
  }
  async close() { await this.connection.drain(); }
}
