import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace refreshSpotPrice {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    currencyCode: {
      displayName: 'CurrencyCode';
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
    pricePerGramUsd: {
      displayName: 'PricePerGramUsd';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    pricePerOunceUsd: {
      displayName: 'PricePerOunceUsd';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    quoteTimestamp: {
      displayName: 'QuoteTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    sourceActorId: {
      displayName: 'SourceActorId';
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
   * Trigger an XRPC fan-out to ISIC/ISCO actors to update the latest gold spot price.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly currencyCode: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly pricePerGramUsd: ActionParam.PrimitiveType<'double'>;

    readonly pricePerOunceUsd: ActionParam.PrimitiveType<'double'>;

    readonly quoteTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly sourceActorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Trigger an XRPC fan-out to ISIC/ISCO actors to update the latest gold spot price.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: refreshSpotPrice.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<refreshSpotPrice.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Trigger an XRPC fan-out to ISIC/ISCO actors to update the latest gold spot price.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} currencyCode
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"double">} pricePerGramUsd
 * @param {ActionParam.PrimitiveType<"double">} pricePerOunceUsd
 * @param {ActionParam.PrimitiveType<"timestamp">} [quoteTimestamp]
 * @param {ActionParam.PrimitiveType<"string">} [sourceActorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface refreshSpotPrice extends ActionDefinition<refreshSpotPrice.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'refreshSpotPrice';
    description: 'Trigger an XRPC fan-out to ISIC/ISCO actors to update the latest gold spot price.';
    displayName: 'Refresh Spot Price';
    modifiedEntities: {
      GoldSpotPrice: {
        created: true;
        modified: false;
      };
    };
    parameters: refreshSpotPrice.ParamsDefinition;
    rid: 'ri.action.refresh-spot-price';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'refresh-spot-price';

    signatures: refreshSpotPrice.Signatures;
  };
  apiName: 'refreshSpotPrice';
  type: 'action';
  unsanitizedApiName: 'refresh-spot-price';
  osdkMetadata: typeof $osdkMetadata;
}

export const refreshSpotPrice: refreshSpotPrice = {
  apiName: 'refreshSpotPrice',
  type: 'action',
  unsanitizedApiName: 'refresh-spot-price',
  osdkMetadata: $osdkMetadata,
};
