export const REPO_FULL_NAME = "cloud-itonami/app-itonami-gol-d-roger" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-gol-d-roger-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.goldrogergoldassetmanagement" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiGolDRoger" as const;
export const ONTOLOGY_DISPLAY_NAME = "Gol-d-Roger Gold Asset Management Ontology" as const;
export const ONTOLOGY_SUMMARY = "A domain ontology for gold spot and futures pricing, physical/paper/digital holdings, vault inventory, and tax-lot tracking, modeled after the gol-d-roger design document's control plane and risk engi" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/gol-d-roger-gold-asset-management-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "GoldSpotPrice": "entityId",
  "GoldFuturesContract": "entityId",
  "GoldHolding": "entityId",
  "VaultInventory": "entityId",
  "TaxLot": "entityId",
  "RiskAssessment": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "refresh-spot-price": {
    "objectType": "GoldSpotPrice",
    "primaryKey": "entityId"
  },
  "register-gold-holding": {
    "objectType": "GoldHolding",
    "primaryKey": "entityId"
  },
  "audit-vault-inventory": {
    "objectType": "VaultInventory",
    "primaryKey": "entityId"
  },
  "dispose-tax-lot": {
    "objectType": "TaxLot",
    "primaryKey": "entityId"
  },
  "run-risk-assessment": {
    "objectType": "RiskAssessment",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
