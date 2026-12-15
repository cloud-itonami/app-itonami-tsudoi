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

export namespace TsudoiRelay {
  export type PropertyKeys =
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'isOnline'
    | 'lastSeenAt'
    | 'relayId'
    | 'relayName'
    | 'relayUrl'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly broadcastPosts: TsudoiPost.ObjectSet;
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
     *   display name: 'IsOnline'
     */
    readonly isOnline: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LastSeenAt'
     */
    readonly lastSeenAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RelayId'
     */
    readonly relayId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'RelayName'
     */
    readonly relayName: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RelayUrl'
     */
    readonly relayUrl: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<TsudoiRelay, TsudoiRelay.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof TsudoiRelay.Props = keyof TsudoiRelay.Props,
  > = $Osdk.Instance<TsudoiRelay, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof TsudoiRelay.Props = keyof TsudoiRelay.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface TsudoiRelay extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'TsudoiRelay';
  primaryKeyApiName: 'relayId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: TsudoiRelay.ObjectSet;
    props: TsudoiRelay.Props;
    linksType: TsudoiRelay.Links;
    strictProps: TsudoiRelay.StrictProps;
    requiredProps: 'relayId';
    apiName: 'TsudoiRelay';
    description: 'An independent Nostr relay node that receives and broadcasts tsudoi events.';
    displayName: 'Nostr Relay';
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
      broadcastPosts: $ObjectMetadata.Link<TsudoiPost, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'relayId';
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
       *   display name: 'IsOnline'
       */
      isOnline: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LastSeenAt'
       */
      lastSeenAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RelayId'
       */
      relayId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RelayName'
       */
      relayName: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RelayUrl'
       */
      relayUrl: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.TsudoiRelay';
    status: 'ACTIVE';
    titleProperty: 'relayId';
    type: 'object';
    visibility: undefined;
  };
}

export const TsudoiRelay = {
  type: 'object',
  apiName: 'TsudoiRelay',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'relayId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.TsudoiRelay',
  },
} satisfies TsudoiRelay & { internalDoNotUseMetadata: { rid: string } } as TsudoiRelay;
