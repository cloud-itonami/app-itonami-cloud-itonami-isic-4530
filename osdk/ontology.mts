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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isic-4530 under ADR-2608130100 and ADR-0093.",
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

export const objPartsInventoryItem = defineObject({
  apiName: "PartsInventoryItem",
  displayName: "Parts Inventory Item",
  pluralDisplayName: "Parts Inventory Items",
  description: "A stock-keeping unit tracked in the retailer's warehouse or shelf, representing a specific motor vehicle part or accessory.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    skuCode: str(),
    partName: str(),
    categoryCode: str(),
    quantityOnHand: int(),
    reorderPoint: int(),
    unitCostYen: dbl(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSalesRecord = defineObject({
  apiName: "SalesRecord",
  displayName: "Sales Record",
  pluralDisplayName: "Sales Records",
  description: "A logged transaction representing the sale of one or more parts to a customer.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    transactionId: str(),
    soldAt: ts(),
    totalAmountYen: dbl(),
    paymentMethod: str(),
    customerRef: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objComplianceFlag = defineObject({
  apiName: "ComplianceFlag",
  displayName: "Compliance Flag",
  pluralDisplayName: "Compliance Flags",
  description: "A flag raised on a parts item or sales record indicating counterfeit, recall, or compatibility concern.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    flagType: str(),
    severity: str(),
    raisedAt: ts(),
    resolvedAt: ts(),
    isResolved: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSupplierProcurementOrder = defineObject({
  apiName: "SupplierProcurementOrder",
  displayName: "Supplier Procurement Order",
  pluralDisplayName: "Supplier Procurement Orders",
  description: "A purchase order placed with a supplier to restock parts inventory.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    orderNumber: str(),
    placedAt: ts(),
    expectedDeliveryAt: ts(),
    totalCostYen: dbl(),
    status: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRestockingSchedule = defineObject({
  apiName: "RestockingSchedule",
  displayName: "Restocking Schedule",
  pluralDisplayName: "Restocking Schedules",
  description: "A coordinated schedule entry that links inventory levels to procurement timing for a specific parts category.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    scheduleDate: ts(),
    isUrgent: bool(),
    estimatedQuantity: int(),
    notes: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPartsSupplier = defineObject({
  apiName: "PartsSupplier",
  displayName: "Parts Supplier",
  pluralDisplayName: "Parts Suppliers",
  description: "An external supplier entity from which the retailer procures auto parts and accessories.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    supplierName: str(),
    contactPhone: str(),
    leadTimeDays: int(),
    isApproved: bool(),
    registeredAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkSalesRecordContainsItem = defineLink({
  apiName: "salesRecordContainsItem",
  one: {
    object: objSalesRecord,
    metadata: {
      apiName: "itemsInSale",
      displayName: "itemsInSale",
      pluralDisplayName: "itemsInSale",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPartsInventoryItem,
    metadata: {
      apiName: "salesRecords",
      displayName: "salesRecords",
      pluralDisplayName: "salesRecords",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkComplianceFlagRaisedOnItem = defineLink({
  apiName: "complianceFlagRaisedOnItem",
  one: {
    object: objComplianceFlag,
    metadata: {
      apiName: "flagsOnItem",
      displayName: "flagsOnItem",
      pluralDisplayName: "flagsOnItem",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPartsInventoryItem,
    metadata: {
      apiName: "itemWithFlags",
      displayName: "itemWithFlags",
      pluralDisplayName: "itemWithFlags",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkProcurementOrderFromSupplier = defineLink({
  apiName: "procurementOrderFromSupplier",
  one: {
    object: objSupplierProcurementOrder,
    metadata: {
      apiName: "ordersFromSupplier",
      displayName: "ordersFromSupplier",
      pluralDisplayName: "ordersFromSupplier",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPartsSupplier,
    metadata: {
      apiName: "supplierOrders",
      displayName: "supplierOrders",
      pluralDisplayName: "supplierOrders",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRestockingScheduleCoversItem = defineLink({
  apiName: "restockingScheduleCoversItem",
  one: {
    object: objRestockingSchedule,
    metadata: {
      apiName: "scheduledItems",
      displayName: "scheduledItems",
      pluralDisplayName: "scheduledItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPartsInventoryItem,
    metadata: {
      apiName: "itemSchedule",
      displayName: "itemSchedule",
      pluralDisplayName: "itemSchedule",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRestockingScheduleTriggersOrder = defineLink({
  apiName: "restockingScheduleTriggersOrder",
  one: {
    object: objRestockingSchedule,
    metadata: {
      apiName: "triggeredOrders",
      displayName: "triggeredOrders",
      pluralDisplayName: "triggeredOrders",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSupplierProcurementOrder,
    metadata: {
      apiName: "triggeringSchedule",
      displayName: "triggeringSchedule",
      pluralDisplayName: "triggeringSchedule",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionLogPartsSale = defineCreateObjectAction({
  objectType: objSalesRecord,
  apiName: "log-parts-sale",
  displayName: "Log Parts Sale",
  description: "Records a new sales transaction for one or more parts inventory items, decrementing stock levels.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    transactionId: reqStr(),
    soldAt: reqTs(),
    totalAmountYen: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRaiseComplianceFlag = defineCreateObjectAction({
  objectType: objComplianceFlag,
  apiName: "raise-compliance-flag",
  displayName: "Raise Compliance Flag",
  description: "Flags a parts inventory item or sales record for counterfeit, recall, or compatibility concern.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    flagType: reqStr(),
    severity: reqStr(),
    raisedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPlaceProcurementOrder = defineCreateObjectAction({
  objectType: objSupplierProcurementOrder,
  apiName: "place-procurement-order",
  displayName: "Place Procurement Order",
  description: "Creates a new purchase order with a supplier to restock inventory at or below reorder point.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    orderNumber: reqStr(),
    placedAt: reqTs(),
    expectedDeliveryAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionUpdateRestockingSchedule = defineCreateObjectAction({
  objectType: objRestockingSchedule,
  apiName: "update-restocking-schedule",
  displayName: "Update Restocking Schedule",
  description: "Creates or updates a restocking schedule entry based on inventory depletion signals.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    scheduleDate: reqTs(),
    isUrgent: reqBool(),
    estimatedQuantity: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionApprovePartsSupplier = defineCreateObjectAction({
  objectType: objPartsSupplier,
  apiName: "approve-parts-supplier",
  displayName: "Approve Parts Supplier",
  description: "Marks a supplier as approved after vetting, enabling procurement orders to be placed.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    supplierName: reqStr(),
    contactPhone: reqStr(),
    leadTimeDays: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
