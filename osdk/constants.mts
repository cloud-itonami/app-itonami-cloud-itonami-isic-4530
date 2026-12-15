export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-4530" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-453-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.autopartsretailops" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic4530" as const;
export const ONTOLOGY_DISPLAY_NAME = "AutoParts Retail Operations Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for ISIC Rev.5 4530 (sale of motor vehicle parts and accessories) covering sales logging, restocking coordination, compliance flagging, and supplier procurement for a community auto-parts ret" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/auto-parts-retail-ops-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "PartsInventoryItem": "entityId",
  "SalesRecord": "entityId",
  "ComplianceFlag": "entityId",
  "SupplierProcurementOrder": "entityId",
  "RestockingSchedule": "entityId",
  "PartsSupplier": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "log-parts-sale": {
    "objectType": "SalesRecord",
    "primaryKey": "entityId"
  },
  "raise-compliance-flag": {
    "objectType": "ComplianceFlag",
    "primaryKey": "entityId"
  },
  "place-procurement-order": {
    "objectType": "SupplierProcurementOrder",
    "primaryKey": "entityId"
  },
  "update-restocking-schedule": {
    "objectType": "RestockingSchedule",
    "primaryKey": "entityId"
  },
  "approve-parts-supplier": {
    "objectType": "PartsSupplier",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
