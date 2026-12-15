import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isic-2829 under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objProductionBatch = defineObject({
  apiName: "ProductionBatch",
  displayName: "Production Batch",
  pluralDisplayName: "Production Batchs",
  description: "A manufacturing batch of special-purpose machinery products tracked through the plant.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    productType: str(),
    registrationAccuracy: dbl(),
    quantity: int(),
    defectRate: dbl(),
    batchOpenedAt: ts(),
    batchClosedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objFabricationEquipment = defineObject({
  apiName: "FabricationEquipment",
  displayName: "Fabrication Equipment",
  pluralDisplayName: "Fabrication Equipments",
  description: "A piece of fabrication, assembly, or commissioning bench equipment used in the plant.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    equipmentName: str(),
    equipmentCategory: str(),
    lastMaintenanceAt: ts(),
    operationalStatus: str(),
    isCalibrated: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMaintenanceSchedule = defineObject({
  apiName: "MaintenanceSchedule",
  displayName: "Maintenance Schedule",
  pluralDisplayName: "Maintenance Schedules",
  description: "A scheduled maintenance event for a piece of fabrication or assembly equipment.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    scheduledDate: ts(),
    maintenanceType: str(),
    estimatedDurationMinutes: int(),
    isCompleted: bool(),
    completedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSafetyConcernFlag = defineObject({
  apiName: "SafetyConcernFlag",
  displayName: "Safety Concern Flag",
  pluralDisplayName: "Safety Concern Flags",
  description: "A flagged safety concern related to plant operations, equipment, or production.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    concernDescription: str(),
    severityLevel: str(),
    flaggedAt: ts(),
    isResolved: bool(),
    resolvedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objOutboundShipment = defineObject({
  apiName: "OutboundShipment",
  displayName: "Outbound Shipment",
  pluralDisplayName: "Outbound Shipments",
  description: "An outbound shipment of finished special-purpose machinery products.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    destinationRegion: str(),
    shippingMethod: str(),
    totalWeightKg: dbl(),
    shippedAt: ts(),
    isDelivered: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAuditLedgerEntry = defineObject({
  apiName: "AuditLedgerEntry",
  displayName: "Audit Ledger Entry",
  pluralDisplayName: "Audit Ledger Entrys",
  description: "An append-only audit ledger entry recording a governance or operational event.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    eventType: str(),
    actorIdentity: str(),
    occurredAt: ts(),
    payloadHash: str(),
    isImmutable: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkProducesBatch = defineLink({
  apiName: "producesBatch",
  one: {
    object: objFabricationEquipment,
    metadata: {
      apiName: "producedBatches",
      displayName: "producedBatches",
      pluralDisplayName: "producedBatches",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProductionBatch,
    metadata: {
      apiName: "producingEquipment",
      displayName: "producingEquipment",
      pluralDisplayName: "producingEquipment",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRequiresMaintenance = defineLink({
  apiName: "requiresMaintenance",
  one: {
    object: objFabricationEquipment,
    metadata: {
      apiName: "maintenanceSchedules",
      displayName: "maintenanceSchedules",
      pluralDisplayName: "maintenanceSchedules",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMaintenanceSchedule,
    metadata: {
      apiName: "maintainedEquipment",
      displayName: "maintainedEquipment",
      pluralDisplayName: "maintainedEquipment",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkFlagsConcern = defineLink({
  apiName: "flagsConcern",
  one: {
    object: objProductionBatch,
    metadata: {
      apiName: "safetyConcernFlags",
      displayName: "safetyConcernFlags",
      pluralDisplayName: "safetyConcernFlags",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSafetyConcernFlag,
    metadata: {
      apiName: "flaggedBatch",
      displayName: "flaggedBatch",
      pluralDisplayName: "flaggedBatch",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkShipsBatch = defineLink({
  apiName: "shipsBatch",
  one: {
    object: objProductionBatch,
    metadata: {
      apiName: "outboundShipments",
      displayName: "outboundShipments",
      pluralDisplayName: "outboundShipments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objOutboundShipment,
    metadata: {
      apiName: "shippedBatch",
      displayName: "shippedBatch",
      pluralDisplayName: "shippedBatch",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRecordsLedgerEntry = defineLink({
  apiName: "recordsLedgerEntry",
  one: {
    object: objSafetyConcernFlag,
    metadata: {
      apiName: "auditLedgerEntries",
      displayName: "auditLedgerEntries",
      pluralDisplayName: "auditLedgerEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAuditLedgerEntry,
    metadata: {
      apiName: "recordedConcern",
      displayName: "recordedConcern",
      pluralDisplayName: "recordedConcern",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionOpenProductionBatch = defineCreateObjectAction({
  objectType: objProductionBatch,
  apiName: "open-production-batch",
  displayName: "Open Production Batch",
  description: "Opens a new production batch with initial product type and quantity parameters.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    productType: reqStr(),
    registrationAccuracy: reqDbl(),
    quantity: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionScheduleEquipmentMaintenance = defineCreateObjectAction({
  objectType: objMaintenanceSchedule,
  apiName: "schedule-equipment-maintenance",
  displayName: "Schedule Equipment Maintenance",
  description: "Creates a new maintenance schedule entry for a piece of fabrication equipment.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    scheduledDate: reqTs(),
    maintenanceType: reqStr(),
    estimatedDurationMinutes: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFlagSafetyConcern = defineCreateObjectAction({
  objectType: objSafetyConcernFlag,
  apiName: "flag-safety-concern",
  displayName: "Flag Safety Concern",
  description: "Flags a new safety concern with severity level and description.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    concernDescription: reqStr(),
    severityLevel: reqStr(),
    flaggedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDispatchOutboundShipment = defineCreateObjectAction({
  objectType: objOutboundShipment,
  apiName: "dispatch-outbound-shipment",
  displayName: "Dispatch Outbound Shipment",
  description: "Creates and dispatches an outbound shipment for a completed production batch.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    destinationRegion: reqStr(),
    shippingMethod: reqStr(),
    totalWeightKg: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAppendAuditLedgerEntry = defineCreateObjectAction({
  objectType: objAuditLedgerEntry,
  apiName: "append-audit-ledger-entry",
  displayName: "Append Audit Ledger Entry",
  description: "Appends a new immutable entry to the append-only audit ledger.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    eventType: reqStr(),
    actorIdentity: reqStr(),
    occurredAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
