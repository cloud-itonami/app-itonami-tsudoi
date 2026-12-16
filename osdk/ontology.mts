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

export const objTsudoiIdentity = defineObject({
  apiName: "TsudoiIdentity",
  displayName: "Forum Identity",
  pluralDisplayName: "Forum Identitys",
  description: "A browser-generated or imported Nostr key pair representing a unique participant on the tsudoi forum.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    publicKey: str(),
    displayName: str(),
    isActive: bool(),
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

export const objTsudoiPost = defineObject({
  apiName: "TsudoiPost",
  displayName: "Forum Post",
  pluralDisplayName: "Forum Posts",
  description: "A signed Nostr event representing a top-level discussion thread on the tsudoi forum.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    title: str(),
    body: str(),
    voteScore: int(),
    isLocked: bool(),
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

export const objTsudoiComment = defineObject({
  apiName: "TsudoiComment",
  displayName: "Thread Comment",
  pluralDisplayName: "Thread Comments",
  description: "A signed Nostr event representing a reply within a threaded discussion on the forum.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    body: str(),
    voteScore: int(),
    depth: int(),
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

export const objTsudoiVote = defineObject({
  apiName: "TsudoiVote",
  displayName: "Forum Vote",
  pluralDisplayName: "Forum Votes",
  description: "A signed Nostr event recording a single up or down vote by an identity on a post or comment.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    direction: str(),
    isWithdrawn: bool(),
    statusLabel: str(),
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

export const objTsudoiSub = defineObject({
  apiName: "TsudoiSub",
  displayName: "Sub-Forum",
  pluralDisplayName: "Sub-Forums",
  description: "A named sub-forum (sub) that groups related discussion threads under a common topic.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    name: str(),
    description: str(),
    isActive: bool(),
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

export const objTsudoiRelay = defineObject({
  apiName: "TsudoiRelay",
  displayName: "Nostr Relay",
  pluralDisplayName: "Nostr Relays",
  description: "An independent Nostr relay node that receives and broadcasts tsudoi forum events.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    relayUrl: str(),
    lastSeenAt: ts(),
    isOnline: bool(),
    eventCount: int(),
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

export const linkPostHasComment = defineLink({
  apiName: "postHasComment",
  one: {
    object: objTsudoiPost,
    metadata: {
      apiName: "comments",
      displayName: "comments",
      pluralDisplayName: "comments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTsudoiComment,
    metadata: {
      apiName: "parentPost",
      displayName: "parentPost",
      pluralDisplayName: "parentPost",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkIdentityAuthoredPost = defineLink({
  apiName: "identityAuthoredPost",
  one: {
    object: objTsudoiIdentity,
    metadata: {
      apiName: "authoredPosts",
      displayName: "authoredPosts",
      pluralDisplayName: "authoredPosts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTsudoiPost,
    metadata: {
      apiName: "authorIdentity",
      displayName: "authorIdentity",
      pluralDisplayName: "authorIdentity",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkIdentityCastVote = defineLink({
  apiName: "identityCastVote",
  one: {
    object: objTsudoiIdentity,
    metadata: {
      apiName: "castVotes",
      displayName: "castVotes",
      pluralDisplayName: "castVotes",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTsudoiVote,
    metadata: {
      apiName: "votingIdentity",
      displayName: "votingIdentity",
      pluralDisplayName: "votingIdentity",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSubContainsPost = defineLink({
  apiName: "subContainsPost",
  one: {
    object: objTsudoiSub,
    metadata: {
      apiName: "posts",
      displayName: "posts",
      pluralDisplayName: "posts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTsudoiPost,
    metadata: {
      apiName: "subForum",
      displayName: "subForum",
      pluralDisplayName: "subForum",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRelayBroadcastsEvent = defineLink({
  apiName: "relayBroadcastsEvent",
  one: {
    object: objTsudoiRelay,
    metadata: {
      apiName: "broadcastPosts",
      displayName: "broadcastPosts",
      pluralDisplayName: "broadcastPosts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTsudoiPost,
    metadata: {
      apiName: "sourceRelay",
      displayName: "sourceRelay",
      pluralDisplayName: "sourceRelay",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "tsudoiForumToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "tsudoiForumGovernedRecords",
      displayName: "tsudoiForumGovernedRecords",
      pluralDisplayName: "tsudoiForumGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTsudoiIdentity,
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
  apiName: "tsudoiForumToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "tsudoiForumDomainItems",
      displayName: "tsudoiForumDomainItems",
      pluralDisplayName: "tsudoiForumDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTsudoiIdentity,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionRegisterSubForum = defineCreateObjectAction({
  objectType: objTsudoiSub,
  apiName: "register-sub-forum",
  displayName: "Register Sub-Forum",
  description: "Creates a new sub-forum with a given name and description, making it available for posts.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    name: reqStr(),
    description: reqStr(),
    isActive: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPublishPostEvent = defineCreateObjectAction({
  objectType: objTsudoiPost,
  apiName: "publish-post-event",
  displayName: "Publish Post Event",
  description: "Creates a new signed Nostr post event with title and body content, broadcast to configured relays.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    title: reqStr(),
    body: reqStr(),
    voteScore: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionReplyToThread = defineCreateObjectAction({
  objectType: objTsudoiComment,
  apiName: "reply-to-thread",
  displayName: "Reply to Thread",
  description: "Creates a new comment reply within an existing post thread or nested under another comment.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    body: reqStr(),
    voteScore: reqInt(),
    depth: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCastVote = defineCreateObjectAction({
  objectType: objTsudoiVote,
  apiName: "cast-vote",
  displayName: "Cast Vote",
  description: "Records an up or down vote by an identity on a post or comment, updating the aggregate score.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    direction: reqStr(),
    isWithdrawn: reqBool(),
    statusLabel: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionGenerateIdentity = defineCreateObjectAction({
  objectType: objTsudoiIdentity,
  apiName: "generate-identity",
  displayName: "Generate Identity",
  description: "Generates a new Nostr key pair in the browser and registers the resulting identity on the forum.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    publicKey: reqStr(),
    displayName: reqStr(),
    isActive: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAnnounceRelay = defineCreateObjectAction({
  objectType: objTsudoiRelay,
  apiName: "announce-relay",
  displayName: "Announce Relay",
  description: "Registers or updates a Nostr relay endpoint for event distribution and monitors its availability.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    relayUrl: reqStr(),
    lastSeenAt: reqTs(),
    isOnline: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
