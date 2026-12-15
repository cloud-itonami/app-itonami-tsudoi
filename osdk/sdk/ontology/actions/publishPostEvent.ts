import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace publishPostEvent {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    authorPubkey: {
      displayName: 'AuthorPubkey';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    body: {
      displayName: 'Body';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    commentId: {
      displayName: 'CommentId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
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
    identityId: {
      displayName: 'IdentityId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    ipfsCid: {
      displayName: 'IpfsCid';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    isDeleted: {
      displayName: 'IsDeleted';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    postId: {
      displayName: 'PostId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    relayId: {
      displayName: 'RelayId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    subName: {
      displayName: 'SubName';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    title: {
      displayName: 'Title';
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
    voteId: {
      displayName: 'VoteId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
  };

  /**
   * Creates a new signed Nostr event for a forum post and broadcasts it to configured relays.
   */
  export interface Params {
    readonly authorPubkey: ActionParam.PrimitiveType<'string'>;

    readonly body: ActionParam.PrimitiveType<'string'>;

    readonly commentId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly identityId?: ActionParam.PrimitiveType<'string'> | null;

    readonly ipfsCid?: ActionParam.PrimitiveType<'string'> | null;

    readonly isDeleted?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly postId: ActionParam.PrimitiveType<'string'>;

    readonly relayId?: ActionParam.PrimitiveType<'string'> | null;

    readonly subName?: ActionParam.PrimitiveType<'string'> | null;

    readonly title: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly voteId?: ActionParam.PrimitiveType<'string'> | null;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates a new signed Nostr event for a forum post and broadcasts it to configured relays.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: publishPostEvent.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<publishPostEvent.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates a new signed Nostr event for a forum post and broadcasts it to configured relays.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} authorPubkey
 * @param {ActionParam.PrimitiveType<"string">} body
 * @param {ActionParam.PrimitiveType<"string">} [commentId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [identityId]
 * @param {ActionParam.PrimitiveType<"string">} [ipfsCid]
 * @param {ActionParam.PrimitiveType<"boolean">} [isDeleted]
 * @param {ActionParam.PrimitiveType<"string">} postId
 * @param {ActionParam.PrimitiveType<"string">} [relayId]
 * @param {ActionParam.PrimitiveType<"string">} [subName]
 * @param {ActionParam.PrimitiveType<"string">} title
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} [voteId]
 */
export interface publishPostEvent extends ActionDefinition<publishPostEvent.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'publishPostEvent';
    description: 'Creates a new signed Nostr event for a forum post and broadcasts it to configured relays.';
    displayName: 'Publish Post';
    modifiedEntities: {
      TsudoiPost: {
        created: true;
        modified: false;
      };
    };
    parameters: publishPostEvent.ParamsDefinition;
    rid: 'ri.action.publish-post-event';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'publish-post-event';

    signatures: publishPostEvent.Signatures;
  };
  apiName: 'publishPostEvent';
  type: 'action';
  unsanitizedApiName: 'publish-post-event';
  osdkMetadata: typeof $osdkMetadata;
}

export const publishPostEvent: publishPostEvent = {
  apiName: 'publishPostEvent',
  type: 'action',
  unsanitizedApiName: 'publish-post-event',
  osdkMetadata: $osdkMetadata,
};
