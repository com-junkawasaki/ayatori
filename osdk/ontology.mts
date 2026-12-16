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

export const objGqlQueryArtifact = defineObject({
  apiName: "GqlQueryArtifact",
  displayName: "GQL Query Artifact",
  pluralDisplayName: "GQL Query Artifacts",
  description: "A GQL query definition conforming to ISO/IEC 39075:2024, used as the primary unit of graph traversal within the Ayatori system.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    queryText: str(),
    endpointUrl: str(),
    isoCompliant: bool(),
    lastExecutedAt: ts(),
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

export const objMerkleDagCacheEntry = defineObject({
  apiName: "MerkleDagCacheEntry",
  displayName: "Merkle DAG Cache Entry",
  pluralDisplayName: "Merkle DAG Cache Entrys",
  description: "A content-addressable cache node within the Merkle DAG used by Ayatori to deduplicate and version graph query results.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    contentHash: str(),
    parentHashes: str(),
    cacheSizeBytes: int(),
    isStale: bool(),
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

export const objFrameworkAdapter = defineObject({
  apiName: "FrameworkAdapter",
  displayName: "Framework Adapter",
  pluralDisplayName: "Framework Adapters",
  description: "A framework-specific integration module (React, Next.js, Vue, Angular, Node.js) that bridges Ayatori GQL queries into a host application runtime.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    frameworkName: str(),
    entryPointPath: str(),
    hookCount: int(),
    isStable: bool(),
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

export const objTypeGenArtifact = defineObject({
  apiName: "TypeGenArtifact",
  displayName: "Type Generation Artifact",
  pluralDisplayName: "Type Generation Artifacts",
  description: "A generated TypeScript type definition derived from GQL schema introspection, used to enforce compile-time type safety.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sourceSchemaHash: str(),
    generatedTypeCount: int(),
    outputFilePath: str(),
    lastGeneratedAt: ts(),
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

export const objValidationRule = defineObject({
  apiName: "ValidationRule",
  displayName: "Validation Rule",
  pluralDisplayName: "Validation Rules",
  description: "A rule enforced by the validation utility to ensure GQL queries and responses conform to schema constraints and ISO standards.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    ruleExpression: str(),
    severity: str(),
    isActive: bool(),
    violationCount: int(),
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

export const objBuildPipeline = defineObject({
  apiName: "BuildPipeline",
  displayName: "Build Pipeline",
  pluralDisplayName: "Build Pipelines",
  description: "A deterministic build and execution pipeline orchestrated via Jsonnet DAG configuration, producing distributable Ayatori artifacts.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    dagConfigPath: str(),
    pipelineVersion: str(),
    buildDurationMs: dbl(),
    lastRunAt: ts(),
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

export const linkQueryHasCacheEntry = defineLink({
  apiName: "queryHasCacheEntry",
  one: {
    object: objGqlQueryArtifact,
    metadata: {
      apiName: "cacheEntries",
      displayName: "cacheEntries",
      pluralDisplayName: "cacheEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMerkleDagCacheEntry,
    metadata: {
      apiName: "sourceQuery",
      displayName: "sourceQuery",
      pluralDisplayName: "sourceQuery",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkAdapterServesQuery = defineLink({
  apiName: "adapterServesQuery",
  one: {
    object: objFrameworkAdapter,
    metadata: {
      apiName: "servedQueries",
      displayName: "servedQueries",
      pluralDisplayName: "servedQueries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGqlQueryArtifact,
    metadata: {
      apiName: "servingAdapter",
      displayName: "servingAdapter",
      pluralDisplayName: "servingAdapter",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkTypegenDerivedFromQuery = defineLink({
  apiName: "typegenDerivedFromQuery",
  one: {
    object: objTypeGenArtifact,
    metadata: {
      apiName: "derivedQueries",
      displayName: "derivedQueries",
      pluralDisplayName: "derivedQueries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGqlQueryArtifact,
    metadata: {
      apiName: "sourceQuery",
      displayName: "sourceQuery",
      pluralDisplayName: "sourceQuery",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkValidationRuleAppliesToQuery = defineLink({
  apiName: "validationRuleAppliesToQuery",
  one: {
    object: objValidationRule,
    metadata: {
      apiName: "applicableQueries",
      displayName: "applicableQueries",
      pluralDisplayName: "applicableQueries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGqlQueryArtifact,
    metadata: {
      apiName: "governedQuery",
      displayName: "governedQuery",
      pluralDisplayName: "governedQuery",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkBuildPipelineProducesTypegen = defineLink({
  apiName: "buildPipelineProducesTypegen",
  one: {
    object: objBuildPipeline,
    metadata: {
      apiName: "producedArtifacts",
      displayName: "producedArtifacts",
      pluralDisplayName: "producedArtifacts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTypeGenArtifact,
    metadata: {
      apiName: "producingPipeline",
      displayName: "producingPipeline",
      pluralDisplayName: "producingPipeline",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "ayatoriGqlOntologyToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "ayatoriGqlOntologyGovernedRecords",
      displayName: "ayatoriGqlOntologyGovernedRecords",
      pluralDisplayName: "ayatoriGqlOntologyGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGqlQueryArtifact,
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
  apiName: "ayatoriGqlOntologyToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "ayatoriGqlOntologyDomainItems",
      displayName: "ayatoriGqlOntologyDomainItems",
      pluralDisplayName: "ayatoriGqlOntologyDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGqlQueryArtifact,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionInvalidateCacheEntry = defineCreateObjectAction({
  objectType: objMerkleDagCacheEntry,
  apiName: "invalidate-cache-entry",
  displayName: "Invalidate Cache Entry",
  description: "Marks a Merkle DAG cache entry as stale, triggering re-fetch of the associated GQL query results.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    contentHash: reqStr(),
    parentHashes: reqStr(),
    cacheSizeBytes: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPromoteAdapterToStable = defineCreateObjectAction({
  objectType: objFrameworkAdapter,
  apiName: "promote-adapter-to-stable",
  displayName: "Promote Adapter to Stable",
  description: "Flags a framework adapter as stable after it has passed all integration tests and review gates.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    frameworkName: reqStr(),
    entryPointPath: reqStr(),
    hookCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegenerateTypes = defineCreateObjectAction({
  objectType: objTypeGenArtifact,
  apiName: "regenerate-types",
  displayName: "Regenerate Types",
  description: "Triggers a new type generation run from the source GQL schema, updating the TypeScript definitions.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    sourceSchemaHash: reqStr(),
    generatedTypeCount: reqInt(),
    outputFilePath: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionActivateValidationRule = defineCreateObjectAction({
  objectType: objValidationRule,
  apiName: "activate-validation-rule",
  displayName: "Activate Validation Rule",
  description: "Enables a validation rule so that it is enforced against all incoming GQL query artifacts.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    ruleExpression: reqStr(),
    severity: reqStr(),
    isActive: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionExecuteBuildPipeline = defineCreateObjectAction({
  objectType: objBuildPipeline,
  apiName: "execute-build-pipeline",
  displayName: "Execute Build Pipeline",
  description: "Runs the deterministic Jsonnet DAG build pipeline to produce and publish Ayatori artifacts.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    dagConfigPath: reqStr(),
    pipelineVersion: reqStr(),
    buildDurationMs: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
