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
  description: "Common governed interface for cloud-itonami/app-itonami-gol-d-roger under ADR-2608130100 and ADR-0093.",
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

export const objGoldSpotPrice = defineObject({
  apiName: "GoldSpotPrice",
  displayName: "Gold Spot Price",
  pluralDisplayName: "Gold Spot Prices",
  description: "A point-in-time spot price record for gold, sourced from XRPC fan-out to ISIC/ISCO actors.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    pricePerOunceUsd: dbl(),
    pricePerGramUsd: dbl(),
    currencyCode: str(),
    quoteTimestamp: ts(),
    sourceActorId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGoldFuturesContract = defineObject({
  apiName: "GoldFuturesContract",
  displayName: "Gold Futures Contract",
  pluralDisplayName: "Gold Futures Contracts",
  description: "A gold futures contract with expiry, strike, and position data.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    contractSymbol: str(),
    expiryDate: ts(),
    strikePriceUsd: dbl(),
    positionSide: str(),
    contractSizeOz: dbl(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGoldHolding = defineObject({
  apiName: "GoldHolding",
  displayName: "Gold Holding",
  pluralDisplayName: "Gold Holdings",
  description: "A physical, paper, or digital gold holding tracked in the portfolio.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    holdingType: str(),
    weightGrams: dbl(),
    purityFineness: dbl(),
    acquisitionCostUsd: dbl(),
    custodianId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objVaultInventory = defineObject({
  apiName: "VaultInventory",
  displayName: "Vault Inventory",
  pluralDisplayName: "Vault Inventorys",
  description: "A vault record tracking stored gold bars, coins, or digital certificates.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    vaultName: str(),
    vaultLocation: str(),
    totalWeightGrams: dbl(),
    lastAuditTimestamp: ts(),
    isSealed: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objTaxLot = defineObject({
  apiName: "TaxLot",
  displayName: "Tax Lot",
  pluralDisplayName: "Tax Lots",
  description: "A tax lot record for gold acquisitions, used for capital gains tracking.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    lotDate: ts(),
    quantityGrams: dbl(),
    costBasisUsd: dbl(),
    holdingPeriodDays: int(),
    isDisposed: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRiskAssessment = defineObject({
  apiName: "RiskAssessment",
  displayName: "Risk Assessment",
  pluralDisplayName: "Risk Assessments",
  description: "A risk engine output record evaluating portfolio exposure and Arrow-table scenarios.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    riskScore: dbl(),
    var95Usd: dbl(),
    scenarioCount: int(),
    assessmentTimestamp: ts(),
    isFlaggedForReview: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkHoldingHasSpotPrice = defineLink({
  apiName: "holdingHasSpotPrice",
  one: {
    object: objGoldHolding,
    metadata: {
      apiName: "spotPriceRecords",
      displayName: "spotPriceRecords",
      pluralDisplayName: "spotPriceRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGoldSpotPrice,
    metadata: {
      apiName: "holding",
      displayName: "holding",
      pluralDisplayName: "holding",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkHoldingHasTaxLot = defineLink({
  apiName: "holdingHasTaxLot",
  one: {
    object: objGoldHolding,
    metadata: {
      apiName: "taxLots",
      displayName: "taxLots",
      pluralDisplayName: "taxLots",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTaxLot,
    metadata: {
      apiName: "holding",
      displayName: "holding",
      pluralDisplayName: "holding",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkVaultStoresHolding = defineLink({
  apiName: "vaultStoresHolding",
  one: {
    object: objVaultInventory,
    metadata: {
      apiName: "storedHoldings",
      displayName: "storedHoldings",
      pluralDisplayName: "storedHoldings",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGoldHolding,
    metadata: {
      apiName: "vault",
      displayName: "vault",
      pluralDisplayName: "vault",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkFuturesContractHasSpotPrice = defineLink({
  apiName: "futuresContractHasSpotPrice",
  one: {
    object: objGoldFuturesContract,
    metadata: {
      apiName: "spotPriceRecords",
      displayName: "spotPriceRecords",
      pluralDisplayName: "spotPriceRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGoldSpotPrice,
    metadata: {
      apiName: "futuresContract",
      displayName: "futuresContract",
      pluralDisplayName: "futuresContract",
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
      apiName: "coveredHoldings",
      displayName: "coveredHoldings",
      pluralDisplayName: "coveredHoldings",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGoldHolding,
    metadata: {
      apiName: "riskAssessment",
      displayName: "riskAssessment",
      pluralDisplayName: "riskAssessment",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionRefreshSpotPrice = defineCreateObjectAction({
  objectType: objGoldSpotPrice,
  apiName: "refresh-spot-price",
  displayName: "Refresh Spot Price",
  description: "Trigger an XRPC fan-out to ISIC/ISCO actors to update the latest gold spot price.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    pricePerOunceUsd: reqDbl(),
    pricePerGramUsd: reqDbl(),
    currencyCode: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterGoldHolding = defineCreateObjectAction({
  objectType: objGoldHolding,
  apiName: "register-gold-holding",
  displayName: "Register Gold Holding",
  description: "Create or update a gold holding record with weight, purity, and custodian details.",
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

export const actionAuditVaultInventory = defineCreateObjectAction({
  objectType: objVaultInventory,
  apiName: "audit-vault-inventory",
  displayName: "Audit Vault Inventory",
  description: "Run a vault audit, updating lastAuditTimestamp and verifying totalWeightGrams.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    vaultName: reqStr(),
    vaultLocation: reqStr(),
    totalWeightGrams: reqDbl(),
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
  description: "Mark a tax lot as disposed and compute realized gain/loss.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    lotDate: reqTs(),
    quantityGrams: reqDbl(),
    costBasisUsd: reqDbl(),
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
  description: "Execute the risk engine against Arrow-table scenarios and produce a new risk score.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    riskScore: reqDbl(),
    var95Usd: reqDbl(),
    scenarioCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
