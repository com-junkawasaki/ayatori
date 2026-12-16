<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# com-junkawasaki/ayatori — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.com-junkawasaki-ayatori-v1`
- **Display Name**: Ayatori GQL Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `ayatoriGqlOntologyToRepositoryAnchor` -> `gov.RepositoryAnchor`, `ayatoriGqlOntologyToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 2 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `GqlQueryArtifact` (PK: `entityId`) — A GQL query definition conforming to ISO/IEC 39075:2024, used as the primary unit of graph traversal within the Ayatori system.
- `MerkleDagCacheEntry` (PK: `entityId`) — A content-addressable cache node within the Merkle DAG used by Ayatori to deduplicate and version graph query results.
- `FrameworkAdapter` (PK: `entityId`) — A framework-specific integration module (React, Next.js, Vue, Angular, Node.js) that bridges Ayatori GQL queries into a host application runtime.
- `TypeGenArtifact` (PK: `entityId`) — A generated TypeScript type definition derived from GQL schema introspection, used to enforce compile-time type safety.
- `ValidationRule` (PK: `entityId`) — A rule enforced by the validation utility to ensure GQL queries and responses conform to schema constraints and ISO standards.
- `BuildPipeline` (PK: `entityId`) — A deterministic build and execution pipeline orchestrated via Jsonnet DAG configuration, producing distributable Ayatori artifacts.
