import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { TsudoiSub } from './TsudoiSub.js';
import type { TsudoiComment } from './TsudoiComment.js';
import type { TsudoiVote } from './TsudoiVote.js';
import type { TsudoiIdentity } from './TsudoiIdentity.js';
import type { TsudoiRelay } from './TsudoiRelay.js';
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

export namespace TsudoiPost {
  export type PropertyKeys =
    | 'authorPubkey'
    | 'body'
    | 'commentId'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'identityId'
    | 'ipfsCid'
    | 'isDeleted'
    | 'postId'
    | 'relayId'
    | 'subName'
    | 'title'
    | 'updatedAt'
    | 'validationDigest'
    | 'voteId';

  export interface Links {
    readonly authorIdentity: $SingleLinkAccessor<TsudoiIdentity>;
    readonly parentPost: $SingleLinkAccessor<TsudoiComment>;
    readonly posts: TsudoiSub.ObjectSet;
    readonly sourceRelay: $SingleLinkAccessor<TsudoiRelay>;
    readonly votedPost: $SingleLinkAccessor<TsudoiVote>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AuthorPubkey'
     */
    readonly authorPubkey: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Body'
     */
    readonly body: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CommentId'
     */
    readonly commentId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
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
     *   display name: 'IdentityId'
     */
    readonly identityId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IpfsCid'
     */
    readonly ipfsCid: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsDeleted'
     */
    readonly isDeleted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PostId'
     */
    readonly postId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'RelayId'
     */
    readonly relayId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SubName'
     */
    readonly subName: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Title'
     */
    readonly title: $PropType['string'] | undefined;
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
    readonly voteId: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<TsudoiPost, TsudoiPost.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof TsudoiPost.Props = keyof TsudoiPost.Props,
  > = $Osdk.Instance<TsudoiPost, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof TsudoiPost.Props = keyof TsudoiPost.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface TsudoiPost extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'TsudoiPost';
  primaryKeyApiName: 'postId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: TsudoiPost.ObjectSet;
    props: TsudoiPost.Props;
    linksType: TsudoiPost.Links;
    strictProps: TsudoiPost.StrictProps;
    requiredProps: 'postId';
    apiName: 'TsudoiPost';
    description: 'A signed Nostr event representing a top-level post in the tsudoi forum.';
    displayName: 'Forum Post';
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
      authorIdentity: $ObjectMetadata.Link<TsudoiIdentity, false>;
      parentPost: $ObjectMetadata.Link<TsudoiComment, false>;
      posts: $ObjectMetadata.Link<TsudoiSub, true>;
      sourceRelay: $ObjectMetadata.Link<TsudoiRelay, false>;
      votedPost: $ObjectMetadata.Link<TsudoiVote, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'postId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AuthorPubkey'
       */
      authorPubkey: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Body'
       */
      body: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CommentId'
       */
      commentId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
       *   display name: 'IdentityId'
       */
      identityId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IpfsCid'
       */
      ipfsCid: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsDeleted'
       */
      isDeleted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PostId'
       */
      postId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RelayId'
       */
      relayId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SubName'
       */
      subName: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Title'
       */
      title: $PropertyDef<'string', 'nullable', 'single'>;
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
      voteId: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.TsudoiPost';
    status: 'ACTIVE';
    titleProperty: 'postId';
    type: 'object';
    visibility: undefined;
  };
}

export const TsudoiPost = {
  type: 'object',
  apiName: 'TsudoiPost',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'postId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.TsudoiPost',
  },
} satisfies TsudoiPost & { internalDoNotUseMetadata: { rid: string } } as TsudoiPost;
