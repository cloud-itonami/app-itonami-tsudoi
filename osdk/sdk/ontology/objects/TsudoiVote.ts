import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { TsudoiPost } from './TsudoiPost.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace TsudoiVote {
  export type PropertyKeys =
    | 'createdAt'
    | 'direction'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'targetEventId'
    | 'updatedAt'
    | 'validationDigest'
    | 'voteId'
    | 'voterPubkey';

  export interface Links {
    readonly votes: TsudoiPost.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Direction'
     */
    readonly direction: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TargetEventId'
     */
    readonly targetEventId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'VoteId'
     */
    readonly voteId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'VoterPubkey'
     */
    readonly voterPubkey: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<TsudoiVote, TsudoiVote.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof TsudoiVote.Props = keyof TsudoiVote.Props,
  > = $Osdk.Instance<TsudoiVote, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof TsudoiVote.Props = keyof TsudoiVote.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface TsudoiVote extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'TsudoiVote';
  primaryKeyApiName: 'voteId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: TsudoiVote.ObjectSet;
    props: TsudoiVote.Props;
    linksType: TsudoiVote.Links;
    strictProps: TsudoiVote.StrictProps;
    requiredProps: 'voteId';
    apiName: 'TsudoiVote';
    description: 'A signed Nostr event representing a single upvote or downvote on a post or comment.';
    displayName: 'Up/Down Vote';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      votes: $ObjectMetadata.Link<TsudoiPost, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'voteId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Direction'
       */
      direction: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TargetEventId'
       */
      targetEventId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'VoteId'
       */
      voteId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'VoterPubkey'
       */
      voterPubkey: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.TsudoiVote';
    status: 'ACTIVE';
    titleProperty: 'voteId';
    type: 'object';
    visibility: undefined;
  };
}

export const TsudoiVote = {
  type: 'object',
  apiName: 'TsudoiVote',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'voteId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.TsudoiVote',
  },
} satisfies TsudoiVote & { internalDoNotUseMetadata: { rid: string } } as TsudoiVote;
