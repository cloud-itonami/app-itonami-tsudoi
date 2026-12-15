import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace replyToThread {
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
      nullable: false;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    depth: {
      displayName: 'Depth';
      multiplicity: false;
      nullable: true;
      type: 'integer';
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
    parentEventId: {
      displayName: 'ParentEventId';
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
   * Creates a new comment event as a reply to an existing post or comment.
   */
  export interface Params {
    readonly authorPubkey: ActionParam.PrimitiveType<'string'>;

    readonly body: ActionParam.PrimitiveType<'string'>;

    readonly commentId: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly depth?: ActionParam.PrimitiveType<'integer'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly parentEventId: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates a new comment event as a reply to an existing post or comment.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: replyToThread.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<replyToThread.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates a new comment event as a reply to an existing post or comment.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} authorPubkey
 * @param {ActionParam.PrimitiveType<"string">} body
 * @param {ActionParam.PrimitiveType<"string">} commentId
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"integer">} [depth]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} parentEventId
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface replyToThread extends ActionDefinition<replyToThread.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'replyToThread';
    description: 'Creates a new comment event as a reply to an existing post or comment.';
    displayName: 'Reply to Thread';
    modifiedEntities: {
      TsudoiComment: {
        created: true;
        modified: false;
      };
    };
    parameters: replyToThread.ParamsDefinition;
    rid: 'ri.action.reply-to-thread';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'reply-to-thread';

    signatures: replyToThread.Signatures;
  };
  apiName: 'replyToThread';
  type: 'action';
  unsanitizedApiName: 'reply-to-thread';
  osdkMetadata: typeof $osdkMetadata;
}

export const replyToThread: replyToThread = {
  apiName: 'replyToThread',
  type: 'action',
  unsanitizedApiName: 'reply-to-thread',
  osdkMetadata: $osdkMetadata,
};
