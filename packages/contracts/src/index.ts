export type DataClassification = 'public' | 'aggregate' | 'operational' | 'personal' | 'restricted';
export type Severity = 'P1' | 'P2' | 'P3' | 'P4';

/** CloudEvents 1.0 envelope. This type deliberately excludes sensitive event payloads. */
export interface OperationalCloudEvent<TData extends OperationalEventData> {
  specversion: '1.0';
  id: string;
  type: string;
  source: string;
  subject: string;
  time: string;
  datacontenttype: 'application/json';
  data: TData;
}

export interface OperationalEventData {
  eventVersion: '1.0';
  schemaVersion: '1.0';
  placeId: string;
  nagaraId?: string;
  classification: Extract<DataClassification, 'public' | 'aggregate' | 'operational'>;
  severity: Severity;
  confidence: number;
  freshnessSeconds: number;
  correlationId?: string;
  status: string;
  summary: string;
  actionUrl: string;
}

export interface ActorContext {
  subject: string;
  roles: string[];
  organisationId: string;
  nagaraIds: string[];
  sectorIds: string[];
  mfaAuthenticated: boolean;
}

export interface ApprovalCommand {
  reason: string;
  expectedVersion: number;
  idempotencyKey: string;
}

export interface ApprovalRecord {
  approvalId: string;
  resourceId: string;
  action: string;
  actorSubject: string;
  actorRoles: string[];
  reason: string;
  approvedAt: string;
  previousHash?: string;
  eventHash: string;
}
