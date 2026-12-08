export interface LeaseActivity {
  id: string;
  leaseId: string;
  actorId: string;
  activity: string;
  description: string;
  createdAt: string;
}

export interface LeaseActivityDto {
  actorName: string;
  actorRole: string;
  activity: string;
  description: string;
  createdAt: string;
}
