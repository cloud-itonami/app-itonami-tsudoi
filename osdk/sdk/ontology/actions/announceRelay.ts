import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace announceRelay {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isOnline: {
      displayName: 'IsOnline';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    lastSeenAt: {
      displayName: 'LastSeenAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    relayId: {
      displayName: 'RelayId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    relayName: {
      displayName: 'RelayName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    relayUrl: {
      displayName: 'RelayUrl';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Registers a new Nostr relay endpoint for event broadcast and health monitoring.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isOnline: ActionParam.PrimitiveType<'boolean'>;

    readonly lastSeenAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly relayId: ActionParam.PrimitiveType<'string'>;

    readonly relayName: ActionParam.PrimitiveType<'string'>;

    readonly relayUrl: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Registers a new Nostr relay endpoint for event broadcast and health monitoring.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: announceRelay.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<announceRelay.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Registers a new Nostr relay endpoint for event broadcast and health monitoring.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isOnline
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastSeenAt]
 * @param {ActionParam.PrimitiveType<"string">} relayId
 * @param {ActionParam.PrimitiveType<"string">} relayName
 * @param {ActionParam.PrimitiveType<"string">} relayUrl
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface announceRelay extends ActionDefinition<announceRelay.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'announceRelay';
    description: 'Registers a new Nostr relay endpoint for event broadcast and health monitoring.';
    displayName: 'Announce Relay';
    modifiedEntities: {
      TsudoiRelay: {
        created: true;
        modified: false;
      };
    };
    parameters: announceRelay.ParamsDefinition;
    rid: 'ri.action.announce-relay';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'announce-relay';

    signatures: announceRelay.Signatures;
  };
  apiName: 'announceRelay';
  type: 'action';
  unsanitizedApiName: 'announce-relay';
  osdkMetadata: typeof $osdkMetadata;
}

export const announceRelay: announceRelay = {
  apiName: 'announceRelay',
  type: 'action',
  unsanitizedApiName: 'announce-relay',
  osdkMetadata: $osdkMetadata,
};
