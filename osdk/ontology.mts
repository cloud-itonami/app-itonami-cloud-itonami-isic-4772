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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isic-4772 under ADR-2608130100 and ADR-0093.",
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

export const objPharmacyOrder = defineObject({
  apiName: "PharmacyOrder",
  displayName: "Pharmacy Order",
  pluralDisplayName: "Pharmacy Orders",
  description: "A dispensing request (OTC, Rx, or refill) submitted through the langgraph StateGraph pipeline.",
  primaryKeyPropertyApiName: "orderId",
  titlePropertyApiName: "orderId",
  implementsInterfaces: interfaceMapping,
  properties: {
    orderId: str(),
    orderType: str(),
    requestedAt: ts(),
    status: str(),
    quantityRequested: int(),
    isControlledSubstance: bool(),
    subscriberId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPrescriptionRecord = defineObject({
  apiName: "PrescriptionRecord",
  displayName: "Prescription Record",
  pluralDisplayName: "Prescription Records",
  description: "Verified prescription document linked to an Rx dispensing or refill order.",
  primaryKeyPropertyApiName: "prescriptionId",
  titlePropertyApiName: "prescriptionId",
  implementsInterfaces: interfaceMapping,
  properties: {
    prescriptionId: str(),
    prescriberLicenseId: str(),
    issuedAt: ts(),
    expiresAt: ts(),
    isVerified: bool(),
    orderId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPharmacySubscriber = defineObject({
  apiName: "PharmacySubscriber",
  displayName: "Pharmacy Subscriber",
  pluralDisplayName: "Pharmacy Subscribers",
  description: "Licensed subscriber entity authorized to receive dispensing disclosures under ISIC 4772.",
  primaryKeyPropertyApiName: "subscriberId",
  titlePropertyApiName: "subscriberId",
  implementsInterfaces: interfaceMapping,
  properties: {
    subscriberId: str(),
    licenseTier: str(),
    registeredAt: ts(),
    isActive: bool(),
    disclosureConsentLevel: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernorPolicyCheck = defineObject({
  apiName: "GovernorPolicyCheck",
  displayName: "Governor Policy Check",
  pluralDisplayName: "Governor Policy Checks",
  description: "Individual policy check executed by the PharmacyGovernor during the superstep loop.",
  primaryKeyPropertyApiName: "checkId",
  titlePropertyApiName: "checkId",
  implementsInterfaces: interfaceMapping,
  properties: {
    checkId: str(),
    checkName: str(),
    severity: str(),
    passed: bool(),
    evaluatedAt: ts(),
    orderId: str(),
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
  description: "Append-only immutable record of a governed operation step in the audit ledger.",
  primaryKeyPropertyApiName: "entryId",
  titlePropertyApiName: "entryId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entryId: str(),
    operationName: str(),
    recordedAt: ts(),
    actorId: str(),
    isImmutable: bool(),
    orderId: str(),
    phaseId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRolloutPhase = defineObject({
  apiName: "RolloutPhase",
  displayName: "Rollout Phase",
  pluralDisplayName: "Rollout Phases",
  description: "Phase gate (0 through 3) controlling progressive rollout of governed dispensing operations.",
  primaryKeyPropertyApiName: "phaseId",
  titlePropertyApiName: "phaseId",
  implementsInterfaces: interfaceMapping,
  properties: {
    phaseId: str(),
    phaseNumber: int(),
    activatedAt: ts(),
    isCurrent: bool(),
    gateDescription: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkOrderPrescription = defineLink({
  apiName: "orderPrescription",
  one: {
    object: objPharmacyOrder,
    metadata: {
      apiName: "prescriptionRecords",
      displayName: "prescriptionRecords",
      pluralDisplayName: "prescriptionRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPrescriptionRecord,
    metadata: {
      apiName: "orders",
      displayName: "orders",
      pluralDisplayName: "orders",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "orderId",
});

export const linkSubscriberOrders = defineLink({
  apiName: "subscriberOrders",
  one: {
    object: objPharmacySubscriber,
    metadata: {
      apiName: "orders",
      displayName: "orders",
      pluralDisplayName: "orders",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPharmacyOrder,
    metadata: {
      apiName: "subscribers",
      displayName: "subscribers",
      pluralDisplayName: "subscribers",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "subscriberId",
});

export const linkOrderPolicyChecks = defineLink({
  apiName: "orderPolicyChecks",
  one: {
    object: objPharmacyOrder,
    metadata: {
      apiName: "policyChecks",
      displayName: "policyChecks",
      pluralDisplayName: "policyChecks",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGovernorPolicyCheck,
    metadata: {
      apiName: "orders",
      displayName: "orders",
      pluralDisplayName: "orders",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "orderId",
});

export const linkOrderAuditEntries = defineLink({
  apiName: "orderAuditEntries",
  one: {
    object: objPharmacyOrder,
    metadata: {
      apiName: "auditEntries",
      displayName: "auditEntries",
      pluralDisplayName: "auditEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAuditLedgerEntry,
    metadata: {
      apiName: "orders",
      displayName: "orders",
      pluralDisplayName: "orders",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "orderId",
});

export const linkPhaseAuditEntries = defineLink({
  apiName: "phaseAuditEntries",
  one: {
    object: objRolloutPhase,
    metadata: {
      apiName: "auditEntries",
      displayName: "auditEntries",
      pluralDisplayName: "auditEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAuditLedgerEntry,
    metadata: {
      apiName: "phases",
      displayName: "phases",
      pluralDisplayName: "phases",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "phaseId",
});

export const actionSubmitOtcDispense = defineCreateObjectAction({
  objectType: objPharmacyOrder,
  apiName: "submit-otc-dispense",
  displayName: "Submit OTC Dispense",
  description: "Creates a new OTC dispensing order and routes it through the governor superstep loop.",
  status: "active",
  parameterConfiguration: {
    orderId: reqStr(),
    orderType: reqStr(),
    requestedAt: reqTs(),
    status: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionVerifyPrescription = defineCreateObjectAction({
  objectType: objPrescriptionRecord,
  apiName: "verify-prescription",
  displayName: "Verify Prescription",
  description: "Runs the prescription-verification-gate HARD check against a prescription record.",
  status: "active",
  parameterConfiguration: {
    prescriptionId: reqStr(),
    prescriberLicenseId: reqStr(),
    issuedAt: reqTs(),
    expiresAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAdvanceRolloutPhase = defineCreateObjectAction({
  objectType: objRolloutPhase,
  apiName: "advance-rollout-phase",
  displayName: "Advance Rollout Phase",
  description: "Promotes the current rollout phase to the next phase (0→1→2→3) after gate criteria are met.",
  status: "active",
  parameterConfiguration: {
    phaseId: reqStr(),
    phaseNumber: reqInt(),
    activatedAt: reqTs(),
    isCurrent: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAppendAuditEntry = defineCreateObjectAction({
  objectType: objAuditLedgerEntry,
  apiName: "append-audit-entry",
  displayName: "Append Audit Entry",
  description: "Appends an immutable entry to the append-only audit ledger for a governed operation.",
  status: "active",
  parameterConfiguration: {
    entryId: reqStr(),
    operationName: reqStr(),
    recordedAt: reqTs(),
    actorId: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterSubscriber = defineCreateObjectAction({
  objectType: objPharmacySubscriber,
  apiName: "register-subscriber",
  displayName: "Register Subscriber",
  description: "Registers a new licensed subscriber with disclosure consent configuration.",
  status: "active",
  parameterConfiguration: {
    subscriberId: reqStr(),
    licenseTier: reqStr(),
    registeredAt: reqTs(),
    isActive: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRequestDispute = defineCreateObjectAction({
  objectType: objPharmacyOrder,
  apiName: "request-dispute",
  displayName: "Request Dispute",
  description: "Initiates a dispute/request workflow on an existing pharmacy order.",
  status: "active",
  parameterConfiguration: {
    orderId: reqStr(),
    orderType: reqStr(),
    requestedAt: reqTs(),
    status: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
