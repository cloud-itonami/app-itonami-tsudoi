import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace generateIdentity {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    displayName: {
      displayName: 'DisplayName';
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
    hasNip07: {
      displayName: 'HasNip07';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    identityId: {
      displayName: 'IdentityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    pubkey: {
      displayName: 'Pubkey';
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
   * Generates a new key pair in the browser for user authentication without server involvement.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly displayName: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly hasNip07: ActionParam.PrimitiveType<'boolean'>;

    readonly identityId: ActionParam.PrimitiveType<'string'>;

    readonly pubkey: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Generates a new key pair in the browser for user authentication without server involvement.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: generateIdentity.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<generateIdentity.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Generates a new key pair in the browser for user authentication without server involvement.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} displayName
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} hasNip07
 * @param {ActionParam.PrimitiveType<"string">} identityId
 * @param {ActionParam.PrimitiveType<"string">} pubkey
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface generateIdentity extends ActionDefinition<generateIdentity.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'generateIdentity';
    description: 'Generates a new key pair in the browser for user authentication without server involvement.';
    displayName: 'Generate Identity';
    modifiedEntities: {
      TsudoiIdentity: {
        created: true;
        modified: false;
      };
    };
    parameters: generateIdentity.ParamsDefinition;
    rid: 'ri.action.generate-identity';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'generate-identity';

    signatures: generateIdentity.Signatures;
  };
  apiName: 'generateIdentity';
  type: 'action';
  unsanitizedApiName: 'generate-identity';
  osdkMetadata: typeof $osdkMetadata;
}

export const generateIdentity: generateIdentity = {
  apiName: 'generateIdentity',
  type: 'action',
  unsanitizedApiName: 'generate-identity',
  osdkMetadata: $osdkMetadata,
};
