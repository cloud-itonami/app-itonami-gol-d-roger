import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerGoldHolding {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    acquisitionCostUsd: {
      displayName: 'AcquisitionCostUsd';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    custodianId: {
      displayName: 'CustodianId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    holdingType: {
      displayName: 'HoldingType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    purityFineness: {
      displayName: 'PurityFineness';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
    weightGrams: {
      displayName: 'WeightGrams';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
  };

  /**
   * Create or update a gold holding record with weight, purity, and custodian details.
   */
  export interface Params {
    readonly acquisitionCostUsd?: ActionParam.PrimitiveType<'double'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly custodianId?: ActionParam.PrimitiveType<'string'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly holdingType: ActionParam.PrimitiveType<'string'>;

    readonly purityFineness: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly weightGrams: ActionParam.PrimitiveType<'double'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Create or update a gold holding record with weight, purity, and custodian details.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerGoldHolding.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerGoldHolding.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Create or update a gold holding record with weight, purity, and custodian details.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} [acquisitionCostUsd]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} [custodianId]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} holdingType
 * @param {ActionParam.PrimitiveType<"double">} purityFineness
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"double">} weightGrams
 */
export interface registerGoldHolding extends ActionDefinition<registerGoldHolding.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerGoldHolding';
    description: 'Create or update a gold holding record with weight, purity, and custodian details.';
    displayName: 'Register Gold Holding';
    modifiedEntities: {
      GoldHolding: {
        created: true;
        modified: false;
      };
    };
    parameters: registerGoldHolding.ParamsDefinition;
    rid: 'ri.action.register-gold-holding';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-gold-holding';

    signatures: registerGoldHolding.Signatures;
  };
  apiName: 'registerGoldHolding';
  type: 'action';
  unsanitizedApiName: 'register-gold-holding';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerGoldHolding: registerGoldHolding = {
  apiName: 'registerGoldHolding',
  type: 'action',
  unsanitizedApiName: 'register-gold-holding',
  osdkMetadata: $osdkMetadata,
};
