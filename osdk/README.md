<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-tsudoi — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-tsudoi-v1`
- **Display Name**: Tsudoi Forum Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `tsudoiForumToRepositoryAnchor` -> `gov.RepositoryAnchor`, `tsudoiForumToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 2 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `TsudoiIdentity` (PK: `entityId`) — A browser-generated or imported Nostr key pair representing a unique participant on the tsudoi forum.
- `TsudoiPost` (PK: `entityId`) — A signed Nostr event representing a top-level discussion thread on the tsudoi forum.
- `TsudoiComment` (PK: `entityId`) — A signed Nostr event representing a reply within a threaded discussion on the forum.
- `TsudoiVote` (PK: `entityId`) — A signed Nostr event recording a single up or down vote by an identity on a post or comment.
- `TsudoiSub` (PK: `entityId`) — A named sub-forum (sub) that groups related discussion threads under a common topic.
- `TsudoiRelay` (PK: `entityId`) — An independent Nostr relay node that receives and broadcasts tsudoi forum events.
