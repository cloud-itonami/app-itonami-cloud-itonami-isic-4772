import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace requestDispute {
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
    isControlledSubstance: {
      displayName: 'IsControlledSubstance';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    orderId: {
      displayName: 'OrderId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    orderType: {
      displayName: 'OrderType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    quantityRequested: {
      displayName: 'QuantityRequested';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    requestedAt: {
      displayName: 'RequestedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    status: {
      displayName: 'Status';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    subscriberId: {
      displayName: 'SubscriberId';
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
   * Initiates a dispute/request workflow on an existing pharmacy order.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isControlledSubstance?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly orderId: ActionParam.PrimitiveType<'string'>;

    readonly orderType: ActionParam.PrimitiveType<'string'>;

    readonly quantityRequested?: ActionParam.PrimitiveType<'integer'> | null;

    readonly requestedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly status: ActionParam.PrimitiveType<'string'>;

    readonly subscriberId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Initiates a dispute/request workflow on an existing pharmacy order.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: requestDispute.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<requestDispute.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Initiates a dispute/request workflow on an existing pharmacy order.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isControlledSubstance]
 * @param {ActionParam.PrimitiveType<"string">} orderId
 * @param {ActionParam.PrimitiveType<"string">} orderType
 * @param {ActionParam.PrimitiveType<"integer">} [quantityRequested]
 * @param {ActionParam.PrimitiveType<"timestamp">} requestedAt
 * @param {ActionParam.PrimitiveType<"string">} status
 * @param {ActionParam.PrimitiveType<"string">} [subscriberId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface requestDispute extends ActionDefinition<requestDispute.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'requestDispute';
    description: 'Initiates a dispute/request workflow on an existing pharmacy order.';
    displayName: 'Request Dispute';
    modifiedEntities: {
      PharmacyOrder: {
        created: true;
        modified: false;
      };
    };
    parameters: requestDispute.ParamsDefinition;
    rid: 'ri.action.request-dispute';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'request-dispute';

    signatures: requestDispute.Signatures;
  };
  apiName: 'requestDispute';
  type: 'action';
  unsanitizedApiName: 'request-dispute';
  osdkMetadata: typeof $osdkMetadata;
}

export const requestDispute: requestDispute = {
  apiName: 'requestDispute',
  type: 'action',
  unsanitizedApiName: 'request-dispute',
  osdkMetadata: $osdkMetadata,
};
