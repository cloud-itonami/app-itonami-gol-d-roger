import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objGoldSpotPrice = defineObject({
  apiName: "GoldSpotPrice",
  displayName: "Gold Spot Price",
  pluralDisplayName: "Gold Spot Prices",
  description: "Real-time spot price record for physical gold, sourced from XRPC fan-out to ISIC/ISCO actors.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    currencyCode: str(),
    pricePerOunce: dbl(),
    priceTimestamp: ts(),
    sourceActorId: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGoldFuturesContract = defineObject({
  apiName: "GoldFuturesContract",
  displayName: "Gold Futures Contract",
  pluralDisplayName: "Gold Futures Contracts",
  description: "Futures contract specification and pricing data for gold derivative instruments.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    contractSymbol: str(),
    expiryDate: ts(),
    settlementPrice: dbl(),
    openInterest: int(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGoldHolding = defineObject({
  apiName: "GoldHolding",
  displayName: "Gold Holding",
  pluralDisplayName: "Gold Holdings",
  description: "Record of a physical, paper, or digital gold holding position.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    holdingType: str(),
    weightGrams: dbl(),
    purityFineness: dbl(),
    acquisitionDate: ts(),
    custodianId: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objVaultInventory = defineObject({
  apiName: "VaultInventory",
  displayName: "Vault Inventory",
  pluralDisplayName: "Vault Inventorys",
  description: "Vault-level inventory aggregation tracking stored gold bars, coins, and allocated holdings.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    vaultCode: str(),
    totalWeightGrams: dbl(),
    lastAuditDate: ts(),
    auditStatus: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objTaxLot = defineObject({
  apiName: "TaxLot",
  displayName: "Tax Lot",
  pluralDisplayName: "Tax Lots",
  description: "Tax lot record for gold disposals, tracking acquisition cost basis and capital gains.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    lotSymbol: str(),
    acquisitionCost: dbl(),
    disposalProceeds: dbl(),
    disposalDate: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRiskAssessment = defineObject({
  apiName: "RiskAssessment",
  displayName: "Risk Assessment",
  pluralDisplayName: "Risk Assessments",
  description: "Risk engine output record evaluating portfolio-level gold exposure and counterparty risk.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    assessmentDate: ts(),
    varValue: dbl(),
    riskTier: str(),
    counterpartyExposure: dbl(),
    assessmentComplete: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkHoldingLinkedToVault = defineLink({
  apiName: "holdingLinkedToVault",
  one: {
    object: objGoldHolding,
    metadata: {
      apiName: "vaultRecord",
      displayName: "vaultRecord",
      pluralDisplayName: "vaultRecord",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objVaultInventory,
    metadata: {
      apiName: "holdings",
      displayName: "holdings",
      pluralDisplayName: "holdings",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkTaxLotLinkedToHolding = defineLink({
  apiName: "taxLotLinkedToHolding",
  one: {
    object: objTaxLot,
    metadata: {
      apiName: "holdingRecord",
      displayName: "holdingRecord",
      pluralDisplayName: "holdingRecord",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGoldHolding,
    metadata: {
      apiName: "taxLots",
      displayName: "taxLots",
      pluralDisplayName: "taxLots",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRiskAssessmentCoversHolding = defineLink({
  apiName: "riskAssessmentCoversHolding",
  one: {
    object: objRiskAssessment,
    metadata: {
      apiName: "holdingRecord",
      displayName: "holdingRecord",
      pluralDisplayName: "holdingRecord",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGoldHolding,
    metadata: {
      apiName: "riskAssessments",
      displayName: "riskAssessments",
      pluralDisplayName: "riskAssessments",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkFuturesContractPricedAgainstSpot = defineLink({
  apiName: "futuresContractPricedAgainstSpot",
  one: {
    object: objGoldFuturesContract,
    metadata: {
      apiName: "spotPriceRecord",
      displayName: "spotPriceRecord",
      pluralDisplayName: "spotPriceRecord",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGoldSpotPrice,
    metadata: {
      apiName: "futuresContracts",
      displayName: "futuresContracts",
      pluralDisplayName: "futuresContracts",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkVaultInventoryAuditedByRiskAssessment = defineLink({
  apiName: "vaultInventoryAuditedByRiskAssessment",
  one: {
    object: objVaultInventory,
    metadata: {
      apiName: "riskAssessmentRecord",
      displayName: "riskAssessmentRecord",
      pluralDisplayName: "riskAssessmentRecord",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRiskAssessment,
    metadata: {
      apiName: "vaultInventories",
      displayName: "vaultInventories",
      pluralDisplayName: "vaultInventories",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "goldAssetManagementToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "goldAssetManagementGovernedRecords",
      displayName: "goldAssetManagementGovernedRecords",
      pluralDisplayName: "goldAssetManagementGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGoldSpotPrice,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "goldAssetManagementToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "goldAssetManagementDomainItems",
      displayName: "goldAssetManagementDomainItems",
      pluralDisplayName: "goldAssetManagementDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGoldSpotPrice,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionRegisterGoldHolding = defineCreateObjectAction({
  objectType: objGoldHolding,
  apiName: "register-gold-holding",
  displayName: "Register Gold Holding",
  description: "Create a new gold holding record with type, weight, purity, and custodian assignment.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    holdingType: reqStr(),
    weightGrams: reqDbl(),
    purityFineness: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDisposeTaxLot = defineCreateObjectAction({
  objectType: objTaxLot,
  apiName: "dispose-tax-lot",
  displayName: "Dispose Tax Lot",
  description: "Record a disposal event for a tax lot, computing capital gains and updating validation digest.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    lotSymbol: reqStr(),
    acquisitionCost: reqDbl(),
    disposalProceeds: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRefreshSpotPrice = defineCreateObjectAction({
  objectType: objGoldSpotPrice,
  apiName: "refresh-spot-price",
  displayName: "Refresh Spot Price",
  description: "Trigger an XRPC fan-out to ISIC/ISCO actors to update the gold spot price observation.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    currencyCode: reqStr(),
    pricePerOunce: reqDbl(),
    priceTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRunRiskAssessment = defineCreateObjectAction({
  objectType: objRiskAssessment,
  apiName: "run-risk-assessment",
  displayName: "Run Risk Assessment",
  description: "Execute the risk engine to compute VaR, counterparty exposure, and risk tier for the portfolio.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    assessmentDate: reqTs(),
    varValue: reqDbl(),
    riskTier: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAuditVaultInventory = defineCreateObjectAction({
  objectType: objVaultInventory,
  apiName: "audit-vault-inventory",
  displayName: "Audit Vault Inventory",
  description: "Initiate a vault audit cycle, reconciling physical inventory against system-of-record holdings.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    vaultCode: reqStr(),
    totalWeightGrams: reqDbl(),
    lastAuditDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
