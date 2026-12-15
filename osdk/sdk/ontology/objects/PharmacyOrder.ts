import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { PrescriptionRecord } from './PrescriptionRecord.js';
import type { PharmacySubscriber } from './PharmacySubscriber.js';
import type { GovernorPolicyCheck } from './GovernorPolicyCheck.js';
import type { AuditLedgerEntry } from './AuditLedgerEntry.js';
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

export namespace PharmacyOrder {
  export type PropertyKeys =
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'isControlledSubstance'
    | 'orderId'
    | 'orderType'
    | 'quantityRequested'
    | 'requestedAt'
    | 'status'
    | 'subscriberId'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly auditEntries: AuditLedgerEntry.ObjectSet;
    readonly policyChecks: GovernorPolicyCheck.ObjectSet;
    readonly prescriptionRecords: PrescriptionRecord.ObjectSet;
    readonly subscribers: $SingleLinkAccessor<PharmacySubscriber>;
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
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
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
     *   display name: 'IsControlledSubstance'
     */
    readonly isControlledSubstance: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OrderId'
     */
    readonly orderId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'OrderType'
     */
    readonly orderType: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'QuantityRequested'
     */
    readonly quantityRequested: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RequestedAt'
     */
    readonly requestedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Status'
     */
    readonly status: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SubscriberId'
     */
    readonly subscriberId: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<PharmacyOrder, PharmacyOrder.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof PharmacyOrder.Props = keyof PharmacyOrder.Props,
  > = $Osdk.Instance<PharmacyOrder, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof PharmacyOrder.Props = keyof PharmacyOrder.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface PharmacyOrder extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'PharmacyOrder';
  primaryKeyApiName: 'orderId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: PharmacyOrder.ObjectSet;
    props: PharmacyOrder.Props;
    linksType: PharmacyOrder.Links;
    strictProps: PharmacyOrder.StrictProps;
    requiredProps: 'orderId';
    apiName: 'PharmacyOrder';
    description: 'A dispensing request (OTC, Rx, or refill) submitted through the langgraph StateGraph pipeline.';
    displayName: 'Pharmacy Order';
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
      auditEntries: $ObjectMetadata.Link<AuditLedgerEntry, true>;
      policyChecks: $ObjectMetadata.Link<GovernorPolicyCheck, true>;
      prescriptionRecords: $ObjectMetadata.Link<PrescriptionRecord, true>;
      subscribers: $ObjectMetadata.Link<PharmacySubscriber, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'orderId';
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
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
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
       *   display name: 'IsControlledSubstance'
       */
      isControlledSubstance: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OrderId'
       */
      orderId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OrderType'
       */
      orderType: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'QuantityRequested'
       */
      quantityRequested: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RequestedAt'
       */
      requestedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Status'
       */
      status: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SubscriberId'
       */
      subscriberId: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.PharmacyOrder';
    status: 'ACTIVE';
    titleProperty: 'orderId';
    type: 'object';
    visibility: undefined;
  };
}

export const PharmacyOrder = {
  type: 'object',
  apiName: 'PharmacyOrder',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'orderId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.PharmacyOrder',
  },
} satisfies PharmacyOrder & { internalDoNotUseMetadata: { rid: string } } as PharmacyOrder;
