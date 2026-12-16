import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace disposeTaxLot {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    acquisitionCost: {
      displayName: 'AcquisitionCost';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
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
    disposalDate: {
      displayName: 'DisposalDate';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    disposalProceeds: {
      displayName: 'DisposalProceeds';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
    lotSymbol: {
      displayName: 'LotSymbol';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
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
   * Record a disposal event for a tax lot, computing capital gains and updating validation digest.
   */
  export interface Params {
    readonly acquisitionCost: ActionParam.PrimitiveType<'double'>;

    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly disposalDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly disposalProceeds: ActionParam.PrimitiveType<'double'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly lotSymbol: ActionParam.PrimitiveType<'string'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Record a disposal event for a tax lot, computing capital gains and updating validation digest.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: disposeTaxLot.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<disposeTaxLot.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Record a disposal event for a tax lot, computing capital gains and updating validation digest.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} acquisitionCost
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"timestamp">} [disposalDate]
 * @param {ActionParam.PrimitiveType<"double">} disposalProceeds
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} lotSymbol
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface disposeTaxLot extends ActionDefinition<disposeTaxLot.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'disposeTaxLot';
    description: 'Record a disposal event for a tax lot, computing capital gains and updating validation digest.';
    displayName: 'Dispose Tax Lot';
    modifiedEntities: {
      TaxLot: {
        created: true;
        modified: false;
      };
    };
    parameters: disposeTaxLot.ParamsDefinition;
    rid: 'ri.action.dispose-tax-lot';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'dispose-tax-lot';

    signatures: disposeTaxLot.Signatures;
  };
  apiName: 'disposeTaxLot';
  type: 'action';
  unsanitizedApiName: 'dispose-tax-lot';
  osdkMetadata: typeof $osdkMetadata;
}

export const disposeTaxLot: disposeTaxLot = {
  apiName: 'disposeTaxLot',
  type: 'action',
  unsanitizedApiName: 'dispose-tax-lot',
  osdkMetadata: $osdkMetadata,
};
