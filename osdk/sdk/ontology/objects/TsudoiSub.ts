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

export namespace TsudoiSub {
  export type PropertyKeys =
    | 'createdAt'
    | 'description'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'isActive'
    | 'postId'
    | 'subId'
    | 'subName'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly subForums: $SingleLinkAccessor<TsudoiPost>;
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
     *   display name: 'Description'
     */
    readonly description: $PropType['string'] | undefined;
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
     *   display name: 'IsActive'
     */
    readonly isActive: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PostId'
     */
    readonly postId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SubId'
     */
    readonly subId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'SubName'
     */
    readonly subName: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<TsudoiSub, TsudoiSub.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof TsudoiSub.Props = keyof TsudoiSub.Props,
  > = $Osdk.Instance<TsudoiSub, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof TsudoiSub.Props = keyof TsudoiSub.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface TsudoiSub extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'TsudoiSub';
  primaryKeyApiName: 'subId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: TsudoiSub.ObjectSet;
    props: TsudoiSub.Props;
    linksType: TsudoiSub.Links;
    strictProps: TsudoiSub.StrictProps;
    requiredProps: 'subId';
    apiName: 'TsudoiSub';
    description: 'A named community channel within the tsudoi forum, analogous to a Reddit subreddit.';
    displayName: 'Sub-Forum';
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
      subForums: $ObjectMetadata.Link<TsudoiPost, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'subId';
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
       *   display name: 'Description'
       */
      description: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'IsActive'
       */
      isActive: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PostId'
       */
      postId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SubId'
       */
      subId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SubName'
       */
      subName: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.TsudoiSub';
    status: 'ACTIVE';
    titleProperty: 'subId';
    type: 'object';
    visibility: undefined;
  };
}

export const TsudoiSub = {
  type: 'object',
  apiName: 'TsudoiSub',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'subId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.TsudoiSub',
  },
} satisfies TsudoiSub & { internalDoNotUseMetadata: { rid: string } } as TsudoiSub;
