import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace castVote {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    direction: {
      displayName: 'Direction';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    targetEventId: {
      displayName: 'TargetEventId';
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
      nullable: false;
      type: 'string';
    };
    voterPubkey: {
      displayName: 'VoterPubkey';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Records an upvote or downvote as a signed Nostr event on a post or comment.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly direction: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly targetEventId: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly voteId: ActionParam.PrimitiveType<'string'>;

    readonly voterPubkey: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Records an upvote or downvote as a signed Nostr event on a post or comment.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: castVote.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<castVote.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Records an upvote or downvote as a signed Nostr event on a post or comment.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} direction
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} targetEventId
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} voteId
 * @param {ActionParam.PrimitiveType<"string">} voterPubkey
 */
export interface castVote extends ActionDefinition<castVote.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'castVote';
    description: 'Records an upvote or downvote as a signed Nostr event on a post or comment.';
    displayName: 'Cast Vote';
    modifiedEntities: {
      TsudoiVote: {
        created: true;
        modified: false;
      };
    };
    parameters: castVote.ParamsDefinition;
    rid: 'ri.action.cast-vote';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'cast-vote';

    signatures: castVote.Signatures;
  };
  apiName: 'castVote';
  type: 'action';
  unsanitizedApiName: 'cast-vote';
  osdkMetadata: typeof $osdkMetadata;
}

export const castVote: castVote = {
  apiName: 'castVote',
  type: 'action',
  unsanitizedApiName: 'cast-vote',
  osdkMetadata: $osdkMetadata,
};
