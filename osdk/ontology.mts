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
  description: "Common governed interface for cloud-itonami/app-itonami-tsudoi under ADR-2608130100 and ADR-0093.",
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

export const objTsudoiPost = defineObject({
  apiName: "TsudoiPost",
  displayName: "Forum Post",
  pluralDisplayName: "Forum Posts",
  description: "A signed Nostr event representing a top-level post in the tsudoi forum.",
  primaryKeyPropertyApiName: "postId",
  titlePropertyApiName: "postId",
  implementsInterfaces: interfaceMapping,
  properties: {
    postId: str(),
    authorPubkey: str(),
    title: str(),
    body: str(),
    subName: str(),
    ipfsCid: str(),
    isDeleted: bool(),
    commentId: str(),
    voteId: str(),
    identityId: str(),
    relayId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objTsudoiComment = defineObject({
  apiName: "TsudoiComment",
  displayName: "Threaded Comment",
  pluralDisplayName: "Threaded Comments",
  description: "A signed Nostr event representing a reply or comment on a post or another comment.",
  primaryKeyPropertyApiName: "commentId",
  titlePropertyApiName: "commentId",
  implementsInterfaces: interfaceMapping,
  properties: {
    commentId: str(),
    authorPubkey: str(),
    parentEventId: str(),
    body: str(),
    depth: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objTsudoiVote = defineObject({
  apiName: "TsudoiVote",
  displayName: "Up/Down Vote",
  pluralDisplayName: "Up/Down Votes",
  description: "A signed Nostr event representing a single upvote or downvote on a post or comment.",
  primaryKeyPropertyApiName: "voteId",
  titlePropertyApiName: "voteId",
  implementsInterfaces: interfaceMapping,
  properties: {
    voteId: str(),
    voterPubkey: str(),
    targetEventId: str(),
    direction: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objTsudoiSub = defineObject({
  apiName: "TsudoiSub",
  displayName: "Sub-Forum",
  pluralDisplayName: "Sub-Forums",
  description: "A named community channel within the tsudoi forum, analogous to a Reddit subreddit.",
  primaryKeyPropertyApiName: "subId",
  titlePropertyApiName: "subId",
  implementsInterfaces: interfaceMapping,
  properties: {
    subId: str(),
    subName: str(),
    description: str(),
    isActive: bool(),
    postId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objTsudoiRelay = defineObject({
  apiName: "TsudoiRelay",
  displayName: "Nostr Relay",
  pluralDisplayName: "Nostr Relays",
  description: "An independent Nostr relay node that receives and broadcasts tsudoi events.",
  primaryKeyPropertyApiName: "relayId",
  titlePropertyApiName: "relayId",
  implementsInterfaces: interfaceMapping,
  properties: {
    relayId: str(),
    relayUrl: str(),
    relayName: str(),
    isOnline: bool(),
    lastSeenAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objTsudoiIdentity = defineObject({
  apiName: "TsudoiIdentity",
  displayName: "Browser Identity",
  pluralDisplayName: "Browser Identitys",
  description: "A key pair generated in the browser (or via NIP-07 extension) that identifies a tsudoi user without ever leaving the actor.",
  primaryKeyPropertyApiName: "identityId",
  titlePropertyApiName: "identityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    identityId: str(),
    pubkey: str(),
    displayName: str(),
    hasNip07: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkPostBelongsToSub = defineLink({
  apiName: "postBelongsToSub",
  one: {
    object: objTsudoiPost,
    metadata: {
      apiName: "posts",
      displayName: "posts",
      pluralDisplayName: "posts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTsudoiSub,
    metadata: {
      apiName: "subForums",
      displayName: "subForums",
      pluralDisplayName: "subForums",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "postId",
});

export const linkCommentRepliesToPost = defineLink({
  apiName: "commentRepliesToPost",
  one: {
    object: objTsudoiComment,
    metadata: {
      apiName: "comments",
      displayName: "comments",
      pluralDisplayName: "comments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTsudoiPost,
    metadata: {
      apiName: "parentPost",
      displayName: "parentPost",
      pluralDisplayName: "parentPost",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "commentId",
});

export const linkVoteOnEvent = defineLink({
  apiName: "voteOnEvent",
  one: {
    object: objTsudoiVote,
    metadata: {
      apiName: "votes",
      displayName: "votes",
      pluralDisplayName: "votes",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTsudoiPost,
    metadata: {
      apiName: "votedPost",
      displayName: "votedPost",
      pluralDisplayName: "votedPost",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "voteId",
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
  manyForeignKeyProperty: "identityId",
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
  manyForeignKeyProperty: "relayId",
});

export const actionPublishPostEvent = defineCreateObjectAction({
  objectType: objTsudoiPost,
  apiName: "publish-post-event",
  displayName: "Publish Post",
  description: "Creates a new signed Nostr event for a forum post and broadcasts it to configured relays.",
  status: "active",
  parameterConfiguration: {
    postId: reqStr(),
    authorPubkey: reqStr(),
    title: reqStr(),
    body: reqStr(),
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
  description: "Creates a new comment event as a reply to an existing post or comment.",
  status: "active",
  parameterConfiguration: {
    commentId: reqStr(),
    authorPubkey: reqStr(),
    parentEventId: reqStr(),
    body: reqStr(),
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
  description: "Records an upvote or downvote as a signed Nostr event on a post or comment.",
  status: "active",
  parameterConfiguration: {
    voteId: reqStr(),
    voterPubkey: reqStr(),
    targetEventId: reqStr(),
    direction: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterSubForum = defineCreateObjectAction({
  objectType: objTsudoiSub,
  apiName: "register-sub-forum",
  displayName: "Register Sub-Forum",
  description: "Creates a new sub-forum channel within the tsudoi forum.",
  status: "active",
  parameterConfiguration: {
    subId: reqStr(),
    subName: reqStr(),
    description: reqStr(),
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
  description: "Registers a new Nostr relay endpoint for event broadcast and health monitoring.",
  status: "active",
  parameterConfiguration: {
    relayId: reqStr(),
    relayUrl: reqStr(),
    relayName: reqStr(),
    isOnline: reqBool(),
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
  description: "Generates a new key pair in the browser for user authentication without server involvement.",
  status: "active",
  parameterConfiguration: {
    identityId: reqStr(),
    pubkey: reqStr(),
    displayName: reqStr(),
    hasNip07: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
