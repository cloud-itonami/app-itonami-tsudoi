export const REPO_FULL_NAME = "cloud-itonami/app-itonami-tsudoi" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-tsudoi-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.tsudoiforum" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiTsudoi" as const;
export const ONTOLOGY_DISPLAY_NAME = "Tsudoi Forum Ontology" as const;
export const ONTOLOGY_SUMMARY = "A decentralized Reddit-style forum ontology modeling posts, comments, votes, and relay broadcasts as signed Nostr events served from IPFS." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/tsudoi-forum-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "TsudoiPost": "postId",
  "TsudoiComment": "commentId",
  "TsudoiVote": "voteId",
  "TsudoiSub": "subId",
  "TsudoiRelay": "relayId",
  "TsudoiIdentity": "identityId"
} as const;
export const ACTION_BINDINGS = {
  "publish-post-event": {
    "objectType": "TsudoiPost",
    "primaryKey": "postId"
  },
  "reply-to-thread": {
    "objectType": "TsudoiComment",
    "primaryKey": "commentId"
  },
  "cast-vote": {
    "objectType": "TsudoiVote",
    "primaryKey": "voteId"
  },
  "register-sub-forum": {
    "objectType": "TsudoiSub",
    "primaryKey": "subId"
  },
  "announce-relay": {
    "objectType": "TsudoiRelay",
    "primaryKey": "relayId"
  },
  "generate-identity": {
    "objectType": "TsudoiIdentity",
    "primaryKey": "identityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
