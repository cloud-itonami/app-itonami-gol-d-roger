import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace auditVaultInventory {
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
    isSealed: {
      displayName: 'IsSealed';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    lastAuditTimestamp: {
      displayName: 'LastAuditTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    totalWeightGrams: {
      displayName: 'TotalWeightGrams';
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
    vaultLocation: {
      displayName: 'VaultLocation';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    vaultName: {
      displayName: 'VaultName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Run a vault audit, updating lastAuditTimestamp and verifying totalWeightGrams.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isSealed?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly lastAuditTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly totalWeightGrams: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly vaultLocation: ActionParam.PrimitiveType<'string'>;

    readonly vaultName: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Run a vault audit, updating lastAuditTimestamp and verifying totalWeightGrams.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: auditVaultInventory.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<auditVaultInventory.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Run a vault audit, updating lastAuditTimestamp and verifying totalWeightGrams.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isSealed]
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastAuditTimestamp]
 * @param {ActionParam.PrimitiveType<"double">} totalWeightGrams
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} vaultLocation
 * @param {ActionParam.PrimitiveType<"string">} vaultName
 */
export interface auditVaultInventory extends ActionDefinition<auditVaultInventory.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'auditVaultInventory';
    description: 'Run a vault audit, updating lastAuditTimestamp and verifying totalWeightGrams.';
    displayName: 'Audit Vault Inventory';
    modifiedEntities: {
      VaultInventory: {
        created: true;
        modified: false;
      };
    };
    parameters: auditVaultInventory.ParamsDefinition;
    rid: 'ri.action.audit-vault-inventory';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'audit-vault-inventory';

    signatures: auditVaultInventory.Signatures;
  };
  apiName: 'auditVaultInventory';
  type: 'action';
  unsanitizedApiName: 'audit-vault-inventory';
  osdkMetadata: typeof $osdkMetadata;
}

export const auditVaultInventory: auditVaultInventory = {
  apiName: 'auditVaultInventory',
  type: 'action',
  unsanitizedApiName: 'audit-vault-inventory',
  osdkMetadata: $osdkMetadata,
};
