import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { GoldHolding } from './GoldHolding.js';
import type { GoldFuturesContract } from './GoldFuturesContract.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace GoldSpotPrice {
  export type PropertyKeys =
    | 'createdAt'
    | 'currencyCode'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'governanceStatus'
    | 'pricePerGramUsd'
    | 'pricePerOunceUsd'
    | 'quoteTimestamp'
    | 'sourceActorId'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly futuresContract: $SingleLinkAccessor<GoldFuturesContract>;
    readonly holding: $SingleLinkAccessor<GoldHolding>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CurrencyCode'
     */
    readonly currencyCode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EntityId'
     */
    readonly entityId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PricePerGramUsd'
     */
    readonly pricePerGramUsd: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PricePerOunceUsd'
     */
    readonly pricePerOunceUsd: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'QuoteTimestamp'
     */
    readonly quoteTimestamp: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SourceActorId'
     */
    readonly sourceActorId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<GoldSpotPrice, GoldSpotPrice.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof GoldSpotPrice.Props = keyof GoldSpotPrice.Props,
  > = $Osdk.Instance<GoldSpotPrice, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof GoldSpotPrice.Props = keyof GoldSpotPrice.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface GoldSpotPrice extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'GoldSpotPrice';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: GoldSpotPrice.ObjectSet;
    props: GoldSpotPrice.Props;
    linksType: GoldSpotPrice.Links;
    strictProps: GoldSpotPrice.StrictProps;
    requiredProps: 'entityId';
    apiName: 'GoldSpotPrice';
    description: 'A point-in-time spot price record for gold, sourced from XRPC fan-out to ISIC/ISCO actors.';
    displayName: 'Gold Spot Price';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      futuresContract: $ObjectMetadata.Link<GoldFuturesContract, false>;
      holding: $ObjectMetadata.Link<GoldHolding, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CurrencyCode'
       */
      currencyCode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EntityId'
       */
      entityId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PricePerGramUsd'
       */
      pricePerGramUsd: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PricePerOunceUsd'
       */
      pricePerOunceUsd: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'QuoteTimestamp'
       */
      quoteTimestamp: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SourceActorId'
       */
      sourceActorId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.GoldSpotPrice';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const GoldSpotPrice = {
  type: 'object',
  apiName: 'GoldSpotPrice',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.GoldSpotPrice',
  },
} satisfies GoldSpotPrice & { internalDoNotUseMetadata: { rid: string } } as GoldSpotPrice;
