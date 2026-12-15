import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace logPartsSale {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    customerRef: {
      displayName: 'CustomerRef';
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
    paymentMethod: {
      displayName: 'PaymentMethod';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    soldAt: {
      displayName: 'SoldAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    totalAmountYen: {
      displayName: 'TotalAmountYen';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    transactionId: {
      displayName: 'TransactionId';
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
   * Records a new sales transaction for one or more parts inventory items, decrementing stock levels.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly customerRef?: ActionParam.PrimitiveType<'string'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly paymentMethod?: ActionParam.PrimitiveType<'string'> | null;

    readonly soldAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly totalAmountYen: ActionParam.PrimitiveType<'double'>;

    readonly transactionId: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Records a new sales transaction for one or more parts inventory items, decrementing stock levels.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: logPartsSale.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<logPartsSale.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Records a new sales transaction for one or more parts inventory items, decrementing stock levels.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} [customerRef]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [paymentMethod]
 * @param {ActionParam.PrimitiveType<"timestamp">} soldAt
 * @param {ActionParam.PrimitiveType<"double">} totalAmountYen
 * @param {ActionParam.PrimitiveType<"string">} transactionId
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface logPartsSale extends ActionDefinition<logPartsSale.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'logPartsSale';
    description: 'Records a new sales transaction for one or more parts inventory items, decrementing stock levels.';
    displayName: 'Log Parts Sale';
    modifiedEntities: {
      SalesRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: logPartsSale.ParamsDefinition;
    rid: 'ri.action.log-parts-sale';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'log-parts-sale';

    signatures: logPartsSale.Signatures;
  };
  apiName: 'logPartsSale';
  type: 'action';
  unsanitizedApiName: 'log-parts-sale';
  osdkMetadata: typeof $osdkMetadata;
}

export const logPartsSale: logPartsSale = {
  apiName: 'logPartsSale',
  type: 'action',
  unsanitizedApiName: 'log-parts-sale',
  osdkMetadata: $osdkMetadata,
};
