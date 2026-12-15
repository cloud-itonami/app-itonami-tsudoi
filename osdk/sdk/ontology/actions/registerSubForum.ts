import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerSubForum {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    description: {
      displayName: 'Description';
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
    isActive: {
      displayName: 'IsActive';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    postId: {
      displayName: 'PostId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    subId: {
      displayName: 'SubId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    subName: {
      displayName: 'SubName';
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
   * Creates a new sub-forum channel within the tsudoi forum.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly description: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isActive: ActionParam.PrimitiveType<'boolean'>;

    readonly postId?: ActionParam.PrimitiveType<'string'> | null;

    readonly subId: ActionParam.PrimitiveType<'string'>;

    readonly subName: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates a new sub-forum channel within the tsudoi forum.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerSubForum.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerSubForum.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates a new sub-forum channel within the tsudoi forum.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} description
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isActive
 * @param {ActionParam.PrimitiveType<"string">} [postId]
 * @param {ActionParam.PrimitiveType<"string">} subId
 * @param {ActionParam.PrimitiveType<"string">} subName
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerSubForum extends ActionDefinition<registerSubForum.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerSubForum';
    description: 'Creates a new sub-forum channel within the tsudoi forum.';
    displayName: 'Register Sub-Forum';
    modifiedEntities: {
      TsudoiSub: {
        created: true;
        modified: false;
      };
    };
    parameters: registerSubForum.ParamsDefinition;
    rid: 'ri.action.register-sub-forum';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-sub-forum';

    signatures: registerSubForum.Signatures;
  };
  apiName: 'registerSubForum';
  type: 'action';
  unsanitizedApiName: 'register-sub-forum';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerSubForum: registerSubForum = {
  apiName: 'registerSubForum',
  type: 'action',
  unsanitizedApiName: 'register-sub-forum',
  osdkMetadata: $osdkMetadata,
};
