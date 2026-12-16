<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-gol-d-roger — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-gol-d-roger-v1`
- **Display Name**: Gol-d-Roger Gold Asset Management
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `goldAssetManagementToRepositoryAnchor` -> `gov.RepositoryAnchor`, `goldAssetManagementToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 3 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `GoldSpotPrice` (PK: `entityId`) — Real-time spot price record for physical gold, sourced from XRPC fan-out to ISIC/ISCO actors.
- `GoldFuturesContract` (PK: `entityId`) — Futures contract specification and pricing data for gold derivative instruments.
- `GoldHolding` (PK: `entityId`) — Record of a physical, paper, or digital gold holding position.
- `VaultInventory` (PK: `entityId`) — Vault-level inventory aggregation tracking stored gold bars, coins, and allocated holdings.
- `TaxLot` (PK: `entityId`) — Tax lot record for gold disposals, tracking acquisition cost basis and capital gains.
- `RiskAssessment` (PK: `entityId`) — Risk engine output record evaluating portfolio-level gold exposure and counterparty risk.
