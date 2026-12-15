import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { PharmacyOrder } from './PharmacyOrder.js';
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

export namespace PrescriptionRecord {
  export type PropertyKeys =
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'expiresAt'
    | 'governanceStatus'
    | 'issuedAt'
    | 'isVerified'
    | 'orderId'
    | 'prescriberLicenseId'
    | 'prescriptionId'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly orders: $SingleLinkAccessor<PharmacyOrder>;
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
     *   display name: 'ExpiresAt'
     */
    readonly expiresAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IssuedAt'
     */
    readonly issuedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsVerified'
     */
    readonly isVerified: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OrderId'
     */
    readonly orderId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PrescriberLicenseId'
     */
    readonly prescriberLicenseId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PrescriptionId'
     */
    readonly prescriptionId: $PropType['string'];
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

  export interface ObjectSet extends $ObjectSet<PrescriptionRecord, PrescriptionRecord.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof PrescriptionRecord.Props = keyof PrescriptionRecord.Props,
  > = $Osdk.Instance<PrescriptionRecord, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof PrescriptionRecord.Props = keyof PrescriptionRecord.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface PrescriptionRecord extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'PrescriptionRecord';
  primaryKeyApiName: 'prescriptionId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: PrescriptionRecord.ObjectSet;
    props: PrescriptionRecord.Props;
    linksType: PrescriptionRecord.Links;
    strictProps: PrescriptionRecord.StrictProps;
    requiredProps: 'prescriptionId';
    apiName: 'PrescriptionRecord';
    description: 'Verified prescription document linked to an Rx dispensing or refill order.';
    displayName: 'Prescription Record';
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
      orders: $ObjectMetadata.Link<PharmacyOrder, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'prescriptionId';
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
       *   display name: 'ExpiresAt'
       */
      expiresAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IssuedAt'
       */
      issuedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsVerified'
       */
      isVerified: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OrderId'
       */
      orderId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PrescriberLicenseId'
       */
      prescriberLicenseId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PrescriptionId'
       */
      prescriptionId: $PropertyDef<'string', 'non-nullable', 'single'>;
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
    rid: 'ri.PrescriptionRecord';
    status: 'ACTIVE';
    titleProperty: 'prescriptionId';
    type: 'object';
    visibility: undefined;
  };
}

export const PrescriptionRecord = {
  type: 'object',
  apiName: 'PrescriptionRecord',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'prescriptionId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.PrescriptionRecord',
  },
} satisfies PrescriptionRecord & { internalDoNotUseMetadata: { rid: string } } as PrescriptionRecord;
