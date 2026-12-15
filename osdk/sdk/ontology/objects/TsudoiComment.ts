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

export namespace TsudoiComment {
  export type PropertyKeys =
    | 'authorPubkey'
    | 'body'
    | 'commentId'
    | 'createdAt'
    | 'depth'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'parentEventId'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly comments: TsudoiPost.ObjectSet;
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
    readonly commentId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Depth'
     */
    readonly depth: $PropType['integer'] | undefined;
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
     *   display name: 'ParentEventId'
     */
    readonly parentEventId: $PropType['string'] | undefined;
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
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<TsudoiComment, TsudoiComment.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof TsudoiComment.Props = keyof TsudoiComment.Props,
  > = $Osdk.Instance<TsudoiComment, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof TsudoiComment.Props = keyof TsudoiComment.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface TsudoiComment extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'TsudoiComment';
  primaryKeyApiName: 'commentId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: TsudoiComment.ObjectSet;
    props: TsudoiComment.Props;
    linksType: TsudoiComment.Links;
    strictProps: TsudoiComment.StrictProps;
    requiredProps: 'commentId';
    apiName: 'TsudoiComment';
    description: 'A signed Nostr event representing a reply or comment on a post or another comment.';
    displayName: 'Threaded Comment';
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
      comments: $ObjectMetadata.Link<TsudoiPost, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'commentId';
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
      commentId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Depth'
       */
      depth: $PropertyDef<'integer', 'nullable', 'single'>;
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
       *   display name: 'ParentEventId'
       */
      parentEventId: $PropertyDef<'string', 'nullable', 'single'>;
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
    };
    rid: 'ri.TsudoiComment';
    status: 'ACTIVE';
    titleProperty: 'commentId';
    type: 'object';
    visibility: undefined;
  };
}

export const TsudoiComment = {
  type: 'object',
  apiName: 'TsudoiComment',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'commentId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.TsudoiComment',
  },
} satisfies TsudoiComment & { internalDoNotUseMetadata: { rid: string } } as TsudoiComment;
