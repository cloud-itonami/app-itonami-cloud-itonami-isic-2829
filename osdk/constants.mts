export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-2829" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-282-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.specialpurposemachineryplantoperations" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic2829" as const;
export const ONTOLOGY_DISPLAY_NAME = "Special-Purpose Machinery Plant Operations" as const;
export const ONTOLOGY_SUMMARY = "Ontology for ISIC 2829 special-purpose machinery plant operations covering production batches, equipment maintenance, safety flags, and shipment coordination." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/special-purpose-machinery-plant-operations-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ProductionBatch": "entityId",
  "FabricationEquipment": "entityId",
  "MaintenanceSchedule": "entityId",
  "SafetyConcernFlag": "entityId",
  "OutboundShipment": "entityId",
  "AuditLedgerEntry": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "open-production-batch": {
    "objectType": "ProductionBatch",
    "primaryKey": "entityId"
  },
  "schedule-equipment-maintenance": {
    "objectType": "MaintenanceSchedule",
    "primaryKey": "entityId"
  },
  "flag-safety-concern": {
    "objectType": "SafetyConcernFlag",
    "primaryKey": "entityId"
  },
  "dispatch-outbound-shipment": {
    "objectType": "OutboundShipment",
    "primaryKey": "entityId"
  },
  "append-audit-ledger-entry": {
    "objectType": "AuditLedgerEntry",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
