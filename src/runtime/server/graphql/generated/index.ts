export type Maybe<T> = T | null;
export type InputMaybe<T> = Maybe<T>;
export type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
export type MakeOptional<T, K extends keyof T> = Omit<T, K> & { [SubKey in K]?: Maybe<T[SubKey]> };
export type MakeMaybe<T, K extends keyof T> = Omit<T, K> & { [SubKey in K]: Maybe<T[SubKey]> };
export type MakeEmpty<T extends { [key: string]: unknown }, K extends keyof T> = { [_ in K]?: never };
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
/** All built-in and custom scalars, mapped to their actual values */
export type Scalars = {
  ID: { input: string; output: string; }
  String: { input: string; output: string; }
  Boolean: { input: boolean; output: boolean; }
  Int: { input: number; output: number; }
  Float: { input: number; output: number; }
  /** The `Byte` scalar type represents non-fractional whole numeric values. Byte can represent values between 0 and 255. */
  Byte: { input: any; output: any; }
  /** The `DateTime` scalar represents an ISO-8601 compliant date time type. */
  DateTime: { input: string; output: string; }
  /** The `Decimal` scalar type represents a decimal floating-point number. */
  Decimal: { input: number; output: number; }
  /** The `Long` scalar type represents non-fractional signed whole 64-bit numeric values. Long can represent values between -(2^63) and 2^63 - 1. */
  Long: { input: number; output: number; }
  /** The `TimeSpan` scalar represents an ISO-8601 compliant duration type. */
  TimeSpan: { input: any; output: any; }
  URL: { input: any; output: any; }
  UUID: { input: string; output: string; }
};

/** Activates a bin location, making it available for operations. - Request */
export type ActivateBinLocationCommandRequestInput = {
  /** Unique identifier of the bin location to activate. */
  binLocationId: Scalars['ID']['input'];
};

/** Activates a language in the system - Request */
export type ActivateLanguageCommandRequestInput = {
  /** The culture or ISO code of the language to be activated. */
  cultureOrIso: Scalars['String']['input'];
};

/** Reference data describing available employee tracking activity types. */
export type ActivityType = {
  /** Display name of the activity type. */
  name: Scalars['String']['output'];
  /** Activity type numeric value (kBuchungsart). */
  value: Scalars['Int']['output'];
};

/** Reference data describing available employee tracking activity types. */
export type ActivityTypeFilterInput = {
  and?: InputMaybe<Array<ActivityTypeFilterInput>>;
  /** Display name of the activity type. */
  name?: InputMaybe<StringOperationFilterInput>;
  or?: InputMaybe<Array<ActivityTypeFilterInput>>;
  /** Activity type numeric value (kBuchungsart). */
  value?: InputMaybe<ComparableInt32OperationFilterInput>;
};

/** Reference data describing available employee tracking activity types. */
export type ActivityTypeSortInput = {
  /** Display name of the activity type. */
  name?: InputMaybe<SortEnumType>;
  /** Activity type numeric value (kBuchungsart). */
  value?: InputMaybe<SortEnumType>;
};

/** Adds bin locations to a warehouse zone. - Request */
export type AddBinLocationsToZoneCommandRequestInput = {
  /** Bin locations to add to the zone. */
  binLocationIds: Array<InputMaybe<Scalars['ID']['input']>>;
  /** The zone to add bin locations to. */
  zoneId: Scalars['ID']['input'];
};

/** Adds supplier information to an existing regular item. This command allows the association of suppliers with the item, including details such as purchase prices, delivery times, and order intervals. - Request */
export type AddItemSupplierCommandRequestInput = {
  /** Unique ID of the item to be modified - this key is used for all further operations with the item. */
  itemId: Scalars['ID']['input'];
  /** Supplier information to be added to the item. */
  itemSupplier: CreateItemSupplierInput;
};

/** Adds supplier information to an existing regular item. This command allows the association of suppliers with the item, including details such as purchase prices, delivery times, and order intervals. - Response */
export type AddItemSupplierCommandResponse = {
  /** Unique ID of the modified item. */
  itemId: Scalars['ID']['output'];
};

/** Adds a new variation (e.g., color, size) to an existing item. Variations allow customers to select different product options. - Request */
export type AddItemVariationCommandRequestInput = {
  /** Unique ID of the item to be modified - this key is used for all further operations with the item. */
  itemId: Scalars['ID']['input'];
  /** The variation to add including type (selectbox, radio, etc.), descriptions in multiple languages, and optional variation values. */
  variation: CreateVariationInput;
};

/** Adds a new variation (e.g., color, size) to an existing item. Variations allow customers to select different product options. - Response */
export type AddItemVariationCommandResponse = {
  /** Unique ID of the newly added variation. */
  variationId: Scalars['ID']['output'];
};

/** Adds a new value to an existing item variation. - Request */
export type AddItemVariationValueCommandRequestInput = {
  /** Unique ID of the variation to which the value should be added. */
  variationId: Scalars['ID']['input'];
  /** The variation value to add including descriptions in multiple languages, surcharges, GTIN, item number, and weight offset. */
  variationValue: CreateVariationValueInput;
};

/** Adds a new value to an existing item variation. - Response */
export type AddItemVariationValueCommandResponse = {
  /** Unique ID of the newly added variation value. */
  variationValueId: Scalars['ID']['output'];
};

/** Add new product groups. - Request */
export type AddProductGroupsCommandRequestInput = {
  /** The names of the product groups. */
  names: Array<Scalars['String']['input']>;
};

/** Sales order address type enumeration. */
export type AddressType =
  /** Billing address */
  | 'BILLING_ADDRESS'
  /** Other address */
  | 'OTHER'
  /** Shipment address */
  | 'SHIPMENT_ADDRESS';

/** Defines when a policy shall be executed. */
export type ApplyPolicy =
  /** After the resolver was executed. */
  | 'AFTER_RESOLVER'
  /** Before the resolver was executed. */
  | 'BEFORE_RESOLVER'
  /** The policy is applied in the validation step before the execution. */
  | 'VALIDATION';

export type ArtikelKeySortInput = {
  kArtikel?: InputMaybe<SortEnumType>;
};

/** Assigns the specified item to the specified marketplace offer. - Request */
export type AssignItemToMarketplaceOfferCommandRequestInput = {
  /** Article key identifying the item to assign to the marketplace offer. */
  artikelKey: Scalars['ID']['input'];
  /** Marketplace category key identifying the category the offer belongs to. */
  categoryKey: Scalars['ID']['input'];
  /** Marketplace offer key identifying the offer the item will be assigned to. */
  offerKey: Scalars['ID']['input'];
};

/** Reassigns a shipping box to a different bin location (Rule SB-5). - Request */
export type AssignShippingBoxToLocationCommandRequestInput = {
  /** New bin location. */
  binLocationId: Scalars['ID']['input'];
  /** The shipping box to reassign. */
  shippingBoxId: Scalars['ID']['input'];
};

export type AttributeSalesChannelValues = {
  /** Identifies the saleschannel for this attributevalue */
  salesChannelId: Scalars['ID']['output'];
  /** Contains the values for a saleschannel */
  values: Array<AttributeValue>;
};

export type AttributeValue = {
  /** ISO2 language code that determines the language for this item description (e.g., "DE" for German, "EN" for English). */
  languageIso: Scalars['String']['output'];
  /** Value of this attribute as string. Please consider the Attribute Type for correct formatting. */
  value: Scalars['String']['output'];
};

export type AttributeValues = {
  /** Identifies the attribute */
  attributeId: Scalars['ID']['output'];
  /** Defines the default values for the attribute and item in different languages. */
  defaultValues: Array<AttributeValue>;
  /** Contains all values for saleschannels for this attribute and item */
  salesChannelValues: Array<AttributeSalesChannelValues>;
};

/** A list of batches for specific items and their quantities */
export type BatchListItem = {
  /** The batch number */
  batch: Scalars['String']['output'];
  /** Id of the Item */
  itemId: Scalars['ID']['output'];
  /** The quantity of the item in the batch */
  quantity: Scalars['Decimal']['output'];
  /** Id of the Warehouse */
  warehouseId: Scalars['ID']['output'];
};

/** A list of batches for specific items and their quantities */
export type BatchListItemFilterInput = {
  and?: InputMaybe<Array<BatchListItemFilterInput>>;
  /** The batch number */
  batch?: InputMaybe<StringOperationFilterInput>;
  /** Id of the Item */
  itemId?: InputMaybe<ComparableArtikelKeyOperationFilterInput>;
  or?: InputMaybe<Array<BatchListItemFilterInput>>;
  /** The quantity of the item in the batch */
  quantity?: InputMaybe<ComparableDecimalOperationFilterInput>;
  /** Id of the Warehouse */
  warehouseId?: InputMaybe<ComparableWarenlagerKeyOperationFilterInput>;
};

/** A list of batches for specific items and their quantities */
export type BatchListItemSortInput = {
  /** The batch number */
  batch?: InputMaybe<SortEnumType>;
  /** Id of the Item */
  itemId?: InputMaybe<ArtikelKeySortInput>;
  /** The quantity of the item in the batch */
  quantity?: InputMaybe<SortEnumType>;
  /** Id of the Warehouse */
  warehouseId?: InputMaybe<WarenlagerKeySortInput>;
};

export type BenutzerKeySortInput = {
  kBenutzer?: InputMaybe<SortEnumType>;
};

/** A list of best before dates (MHDs) for specific items and their quantities */
export type BestBeforeListItem = {
  /** The best before date (MHD) */
  bestBeforeDate: Scalars['DateTime']['output'];
  /** Id of the Item */
  itemId: Scalars['ID']['output'];
  /** The quantity of the item with this best before date */
  quantity: Scalars['Decimal']['output'];
  /** Id of the Warehouse */
  warehouseId: Scalars['ID']['output'];
};

/** A list of best before dates (MHDs) for specific items and their quantities */
export type BestBeforeListItemFilterInput = {
  and?: InputMaybe<Array<BestBeforeListItemFilterInput>>;
  /** The best before date (MHD) */
  bestBeforeDate?: InputMaybe<ComparableDateTimeOperationFilterInput>;
  /** Id of the Item */
  itemId?: InputMaybe<ComparableArtikelKeyOperationFilterInput>;
  or?: InputMaybe<Array<BestBeforeListItemFilterInput>>;
  /** The quantity of the item with this best before date */
  quantity?: InputMaybe<ComparableDecimalOperationFilterInput>;
  /** Id of the Warehouse */
  warehouseId?: InputMaybe<ComparableWarenlagerKeyOperationFilterInput>;
};

/** A list of best before dates (MHDs) for specific items and their quantities */
export type BestBeforeListItemSortInput = {
  /** The best before date (MHD) */
  bestBeforeDate?: InputMaybe<SortEnumType>;
  /** Id of the Item */
  itemId?: InputMaybe<ArtikelKeySortInput>;
  /** The quantity of the item with this best before date */
  quantity?: InputMaybe<SortEnumType>;
  /** Id of the Warehouse */
  warehouseId?: InputMaybe<WarenlagerKeySortInput>;
};

export type BildKeySortInput = {
  kBild?: InputMaybe<SortEnumType>;
};

export type BillOfMaterialKeySortInput = {
  kBillOfMaterial?: InputMaybe<SortEnumType>;
};

/** A bill of materials for a production item. It defines which operations must be performed and which components are required to produce the production item. */
export type BillOfMaterials = {
  /** The timestamp when this bill of materials was activated, or NULL if this bill of materials has not been activated yet. */
  activationDate?: Maybe<Scalars['DateTime']['output']>;
  /** A time span that is added when calculating the shelf life end date of a product after completing a lot. */
  additionalShelfLifeEndDateTime?: Maybe<Scalars['TimeSpan']['output']>;
  /** Specifies requirements for the production input of all components of this bill of materials regarding the batch numbers of the stock accounts to be debited. This specification can be overridden for individual components of this bill of materials. */
  componentPostingsBatchNumberRequirements: OverallComponentPostingsInventoryAccountingDataRequirements;
  /** Specifies requirements for the production input of all components of this bill of materials regarding the shelf life end dates of the stock accounts to be debited. This specification can be overridden for individual components of this bill of materials. */
  componentPostingsShelfLifeEndDateRequirements: OverallComponentPostingsInventoryAccountingDataRequirements;
  /** The timestamp when this bill of materials was created. */
  createDate: Scalars['DateTime']['output'];
  /** The description of this production bill of materials. */
  description: Scalars['String']['output'];
  /** The ID of this bill of materials. */
  id: Scalars['ID']['output'];
  /** The name of this production bill of materials. */
  name: Scalars['String']['output'];
  /** The last calculated producible stock. */
  producibleStock: Scalars['Decimal']['output'];
  /** The timestamp when the producible stock was last calculated, or NULL if it has not been calculated yet. */
  producibleStockCalculationDate?: Maybe<Scalars['DateTime']['output']>;
  /** The ID of the production item of this bill of materials. */
  productionItemId: Scalars['ID']['output'];
  /** Indicates how the shelf life end date of a product is calculated after completing a lot. */
  shelfLifeEndDateGenerationMode: ShelfLifeEndDateGenerationMode;
  /** The status of this production bill of materials. */
  state: BillOfMaterialsState;
  /** The timestamp when this bill of materials was last modified, or NULL if this bill of materials has not been modified yet. */
  updateDate?: Maybe<Scalars['DateTime']['output']>;
  /** The ID of the user who last modified this bill of materials, or NULL if this bill of materials has not been modified yet. */
  updateUserId?: Maybe<Scalars['ID']['output']>;
  /** The version of this bill of materials. */
  version: Scalars['Int']['output'];
};

/** Represents properties of a bill of materials child component. */
export type BillOfMaterialsChildComponentProperties = {
  /** The ID of this bill of materials component's parent. */
  parentId: Scalars['ID']['output'];
};

/** Represents properties of a bill of materials component regardless of its type. */
export type BillOfMaterialsComponentProperties = {
  /** The ID of the bill of materials this bill of materials component belongs to. */
  billOfMaterialsId: Scalars['ID']['output'];
  /** The ID of this bill of materials component. */
  id: Scalars['ID']['output'];
  /** The sort order of this bill of materials component within the bill of materials. */
  sort: Scalars['Int']['output'];
};

/** A bill of materials for a production item. It defines which operations must be performed and which components are required to produce the production item. */
export type BillOfMaterialsFilterInput = {
  /** The timestamp when this bill of materials was activated, or NULL if this bill of materials has not been activated yet. */
  activationDate?: InputMaybe<ComparableNullableOfDateTimeOffsetOperationFilterInput>;
  /** A time span that is added when calculating the shelf life end date of a product after completing a lot. */
  additionalShelfLifeEndDateTime?: InputMaybe<ComparableNullableOfTimeSpanOperationFilterInput>;
  and?: InputMaybe<Array<BillOfMaterialsFilterInput>>;
  /** Specifies requirements for the production input of all components of this bill of materials regarding the batch numbers of the stock accounts to be debited. This specification can be overridden for individual components of this bill of materials. */
  componentPostingsBatchNumberRequirements?: InputMaybe<ComparableOverallComponentPostingsInventoryAccountingDataRequirementsOperationFilterInput>;
  /** Specifies requirements for the production input of all components of this bill of materials regarding the shelf life end dates of the stock accounts to be debited. This specification can be overridden for individual components of this bill of materials. */
  componentPostingsShelfLifeEndDateRequirements?: InputMaybe<ComparableOverallComponentPostingsInventoryAccountingDataRequirementsOperationFilterInput>;
  /** The timestamp when this bill of materials was created. */
  createDate?: InputMaybe<ComparableDateTimeOffsetOperationFilterInput>;
  /** The description of this production bill of materials. */
  description?: InputMaybe<StringOperationFilterInput>;
  /** The ID of this bill of materials. */
  id?: InputMaybe<ComparableBillOfMaterialKeyOperationFilterInput>;
  /** The name of this production bill of materials. */
  name?: InputMaybe<StringOperationFilterInput>;
  or?: InputMaybe<Array<BillOfMaterialsFilterInput>>;
  /** The last calculated producible stock. */
  producibleStock?: InputMaybe<ComparableDecimalOperationFilterInput>;
  /** The timestamp when the producible stock was last calculated, or NULL if it has not been calculated yet. */
  producibleStockCalculationDate?: InputMaybe<ComparableNullableOfDateTimeOffsetOperationFilterInput>;
  /** The ID of the production item of this bill of materials. */
  productionItemId?: InputMaybe<ComparableProdItemKeyOperationFilterInput>;
  /** Indicates how the shelf life end date of a product is calculated after completing a lot. */
  shelfLifeEndDateGenerationMode?: InputMaybe<ComparableShelfLifeEndDateGenerationModeOperationFilterInput>;
  /** The status of this production bill of materials. */
  state?: InputMaybe<ComparableBillOfMaterialsStateOperationFilterInput>;
  /** The timestamp when this bill of materials was last modified, or NULL if this bill of materials has not been modified yet. */
  updateDate?: InputMaybe<ComparableNullableOfDateTimeOffsetOperationFilterInput>;
  /** The ID of the user who last modified this bill of materials, or NULL if this bill of materials has not been modified yet. */
  updateUserId?: InputMaybe<ComparableBenutzerKeyOperationFilterInput>;
  /** The version of this bill of materials. */
  version?: InputMaybe<ComparableInt32OperationFilterInput>;
};

/** A bill of materials item. */
export type BillOfMaterialsItem = {
  /** This bill of material item's properties common for all bill of materials child components. */
  billOfMaterialsChildComponentProperties: BillOfMaterialsChildComponentProperties;
  /** This bill of material item's properties common for all bill of materials components. */
  billOfMaterialsComponentProperties: BillOfMaterialsComponentProperties;
  /** This bill of material item's properties. */
  billOfMaterialsItemProperties: BillOfMaterialsItemProperties;
};

/** Represents properties of a bill of materials item. */
export type BillOfMaterialsItemProperties = {
  /** Specifies requirements for the production input of this bill of materials component regarding the batch numbers of the stock accounts to be debited. */
  componentPostingsBatchNumberRequirements: ComponentPostingsInventoryAccountingDataRequirements;
  /** Specifies requirements for the production input of this bill of materials component regarding the shelf life end dates of the stock accounts to be debited. */
  componentPostingsShelfLifeEndDateRequirements: ComponentPostingsInventoryAccountingDataRequirements;
  /** The ID of the item underlying this bill of materials item. */
  itemId: Scalars['ID']['output'];
  /** The ID of the measurement unit in which the quantity is managed, or NULL if the quantity is managed in the sales unit of the underlying item. */
  measurementUnitId?: Maybe<Scalars['ID']['output']>;
  /** The ID of the operation step to which the item is assigned, or NULL if the item is not assigned to any operation step. */
  operationStepId?: Maybe<Scalars['ID']['output']>;
  /** The required quantity of this item for the production of the production item. */
  quantity: Scalars['Decimal']['output'];
};

/** A bill of materials operation. */
export type BillOfMaterialsOperation = {
  /** This bill of material operation's properties common for all bill of materials components. */
  billOfMaterialsComponentProperties: BillOfMaterialsComponentProperties;
  /** This bill of material operation's properties. */
  billOfMaterialsOperationProperties: BillOfMaterialsOperationProperties;
};

/** Represents properties of a bill of materials operation. */
export type BillOfMaterialsOperationProperties = {
  /** The ID of the operation underlying this bill of materials operation. */
  operationId: Scalars['ID']['output'];
};

/** A bill of materials for a production item. It defines which operations must be performed and which components are required to produce the production item. */
export type BillOfMaterialsSortInput = {
  /** The timestamp when this bill of materials was activated, or NULL if this bill of materials has not been activated yet. */
  activationDate?: InputMaybe<SortEnumType>;
  /** A time span that is added when calculating the shelf life end date of a product after completing a lot. */
  additionalShelfLifeEndDateTime?: InputMaybe<SortEnumType>;
  /** Specifies requirements for the production input of all components of this bill of materials regarding the batch numbers of the stock accounts to be debited. This specification can be overridden for individual components of this bill of materials. */
  componentPostingsBatchNumberRequirements?: InputMaybe<SortEnumType>;
  /** Specifies requirements for the production input of all components of this bill of materials regarding the shelf life end dates of the stock accounts to be debited. This specification can be overridden for individual components of this bill of materials. */
  componentPostingsShelfLifeEndDateRequirements?: InputMaybe<SortEnumType>;
  /** The timestamp when this bill of materials was created. */
  createDate?: InputMaybe<SortEnumType>;
  /** The description of this production bill of materials. */
  description?: InputMaybe<SortEnumType>;
  /** The ID of this bill of materials. */
  id?: InputMaybe<BillOfMaterialKeySortInput>;
  /** The name of this production bill of materials. */
  name?: InputMaybe<SortEnumType>;
  /** The last calculated producible stock. */
  producibleStock?: InputMaybe<SortEnumType>;
  /** The timestamp when the producible stock was last calculated, or NULL if it has not been calculated yet. */
  producibleStockCalculationDate?: InputMaybe<SortEnumType>;
  /** The ID of the production item of this bill of materials. */
  productionItemId?: InputMaybe<ProdItemKeySortInput>;
  /** Indicates how the shelf life end date of a product is calculated after completing a lot. */
  shelfLifeEndDateGenerationMode?: InputMaybe<SortEnumType>;
  /** The status of this production bill of materials. */
  state?: InputMaybe<SortEnumType>;
  /** The timestamp when this bill of materials was last modified, or NULL if this bill of materials has not been modified yet. */
  updateDate?: InputMaybe<SortEnumType>;
  /** The ID of the user who last modified this bill of materials, or NULL if this bill of materials has not been modified yet. */
  updateUserId?: InputMaybe<BenutzerKeySortInput>;
  /** The version of this bill of materials. */
  version?: InputMaybe<SortEnumType>;
};

/** The state of a bill of materials. */
export type BillOfMaterialsState =
  /** The bill of materials is an alternative to the default bill of materials. It can no longer be modified. It can be produced. */
  | 'ALTERNATIVE'
  /** The bill of materials has been archived. It can no longer be modified. It can no longer be produced. */
  | 'ARCHIVED'
  /** The bill of materials is the one used by default for production. It can no longer be modified. It can be produced. */
  | 'DEFAULT'
  /** The bill of materials is marked as deleted. Bills of materials marked as deleted can generally no longer be retrieved. */
  | 'DELETED'
  /** The bill of materials is a draft. It can still be modified. It cannot be produced yet. */
  | 'DRAFT'
  /** The bill of materials is used to customize a production order. It can no longer be modified. It can only be produced in connection with the production order for which it was created. */
  | 'PRODUCTION_ORDER_CUSTOMIZATION';

/** Type of bill of materials item. */
export type BillOfMaterialsType =
  /** BillOfMaterials */
  | 'BILL_OF_MATERIALS'
  /** Component */
  | 'COMPONENT'
  /** None */
  | 'NONE';

/** Single row of the bin locations overview list. */
export type BinLocationListItem = {
  /** Unique bin location identifier. */
  binLocationId: Scalars['ID']['output'];
  /** Bin location name (unique within the warehouse). */
  name: Scalars['String']['output'];
  /** Optional sort order. */
  sort?: Maybe<Scalars['Int']['output']>;
  /** Current status of the bin location (0=Active, 1=Deactivated, 2=Locked). */
  status: Scalars['Int']['output'];
  /** Type of the bin location (0=Standard, 1=Shelf, 2=Floor, 3=Rack, 4=Picking, 5=Transfer, 6=Clarification). */
  type: Scalars['Int']['output'];
  /** Warehouse that owns this bin location. */
  warehouseId: Scalars['ID']['output'];
};

/** Single row of the bin locations overview list. */
export type BinLocationListItemFilterInput = {
  and?: InputMaybe<Array<BinLocationListItemFilterInput>>;
  /** Unique bin location identifier. */
  binLocationId?: InputMaybe<ComparableWarenLagerPlatzKeyOperationFilterInput>;
  /** Bin location name (unique within the warehouse). */
  name?: InputMaybe<StringOperationFilterInput>;
  or?: InputMaybe<Array<BinLocationListItemFilterInput>>;
  /** Optional sort order. */
  sort?: InputMaybe<ComparableNullableOfInt32OperationFilterInput>;
  /** Current status of the bin location (0=Active, 1=Deactivated, 2=Locked). */
  status?: InputMaybe<ComparableInt32OperationFilterInput>;
  /** Type of the bin location (0=Standard, 1=Shelf, 2=Floor, 3=Rack, 4=Picking, 5=Transfer, 6=Clarification). */
  type?: InputMaybe<ComparableInt32OperationFilterInput>;
  /** Warehouse that owns this bin location. */
  warehouseId?: InputMaybe<ComparableWarenlagerKeyOperationFilterInput>;
};

/** Single row of the bin locations overview list. */
export type BinLocationListItemSortInput = {
  /** Unique bin location identifier. */
  binLocationId?: InputMaybe<WarenLagerPlatzKeySortInput>;
  /** Bin location name (unique within the warehouse). */
  name?: InputMaybe<SortEnumType>;
  /** Optional sort order. */
  sort?: InputMaybe<SortEnumType>;
  /** Current status of the bin location (0=Active, 1=Deactivated, 2=Locked). */
  status?: InputMaybe<SortEnumType>;
  /** Type of the bin location (0=Standard, 1=Shelf, 2=Floor, 3=Rack, 4=Picking, 5=Transfer, 6=Clarification). */
  type?: InputMaybe<SortEnumType>;
};

/** Occupancy data (fill factors) for a single bin location in a warehouse. */
export type BinLocationOccupancyItem = {
  /** Unique bin location identifier. */
  binLocationId: Scalars['ID']['output'];
  /** Date of the last WMS inventory count for this bin location. Null if never inventoried. */
  lastInventoryDate?: Maybe<Scalars['DateTime']['output']>;
  /** Volume fill factor as a percentage (0 to unlimited). May exceed 100 when overfilled. */
  volumeFillFactor: Scalars['Decimal']['output'];
  /** Weight fill factor as a percentage (0 to unlimited). May exceed 100 when overfilled. */
  weightFillFactor: Scalars['Decimal']['output'];
};

/** Occupancy data (fill factors) for a single bin location in a warehouse. */
export type BinLocationOccupancyItemFilterInput = {
  and?: InputMaybe<Array<BinLocationOccupancyItemFilterInput>>;
  /** Unique bin location identifier. */
  binLocationId?: InputMaybe<ComparableWarenLagerPlatzKeyOperationFilterInput>;
  /** Date of the last WMS inventory count for this bin location. Null if never inventoried. */
  lastInventoryDate?: InputMaybe<ComparableNullableOfDateTimeOffsetOperationFilterInput>;
  or?: InputMaybe<Array<BinLocationOccupancyItemFilterInput>>;
  /** Volume fill factor as a percentage (0 to unlimited). May exceed 100 when overfilled. */
  volumeFillFactor?: InputMaybe<ComparableDecimalOperationFilterInput>;
  /** Weight fill factor as a percentage (0 to unlimited). May exceed 100 when overfilled. */
  weightFillFactor?: InputMaybe<ComparableDecimalOperationFilterInput>;
};

/** Occupancy data (fill factors) for a single bin location in a warehouse. */
export type BinLocationOccupancyItemSortInput = {
  /** Unique bin location identifier. */
  binLocationId?: InputMaybe<WarenLagerPlatzKeySortInput>;
  /** Date of the last WMS inventory count for this bin location. Null if never inventoried. */
  lastInventoryDate?: InputMaybe<SortEnumType>;
  /** Volume fill factor as a percentage (0 to unlimited). May exceed 100 when overfilled. */
  volumeFillFactor?: InputMaybe<SortEnumType>;
  /** Weight fill factor as a percentage (0 to unlimited). May exceed 100 when overfilled. */
  weightFillFactor?: InputMaybe<SortEnumType>;
};

/** Single row of the bin location pick heatmap query. */
export type BinLocationPickHeatmapItem = {
  /** Id of the bin location. */
  binLocationId: Scalars['ID']['output'];
  /** Number of completed pick operations in the selected time period. */
  pickCount: Scalars['Int']['output'];
  /** Total quantity picked in the selected time period. */
  pickQuantity: Scalars['Decimal']['output'];
  /** Warehouse that owns this bin location. */
  warehouseId: Scalars['ID']['output'];
};

/** Single row of the bin location pick heatmap query. */
export type BinLocationPickHeatmapItemFilterInput = {
  and?: InputMaybe<Array<BinLocationPickHeatmapItemFilterInput>>;
  /** Id of the bin location. */
  binLocationId?: InputMaybe<ComparableWarenLagerPlatzKeyOperationFilterInput>;
  or?: InputMaybe<Array<BinLocationPickHeatmapItemFilterInput>>;
  /** Number of completed pick operations in the selected time period. */
  pickCount?: InputMaybe<ComparableInt32OperationFilterInput>;
  /** Total quantity picked in the selected time period. */
  pickQuantity?: InputMaybe<ComparableDecimalOperationFilterInput>;
  /** Warehouse that owns this bin location. */
  warehouseId?: InputMaybe<ComparableWarenlagerKeyOperationFilterInput>;
};

/** Single row of the bin location pick heatmap query. */
export type BinLocationPickHeatmapItemSortInput = {
  /** Id of the bin location. */
  binLocationId?: InputMaybe<WarenLagerPlatzKeySortInput>;
  /** Number of completed pick operations in the selected time period. */
  pickCount?: InputMaybe<SortEnumType>;
  /** Total quantity picked in the selected time period. */
  pickQuantity?: InputMaybe<SortEnumType>;
  /** Warehouse that owns this bin location. */
  warehouseId?: InputMaybe<WarenlagerKeySortInput>;
};

/** DTO for bin location status reference data. */
export type BinLocationStatusDto = {
  /** Status name. */
  name: Scalars['String']['output'];
  /** Status identifier. */
  value: Scalars['Int']['output'];
};

/** DTO for bin location type reference data. */
export type BinLocationTypeDto = {
  /** Type name. */
  name: Scalars['String']['output'];
  /** Type identifier. */
  value: Scalars['Int']['output'];
};

/** Recalculate prices, discounts, and taxes for a sales entity from a client-supplied state without persisting it. - Request */
export type CalculateSalesEntityCommandRequestInput = {
  /** The sales entity calculation request model in the original state before any changes. */
  calculateSalesEntityRequest: CreateCalculateSalesEntityRequestInput;
  /** The history of changes made to the sales entity request. Changes are processed in the order specified. */
  changes: Array<CreateCalculateSalesEntityRequestChangeInput>;
  /** The mode for tax recalculation (NoRecalculation, KeepNetPrices, KeepGrossPrices). */
  recalculateTaxMode: RecalculateTaxMode;
};

/** Recalculate prices, discounts, and taxes for a sales entity from a client-supplied state without persisting it. - Response */
export type CalculateSalesEntityCommandResponse = {
  /** The currency factor used for the price conversion. */
  currencyFactor: Scalars['Decimal']['output'];
  /** The ISO code of the currency used for the calculated prices. */
  currencyIso: Scalars['String']['output'];
  /** The list of calculated sales entity line items. */
  lineItems: Array<CalculateSalesEntityLineItemResponse>;
  /** The gross shipping cost. */
  shippingCostGross: Scalars['Decimal']['output'];
  /** The net shipping cost. */
  shippingCostNet: Scalars['Decimal']['output'];
  /** The tax setting applied to the sales entity. */
  taxSetting: TaxSetting;
  /** The total gross amount for the sales entity. */
  totalGrossAmount: Scalars['Decimal']['output'];
  /** The total gross amount for the sales entity excluding shipping costs. */
  totalGrossAmountExcludingShipping: Scalars['Decimal']['output'];
  /** The total net amount for the sales entity. */
  totalNetAmount: Scalars['Decimal']['output'];
  /** The total net amount for the sales entity excluding shipping costs. */
  totalNetAmountExcludingShipping: Scalars['Decimal']['output'];
  /** The VAT amounts grouped by tax rate. */
  vatAmounts: Array<SalesOrderVatAmountPerRate>;
  /** The VAT ID of the company for the departure country. */
  vatId: Scalars['String']['output'];
};

/** Response model for a calculated sales entity line item. */
export type CalculateSalesEntityLineItemResponse = {
  /** The discount percentage applied to the line item. */
  discountPercent: Scalars['Decimal']['output'];
  /** The article/item ID for the line item. Not set for shipping positions and free-text positions. */
  itemId?: Maybe<Scalars['ID']['output']>;
  /** Type of the sales entity line item. */
  lineItemType: LineItemType;
  /** The SyncNumber of the parent line item. Set for BOM components (negative SyncNumbers) and configuration components. */
  parentSyncNumber?: Maybe<Scalars['Int']['output']>;
  /** The quantity for the line item. */
  quantity: Scalars['Decimal']['output'];
  /** Indicates which price components were changed as a result of a quantity change. */
  recalculateLineItemPriceChangeResult: RecalculateLineItemPriceResult;
  /** The calculated gross sales price per unit. */
  salesPriceGross: Scalars['Decimal']['output'];
  /** The calculated net sales price per unit. */
  salesPriceNet: Scalars['Decimal']['output'];
  /** The synchronization identifier for the line item. Negative values indicate system-generated BOM child positions. */
  syncNumber: Scalars['Int']['output'];
  /** The tax class applied to the line item. */
  taxClassId: Scalars['ID']['output'];
  /** The tax code applied to the line item. */
  taxCodeId: Scalars['ID']['output'];
  /** The tax rate applied to the line item. */
  taxRate: Scalars['Decimal']['output'];
  /** The total gross amount for this line item after applying quantity and discount. */
  totalSalesPriceGross: Scalars['Decimal']['output'];
  /** The total net amount for this line item after applying quantity and discount. */
  totalSalesPriceNet: Scalars['Decimal']['output'];
};

/** Calculate prices, discounts, and taxes for a sales order without persisting it. - Request */
export type CalculateSalesOrderCommandRequestInput = {
  /** The sales order calculation request model in the original state before any changes. */
  calculateSalesOrderRequest: CreateCalculateSalesOrderRequestInput;
  /** The history of changes made to the sales order request. Changes are processed in the order specified. */
  changes: Array<CreateCalculateSalesOrderRequestChangeInput>;
  /** The mode for tax recalculation (NoRecalculation, KeepNetPrices, KeepGrossPrices). */
  recalculateTaxMode: RecalculateTaxMode;
};

/** Calculate prices, discounts, and taxes for a sales order without persisting it. - Response */
export type CalculateSalesOrderCommandResponse = {
  /** The VAT ID of the company for the departure country. */
  companyVatId: Scalars['String']['output'];
  /** The currency factor used for the price conversion. */
  currencyFactor: Scalars['Decimal']['output'];
  /** The ISO code of the currency used for the calculated prices. */
  currencyIso: Scalars['String']['output'];
  /** The list of calculated sales order line items. */
  lineItems: Array<CalculateSalesOrderLineItemResponse>;
  /** The gross shipping cost. */
  shippingCostGross: Scalars['Decimal']['output'];
  /** The net shipping cost. */
  shippingCostNet: Scalars['Decimal']['output'];
  /** The total gross amount for the sales order. */
  totalGrossAmount: Scalars['Decimal']['output'];
  /** The total gross amount for the sales order including shipping costs. */
  totalGrossAmountInclShipping: Scalars['Decimal']['output'];
  /** The total net amount for the sales order. */
  totalNetAmount: Scalars['Decimal']['output'];
  /** The total net amount for the sales order including shipping costs. */
  totalNetAmountInclShipping: Scalars['Decimal']['output'];
  /** The VAT amounts grouped by tax rate. */
  vatAmounts: Array<CalculateSalesOrderVatAmount>;
};

/** Response model for a calculated sales order line item. */
export type CalculateSalesOrderLineItemResponse = {
  /** The discount percentage applied to the line item. */
  discountPercent: Scalars['Decimal']['output'];
  /** The article/item ID for the line item. Not set for shipping positions and free-text positions. */
  itemId?: Maybe<Scalars['ID']['output']>;
  /** The total gross amount for this line item after applying quantity and discount. */
  lineItemTotalGrossAmount: Scalars['Decimal']['output'];
  /** The total net amount for this line item after applying quantity and discount. */
  lineItemTotalNetAmount: Scalars['Decimal']['output'];
  /** The SyncNumber of the parent line item. Set for BOM components (negative SyncNumbers) and configuration components. */
  parentSyncNumber?: Maybe<Scalars['Int']['output']>;
  /** The quantity for the line item. */
  quantity: Scalars['Decimal']['output'];
  /** The calculated gross sales price for the line item. */
  salesPriceGross: Scalars['Decimal']['output'];
  /** The calculated net sales price for the line item. */
  salesPriceNet: Scalars['Decimal']['output'];
  /** The synchronization identifier for the line item. */
  syncNumber: Scalars['Int']['output'];
  /** The tax class applied to the line item. */
  taxClassId: Scalars['ID']['output'];
  /** The tax rate applied to the line item. */
  taxRate: Scalars['Decimal']['output'];
  /** Type of the sales order line item. */
  type: LineItemType;
};

/** VAT amount for a specific tax rate. */
export type CalculateSalesOrderVatAmount = {
  /** The tax rate in percent (e.g. 19.0 for 19% VAT). */
  taxRate: Scalars['Decimal']['output'];
  /** The VAT amount for this tax rate. */
  vatAmount: Scalars['Decimal']['output'];
};

/** Cancel marketplace order cancellation request uploads. - Request */
export type CancelMarketplaceOrderCancellationRequestUploadCommandRequestInput = {
  /** Marketplace order cancellation event keys whose upload should be cancelled. */
  orderCancellationEventKeys: Array<InputMaybe<Scalars['ID']['input']>>;
};

/** Cancel a sales invoice - Request */
export type CancelSalesInvoiceCommandRequestInput = {
  /** An optional comment explaining the cancellation. */
  cancellationComment?: InputMaybe<Scalars['String']['input']>;
  /** The reason for cancelling the invoice. */
  cancellationReasonId: Scalars['ID']['input'];
  /** The ID of the sales invoice to cancel. */
  salesInvoiceId: Scalars['ID']['input'];
};

/** Cancel a sales invoice correction - Request */
export type CancelSalesInvoiceCorrectionCommandRequestInput = {
  /** An optional comment explaining the cancellation. */
  cancellationComment?: InputMaybe<Scalars['String']['input']>;
  /** The reason for cancelling the sales invoice correction. */
  cancellationReasonId: Scalars['ID']['input'];
  /** The ID of the sales invoice correction to cancel. */
  salesInvoiceCorrectionId: Scalars['ID']['input'];
};

/** Cancel a sales quotation - Request */
export type CancelSalesQuotationCommandRequestInput = {
  /** An optional comment explaining the cancellation. */
  cancellationComment?: InputMaybe<Scalars['String']['input']>;
  /** The reason for cancelling the quotation. */
  cancellationReasonId: Scalars['ID']['input'];
  /** The ID of the sales quotation to cancel. */
  salesQuotationId: Scalars['ID']['input'];
};

export type CategoryCapabilities = {
  /** Indicates if the category descriptions for this sales channel can be created or changed via REST-API. */
  descriptions: Scalars['Boolean']['output'];
  /** Indicates if the category for this sales channel can be activated. Categories can only be activated for online shops or JTL-POS. */
  onlineShopActivation: Scalars['Boolean']['output'];
};

/** Category details */
export type CategoryDetails = {
  /** Category descriptions */
  descriptions: Array<CategoryDetailsDescription>;
  /** Id of the category. */
  id: Scalars['ID']['output'];
  /** Id of the parent category. */
  parentId?: Maybe<Scalars['ID']['output']>;
  /** Sortnumber of the category. */
  sortNumber: Scalars['Int']['output'];
};

/** Category description details */
export type CategoryDetailsDescription = {
  /** Associated category */
  categoryId: Scalars['ID']['output'];
  /** Category description */
  description?: Maybe<Scalars['String']['output']>;
  /** Category description language key */
  languageId: Scalars['ID']['output'];
  /** Category metadescription */
  metaDescription?: Maybe<Scalars['String']['output']>;
  /** Category metakeywords */
  metaKeywords?: Maybe<Scalars['String']['output']>;
  /** Category name */
  name?: Maybe<Scalars['String']['output']>;
  /** Category description saleschannel key */
  salesChannelId: Scalars['ID']['output'];
  /** Category meta title tag */
  titleTag?: Maybe<Scalars['String']['output']>;
  /** Category meta url path */
  urlPath?: Maybe<Scalars['String']['output']>;
};

/** Single Row of the category overview */
export type CategoryListItem = {
  /** Id of the category. */
  id: Scalars['ID']['output'];
  /** Default Category Name */
  name?: Maybe<Scalars['String']['output']>;
  /** Id of the parent category. */
  parentId?: Maybe<Scalars['ID']['output']>;
  /** Sortnumber of the category. */
  sortNumber?: Maybe<Scalars['Int']['output']>;
};

/** Single Row of the category overview */
export type CategoryListItemFilterInput = {
  and?: InputMaybe<Array<CategoryListItemFilterInput>>;
  /** Id of the category. */
  id?: InputMaybe<ComparableKategorieKeyOperationFilterInput>;
  or?: InputMaybe<Array<CategoryListItemFilterInput>>;
  /** Id of the parent category. */
  parentId?: InputMaybe<ComparableKategorieKeyOperationFilterInput>;
};

/** Single Row of the category overview */
export type CategoryListItemSortInput = {
  /** Id of the category. */
  id?: InputMaybe<KategorieKeySortInput>;
  /** Default Category Name */
  name?: InputMaybe<SortEnumType>;
  /** Id of the parent category. */
  parentId?: InputMaybe<KategorieKeySortInput>;
  /** Sortnumber of the category. */
  sortNumber?: InputMaybe<SortEnumType>;
};

/** A command to modify an existing company, including identification, contact, banking, and tax information. - Request */
export type ChangeCompanyCommandRequestInput = {
  /** The account holder name of the company. */
  accountHolder?: InputMaybe<Scalars['String']['input']>;
  /** The bank account number of the company. */
  accountNumber?: InputMaybe<Scalars['String']['input']>;
  /** The bank code of the company. */
  bankCode?: InputMaybe<Scalars['String']['input']>;
  /** The bank name of the company. */
  bankName?: InputMaybe<Scalars['String']['input']>;
  /** The Bank Identifier Code (BIC) of the company. */
  bic?: InputMaybe<Scalars['String']['input']>;
  /** The city of the company. */
  city?: InputMaybe<Scalars['String']['input']>;
  /** The unique identifier of the company to modify. */
  companyId: Scalars['ID']['input'];
  /** The name of the company. */
  companyName?: InputMaybe<Scalars['String']['input']>;
  /** The collection of VAT identifiers for this company. When provided, replaces all existing VAT identifiers. */
  companyVatIdentifiers?: InputMaybe<Array<InputMaybe<UpdateCompanyVatIdDetailsItemInput>>>;
  /** The country name of the company. */
  country?: InputMaybe<Scalars['String']['input']>;
  /** The country ISO code of the company. */
  countryIsoCode?: InputMaybe<Scalars['String']['input']>;
  /** The creditor ID for SEPA direct debit. */
  creditorId?: InputMaybe<Scalars['String']['input']>;
  /** The DHL Intraship customer ID of the company. */
  dhlIntrashipCustomerId?: InputMaybe<Scalars['String']['input']>;
  /** The email address of the company. */
  emailAddress?: InputMaybe<Scalars['String']['input']>;
  /** The fax number of the company. */
  fax?: InputMaybe<Scalars['String']['input']>;
  /** The International Bank Account Number (IBAN) of the company. */
  iban?: InputMaybe<Scalars['String']['input']>;
  /** A value indicating whether the owner of the company is a small business owner (Kleinunternehmer). This affects the VAT handling of the company. */
  isSmallBusinessOwner?: InputMaybe<Scalars['Boolean']['input']>;
  /** The owner of the company. */
  owner?: InputMaybe<Scalars['String']['input']>;
  /** The PayPal email address of the company. */
  payPalEmailAddress?: InputMaybe<Scalars['String']['input']>;
  /** The phone number of the company. */
  phone?: InputMaybe<Scalars['String']['input']>;
  /** The postal code of the company. */
  postalCode?: InputMaybe<Scalars['String']['input']>;
  /** The street address of the company. */
  street?: InputMaybe<Scalars['String']['input']>;
  /** The tax identification number of the company. */
  taxId?: InputMaybe<Scalars['String']['input']>;
  /** The UPS customer ID of the company. */
  upsCustomerId?: InputMaybe<Scalars['String']['input']>;
  /** The website URL of the company. */
  website?: InputMaybe<Scalars['String']['input']>;
};

/** A command to modify an existing company, including identification, contact, banking, and tax information. - Response */
export type ChangeCompanyCommandResponse = {
  /** Bank account holder name. */
  accountHolder: Scalars['String']['output'];
  /** Bank account number. */
  accountNumber: Scalars['String']['output'];
  /** Bank code. */
  bankCode: Scalars['String']['output'];
  /** Name of the bank. */
  bankName: Scalars['String']['output'];
  /** Bank Identifier Code. */
  bic: Scalars['String']['output'];
  /** City of the company. */
  city: Scalars['String']['output'];
  /** Name of the company. */
  companyName: Scalars['String']['output'];
  /** List of company VAT identifiers. */
  companyVatIdentifiers: Array<UpdateCompanyVatIdDetailsItem>;
  /** Country of the company. */
  country: Scalars['String']['output'];
  /** Country ISO code. */
  countryIsoCode: Scalars['String']['output'];
  /** Creditor identification number. */
  creditorId: Scalars['String']['output'];
  /** DHL Intraship customer Id for shipping. */
  dhlIntrashipCustomerId: Scalars['String']['output'];
  /** Email address of the company. */
  emailAddress: Scalars['String']['output'];
  /** Fax number of the company. */
  fax: Scalars['String']['output'];
  /** International Bank Account Number. */
  iban: Scalars['String']['output'];
  /** Unique ID of the modified company. */
  id: Scalars['ID']['output'];
  /** Indicates if the company is a small business owner. */
  isSmallBusinessOwner: Scalars['Boolean']['output'];
  /** Owner of the company. */
  owner: Scalars['String']['output'];
  /** PayPal email address of the company. */
  payPalEmailAddress: Scalars['String']['output'];
  /** Phone number of the company. */
  phone: Scalars['String']['output'];
  /** Postal code of the company. */
  postalCode: Scalars['String']['output'];
  /** Street address of the company. */
  street: Scalars['String']['output'];
  /** Tax identification number. */
  taxId: Scalars['String']['output'];
  /** UPS customer Id for shipping. */
  upsCustomerId: Scalars['String']['output'];
  /** Website of the company. */
  website: Scalars['String']['output'];
};

/** Modifies an existing regular item with all specified properties. This command enables complete reconfiguration of an item including identifiers, descriptions, prices, measurements, and miscellaneous information. - Request */
export type ChangeItemCommandRequestInput = {
  /** Attributes of an item */
  attributes?: InputMaybe<UpdateItemAttributesInput>;
  /** Category assignments of the item. Defines all categories to which the item should be assigned for better organization and navigation. */
  categories?: InputMaybe<UpdateItemCategoriesInput>;
  /** Country of origin (Herkunftsland) - ISO code or country name. Max length 64. Tab 'Sonstiges'. */
  countryOfOrigin?: InputMaybe<Scalars['String']['input']>;
  /** CrosssellingGroups of an item */
  crosssellingGroups?: InputMaybe<UpdateItemCrosssellingGroupsInput>;
  /** Custom fields defined for the item to store additional information. Useful for special requirements or integrations. */
  customFields?: InputMaybe<UpdateItemCustomFieldsInput>;
  /** Delivery status id determining the availability display of the item (e.g. 'immediately available', '2-3 days'). Tab 'Sonstiges'. */
  deliveryStatusId?: InputMaybe<Scalars['ID']['input']>;
  /** Descriptions of the item in different languages and for different platforms/sales channels. Includes names, short and long descriptions as well as SEO-relevant information. */
  descriptions?: InputMaybe<UpdateItemDescriptionsInput>;
  /** Features of an item */
  features?: InputMaybe<UpdateItemFeaturesInput>;
  /** Identifiers of the item with all relevant markings and numbers for unique identification of the item in various systems. */
  identifiers?: InputMaybe<UpdateItemIdentifiersInput>;
  /** Indicates whether the item is not eligible for discounts (Rabatte ignorieren / Nicht Rabattfähig). Tab 'Sonstiges'. */
  ignoreDiscounts?: InputMaybe<Scalars['Boolean']['input']>;
  /** Indicates whether order suggestions should be ignored for this item. If true, the item will not appear in automatic order suggestions. Tab 'Sonstiges'. */
  ignoreOrderSuggestions?: InputMaybe<Scalars['Boolean']['input']>;
  /** tbd */
  images?: InputMaybe<UpdateItemImagesInput>;
  /** Indicates whether the item can be included in exported price lists. Tab 'Sonstiges'. */
  includeInPriceList?: InputMaybe<Scalars['Boolean']['input']>;
  /** Unique ID of the item to be modified - this key is used for all further operations with the item. */
  itemId: Scalars['ID']['input'];
  /** The ID of the manufacturer to which the item should be assigned. */
  manufacturerId?: InputMaybe<Scalars['ID']['input']>;
  /** Physical dimensions and weight specifications of the item for storage, shipping and product presentation. Important for shipping cost calculations and storage space optimization. */
  measurements?: InputMaybe<UpdateItemMeasurementsInput>;
  /** Additional notes (Anmerkung) for the item - unlimited length. Tab 'Sonstiges'. */
  notes?: InputMaybe<Scalars['String']['input']>;
  /** Price structures of the item for different sales channels, customer groups and individual customers. Includes sales prices, purchase prices and tier prices. */
  prices?: InputMaybe<UpdateItemPricesInput>;
  /** The ID of the product group to which the item should be assigned. Product groups serve for categorical classification of items for reports and analyses. */
  productGroupId?: InputMaybe<Scalars['ID']['input']>;
  /** The ID of the shipping class to which the item should be assigned. */
  shippingClassId?: InputMaybe<Scalars['ID']['input']>;
  /** SpecialPrices information of an item */
  specialPrices?: InputMaybe<UpdateItemSpecialPricesInput>;
  /** ItemStorageConstraints information of an item */
  storageConstraints?: InputMaybe<UpdateItemStorageConstraintsInput>;
  /** Suppliers associated with the item including supplier-specific information such as purchase prices, delivery times and order intervals. */
  suppliers?: InputMaybe<UpdateItemSuppliersInput>;
  /** UnitPricing information of an item */
  unitPricing?: InputMaybe<UpdateItemUnitPricingInput>;
  /** Variations of an item */
  variations?: InputMaybe<UpdateItemVariationsInput>;
};

/** Modifies an existing regular item with all specified properties. This command enables complete reconfiguration of an item including identifiers, descriptions, prices, measurements, and miscellaneous information. - Response */
export type ChangeItemCommandResponse = {
  /** The changed item. */
  item: ItemdetailsItem;
};

/** Modifies an existing Package Weight - Request */
export type ChangePackageWeightCommandRequestInput = {
  /** ID of the Package to be modified */
  packageId: Scalars['String']['input'];
  /** The new Weight of the Package */
  weight: Scalars['Decimal']['input'];
};

/** Represents a company address */
export type CompanyAddress = {
  /** City */
  city: Scalars['String']['output'];
  /** Country */
  country: Scalars['String']['output'];
  /** Entrepreneur */
  entrepreneur: Scalars['String']['output'];
  /** Company ID */
  id: Scalars['ID']['output'];
  /** ISO code */
  iso: Scalars['String']['output'];
  /** Mail */
  mail: Scalars['String']['output'];
  /** Company name */
  name: Scalars['String']['output'];
  /** Phone */
  phone: Scalars['String']['output'];
  /** Street */
  street: Scalars['String']['output'];
  /** Zip code */
  zipCode: Scalars['String']['output'];
};

/** Single row of the company table */
export type CompanyDetailsItem = {
  /** Bank account holder name. */
  accountHolder?: Maybe<Scalars['String']['output']>;
  /** Bank account number. */
  accountNumber?: Maybe<Scalars['String']['output']>;
  /** Bank code. */
  bankCode?: Maybe<Scalars['String']['output']>;
  /** Name of the bank. */
  bankName?: Maybe<Scalars['String']['output']>;
  /** Bank Identifier Code. */
  bic?: Maybe<Scalars['String']['output']>;
  /** City of the company. */
  city?: Maybe<Scalars['String']['output']>;
  /** Name of the company. */
  companyName?: Maybe<Scalars['String']['output']>;
  /** List of company vat ids. */
  companyVatIdentifiers: Array<CompanyVatIdDetailsItem>;
  /** Country of the company. */
  country?: Maybe<Scalars['String']['output']>;
  /** Country ISO code. */
  countryIsoCode?: Maybe<Scalars['String']['output']>;
  /** Creditor identification number. */
  creditorId?: Maybe<Scalars['String']['output']>;
  /** DHL Intraship customer Id for shipping. */
  dhlIntrashipCustomerId?: Maybe<Scalars['String']['output']>;
  /** Email address of the company. */
  emailAddress?: Maybe<Scalars['String']['output']>;
  /** Fax number of the company. */
  fax?: Maybe<Scalars['String']['output']>;
  /** International Bank Account Number. */
  iban?: Maybe<Scalars['String']['output']>;
  /** Unique ID to identify a company (kFirma). */
  id: Scalars['ID']['output'];
  /** Indicates if the company is a small business owner. */
  isSmallBusinessOwner: Scalars['Boolean']['output'];
  /** Owner of the company. */
  owner?: Maybe<Scalars['String']['output']>;
  /** PayPal email address of the company. */
  payPalEmailAddress?: Maybe<Scalars['String']['output']>;
  /** Phone number of the company. */
  phone?: Maybe<Scalars['String']['output']>;
  /** Postal code of the company. */
  postalCode?: Maybe<Scalars['String']['output']>;
  /** Street address of the company. */
  street?: Maybe<Scalars['String']['output']>;
  /** Tax identification number. */
  taxId?: Maybe<Scalars['String']['output']>;
  /** UPS customer Id for shipping. */
  upsCustomerId?: Maybe<Scalars['String']['output']>;
  /** Website of the company. */
  website?: Maybe<Scalars['String']['output']>;
};

/** Single row of the company table */
export type CompanyListItem = {
  /** Bank account holder name. */
  accountHolder?: Maybe<Scalars['String']['output']>;
  /** Bank account number. */
  accountNumber?: Maybe<Scalars['String']['output']>;
  /** Bank code. */
  bankCode?: Maybe<Scalars['String']['output']>;
  /** Name of the bank. */
  bankName?: Maybe<Scalars['String']['output']>;
  /** Bank Identifier Code. */
  bic?: Maybe<Scalars['String']['output']>;
  /** City of the company. */
  city?: Maybe<Scalars['String']['output']>;
  /** Name of the company. */
  companyName?: Maybe<Scalars['String']['output']>;
  /** List of company vat ids. */
  companyVatIdentifiers: Array<CompanyVatIdItem>;
  /** Country of the company. */
  country?: Maybe<Scalars['String']['output']>;
  /** Country ISO code. */
  countryIsoCode?: Maybe<Scalars['String']['output']>;
  /** Creditor identification number. */
  creditorId?: Maybe<Scalars['String']['output']>;
  /** DHL Intraship customer Id for shipping. */
  dhlIntrashipCustomerId?: Maybe<Scalars['String']['output']>;
  /** Email address of the company. */
  emailAddress?: Maybe<Scalars['String']['output']>;
  /** Fax number of the company. */
  fax?: Maybe<Scalars['String']['output']>;
  /** International Bank Account Number. */
  iban?: Maybe<Scalars['String']['output']>;
  /** Unique ID to identify a company (kFirma). */
  id: Scalars['ID']['output'];
  /** Indicates if the company is a small business owner. */
  isSmallBusinessOwner: Scalars['Boolean']['output'];
  /** Owner of the company. */
  owner?: Maybe<Scalars['String']['output']>;
  /** PayPal email address of the company. */
  payPalEmailAddress?: Maybe<Scalars['String']['output']>;
  /** Phone number of the company. */
  phone?: Maybe<Scalars['String']['output']>;
  /** Postal code of the company. */
  postalCode?: Maybe<Scalars['String']['output']>;
  /** Street address of the company. */
  street?: Maybe<Scalars['String']['output']>;
  /** Tax identification number. */
  taxId?: Maybe<Scalars['String']['output']>;
  /** UPS customer Id for shipping. */
  upsCustomerId?: Maybe<Scalars['String']['output']>;
  /** Website of the company. */
  website?: Maybe<Scalars['String']['output']>;
};

/** Single row of the company table */
export type CompanyListItemFilterInput = {
  and?: InputMaybe<Array<CompanyListItemFilterInput>>;
  /** Name of the company. */
  companyName?: InputMaybe<StringOperationFilterInput>;
  /** Unique ID to identify a company (kFirma). */
  id?: InputMaybe<ComparableFirmaKeyOperationFilterInput>;
  or?: InputMaybe<Array<CompanyListItemFilterInput>>;
  /** Owner of the company. */
  owner?: InputMaybe<StringOperationFilterInput>;
  /** Tax identification number. */
  taxId?: InputMaybe<StringOperationFilterInput>;
};

/** Single row of the company table */
export type CompanyListItemSortInput = {
  /** Name of the company. */
  companyName?: InputMaybe<SortEnumType>;
  /** Unique ID to identify a company (kFirma). */
  id?: InputMaybe<FirmaKeySortInput>;
  /** Owner of the company. */
  owner?: InputMaybe<SortEnumType>;
  /** Tax identification number. */
  taxId?: InputMaybe<SortEnumType>;
};

/** Single row of the company VAT id table */
export type CompanyVatIdDetailsItem = {
  /** The company id. */
  companyId: Scalars['ID']['output'];
  /** The country ISO code. */
  countryIsoCode: Scalars['String']['output'];
  /** Unique VAT ID. */
  id: Scalars['ID']['output'];
  /** If this country is a shipping country */
  isShippingCountry: Scalars['Boolean']['output'];
  /** The VAT id. */
  vatIdentifier: Scalars['String']['output'];
};

/** Single row of the company VAT id table */
export type CompanyVatIdItem = {
  /** The company id. */
  companyId: Scalars['ID']['output'];
  /** The country ISO code. */
  countryIsoCode: Scalars['String']['output'];
  /** Unique VAT ID. */
  id: Scalars['ID']['output'];
  /** If this country is a shipping country */
  isShippingCountry: Scalars['Boolean']['output'];
  /** The VAT id. */
  vatIdentifier: Scalars['String']['output'];
};

export type ComparableArtikelKeyOperationFilterInput = {
  eq?: InputMaybe<Scalars['ID']['input']>;
  gt?: InputMaybe<Scalars['ID']['input']>;
  gte?: InputMaybe<Scalars['ID']['input']>;
  in?: InputMaybe<Array<InputMaybe<Scalars['ID']['input']>>>;
  lt?: InputMaybe<Scalars['ID']['input']>;
  lte?: InputMaybe<Scalars['ID']['input']>;
  neq?: InputMaybe<Scalars['ID']['input']>;
  ngt?: InputMaybe<Scalars['ID']['input']>;
  ngte?: InputMaybe<Scalars['ID']['input']>;
  nin?: InputMaybe<Array<InputMaybe<Scalars['ID']['input']>>>;
  nlt?: InputMaybe<Scalars['ID']['input']>;
  nlte?: InputMaybe<Scalars['ID']['input']>;
};

export type ComparableBenutzerKeyOperationFilterInput = {
  eq?: InputMaybe<Scalars['ID']['input']>;
  gt?: InputMaybe<Scalars['ID']['input']>;
  gte?: InputMaybe<Scalars['ID']['input']>;
  in?: InputMaybe<Array<InputMaybe<Scalars['ID']['input']>>>;
  lt?: InputMaybe<Scalars['ID']['input']>;
  lte?: InputMaybe<Scalars['ID']['input']>;
  neq?: InputMaybe<Scalars['ID']['input']>;
  ngt?: InputMaybe<Scalars['ID']['input']>;
  ngte?: InputMaybe<Scalars['ID']['input']>;
  nin?: InputMaybe<Array<InputMaybe<Scalars['ID']['input']>>>;
  nlt?: InputMaybe<Scalars['ID']['input']>;
  nlte?: InputMaybe<Scalars['ID']['input']>;
};

export type ComparableBildKeyOperationFilterInput = {
  eq?: InputMaybe<Scalars['ID']['input']>;
  gt?: InputMaybe<Scalars['ID']['input']>;
  gte?: InputMaybe<Scalars['ID']['input']>;
  in?: InputMaybe<Array<InputMaybe<Scalars['ID']['input']>>>;
  lt?: InputMaybe<Scalars['ID']['input']>;
  lte?: InputMaybe<Scalars['ID']['input']>;
  neq?: InputMaybe<Scalars['ID']['input']>;
  ngt?: InputMaybe<Scalars['ID']['input']>;
  ngte?: InputMaybe<Scalars['ID']['input']>;
  nin?: InputMaybe<Array<InputMaybe<Scalars['ID']['input']>>>;
  nlt?: InputMaybe<Scalars['ID']['input']>;
  nlte?: InputMaybe<Scalars['ID']['input']>;
};

export type ComparableBillOfMaterialKeyOperationFilterInput = {
  eq?: InputMaybe<Scalars['ID']['input']>;
  gt?: InputMaybe<Scalars['ID']['input']>;
  gte?: InputMaybe<Scalars['ID']['input']>;
  in?: InputMaybe<Array<InputMaybe<Scalars['ID']['input']>>>;
  lt?: InputMaybe<Scalars['ID']['input']>;
  lte?: InputMaybe<Scalars['ID']['input']>;
  neq?: InputMaybe<Scalars['ID']['input']>;
  ngt?: InputMaybe<Scalars['ID']['input']>;
  ngte?: InputMaybe<Scalars['ID']['input']>;
  nin?: InputMaybe<Array<InputMaybe<Scalars['ID']['input']>>>;
  nlt?: InputMaybe<Scalars['ID']['input']>;
  nlte?: InputMaybe<Scalars['ID']['input']>;
};

export type ComparableBillOfMaterialsStateOperationFilterInput = {
  eq?: InputMaybe<BillOfMaterialsState>;
  gt?: InputMaybe<BillOfMaterialsState>;
  gte?: InputMaybe<BillOfMaterialsState>;
  in?: InputMaybe<Array<BillOfMaterialsState>>;
  lt?: InputMaybe<BillOfMaterialsState>;
  lte?: InputMaybe<BillOfMaterialsState>;
  neq?: InputMaybe<BillOfMaterialsState>;
  ngt?: InputMaybe<BillOfMaterialsState>;
  ngte?: InputMaybe<BillOfMaterialsState>;
  nin?: InputMaybe<Array<BillOfMaterialsState>>;
  nlt?: InputMaybe<BillOfMaterialsState>;
  nlte?: InputMaybe<BillOfMaterialsState>;
};

export type ComparableBooleanOperationFilterInput = {
  eq?: InputMaybe<Scalars['Boolean']['input']>;
  gt?: InputMaybe<Scalars['Boolean']['input']>;
  gte?: InputMaybe<Scalars['Boolean']['input']>;
  in?: InputMaybe<Array<Scalars['Boolean']['input']>>;
  lt?: InputMaybe<Scalars['Boolean']['input']>;
  lte?: InputMaybe<Scalars['Boolean']['input']>;
  neq?: InputMaybe<Scalars['Boolean']['input']>;
  ngt?: InputMaybe<Scalars['Boolean']['input']>;
  ngte?: InputMaybe<Scalars['Boolean']['input']>;
  nin?: InputMaybe<Array<Scalars['Boolean']['input']>>;
  nlt?: InputMaybe<Scalars['Boolean']['input']>;
  nlte?: InputMaybe<Scalars['Boolean']['input']>;
};

export type ComparableBuchungsArtKeyOperationFilterInput = {
  eq?: InputMaybe<Scalars['ID']['input']>;
  gt?: InputMaybe<Scalars['ID']['input']>;
  gte?: InputMaybe<Scalars['ID']['input']>;
  in?: InputMaybe<Array<InputMaybe<Scalars['ID']['input']>>>;
  lt?: InputMaybe<Scalars['ID']['input']>;
  lte?: InputMaybe<Scalars['ID']['input']>;
  neq?: InputMaybe<Scalars['ID']['input']>;
  ngt?: InputMaybe<Scalars['ID']['input']>;
  ngte?: InputMaybe<Scalars['ID']['input']>;
  nin?: InputMaybe<Array<InputMaybe<Scalars['ID']['input']>>>;
  nlt?: InputMaybe<Scalars['ID']['input']>;
  nlte?: InputMaybe<Scalars['ID']['input']>;
};

export type ComparableByteOperationFilterInput = {
  eq?: InputMaybe<Scalars['Byte']['input']>;
  gt?: InputMaybe<Scalars['Byte']['input']>;
  gte?: InputMaybe<Scalars['Byte']['input']>;
  in?: InputMaybe<Array<Scalars['Byte']['input']>>;
  lt?: InputMaybe<Scalars['Byte']['input']>;
  lte?: InputMaybe<Scalars['Byte']['input']>;
  neq?: InputMaybe<Scalars['Byte']['input']>;
  ngt?: InputMaybe<Scalars['Byte']['input']>;
  ngte?: InputMaybe<Scalars['Byte']['input']>;
  nin?: InputMaybe<Array<Scalars['Byte']['input']>>;
  nlt?: InputMaybe<Scalars['Byte']['input']>;
  nlte?: InputMaybe<Scalars['Byte']['input']>;
};

export type ComparableCustomFieldReferenceTypeOperationFilterInput = {
  eq?: InputMaybe<CustomFieldReferenceType>;
  gt?: InputMaybe<CustomFieldReferenceType>;
  gte?: InputMaybe<CustomFieldReferenceType>;
  in?: InputMaybe<Array<CustomFieldReferenceType>>;
  lt?: InputMaybe<CustomFieldReferenceType>;
  lte?: InputMaybe<CustomFieldReferenceType>;
  neq?: InputMaybe<CustomFieldReferenceType>;
  ngt?: InputMaybe<CustomFieldReferenceType>;
  ngte?: InputMaybe<CustomFieldReferenceType>;
  nin?: InputMaybe<Array<CustomFieldReferenceType>>;
  nlt?: InputMaybe<CustomFieldReferenceType>;
  nlte?: InputMaybe<CustomFieldReferenceType>;
};

export type ComparableCustomFieldTypeOperationFilterInput = {
  eq?: InputMaybe<CustomFieldType>;
  gt?: InputMaybe<CustomFieldType>;
  gte?: InputMaybe<CustomFieldType>;
  in?: InputMaybe<Array<CustomFieldType>>;
  lt?: InputMaybe<CustomFieldType>;
  lte?: InputMaybe<CustomFieldType>;
  neq?: InputMaybe<CustomFieldType>;
  ngt?: InputMaybe<CustomFieldType>;
  ngte?: InputMaybe<CustomFieldType>;
  nin?: InputMaybe<Array<CustomFieldType>>;
  nlt?: InputMaybe<CustomFieldType>;
  nlte?: InputMaybe<CustomFieldType>;
};

export type ComparableDateTimeOffsetOperationFilterInput = {
  eq?: InputMaybe<Scalars['DateTime']['input']>;
  gt?: InputMaybe<Scalars['DateTime']['input']>;
  gte?: InputMaybe<Scalars['DateTime']['input']>;
  in?: InputMaybe<Array<Scalars['DateTime']['input']>>;
  lt?: InputMaybe<Scalars['DateTime']['input']>;
  lte?: InputMaybe<Scalars['DateTime']['input']>;
  neq?: InputMaybe<Scalars['DateTime']['input']>;
  ngt?: InputMaybe<Scalars['DateTime']['input']>;
  ngte?: InputMaybe<Scalars['DateTime']['input']>;
  nin?: InputMaybe<Array<Scalars['DateTime']['input']>>;
  nlt?: InputMaybe<Scalars['DateTime']['input']>;
  nlte?: InputMaybe<Scalars['DateTime']['input']>;
};

export type ComparableDateTimeOperationFilterInput = {
  eq?: InputMaybe<Scalars['DateTime']['input']>;
  gt?: InputMaybe<Scalars['DateTime']['input']>;
  gte?: InputMaybe<Scalars['DateTime']['input']>;
  in?: InputMaybe<Array<Scalars['DateTime']['input']>>;
  lt?: InputMaybe<Scalars['DateTime']['input']>;
  lte?: InputMaybe<Scalars['DateTime']['input']>;
  neq?: InputMaybe<Scalars['DateTime']['input']>;
  ngt?: InputMaybe<Scalars['DateTime']['input']>;
  ngte?: InputMaybe<Scalars['DateTime']['input']>;
  nin?: InputMaybe<Array<Scalars['DateTime']['input']>>;
  nlt?: InputMaybe<Scalars['DateTime']['input']>;
  nlte?: InputMaybe<Scalars['DateTime']['input']>;
};

export type ComparableDecimalOperationFilterInput = {
  eq?: InputMaybe<Scalars['Decimal']['input']>;
  gt?: InputMaybe<Scalars['Decimal']['input']>;
  gte?: InputMaybe<Scalars['Decimal']['input']>;
  in?: InputMaybe<Array<Scalars['Decimal']['input']>>;
  lt?: InputMaybe<Scalars['Decimal']['input']>;
  lte?: InputMaybe<Scalars['Decimal']['input']>;
  neq?: InputMaybe<Scalars['Decimal']['input']>;
  ngt?: InputMaybe<Scalars['Decimal']['input']>;
  ngte?: InputMaybe<Scalars['Decimal']['input']>;
  nin?: InputMaybe<Array<Scalars['Decimal']['input']>>;
  nlt?: InputMaybe<Scalars['Decimal']['input']>;
  nlte?: InputMaybe<Scalars['Decimal']['input']>;
};

export type ComparableDeliveryCompleteStatusOperationFilterInput = {
  eq?: InputMaybe<DeliveryCompleteStatus>;
  gt?: InputMaybe<DeliveryCompleteStatus>;
  gte?: InputMaybe<DeliveryCompleteStatus>;
  in?: InputMaybe<Array<DeliveryCompleteStatus>>;
  lt?: InputMaybe<DeliveryCompleteStatus>;
  lte?: InputMaybe<DeliveryCompleteStatus>;
  neq?: InputMaybe<DeliveryCompleteStatus>;
  ngt?: InputMaybe<DeliveryCompleteStatus>;
  ngte?: InputMaybe<DeliveryCompleteStatus>;
  nin?: InputMaybe<Array<DeliveryCompleteStatus>>;
  nlt?: InputMaybe<DeliveryCompleteStatus>;
  nlte?: InputMaybe<DeliveryCompleteStatus>;
};

export type ComparableDeliveryStatusOperationFilterInput = {
  eq?: InputMaybe<DeliveryStatus>;
  gt?: InputMaybe<DeliveryStatus>;
  gte?: InputMaybe<DeliveryStatus>;
  in?: InputMaybe<Array<DeliveryStatus>>;
  lt?: InputMaybe<DeliveryStatus>;
  lte?: InputMaybe<DeliveryStatus>;
  neq?: InputMaybe<DeliveryStatus>;
  ngt?: InputMaybe<DeliveryStatus>;
  ngte?: InputMaybe<DeliveryStatus>;
  nin?: InputMaybe<Array<DeliveryStatus>>;
  nlt?: InputMaybe<DeliveryStatus>;
  nlte?: InputMaybe<DeliveryStatus>;
};

export type ComparableDispositionKeyOperationFilterInput = {
  eq?: InputMaybe<Scalars['ID']['input']>;
  gt?: InputMaybe<Scalars['ID']['input']>;
  gte?: InputMaybe<Scalars['ID']['input']>;
  in?: InputMaybe<Array<InputMaybe<Scalars['ID']['input']>>>;
  lt?: InputMaybe<Scalars['ID']['input']>;
  lte?: InputMaybe<Scalars['ID']['input']>;
  neq?: InputMaybe<Scalars['ID']['input']>;
  ngt?: InputMaybe<Scalars['ID']['input']>;
  ngte?: InputMaybe<Scalars['ID']['input']>;
  nin?: InputMaybe<Array<InputMaybe<Scalars['ID']['input']>>>;
  nlt?: InputMaybe<Scalars['ID']['input']>;
  nlte?: InputMaybe<Scalars['ID']['input']>;
};

export type ComparableEigenesFeldKeyOperationFilterInput = {
  eq?: InputMaybe<Scalars['ID']['input']>;
  gt?: InputMaybe<Scalars['ID']['input']>;
  gte?: InputMaybe<Scalars['ID']['input']>;
  in?: InputMaybe<Array<InputMaybe<Scalars['ID']['input']>>>;
  lt?: InputMaybe<Scalars['ID']['input']>;
  lte?: InputMaybe<Scalars['ID']['input']>;
  neq?: InputMaybe<Scalars['ID']['input']>;
  ngt?: InputMaybe<Scalars['ID']['input']>;
  ngte?: InputMaybe<Scalars['ID']['input']>;
  nin?: InputMaybe<Array<InputMaybe<Scalars['ID']['input']>>>;
  nlt?: InputMaybe<Scalars['ID']['input']>;
  nlte?: InputMaybe<Scalars['ID']['input']>;
};

export type ComparableExternalSalesInvoiceTypeOperationFilterInput = {
  eq?: InputMaybe<ExternalSalesInvoiceType>;
  gt?: InputMaybe<ExternalSalesInvoiceType>;
  gte?: InputMaybe<ExternalSalesInvoiceType>;
  in?: InputMaybe<Array<ExternalSalesInvoiceType>>;
  lt?: InputMaybe<ExternalSalesInvoiceType>;
  lte?: InputMaybe<ExternalSalesInvoiceType>;
  neq?: InputMaybe<ExternalSalesInvoiceType>;
  ngt?: InputMaybe<ExternalSalesInvoiceType>;
  ngte?: InputMaybe<ExternalSalesInvoiceType>;
  nin?: InputMaybe<Array<ExternalSalesInvoiceType>>;
  nlt?: InputMaybe<ExternalSalesInvoiceType>;
  nlte?: InputMaybe<ExternalSalesInvoiceType>;
};

export type ComparableExternerBelegKeyOperationFilterInput = {
  eq?: InputMaybe<Scalars['ID']['input']>;
  gt?: InputMaybe<Scalars['ID']['input']>;
  gte?: InputMaybe<Scalars['ID']['input']>;
  in?: InputMaybe<Array<InputMaybe<Scalars['ID']['input']>>>;
  lt?: InputMaybe<Scalars['ID']['input']>;
  lte?: InputMaybe<Scalars['ID']['input']>;
  neq?: InputMaybe<Scalars['ID']['input']>;
  ngt?: InputMaybe<Scalars['ID']['input']>;
  ngte?: InputMaybe<Scalars['ID']['input']>;
  nin?: InputMaybe<Array<InputMaybe<Scalars['ID']['input']>>>;
  nlt?: InputMaybe<Scalars['ID']['input']>;
  nlte?: InputMaybe<Scalars['ID']['input']>;
};

export type ComparableExternerBelegPositionKeyOperationFilterInput = {
  eq?: InputMaybe<Scalars['ID']['input']>;
  gt?: InputMaybe<Scalars['ID']['input']>;
  gte?: InputMaybe<Scalars['ID']['input']>;
  in?: InputMaybe<Array<InputMaybe<Scalars['ID']['input']>>>;
  lt?: InputMaybe<Scalars['ID']['input']>;
  lte?: InputMaybe<Scalars['ID']['input']>;
  neq?: InputMaybe<Scalars['ID']['input']>;
  ngt?: InputMaybe<Scalars['ID']['input']>;
  ngte?: InputMaybe<Scalars['ID']['input']>;
  nin?: InputMaybe<Array<InputMaybe<Scalars['ID']['input']>>>;
  nlt?: InputMaybe<Scalars['ID']['input']>;
  nlte?: InputMaybe<Scalars['ID']['input']>;
};

export type ComparableExternerBelegTransaktionKeyOperationFilterInput = {
  eq?: InputMaybe<Scalars['ID']['input']>;
  gt?: InputMaybe<Scalars['ID']['input']>;
  gte?: InputMaybe<Scalars['ID']['input']>;
  in?: InputMaybe<Array<InputMaybe<Scalars['ID']['input']>>>;
  lt?: InputMaybe<Scalars['ID']['input']>;
  lte?: InputMaybe<Scalars['ID']['input']>;
  neq?: InputMaybe<Scalars['ID']['input']>;
  ngt?: InputMaybe<Scalars['ID']['input']>;
  ngte?: InputMaybe<Scalars['ID']['input']>;
  nin?: InputMaybe<Array<InputMaybe<Scalars['ID']['input']>>>;
  nlt?: InputMaybe<Scalars['ID']['input']>;
  nlte?: InputMaybe<Scalars['ID']['input']>;
};

export type ComparableFirmaKeyOperationFilterInput = {
  eq?: InputMaybe<Scalars['ID']['input']>;
  gt?: InputMaybe<Scalars['ID']['input']>;
  gte?: InputMaybe<Scalars['ID']['input']>;
  in?: InputMaybe<Array<InputMaybe<Scalars['ID']['input']>>>;
  lt?: InputMaybe<Scalars['ID']['input']>;
  lte?: InputMaybe<Scalars['ID']['input']>;
  neq?: InputMaybe<Scalars['ID']['input']>;
  ngt?: InputMaybe<Scalars['ID']['input']>;
  ngte?: InputMaybe<Scalars['ID']['input']>;
  nin?: InputMaybe<Array<InputMaybe<Scalars['ID']['input']>>>;
  nlt?: InputMaybe<Scalars['ID']['input']>;
  nlte?: InputMaybe<Scalars['ID']['input']>;
};

export type ComparableGutschriftKeyOperationFilterInput = {
  eq?: InputMaybe<Scalars['ID']['input']>;
  gt?: InputMaybe<Scalars['ID']['input']>;
  gte?: InputMaybe<Scalars['ID']['input']>;
  in?: InputMaybe<Array<InputMaybe<Scalars['ID']['input']>>>;
  lt?: InputMaybe<Scalars['ID']['input']>;
  lte?: InputMaybe<Scalars['ID']['input']>;
  neq?: InputMaybe<Scalars['ID']['input']>;
  ngt?: InputMaybe<Scalars['ID']['input']>;
  ngte?: InputMaybe<Scalars['ID']['input']>;
  nin?: InputMaybe<Array<InputMaybe<Scalars['ID']['input']>>>;
  nlt?: InputMaybe<Scalars['ID']['input']>;
  nlte?: InputMaybe<Scalars['ID']['input']>;
};

export type ComparableGutschriftPosKeyOperationFilterInput = {
  eq?: InputMaybe<Scalars['ID']['input']>;
  gt?: InputMaybe<Scalars['ID']['input']>;
  gte?: InputMaybe<Scalars['ID']['input']>;
  in?: InputMaybe<Array<InputMaybe<Scalars['ID']['input']>>>;
  lt?: InputMaybe<Scalars['ID']['input']>;
  lte?: InputMaybe<Scalars['ID']['input']>;
  neq?: InputMaybe<Scalars['ID']['input']>;
  ngt?: InputMaybe<Scalars['ID']['input']>;
  ngte?: InputMaybe<Scalars['ID']['input']>;
  nin?: InputMaybe<Array<InputMaybe<Scalars['ID']['input']>>>;
  nlt?: InputMaybe<Scalars['ID']['input']>;
  nlte?: InputMaybe<Scalars['ID']['input']>;
};

export type ComparableHerstellerKeyOperationFilterInput = {
  eq?: InputMaybe<Scalars['ID']['input']>;
  gt?: InputMaybe<Scalars['ID']['input']>;
  gte?: InputMaybe<Scalars['ID']['input']>;
  in?: InputMaybe<Array<InputMaybe<Scalars['ID']['input']>>>;
  lt?: InputMaybe<Scalars['ID']['input']>;
  lte?: InputMaybe<Scalars['ID']['input']>;
  neq?: InputMaybe<Scalars['ID']['input']>;
  ngt?: InputMaybe<Scalars['ID']['input']>;
  ngte?: InputMaybe<Scalars['ID']['input']>;
  nin?: InputMaybe<Array<InputMaybe<Scalars['ID']['input']>>>;
  nlt?: InputMaybe<Scalars['ID']['input']>;
  nlte?: InputMaybe<Scalars['ID']['input']>;
};

export type ComparableInt32OperationFilterInput = {
  eq?: InputMaybe<Scalars['Int']['input']>;
  gt?: InputMaybe<Scalars['Int']['input']>;
  gte?: InputMaybe<Scalars['Int']['input']>;
  in?: InputMaybe<Array<Scalars['Int']['input']>>;
  lt?: InputMaybe<Scalars['Int']['input']>;
  lte?: InputMaybe<Scalars['Int']['input']>;
  neq?: InputMaybe<Scalars['Int']['input']>;
  ngt?: InputMaybe<Scalars['Int']['input']>;
  ngte?: InputMaybe<Scalars['Int']['input']>;
  nin?: InputMaybe<Array<Scalars['Int']['input']>>;
  nlt?: InputMaybe<Scalars['Int']['input']>;
  nlte?: InputMaybe<Scalars['Int']['input']>;
};

export type ComparableInvoicePaymentStatusOperationFilterInput = {
  eq?: InputMaybe<InvoicePaymentStatus>;
  gt?: InputMaybe<InvoicePaymentStatus>;
  gte?: InputMaybe<InvoicePaymentStatus>;
  in?: InputMaybe<Array<InvoicePaymentStatus>>;
  lt?: InputMaybe<InvoicePaymentStatus>;
  lte?: InputMaybe<InvoicePaymentStatus>;
  neq?: InputMaybe<InvoicePaymentStatus>;
  ngt?: InputMaybe<InvoicePaymentStatus>;
  ngte?: InputMaybe<InvoicePaymentStatus>;
  nin?: InputMaybe<Array<InvoicePaymentStatus>>;
  nlt?: InputMaybe<InvoicePaymentStatus>;
  nlte?: InputMaybe<InvoicePaymentStatus>;
};

export type ComparableInvoiceStatusOperationFilterInput = {
  eq?: InputMaybe<InvoiceStatus>;
  gt?: InputMaybe<InvoiceStatus>;
  gte?: InputMaybe<InvoiceStatus>;
  in?: InputMaybe<Array<InvoiceStatus>>;
  lt?: InputMaybe<InvoiceStatus>;
  lte?: InputMaybe<InvoiceStatus>;
  neq?: InputMaybe<InvoiceStatus>;
  ngt?: InputMaybe<InvoiceStatus>;
  ngte?: InputMaybe<InvoiceStatus>;
  nin?: InputMaybe<Array<InvoiceStatus>>;
  nlt?: InputMaybe<InvoiceStatus>;
  nlte?: InputMaybe<InvoiceStatus>;
};

export type ComparableItemDescriptionTypeOperationFilterInput = {
  eq?: InputMaybe<ItemDescriptionType>;
  gt?: InputMaybe<ItemDescriptionType>;
  gte?: InputMaybe<ItemDescriptionType>;
  in?: InputMaybe<Array<ItemDescriptionType>>;
  lt?: InputMaybe<ItemDescriptionType>;
  lte?: InputMaybe<ItemDescriptionType>;
  neq?: InputMaybe<ItemDescriptionType>;
  ngt?: InputMaybe<ItemDescriptionType>;
  ngte?: InputMaybe<ItemDescriptionType>;
  nin?: InputMaybe<Array<ItemDescriptionType>>;
  nlt?: InputMaybe<ItemDescriptionType>;
  nlte?: InputMaybe<ItemDescriptionType>;
};

export type ComparableKategorieKeyOperationFilterInput = {
  eq?: InputMaybe<Scalars['ID']['input']>;
  gt?: InputMaybe<Scalars['ID']['input']>;
  gte?: InputMaybe<Scalars['ID']['input']>;
  in?: InputMaybe<Array<InputMaybe<Scalars['ID']['input']>>>;
  lt?: InputMaybe<Scalars['ID']['input']>;
  lte?: InputMaybe<Scalars['ID']['input']>;
  neq?: InputMaybe<Scalars['ID']['input']>;
  ngt?: InputMaybe<Scalars['ID']['input']>;
  ngte?: InputMaybe<Scalars['ID']['input']>;
  nin?: InputMaybe<Array<InputMaybe<Scalars['ID']['input']>>>;
  nlt?: InputMaybe<Scalars['ID']['input']>;
  nlte?: InputMaybe<Scalars['ID']['input']>;
};

export type ComparableKundeKeyOperationFilterInput = {
  eq?: InputMaybe<Scalars['ID']['input']>;
  gt?: InputMaybe<Scalars['ID']['input']>;
  gte?: InputMaybe<Scalars['ID']['input']>;
  in?: InputMaybe<Array<InputMaybe<Scalars['ID']['input']>>>;
  lt?: InputMaybe<Scalars['ID']['input']>;
  lte?: InputMaybe<Scalars['ID']['input']>;
  neq?: InputMaybe<Scalars['ID']['input']>;
  ngt?: InputMaybe<Scalars['ID']['input']>;
  ngte?: InputMaybe<Scalars['ID']['input']>;
  nin?: InputMaybe<Array<InputMaybe<Scalars['ID']['input']>>>;
  nlt?: InputMaybe<Scalars['ID']['input']>;
  nlte?: InputMaybe<Scalars['ID']['input']>;
};

export type ComparableKundenGruppeKeyOperationFilterInput = {
  eq?: InputMaybe<Scalars['ID']['input']>;
  gt?: InputMaybe<Scalars['ID']['input']>;
  gte?: InputMaybe<Scalars['ID']['input']>;
  in?: InputMaybe<Array<InputMaybe<Scalars['ID']['input']>>>;
  lt?: InputMaybe<Scalars['ID']['input']>;
  lte?: InputMaybe<Scalars['ID']['input']>;
  neq?: InputMaybe<Scalars['ID']['input']>;
  ngt?: InputMaybe<Scalars['ID']['input']>;
  ngte?: InputMaybe<Scalars['ID']['input']>;
  nin?: InputMaybe<Array<InputMaybe<Scalars['ID']['input']>>>;
  nlt?: InputMaybe<Scalars['ID']['input']>;
  nlte?: InputMaybe<Scalars['ID']['input']>;
};

export type ComparableKundenKategorieKeyOperationFilterInput = {
  eq?: InputMaybe<Scalars['ID']['input']>;
  gt?: InputMaybe<Scalars['ID']['input']>;
  gte?: InputMaybe<Scalars['ID']['input']>;
  in?: InputMaybe<Array<InputMaybe<Scalars['ID']['input']>>>;
  lt?: InputMaybe<Scalars['ID']['input']>;
  lte?: InputMaybe<Scalars['ID']['input']>;
  neq?: InputMaybe<Scalars['ID']['input']>;
  ngt?: InputMaybe<Scalars['ID']['input']>;
  ngte?: InputMaybe<Scalars['ID']['input']>;
  nin?: InputMaybe<Array<InputMaybe<Scalars['ID']['input']>>>;
  nlt?: InputMaybe<Scalars['ID']['input']>;
  nlte?: InputMaybe<Scalars['ID']['input']>;
};

export type ComparableLhmKeyOperationFilterInput = {
  eq?: InputMaybe<Scalars['ID']['input']>;
  gt?: InputMaybe<Scalars['ID']['input']>;
  gte?: InputMaybe<Scalars['ID']['input']>;
  in?: InputMaybe<Array<InputMaybe<Scalars['ID']['input']>>>;
  lt?: InputMaybe<Scalars['ID']['input']>;
  lte?: InputMaybe<Scalars['ID']['input']>;
  neq?: InputMaybe<Scalars['ID']['input']>;
  ngt?: InputMaybe<Scalars['ID']['input']>;
  ngte?: InputMaybe<Scalars['ID']['input']>;
  nin?: InputMaybe<Array<InputMaybe<Scalars['ID']['input']>>>;
  nlt?: InputMaybe<Scalars['ID']['input']>;
  nlte?: InputMaybe<Scalars['ID']['input']>;
};

export type ComparableLhmTypeKeyOperationFilterInput = {
  eq?: InputMaybe<Scalars['ID']['input']>;
  gt?: InputMaybe<Scalars['ID']['input']>;
  gte?: InputMaybe<Scalars['ID']['input']>;
  in?: InputMaybe<Array<InputMaybe<Scalars['ID']['input']>>>;
  lt?: InputMaybe<Scalars['ID']['input']>;
  lte?: InputMaybe<Scalars['ID']['input']>;
  neq?: InputMaybe<Scalars['ID']['input']>;
  ngt?: InputMaybe<Scalars['ID']['input']>;
  ngte?: InputMaybe<Scalars['ID']['input']>;
  nin?: InputMaybe<Array<InputMaybe<Scalars['ID']['input']>>>;
  nlt?: InputMaybe<Scalars['ID']['input']>;
  nlte?: InputMaybe<Scalars['ID']['input']>;
};

export type ComparableLieferantKeyOperationFilterInput = {
  eq?: InputMaybe<Scalars['ID']['input']>;
  gt?: InputMaybe<Scalars['ID']['input']>;
  gte?: InputMaybe<Scalars['ID']['input']>;
  in?: InputMaybe<Array<InputMaybe<Scalars['ID']['input']>>>;
  lt?: InputMaybe<Scalars['ID']['input']>;
  lte?: InputMaybe<Scalars['ID']['input']>;
  neq?: InputMaybe<Scalars['ID']['input']>;
  ngt?: InputMaybe<Scalars['ID']['input']>;
  ngte?: InputMaybe<Scalars['ID']['input']>;
  nin?: InputMaybe<Array<InputMaybe<Scalars['ID']['input']>>>;
  nlt?: InputMaybe<Scalars['ID']['input']>;
  nlte?: InputMaybe<Scalars['ID']['input']>;
};

export type ComparableLieferantenArtikelKeyOperationFilterInput = {
  eq?: InputMaybe<Scalars['ID']['input']>;
  gt?: InputMaybe<Scalars['ID']['input']>;
  gte?: InputMaybe<Scalars['ID']['input']>;
  in?: InputMaybe<Array<InputMaybe<Scalars['ID']['input']>>>;
  lt?: InputMaybe<Scalars['ID']['input']>;
  lte?: InputMaybe<Scalars['ID']['input']>;
  neq?: InputMaybe<Scalars['ID']['input']>;
  ngt?: InputMaybe<Scalars['ID']['input']>;
  ngte?: InputMaybe<Scalars['ID']['input']>;
  nin?: InputMaybe<Array<InputMaybe<Scalars['ID']['input']>>>;
  nlt?: InputMaybe<Scalars['ID']['input']>;
  nlte?: InputMaybe<Scalars['ID']['input']>;
};

export type ComparableLotSizeKeyOperationFilterInput = {
  eq?: InputMaybe<Scalars['ID']['input']>;
  gt?: InputMaybe<Scalars['ID']['input']>;
  gte?: InputMaybe<Scalars['ID']['input']>;
  in?: InputMaybe<Array<InputMaybe<Scalars['ID']['input']>>>;
  lt?: InputMaybe<Scalars['ID']['input']>;
  lte?: InputMaybe<Scalars['ID']['input']>;
  neq?: InputMaybe<Scalars['ID']['input']>;
  ngt?: InputMaybe<Scalars['ID']['input']>;
  ngte?: InputMaybe<Scalars['ID']['input']>;
  nin?: InputMaybe<Array<InputMaybe<Scalars['ID']['input']>>>;
  nlt?: InputMaybe<Scalars['ID']['input']>;
  nlte?: InputMaybe<Scalars['ID']['input']>;
};

export type ComparableLotTypeOperationFilterInput = {
  eq?: InputMaybe<LotType>;
  gt?: InputMaybe<LotType>;
  gte?: InputMaybe<LotType>;
  in?: InputMaybe<Array<LotType>>;
  lt?: InputMaybe<LotType>;
  lte?: InputMaybe<LotType>;
  neq?: InputMaybe<LotType>;
  ngt?: InputMaybe<LotType>;
  ngte?: InputMaybe<LotType>;
  nin?: InputMaybe<Array<LotType>>;
  nlt?: InputMaybe<LotType>;
  nlte?: InputMaybe<LotType>;
};

export type ComparableMarketplaceExternalDocumentTypeOperationFilterInput = {
  eq?: InputMaybe<MarketplaceExternalDocumentType>;
  gt?: InputMaybe<MarketplaceExternalDocumentType>;
  gte?: InputMaybe<MarketplaceExternalDocumentType>;
  in?: InputMaybe<Array<MarketplaceExternalDocumentType>>;
  lt?: InputMaybe<MarketplaceExternalDocumentType>;
  lte?: InputMaybe<MarketplaceExternalDocumentType>;
  neq?: InputMaybe<MarketplaceExternalDocumentType>;
  ngt?: InputMaybe<MarketplaceExternalDocumentType>;
  ngte?: InputMaybe<MarketplaceExternalDocumentType>;
  nin?: InputMaybe<Array<MarketplaceExternalDocumentType>>;
  nlt?: InputMaybe<MarketplaceExternalDocumentType>;
  nlte?: InputMaybe<MarketplaceExternalDocumentType>;
};

export type ComparableMarketplaceInvoiceCorrectionUploadStatusOperationFilterInput = {
  eq?: InputMaybe<MarketplaceInvoiceCorrectionUploadStatus>;
  gt?: InputMaybe<MarketplaceInvoiceCorrectionUploadStatus>;
  gte?: InputMaybe<MarketplaceInvoiceCorrectionUploadStatus>;
  in?: InputMaybe<Array<MarketplaceInvoiceCorrectionUploadStatus>>;
  lt?: InputMaybe<MarketplaceInvoiceCorrectionUploadStatus>;
  lte?: InputMaybe<MarketplaceInvoiceCorrectionUploadStatus>;
  neq?: InputMaybe<MarketplaceInvoiceCorrectionUploadStatus>;
  ngt?: InputMaybe<MarketplaceInvoiceCorrectionUploadStatus>;
  ngte?: InputMaybe<MarketplaceInvoiceCorrectionUploadStatus>;
  nin?: InputMaybe<Array<MarketplaceInvoiceCorrectionUploadStatus>>;
  nlt?: InputMaybe<MarketplaceInvoiceCorrectionUploadStatus>;
  nlte?: InputMaybe<MarketplaceInvoiceCorrectionUploadStatus>;
};

export type ComparableMarketplaceInvoicePdfPrintStatusOperationFilterInput = {
  eq?: InputMaybe<MarketplaceInvoicePdfPrintStatus>;
  gt?: InputMaybe<MarketplaceInvoicePdfPrintStatus>;
  gte?: InputMaybe<MarketplaceInvoicePdfPrintStatus>;
  in?: InputMaybe<Array<MarketplaceInvoicePdfPrintStatus>>;
  lt?: InputMaybe<MarketplaceInvoicePdfPrintStatus>;
  lte?: InputMaybe<MarketplaceInvoicePdfPrintStatus>;
  neq?: InputMaybe<MarketplaceInvoicePdfPrintStatus>;
  ngt?: InputMaybe<MarketplaceInvoicePdfPrintStatus>;
  ngte?: InputMaybe<MarketplaceInvoicePdfPrintStatus>;
  nin?: InputMaybe<Array<MarketplaceInvoicePdfPrintStatus>>;
  nlt?: InputMaybe<MarketplaceInvoicePdfPrintStatus>;
  nlte?: InputMaybe<MarketplaceInvoicePdfPrintStatus>;
};

export type ComparableMarketplaceInvoicePdfUploadStatusOperationFilterInput = {
  eq?: InputMaybe<MarketplaceInvoicePdfUploadStatus>;
  gt?: InputMaybe<MarketplaceInvoicePdfUploadStatus>;
  gte?: InputMaybe<MarketplaceInvoicePdfUploadStatus>;
  in?: InputMaybe<Array<MarketplaceInvoicePdfUploadStatus>>;
  lt?: InputMaybe<MarketplaceInvoicePdfUploadStatus>;
  lte?: InputMaybe<MarketplaceInvoicePdfUploadStatus>;
  neq?: InputMaybe<MarketplaceInvoicePdfUploadStatus>;
  ngt?: InputMaybe<MarketplaceInvoicePdfUploadStatus>;
  ngte?: InputMaybe<MarketplaceInvoicePdfUploadStatus>;
  nin?: InputMaybe<Array<MarketplaceInvoicePdfUploadStatus>>;
  nlt?: InputMaybe<MarketplaceInvoicePdfUploadStatus>;
  nlte?: InputMaybe<MarketplaceInvoicePdfUploadStatus>;
};

export type ComparableMarketplaceNotificationSeverityOperationFilterInput = {
  eq?: InputMaybe<MarketplaceNotificationSeverity>;
  gt?: InputMaybe<MarketplaceNotificationSeverity>;
  gte?: InputMaybe<MarketplaceNotificationSeverity>;
  in?: InputMaybe<Array<MarketplaceNotificationSeverity>>;
  lt?: InputMaybe<MarketplaceNotificationSeverity>;
  lte?: InputMaybe<MarketplaceNotificationSeverity>;
  neq?: InputMaybe<MarketplaceNotificationSeverity>;
  ngt?: InputMaybe<MarketplaceNotificationSeverity>;
  ngte?: InputMaybe<MarketplaceNotificationSeverity>;
  nin?: InputMaybe<Array<MarketplaceNotificationSeverity>>;
  nlt?: InputMaybe<MarketplaceNotificationSeverity>;
  nlte?: InputMaybe<MarketplaceNotificationSeverity>;
};

export type ComparableMarketplaceNotificationTypeOperationFilterInput = {
  eq?: InputMaybe<MarketplaceNotificationType>;
  gt?: InputMaybe<MarketplaceNotificationType>;
  gte?: InputMaybe<MarketplaceNotificationType>;
  in?: InputMaybe<Array<MarketplaceNotificationType>>;
  lt?: InputMaybe<MarketplaceNotificationType>;
  lte?: InputMaybe<MarketplaceNotificationType>;
  neq?: InputMaybe<MarketplaceNotificationType>;
  ngt?: InputMaybe<MarketplaceNotificationType>;
  ngte?: InputMaybe<MarketplaceNotificationType>;
  nin?: InputMaybe<Array<MarketplaceNotificationType>>;
  nlt?: InputMaybe<MarketplaceNotificationType>;
  nlte?: InputMaybe<MarketplaceNotificationType>;
};

export type ComparableMarketplaceOfferTypeOperationFilterInput = {
  eq?: InputMaybe<MarketplaceOfferType>;
  gt?: InputMaybe<MarketplaceOfferType>;
  gte?: InputMaybe<MarketplaceOfferType>;
  in?: InputMaybe<Array<MarketplaceOfferType>>;
  lt?: InputMaybe<MarketplaceOfferType>;
  lte?: InputMaybe<MarketplaceOfferType>;
  neq?: InputMaybe<MarketplaceOfferType>;
  ngt?: InputMaybe<MarketplaceOfferType>;
  ngte?: InputMaybe<MarketplaceOfferType>;
  nin?: InputMaybe<Array<MarketplaceOfferType>>;
  nlt?: InputMaybe<MarketplaceOfferType>;
  nlte?: InputMaybe<MarketplaceOfferType>;
};

export type ComparableMarketplaceOfferViewStatusOperationFilterInput = {
  eq?: InputMaybe<MarketplaceOfferViewStatus>;
  gt?: InputMaybe<MarketplaceOfferViewStatus>;
  gte?: InputMaybe<MarketplaceOfferViewStatus>;
  in?: InputMaybe<Array<MarketplaceOfferViewStatus>>;
  lt?: InputMaybe<MarketplaceOfferViewStatus>;
  lte?: InputMaybe<MarketplaceOfferViewStatus>;
  neq?: InputMaybe<MarketplaceOfferViewStatus>;
  ngt?: InputMaybe<MarketplaceOfferViewStatus>;
  ngte?: InputMaybe<MarketplaceOfferViewStatus>;
  nin?: InputMaybe<Array<MarketplaceOfferViewStatus>>;
  nlt?: InputMaybe<MarketplaceOfferViewStatus>;
  nlte?: InputMaybe<MarketplaceOfferViewStatus>;
};

export type ComparableMarketplaceOrderCancellationRequestUploadStatusOperationFilterInput = {
  eq?: InputMaybe<MarketplaceOrderCancellationRequestUploadStatus>;
  gt?: InputMaybe<MarketplaceOrderCancellationRequestUploadStatus>;
  gte?: InputMaybe<MarketplaceOrderCancellationRequestUploadStatus>;
  in?: InputMaybe<Array<MarketplaceOrderCancellationRequestUploadStatus>>;
  lt?: InputMaybe<MarketplaceOrderCancellationRequestUploadStatus>;
  lte?: InputMaybe<MarketplaceOrderCancellationRequestUploadStatus>;
  neq?: InputMaybe<MarketplaceOrderCancellationRequestUploadStatus>;
  ngt?: InputMaybe<MarketplaceOrderCancellationRequestUploadStatus>;
  ngte?: InputMaybe<MarketplaceOrderCancellationRequestUploadStatus>;
  nin?: InputMaybe<Array<MarketplaceOrderCancellationRequestUploadStatus>>;
  nlt?: InputMaybe<MarketplaceOrderCancellationRequestUploadStatus>;
  nlte?: InputMaybe<MarketplaceOrderCancellationRequestUploadStatus>;
};

export type ComparableMarketplaceOrderCancellationUploadStatusOperationFilterInput = {
  eq?: InputMaybe<MarketplaceOrderCancellationUploadStatus>;
  gt?: InputMaybe<MarketplaceOrderCancellationUploadStatus>;
  gte?: InputMaybe<MarketplaceOrderCancellationUploadStatus>;
  in?: InputMaybe<Array<MarketplaceOrderCancellationUploadStatus>>;
  lt?: InputMaybe<MarketplaceOrderCancellationUploadStatus>;
  lte?: InputMaybe<MarketplaceOrderCancellationUploadStatus>;
  neq?: InputMaybe<MarketplaceOrderCancellationUploadStatus>;
  ngt?: InputMaybe<MarketplaceOrderCancellationUploadStatus>;
  ngte?: InputMaybe<MarketplaceOrderCancellationUploadStatus>;
  nin?: InputMaybe<Array<MarketplaceOrderCancellationUploadStatus>>;
  nlt?: InputMaybe<MarketplaceOrderCancellationUploadStatus>;
  nlte?: InputMaybe<MarketplaceOrderCancellationUploadStatus>;
};

export type ComparableMarketplacePaymentUploadStatusOperationFilterInput = {
  eq?: InputMaybe<MarketplacePaymentUploadStatus>;
  gt?: InputMaybe<MarketplacePaymentUploadStatus>;
  gte?: InputMaybe<MarketplacePaymentUploadStatus>;
  in?: InputMaybe<Array<MarketplacePaymentUploadStatus>>;
  lt?: InputMaybe<MarketplacePaymentUploadStatus>;
  lte?: InputMaybe<MarketplacePaymentUploadStatus>;
  neq?: InputMaybe<MarketplacePaymentUploadStatus>;
  ngt?: InputMaybe<MarketplacePaymentUploadStatus>;
  ngte?: InputMaybe<MarketplacePaymentUploadStatus>;
  nin?: InputMaybe<Array<MarketplacePaymentUploadStatus>>;
  nlt?: InputMaybe<MarketplacePaymentUploadStatus>;
  nlte?: InputMaybe<MarketplacePaymentUploadStatus>;
};

export type ComparableMarketplaceReturnUploadStatusOperationFilterInput = {
  eq?: InputMaybe<MarketplaceReturnUploadStatus>;
  gt?: InputMaybe<MarketplaceReturnUploadStatus>;
  gte?: InputMaybe<MarketplaceReturnUploadStatus>;
  in?: InputMaybe<Array<MarketplaceReturnUploadStatus>>;
  lt?: InputMaybe<MarketplaceReturnUploadStatus>;
  lte?: InputMaybe<MarketplaceReturnUploadStatus>;
  neq?: InputMaybe<MarketplaceReturnUploadStatus>;
  ngt?: InputMaybe<MarketplaceReturnUploadStatus>;
  ngte?: InputMaybe<MarketplaceReturnUploadStatus>;
  nin?: InputMaybe<Array<MarketplaceReturnUploadStatus>>;
  nlt?: InputMaybe<MarketplaceReturnUploadStatus>;
  nlte?: InputMaybe<MarketplaceReturnUploadStatus>;
};

export type ComparableMarketplaceShippingInformationUploadStatusOperationFilterInput = {
  eq?: InputMaybe<MarketplaceShippingInformationUploadStatus>;
  gt?: InputMaybe<MarketplaceShippingInformationUploadStatus>;
  gte?: InputMaybe<MarketplaceShippingInformationUploadStatus>;
  in?: InputMaybe<Array<MarketplaceShippingInformationUploadStatus>>;
  lt?: InputMaybe<MarketplaceShippingInformationUploadStatus>;
  lte?: InputMaybe<MarketplaceShippingInformationUploadStatus>;
  neq?: InputMaybe<MarketplaceShippingInformationUploadStatus>;
  ngt?: InputMaybe<MarketplaceShippingInformationUploadStatus>;
  ngte?: InputMaybe<MarketplaceShippingInformationUploadStatus>;
  nin?: InputMaybe<Array<MarketplaceShippingInformationUploadStatus>>;
  nlt?: InputMaybe<MarketplaceShippingInformationUploadStatus>;
  nlte?: InputMaybe<MarketplaceShippingInformationUploadStatus>;
};

export type ComparableMarketplaceUploadQueueStatusOperationFilterInput = {
  eq?: InputMaybe<MarketplaceUploadQueueStatus>;
  gt?: InputMaybe<MarketplaceUploadQueueStatus>;
  gte?: InputMaybe<MarketplaceUploadQueueStatus>;
  in?: InputMaybe<Array<MarketplaceUploadQueueStatus>>;
  lt?: InputMaybe<MarketplaceUploadQueueStatus>;
  lte?: InputMaybe<MarketplaceUploadQueueStatus>;
  neq?: InputMaybe<MarketplaceUploadQueueStatus>;
  ngt?: InputMaybe<MarketplaceUploadQueueStatus>;
  ngte?: InputMaybe<MarketplaceUploadQueueStatus>;
  nin?: InputMaybe<Array<MarketplaceUploadQueueStatus>>;
  nlt?: InputMaybe<MarketplaceUploadQueueStatus>;
  nlte?: InputMaybe<MarketplaceUploadQueueStatus>;
};

export type ComparableNullableOfByteOperationFilterInput = {
  eq?: InputMaybe<Scalars['Byte']['input']>;
  gt?: InputMaybe<Scalars['Byte']['input']>;
  gte?: InputMaybe<Scalars['Byte']['input']>;
  in?: InputMaybe<Array<InputMaybe<Scalars['Byte']['input']>>>;
  lt?: InputMaybe<Scalars['Byte']['input']>;
  lte?: InputMaybe<Scalars['Byte']['input']>;
  neq?: InputMaybe<Scalars['Byte']['input']>;
  ngt?: InputMaybe<Scalars['Byte']['input']>;
  ngte?: InputMaybe<Scalars['Byte']['input']>;
  nin?: InputMaybe<Array<InputMaybe<Scalars['Byte']['input']>>>;
  nlt?: InputMaybe<Scalars['Byte']['input']>;
  nlte?: InputMaybe<Scalars['Byte']['input']>;
};

export type ComparableNullableOfDateTimeOffsetOperationFilterInput = {
  eq?: InputMaybe<Scalars['DateTime']['input']>;
  gt?: InputMaybe<Scalars['DateTime']['input']>;
  gte?: InputMaybe<Scalars['DateTime']['input']>;
  in?: InputMaybe<Array<InputMaybe<Scalars['DateTime']['input']>>>;
  lt?: InputMaybe<Scalars['DateTime']['input']>;
  lte?: InputMaybe<Scalars['DateTime']['input']>;
  neq?: InputMaybe<Scalars['DateTime']['input']>;
  ngt?: InputMaybe<Scalars['DateTime']['input']>;
  ngte?: InputMaybe<Scalars['DateTime']['input']>;
  nin?: InputMaybe<Array<InputMaybe<Scalars['DateTime']['input']>>>;
  nlt?: InputMaybe<Scalars['DateTime']['input']>;
  nlte?: InputMaybe<Scalars['DateTime']['input']>;
};

export type ComparableNullableOfDateTimeOperationFilterInput = {
  eq?: InputMaybe<Scalars['DateTime']['input']>;
  gt?: InputMaybe<Scalars['DateTime']['input']>;
  gte?: InputMaybe<Scalars['DateTime']['input']>;
  in?: InputMaybe<Array<InputMaybe<Scalars['DateTime']['input']>>>;
  lt?: InputMaybe<Scalars['DateTime']['input']>;
  lte?: InputMaybe<Scalars['DateTime']['input']>;
  neq?: InputMaybe<Scalars['DateTime']['input']>;
  ngt?: InputMaybe<Scalars['DateTime']['input']>;
  ngte?: InputMaybe<Scalars['DateTime']['input']>;
  nin?: InputMaybe<Array<InputMaybe<Scalars['DateTime']['input']>>>;
  nlt?: InputMaybe<Scalars['DateTime']['input']>;
  nlte?: InputMaybe<Scalars['DateTime']['input']>;
};

export type ComparableNullableOfDecimalOperationFilterInput = {
  eq?: InputMaybe<Scalars['Decimal']['input']>;
  gt?: InputMaybe<Scalars['Decimal']['input']>;
  gte?: InputMaybe<Scalars['Decimal']['input']>;
  in?: InputMaybe<Array<InputMaybe<Scalars['Decimal']['input']>>>;
  lt?: InputMaybe<Scalars['Decimal']['input']>;
  lte?: InputMaybe<Scalars['Decimal']['input']>;
  neq?: InputMaybe<Scalars['Decimal']['input']>;
  ngt?: InputMaybe<Scalars['Decimal']['input']>;
  ngte?: InputMaybe<Scalars['Decimal']['input']>;
  nin?: InputMaybe<Array<InputMaybe<Scalars['Decimal']['input']>>>;
  nlt?: InputMaybe<Scalars['Decimal']['input']>;
  nlte?: InputMaybe<Scalars['Decimal']['input']>;
};

export type ComparableNullableOfInt32OperationFilterInput = {
  eq?: InputMaybe<Scalars['Int']['input']>;
  gt?: InputMaybe<Scalars['Int']['input']>;
  gte?: InputMaybe<Scalars['Int']['input']>;
  in?: InputMaybe<Array<InputMaybe<Scalars['Int']['input']>>>;
  lt?: InputMaybe<Scalars['Int']['input']>;
  lte?: InputMaybe<Scalars['Int']['input']>;
  neq?: InputMaybe<Scalars['Int']['input']>;
  ngt?: InputMaybe<Scalars['Int']['input']>;
  ngte?: InputMaybe<Scalars['Int']['input']>;
  nin?: InputMaybe<Array<InputMaybe<Scalars['Int']['input']>>>;
  nlt?: InputMaybe<Scalars['Int']['input']>;
  nlte?: InputMaybe<Scalars['Int']['input']>;
};

export type ComparableNullableOfTaxSettingOperationFilterInput = {
  eq?: InputMaybe<TaxSetting>;
  gt?: InputMaybe<TaxSetting>;
  gte?: InputMaybe<TaxSetting>;
  in?: InputMaybe<Array<InputMaybe<TaxSetting>>>;
  lt?: InputMaybe<TaxSetting>;
  lte?: InputMaybe<TaxSetting>;
  neq?: InputMaybe<TaxSetting>;
  ngt?: InputMaybe<TaxSetting>;
  ngte?: InputMaybe<TaxSetting>;
  nin?: InputMaybe<Array<InputMaybe<TaxSetting>>>;
  nlt?: InputMaybe<TaxSetting>;
  nlte?: InputMaybe<TaxSetting>;
};

export type ComparableNullableOfTimeSpanOperationFilterInput = {
  eq?: InputMaybe<Scalars['TimeSpan']['input']>;
  gt?: InputMaybe<Scalars['TimeSpan']['input']>;
  gte?: InputMaybe<Scalars['TimeSpan']['input']>;
  in?: InputMaybe<Array<InputMaybe<Scalars['TimeSpan']['input']>>>;
  lt?: InputMaybe<Scalars['TimeSpan']['input']>;
  lte?: InputMaybe<Scalars['TimeSpan']['input']>;
  neq?: InputMaybe<Scalars['TimeSpan']['input']>;
  ngt?: InputMaybe<Scalars['TimeSpan']['input']>;
  ngte?: InputMaybe<Scalars['TimeSpan']['input']>;
  nin?: InputMaybe<Array<InputMaybe<Scalars['TimeSpan']['input']>>>;
  nlt?: InputMaybe<Scalars['TimeSpan']['input']>;
  nlte?: InputMaybe<Scalars['TimeSpan']['input']>;
};

export type ComparableOverallComponentPostingsInventoryAccountingDataRequirementsOperationFilterInput = {
  eq?: InputMaybe<OverallComponentPostingsInventoryAccountingDataRequirements>;
  gt?: InputMaybe<OverallComponentPostingsInventoryAccountingDataRequirements>;
  gte?: InputMaybe<OverallComponentPostingsInventoryAccountingDataRequirements>;
  in?: InputMaybe<Array<OverallComponentPostingsInventoryAccountingDataRequirements>>;
  lt?: InputMaybe<OverallComponentPostingsInventoryAccountingDataRequirements>;
  lte?: InputMaybe<OverallComponentPostingsInventoryAccountingDataRequirements>;
  neq?: InputMaybe<OverallComponentPostingsInventoryAccountingDataRequirements>;
  ngt?: InputMaybe<OverallComponentPostingsInventoryAccountingDataRequirements>;
  ngte?: InputMaybe<OverallComponentPostingsInventoryAccountingDataRequirements>;
  nin?: InputMaybe<Array<OverallComponentPostingsInventoryAccountingDataRequirements>>;
  nlt?: InputMaybe<OverallComponentPostingsInventoryAccountingDataRequirements>;
  nlte?: InputMaybe<OverallComponentPostingsInventoryAccountingDataRequirements>;
};

export type ComparablePlattformKeyOperationFilterInput = {
  eq?: InputMaybe<Scalars['ID']['input']>;
  gt?: InputMaybe<Scalars['ID']['input']>;
  gte?: InputMaybe<Scalars['ID']['input']>;
  in?: InputMaybe<Array<InputMaybe<Scalars['ID']['input']>>>;
  lt?: InputMaybe<Scalars['ID']['input']>;
  lte?: InputMaybe<Scalars['ID']['input']>;
  neq?: InputMaybe<Scalars['ID']['input']>;
  ngt?: InputMaybe<Scalars['ID']['input']>;
  ngte?: InputMaybe<Scalars['ID']['input']>;
  nin?: InputMaybe<Array<InputMaybe<Scalars['ID']['input']>>>;
  nlt?: InputMaybe<Scalars['ID']['input']>;
  nlte?: InputMaybe<Scalars['ID']['input']>;
};

export type ComparableProdItemKeyOperationFilterInput = {
  eq?: InputMaybe<Scalars['ID']['input']>;
  gt?: InputMaybe<Scalars['ID']['input']>;
  gte?: InputMaybe<Scalars['ID']['input']>;
  in?: InputMaybe<Array<InputMaybe<Scalars['ID']['input']>>>;
  lt?: InputMaybe<Scalars['ID']['input']>;
  lte?: InputMaybe<Scalars['ID']['input']>;
  neq?: InputMaybe<Scalars['ID']['input']>;
  ngt?: InputMaybe<Scalars['ID']['input']>;
  ngte?: InputMaybe<Scalars['ID']['input']>;
  nin?: InputMaybe<Array<InputMaybe<Scalars['ID']['input']>>>;
  nlt?: InputMaybe<Scalars['ID']['input']>;
  nlte?: InputMaybe<Scalars['ID']['input']>;
};

export type ComparableProductionOrderKeyOperationFilterInput = {
  eq?: InputMaybe<Scalars['ID']['input']>;
  gt?: InputMaybe<Scalars['ID']['input']>;
  gte?: InputMaybe<Scalars['ID']['input']>;
  in?: InputMaybe<Array<InputMaybe<Scalars['ID']['input']>>>;
  lt?: InputMaybe<Scalars['ID']['input']>;
  lte?: InputMaybe<Scalars['ID']['input']>;
  neq?: InputMaybe<Scalars['ID']['input']>;
  ngt?: InputMaybe<Scalars['ID']['input']>;
  ngte?: InputMaybe<Scalars['ID']['input']>;
  nin?: InputMaybe<Array<InputMaybe<Scalars['ID']['input']>>>;
  nlt?: InputMaybe<Scalars['ID']['input']>;
  nlte?: InputMaybe<Scalars['ID']['input']>;
};

export type ComparableProductionTypeOperationFilterInput = {
  eq?: InputMaybe<ProductionType>;
  gt?: InputMaybe<ProductionType>;
  gte?: InputMaybe<ProductionType>;
  in?: InputMaybe<Array<ProductionType>>;
  lt?: InputMaybe<ProductionType>;
  lte?: InputMaybe<ProductionType>;
  neq?: InputMaybe<ProductionType>;
  ngt?: InputMaybe<ProductionType>;
  ngte?: InputMaybe<ProductionType>;
  nin?: InputMaybe<Array<ProductionType>>;
  nlt?: InputMaybe<ProductionType>;
  nlte?: InputMaybe<ProductionType>;
};

export type ComparableReadOnlyTypeOperationFilterInput = {
  eq?: InputMaybe<ReadOnlyType>;
  gt?: InputMaybe<ReadOnlyType>;
  gte?: InputMaybe<ReadOnlyType>;
  in?: InputMaybe<Array<ReadOnlyType>>;
  lt?: InputMaybe<ReadOnlyType>;
  lte?: InputMaybe<ReadOnlyType>;
  neq?: InputMaybe<ReadOnlyType>;
  ngt?: InputMaybe<ReadOnlyType>;
  ngte?: InputMaybe<ReadOnlyType>;
  nin?: InputMaybe<Array<ReadOnlyType>>;
  nlt?: InputMaybe<ReadOnlyType>;
  nlte?: InputMaybe<ReadOnlyType>;
};

export type ComparableRechnungKeyOperationFilterInput = {
  eq?: InputMaybe<Scalars['ID']['input']>;
  gt?: InputMaybe<Scalars['ID']['input']>;
  gte?: InputMaybe<Scalars['ID']['input']>;
  in?: InputMaybe<Array<InputMaybe<Scalars['ID']['input']>>>;
  lt?: InputMaybe<Scalars['ID']['input']>;
  lte?: InputMaybe<Scalars['ID']['input']>;
  neq?: InputMaybe<Scalars['ID']['input']>;
  ngt?: InputMaybe<Scalars['ID']['input']>;
  ngte?: InputMaybe<Scalars['ID']['input']>;
  nin?: InputMaybe<Array<InputMaybe<Scalars['ID']['input']>>>;
  nlt?: InputMaybe<Scalars['ID']['input']>;
  nlte?: InputMaybe<Scalars['ID']['input']>;
};

export type ComparableRechnungPositionKeyOperationFilterInput = {
  eq?: InputMaybe<Scalars['ID']['input']>;
  gt?: InputMaybe<Scalars['ID']['input']>;
  gte?: InputMaybe<Scalars['ID']['input']>;
  in?: InputMaybe<Array<InputMaybe<Scalars['ID']['input']>>>;
  lt?: InputMaybe<Scalars['ID']['input']>;
  lte?: InputMaybe<Scalars['ID']['input']>;
  neq?: InputMaybe<Scalars['ID']['input']>;
  ngt?: InputMaybe<Scalars['ID']['input']>;
  ngte?: InputMaybe<Scalars['ID']['input']>;
  nin?: InputMaybe<Array<InputMaybe<Scalars['ID']['input']>>>;
  nlt?: InputMaybe<Scalars['ID']['input']>;
  nlte?: InputMaybe<Scalars['ID']['input']>;
};

export type ComparableRechnungStornogrundKeyOperationFilterInput = {
  eq?: InputMaybe<Scalars['ID']['input']>;
  gt?: InputMaybe<Scalars['ID']['input']>;
  gte?: InputMaybe<Scalars['ID']['input']>;
  in?: InputMaybe<Array<InputMaybe<Scalars['ID']['input']>>>;
  lt?: InputMaybe<Scalars['ID']['input']>;
  lte?: InputMaybe<Scalars['ID']['input']>;
  neq?: InputMaybe<Scalars['ID']['input']>;
  ngt?: InputMaybe<Scalars['ID']['input']>;
  ngte?: InputMaybe<Scalars['ID']['input']>;
  nin?: InputMaybe<Array<InputMaybe<Scalars['ID']['input']>>>;
  nlt?: InputMaybe<Scalars['ID']['input']>;
  nlte?: InputMaybe<Scalars['ID']['input']>;
};

export type ComparableResourceCategoryKeyOperationFilterInput = {
  eq?: InputMaybe<Scalars['ID']['input']>;
  gt?: InputMaybe<Scalars['ID']['input']>;
  gte?: InputMaybe<Scalars['ID']['input']>;
  in?: InputMaybe<Array<InputMaybe<Scalars['ID']['input']>>>;
  lt?: InputMaybe<Scalars['ID']['input']>;
  lte?: InputMaybe<Scalars['ID']['input']>;
  neq?: InputMaybe<Scalars['ID']['input']>;
  ngt?: InputMaybe<Scalars['ID']['input']>;
  ngte?: InputMaybe<Scalars['ID']['input']>;
  nin?: InputMaybe<Array<InputMaybe<Scalars['ID']['input']>>>;
  nlt?: InputMaybe<Scalars['ID']['input']>;
  nlte?: InputMaybe<Scalars['ID']['input']>;
};

export type ComparableResourceTypeKeyOperationFilterInput = {
  eq?: InputMaybe<Scalars['ID']['input']>;
  gt?: InputMaybe<Scalars['ID']['input']>;
  gte?: InputMaybe<Scalars['ID']['input']>;
  in?: InputMaybe<Array<InputMaybe<Scalars['ID']['input']>>>;
  lt?: InputMaybe<Scalars['ID']['input']>;
  lte?: InputMaybe<Scalars['ID']['input']>;
  neq?: InputMaybe<Scalars['ID']['input']>;
  ngt?: InputMaybe<Scalars['ID']['input']>;
  ngte?: InputMaybe<Scalars['ID']['input']>;
  nin?: InputMaybe<Array<InputMaybe<Scalars['ID']['input']>>>;
  nlt?: InputMaybe<Scalars['ID']['input']>;
  nlte?: InputMaybe<Scalars['ID']['input']>;
};

export type ComparableRueckhaltegrundKeyOperationFilterInput = {
  eq?: InputMaybe<Scalars['ID']['input']>;
  gt?: InputMaybe<Scalars['ID']['input']>;
  gte?: InputMaybe<Scalars['ID']['input']>;
  in?: InputMaybe<Array<InputMaybe<Scalars['ID']['input']>>>;
  lt?: InputMaybe<Scalars['ID']['input']>;
  lte?: InputMaybe<Scalars['ID']['input']>;
  neq?: InputMaybe<Scalars['ID']['input']>;
  ngt?: InputMaybe<Scalars['ID']['input']>;
  ngte?: InputMaybe<Scalars['ID']['input']>;
  nin?: InputMaybe<Array<InputMaybe<Scalars['ID']['input']>>>;
  nlt?: InputMaybe<Scalars['ID']['input']>;
  nlte?: InputMaybe<Scalars['ID']['input']>;
};

export type ComparableSalesInvoiceTaxSettingOperationFilterInput = {
  eq?: InputMaybe<SalesInvoiceTaxSetting>;
  gt?: InputMaybe<SalesInvoiceTaxSetting>;
  gte?: InputMaybe<SalesInvoiceTaxSetting>;
  in?: InputMaybe<Array<SalesInvoiceTaxSetting>>;
  lt?: InputMaybe<SalesInvoiceTaxSetting>;
  lte?: InputMaybe<SalesInvoiceTaxSetting>;
  neq?: InputMaybe<SalesInvoiceTaxSetting>;
  ngt?: InputMaybe<SalesInvoiceTaxSetting>;
  ngte?: InputMaybe<SalesInvoiceTaxSetting>;
  nin?: InputMaybe<Array<SalesInvoiceTaxSetting>>;
  nlt?: InputMaybe<SalesInvoiceTaxSetting>;
  nlte?: InputMaybe<SalesInvoiceTaxSetting>;
};

export type ComparableScxChannelKeyOperationFilterInput = {
  eq?: InputMaybe<Scalars['ID']['input']>;
  gt?: InputMaybe<Scalars['ID']['input']>;
  gte?: InputMaybe<Scalars['ID']['input']>;
  in?: InputMaybe<Array<InputMaybe<Scalars['ID']['input']>>>;
  lt?: InputMaybe<Scalars['ID']['input']>;
  lte?: InputMaybe<Scalars['ID']['input']>;
  neq?: InputMaybe<Scalars['ID']['input']>;
  ngt?: InputMaybe<Scalars['ID']['input']>;
  ngte?: InputMaybe<Scalars['ID']['input']>;
  nin?: InputMaybe<Array<InputMaybe<Scalars['ID']['input']>>>;
  nlt?: InputMaybe<Scalars['ID']['input']>;
  nlte?: InputMaybe<Scalars['ID']['input']>;
};

export type ComparableScxShopKeyOperationFilterInput = {
  eq?: InputMaybe<Scalars['ID']['input']>;
  gt?: InputMaybe<Scalars['ID']['input']>;
  gte?: InputMaybe<Scalars['ID']['input']>;
  in?: InputMaybe<Array<InputMaybe<Scalars['ID']['input']>>>;
  lt?: InputMaybe<Scalars['ID']['input']>;
  lte?: InputMaybe<Scalars['ID']['input']>;
  neq?: InputMaybe<Scalars['ID']['input']>;
  ngt?: InputMaybe<Scalars['ID']['input']>;
  ngte?: InputMaybe<Scalars['ID']['input']>;
  nin?: InputMaybe<Array<InputMaybe<Scalars['ID']['input']>>>;
  nlt?: InputMaybe<Scalars['ID']['input']>;
  nlte?: InputMaybe<Scalars['ID']['input']>;
};

export type ComparableSerialNumberTrackingModeOperationFilterInput = {
  eq?: InputMaybe<SerialNumberTrackingMode>;
  gt?: InputMaybe<SerialNumberTrackingMode>;
  gte?: InputMaybe<SerialNumberTrackingMode>;
  in?: InputMaybe<Array<SerialNumberTrackingMode>>;
  lt?: InputMaybe<SerialNumberTrackingMode>;
  lte?: InputMaybe<SerialNumberTrackingMode>;
  neq?: InputMaybe<SerialNumberTrackingMode>;
  ngt?: InputMaybe<SerialNumberTrackingMode>;
  ngte?: InputMaybe<SerialNumberTrackingMode>;
  nin?: InputMaybe<Array<SerialNumberTrackingMode>>;
  nlt?: InputMaybe<SerialNumberTrackingMode>;
  nlte?: InputMaybe<SerialNumberTrackingMode>;
};

export type ComparableShelfLifeEndDateGenerationModeOperationFilterInput = {
  eq?: InputMaybe<ShelfLifeEndDateGenerationMode>;
  gt?: InputMaybe<ShelfLifeEndDateGenerationMode>;
  gte?: InputMaybe<ShelfLifeEndDateGenerationMode>;
  in?: InputMaybe<Array<ShelfLifeEndDateGenerationMode>>;
  lt?: InputMaybe<ShelfLifeEndDateGenerationMode>;
  lte?: InputMaybe<ShelfLifeEndDateGenerationMode>;
  neq?: InputMaybe<ShelfLifeEndDateGenerationMode>;
  ngt?: InputMaybe<ShelfLifeEndDateGenerationMode>;
  ngte?: InputMaybe<ShelfLifeEndDateGenerationMode>;
  nin?: InputMaybe<Array<ShelfLifeEndDateGenerationMode>>;
  nlt?: InputMaybe<ShelfLifeEndDateGenerationMode>;
  nlte?: InputMaybe<ShelfLifeEndDateGenerationMode>;
};

export type ComparableShopKeyOperationFilterInput = {
  eq?: InputMaybe<Scalars['ID']['input']>;
  gt?: InputMaybe<Scalars['ID']['input']>;
  gte?: InputMaybe<Scalars['ID']['input']>;
  in?: InputMaybe<Array<InputMaybe<Scalars['ID']['input']>>>;
  lt?: InputMaybe<Scalars['ID']['input']>;
  lte?: InputMaybe<Scalars['ID']['input']>;
  neq?: InputMaybe<Scalars['ID']['input']>;
  ngt?: InputMaybe<Scalars['ID']['input']>;
  ngte?: InputMaybe<Scalars['ID']['input']>;
  nin?: InputMaybe<Array<InputMaybe<Scalars['ID']['input']>>>;
  nlt?: InputMaybe<Scalars['ID']['input']>;
  nlte?: InputMaybe<Scalars['ID']['input']>;
};

export type ComparableSpracheKeyOperationFilterInput = {
  eq?: InputMaybe<Scalars['ID']['input']>;
  gt?: InputMaybe<Scalars['ID']['input']>;
  gte?: InputMaybe<Scalars['ID']['input']>;
  in?: InputMaybe<Array<InputMaybe<Scalars['ID']['input']>>>;
  lt?: InputMaybe<Scalars['ID']['input']>;
  lte?: InputMaybe<Scalars['ID']['input']>;
  neq?: InputMaybe<Scalars['ID']['input']>;
  ngt?: InputMaybe<Scalars['ID']['input']>;
  ngte?: InputMaybe<Scalars['ID']['input']>;
  nin?: InputMaybe<Array<InputMaybe<Scalars['ID']['input']>>>;
  nlt?: InputMaybe<Scalars['ID']['input']>;
  nlte?: InputMaybe<Scalars['ID']['input']>;
};

export type ComparableSteuerklasseKeyOperationFilterInput = {
  eq?: InputMaybe<Scalars['ID']['input']>;
  gt?: InputMaybe<Scalars['ID']['input']>;
  gte?: InputMaybe<Scalars['ID']['input']>;
  in?: InputMaybe<Array<InputMaybe<Scalars['ID']['input']>>>;
  lt?: InputMaybe<Scalars['ID']['input']>;
  lte?: InputMaybe<Scalars['ID']['input']>;
  neq?: InputMaybe<Scalars['ID']['input']>;
  ngt?: InputMaybe<Scalars['ID']['input']>;
  ngte?: InputMaybe<Scalars['ID']['input']>;
  nin?: InputMaybe<Array<InputMaybe<Scalars['ID']['input']>>>;
  nlt?: InputMaybe<Scalars['ID']['input']>;
  nlte?: InputMaybe<Scalars['ID']['input']>;
};

export type ComparableSteuerschluesselKeyOperationFilterInput = {
  eq?: InputMaybe<Scalars['ID']['input']>;
  gt?: InputMaybe<Scalars['ID']['input']>;
  gte?: InputMaybe<Scalars['ID']['input']>;
  in?: InputMaybe<Array<InputMaybe<Scalars['ID']['input']>>>;
  lt?: InputMaybe<Scalars['ID']['input']>;
  lte?: InputMaybe<Scalars['ID']['input']>;
  neq?: InputMaybe<Scalars['ID']['input']>;
  ngt?: InputMaybe<Scalars['ID']['input']>;
  ngte?: InputMaybe<Scalars['ID']['input']>;
  nin?: InputMaybe<Array<InputMaybe<Scalars['ID']['input']>>>;
  nlt?: InputMaybe<Scalars['ID']['input']>;
  nlte?: InputMaybe<Scalars['ID']['input']>;
};

export type ComparableSteuerzoneKeyOperationFilterInput = {
  eq?: InputMaybe<Scalars['ID']['input']>;
  gt?: InputMaybe<Scalars['ID']['input']>;
  gte?: InputMaybe<Scalars['ID']['input']>;
  in?: InputMaybe<Array<InputMaybe<Scalars['ID']['input']>>>;
  lt?: InputMaybe<Scalars['ID']['input']>;
  lte?: InputMaybe<Scalars['ID']['input']>;
  neq?: InputMaybe<Scalars['ID']['input']>;
  ngt?: InputMaybe<Scalars['ID']['input']>;
  ngte?: InputMaybe<Scalars['ID']['input']>;
  nin?: InputMaybe<Array<InputMaybe<Scalars['ID']['input']>>>;
  nlt?: InputMaybe<Scalars['ID']['input']>;
  nlte?: InputMaybe<Scalars['ID']['input']>;
};

export type ComparableTaxTypeOperationFilterInput = {
  eq?: InputMaybe<TaxType>;
  gt?: InputMaybe<TaxType>;
  gte?: InputMaybe<TaxType>;
  in?: InputMaybe<Array<TaxType>>;
  lt?: InputMaybe<TaxType>;
  lte?: InputMaybe<TaxType>;
  neq?: InputMaybe<TaxType>;
  ngt?: InputMaybe<TaxType>;
  ngte?: InputMaybe<TaxType>;
  nin?: InputMaybe<Array<TaxType>>;
  nlt?: InputMaybe<TaxType>;
  nlte?: InputMaybe<TaxType>;
};

export type ComparableVatIdSourceOperationFilterInput = {
  eq?: InputMaybe<VatIdSource>;
  gt?: InputMaybe<VatIdSource>;
  gte?: InputMaybe<VatIdSource>;
  in?: InputMaybe<Array<VatIdSource>>;
  lt?: InputMaybe<VatIdSource>;
  lte?: InputMaybe<VatIdSource>;
  neq?: InputMaybe<VatIdSource>;
  ngt?: InputMaybe<VatIdSource>;
  ngte?: InputMaybe<VatIdSource>;
  nin?: InputMaybe<Array<VatIdSource>>;
  nlt?: InputMaybe<VatIdSource>;
  nlte?: InputMaybe<VatIdSource>;
};

export type ComparableVerkaufAuftragKeyOperationFilterInput = {
  eq?: InputMaybe<Scalars['ID']['input']>;
  gt?: InputMaybe<Scalars['ID']['input']>;
  gte?: InputMaybe<Scalars['ID']['input']>;
  in?: InputMaybe<Array<InputMaybe<Scalars['ID']['input']>>>;
  lt?: InputMaybe<Scalars['ID']['input']>;
  lte?: InputMaybe<Scalars['ID']['input']>;
  neq?: InputMaybe<Scalars['ID']['input']>;
  ngt?: InputMaybe<Scalars['ID']['input']>;
  ngte?: InputMaybe<Scalars['ID']['input']>;
  nin?: InputMaybe<Array<InputMaybe<Scalars['ID']['input']>>>;
  nlt?: InputMaybe<Scalars['ID']['input']>;
  nlte?: InputMaybe<Scalars['ID']['input']>;
};

export type ComparableVerkaufAuftragPositionKeyOperationFilterInput = {
  eq?: InputMaybe<Scalars['ID']['input']>;
  gt?: InputMaybe<Scalars['ID']['input']>;
  gte?: InputMaybe<Scalars['ID']['input']>;
  in?: InputMaybe<Array<InputMaybe<Scalars['ID']['input']>>>;
  lt?: InputMaybe<Scalars['ID']['input']>;
  lte?: InputMaybe<Scalars['ID']['input']>;
  neq?: InputMaybe<Scalars['ID']['input']>;
  ngt?: InputMaybe<Scalars['ID']['input']>;
  ngte?: InputMaybe<Scalars['ID']['input']>;
  nin?: InputMaybe<Array<InputMaybe<Scalars['ID']['input']>>>;
  nlt?: InputMaybe<Scalars['ID']['input']>;
  nlte?: InputMaybe<Scalars['ID']['input']>;
};

export type ComparableVersandartKeyOperationFilterInput = {
  eq?: InputMaybe<Scalars['ID']['input']>;
  gt?: InputMaybe<Scalars['ID']['input']>;
  gte?: InputMaybe<Scalars['ID']['input']>;
  in?: InputMaybe<Array<InputMaybe<Scalars['ID']['input']>>>;
  lt?: InputMaybe<Scalars['ID']['input']>;
  lte?: InputMaybe<Scalars['ID']['input']>;
  neq?: InputMaybe<Scalars['ID']['input']>;
  ngt?: InputMaybe<Scalars['ID']['input']>;
  ngte?: InputMaybe<Scalars['ID']['input']>;
  nin?: InputMaybe<Array<InputMaybe<Scalars['ID']['input']>>>;
  nlt?: InputMaybe<Scalars['ID']['input']>;
  nlte?: InputMaybe<Scalars['ID']['input']>;
};

export type ComparableVersandklasseKeyOperationFilterInput = {
  eq?: InputMaybe<Scalars['ID']['input']>;
  gt?: InputMaybe<Scalars['ID']['input']>;
  gte?: InputMaybe<Scalars['ID']['input']>;
  in?: InputMaybe<Array<InputMaybe<Scalars['ID']['input']>>>;
  lt?: InputMaybe<Scalars['ID']['input']>;
  lte?: InputMaybe<Scalars['ID']['input']>;
  neq?: InputMaybe<Scalars['ID']['input']>;
  ngt?: InputMaybe<Scalars['ID']['input']>;
  ngte?: InputMaybe<Scalars['ID']['input']>;
  nin?: InputMaybe<Array<InputMaybe<Scalars['ID']['input']>>>;
  nlt?: InputMaybe<Scalars['ID']['input']>;
  nlte?: InputMaybe<Scalars['ID']['input']>;
};

export type ComparableVorlagenSetKeyOperationFilterInput = {
  eq?: InputMaybe<Scalars['ID']['input']>;
  gt?: InputMaybe<Scalars['ID']['input']>;
  gte?: InputMaybe<Scalars['ID']['input']>;
  in?: InputMaybe<Array<InputMaybe<Scalars['ID']['input']>>>;
  lt?: InputMaybe<Scalars['ID']['input']>;
  lte?: InputMaybe<Scalars['ID']['input']>;
  neq?: InputMaybe<Scalars['ID']['input']>;
  ngt?: InputMaybe<Scalars['ID']['input']>;
  ngte?: InputMaybe<Scalars['ID']['input']>;
  nin?: InputMaybe<Array<InputMaybe<Scalars['ID']['input']>>>;
  nlt?: InputMaybe<Scalars['ID']['input']>;
  nlte?: InputMaybe<Scalars['ID']['input']>;
};

export type ComparableWaehrungKeyOperationFilterInput = {
  eq?: InputMaybe<Scalars['ID']['input']>;
  gt?: InputMaybe<Scalars['ID']['input']>;
  gte?: InputMaybe<Scalars['ID']['input']>;
  in?: InputMaybe<Array<InputMaybe<Scalars['ID']['input']>>>;
  lt?: InputMaybe<Scalars['ID']['input']>;
  lte?: InputMaybe<Scalars['ID']['input']>;
  neq?: InputMaybe<Scalars['ID']['input']>;
  ngt?: InputMaybe<Scalars['ID']['input']>;
  ngte?: InputMaybe<Scalars['ID']['input']>;
  nin?: InputMaybe<Array<InputMaybe<Scalars['ID']['input']>>>;
  nlt?: InputMaybe<Scalars['ID']['input']>;
  nlte?: InputMaybe<Scalars['ID']['input']>;
};

export type ComparableWarenLagerBereichKeyOperationFilterInput = {
  eq?: InputMaybe<Scalars['ID']['input']>;
  gt?: InputMaybe<Scalars['ID']['input']>;
  gte?: InputMaybe<Scalars['ID']['input']>;
  in?: InputMaybe<Array<InputMaybe<Scalars['ID']['input']>>>;
  lt?: InputMaybe<Scalars['ID']['input']>;
  lte?: InputMaybe<Scalars['ID']['input']>;
  neq?: InputMaybe<Scalars['ID']['input']>;
  ngt?: InputMaybe<Scalars['ID']['input']>;
  ngte?: InputMaybe<Scalars['ID']['input']>;
  nin?: InputMaybe<Array<InputMaybe<Scalars['ID']['input']>>>;
  nlt?: InputMaybe<Scalars['ID']['input']>;
  nlte?: InputMaybe<Scalars['ID']['input']>;
};

export type ComparableWarenLagerEingangKeyOperationFilterInput = {
  eq?: InputMaybe<Scalars['ID']['input']>;
  gt?: InputMaybe<Scalars['ID']['input']>;
  gte?: InputMaybe<Scalars['ID']['input']>;
  in?: InputMaybe<Array<InputMaybe<Scalars['ID']['input']>>>;
  lt?: InputMaybe<Scalars['ID']['input']>;
  lte?: InputMaybe<Scalars['ID']['input']>;
  neq?: InputMaybe<Scalars['ID']['input']>;
  ngt?: InputMaybe<Scalars['ID']['input']>;
  ngte?: InputMaybe<Scalars['ID']['input']>;
  nin?: InputMaybe<Array<InputMaybe<Scalars['ID']['input']>>>;
  nlt?: InputMaybe<Scalars['ID']['input']>;
  nlte?: InputMaybe<Scalars['ID']['input']>;
};

export type ComparableWarenLagerPlatzKeyOperationFilterInput = {
  eq?: InputMaybe<Scalars['ID']['input']>;
  gt?: InputMaybe<Scalars['ID']['input']>;
  gte?: InputMaybe<Scalars['ID']['input']>;
  in?: InputMaybe<Array<InputMaybe<Scalars['ID']['input']>>>;
  lt?: InputMaybe<Scalars['ID']['input']>;
  lte?: InputMaybe<Scalars['ID']['input']>;
  neq?: InputMaybe<Scalars['ID']['input']>;
  ngt?: InputMaybe<Scalars['ID']['input']>;
  ngte?: InputMaybe<Scalars['ID']['input']>;
  nin?: InputMaybe<Array<InputMaybe<Scalars['ID']['input']>>>;
  nlt?: InputMaybe<Scalars['ID']['input']>;
  nlte?: InputMaybe<Scalars['ID']['input']>;
};

export type ComparableWarengruppeKeyOperationFilterInput = {
  eq?: InputMaybe<Scalars['ID']['input']>;
  gt?: InputMaybe<Scalars['ID']['input']>;
  gte?: InputMaybe<Scalars['ID']['input']>;
  in?: InputMaybe<Array<InputMaybe<Scalars['ID']['input']>>>;
  lt?: InputMaybe<Scalars['ID']['input']>;
  lte?: InputMaybe<Scalars['ID']['input']>;
  neq?: InputMaybe<Scalars['ID']['input']>;
  ngt?: InputMaybe<Scalars['ID']['input']>;
  ngte?: InputMaybe<Scalars['ID']['input']>;
  nin?: InputMaybe<Array<InputMaybe<Scalars['ID']['input']>>>;
  nlt?: InputMaybe<Scalars['ID']['input']>;
  nlte?: InputMaybe<Scalars['ID']['input']>;
};

export type ComparableWarenlagerKeyOperationFilterInput = {
  eq?: InputMaybe<Scalars['ID']['input']>;
  gt?: InputMaybe<Scalars['ID']['input']>;
  gte?: InputMaybe<Scalars['ID']['input']>;
  in?: InputMaybe<Array<InputMaybe<Scalars['ID']['input']>>>;
  lt?: InputMaybe<Scalars['ID']['input']>;
  lte?: InputMaybe<Scalars['ID']['input']>;
  neq?: InputMaybe<Scalars['ID']['input']>;
  ngt?: InputMaybe<Scalars['ID']['input']>;
  ngte?: InputMaybe<Scalars['ID']['input']>;
  nin?: InputMaybe<Array<InputMaybe<Scalars['ID']['input']>>>;
  nlt?: InputMaybe<Scalars['ID']['input']>;
  nlte?: InputMaybe<Scalars['ID']['input']>;
};

export type ComparableWorkbenchResourceKeyOperationFilterInput = {
  eq?: InputMaybe<Scalars['ID']['input']>;
  gt?: InputMaybe<Scalars['ID']['input']>;
  gte?: InputMaybe<Scalars['ID']['input']>;
  in?: InputMaybe<Array<InputMaybe<Scalars['ID']['input']>>>;
  lt?: InputMaybe<Scalars['ID']['input']>;
  lte?: InputMaybe<Scalars['ID']['input']>;
  neq?: InputMaybe<Scalars['ID']['input']>;
  ngt?: InputMaybe<Scalars['ID']['input']>;
  ngte?: InputMaybe<Scalars['ID']['input']>;
  nin?: InputMaybe<Array<InputMaybe<Scalars['ID']['input']>>>;
  nlt?: InputMaybe<Scalars['ID']['input']>;
  nlte?: InputMaybe<Scalars['ID']['input']>;
};

export type ComparableZahlungsartKeyOperationFilterInput = {
  eq?: InputMaybe<Scalars['ID']['input']>;
  gt?: InputMaybe<Scalars['ID']['input']>;
  gte?: InputMaybe<Scalars['ID']['input']>;
  in?: InputMaybe<Array<InputMaybe<Scalars['ID']['input']>>>;
  lt?: InputMaybe<Scalars['ID']['input']>;
  lte?: InputMaybe<Scalars['ID']['input']>;
  neq?: InputMaybe<Scalars['ID']['input']>;
  ngt?: InputMaybe<Scalars['ID']['input']>;
  ngte?: InputMaybe<Scalars['ID']['input']>;
  nin?: InputMaybe<Array<InputMaybe<Scalars['ID']['input']>>>;
  nlt?: InputMaybe<Scalars['ID']['input']>;
  nlte?: InputMaybe<Scalars['ID']['input']>;
};

export type ComparableZustandKeyOperationFilterInput = {
  eq?: InputMaybe<Scalars['ID']['input']>;
  gt?: InputMaybe<Scalars['ID']['input']>;
  gte?: InputMaybe<Scalars['ID']['input']>;
  in?: InputMaybe<Array<InputMaybe<Scalars['ID']['input']>>>;
  lt?: InputMaybe<Scalars['ID']['input']>;
  lte?: InputMaybe<Scalars['ID']['input']>;
  neq?: InputMaybe<Scalars['ID']['input']>;
  ngt?: InputMaybe<Scalars['ID']['input']>;
  ngte?: InputMaybe<Scalars['ID']['input']>;
  nin?: InputMaybe<Array<InputMaybe<Scalars['ID']['input']>>>;
  nlt?: InputMaybe<Scalars['ID']['input']>;
  nlte?: InputMaybe<Scalars['ID']['input']>;
};

/** Defines requirements for the production input of a bill of materials component regarding the shelf life end dates or batch numbers of the stock accounts to be debited. */
export type ComponentPostingsInventoryAccountingDataRequirements =
  /** For the production input of a bill of materials component, inventory can only be posted from stock accounts with matching shelf life end dates or matching batch numbers. */
  | 'IDENTICAL'
  /** Any requirements for the production input of a bill of materials component are specified by the containing bill of materials. */
  | 'INHERITED'
  /** For the production input of a bill of materials component, inventory can be posted from all stock accounts of the respective item. */
  | 'NONE';

/** Type of configuration item. */
export type ConfigurationItemType =
  /** Component */
  | 'COMPONENT'
  /** ConfigurationItem */
  | 'CONFIGURATION_ITEM'
  /** None */
  | 'NONE';

/** Configures a worker sync (interval and configuration values). - Request */
export type ConfigureWorkerSyncCommandRequestInput = {
  /** The configuration values to assign. When not sent no configuration value is changed. */
  configurations?: InputMaybe<Array<InputMaybe<WorkerSyncConfigAssignmentInput>>>;
  /** The new sync interval. When not sent the interval is left unchanged. */
  interval?: InputMaybe<Scalars['TimeSpan']['input']>;
  /** The id of the sync to configure. */
  syncId: Scalars['ID']['input'];
};

/** Controls a worker sync (start, stop or restart). - Request */
export type ControlWorkerSyncCommandRequestInput = {
  /** The control action to execute. */
  action: WorkerControlAction;
  /** The id of the sync to control. */
  syncId: Scalars['ID']['input'];
};

/** - Request */
export type CopyItemdetailsCommandRequestInput = {
  /** The unique identifier of the source itemdetails to be copied. */
  copyDetailsFromItemId: Scalars['ID']['input'];
  /** Transfer the itemdetails into the items identified by these unique identifiers. */
  copyDetailsIntoItemIds: Array<InputMaybe<Scalars['ID']['input']>>;
  /** Specifies which properties and aspects of the source item should be duplicated to the new items. */
  copyOptions: CreateItemdetailsCopyOptionsInput;
};

/** - Response */
export type CopyItemdetailsCommandResponse = {
  /** Unique IDs of the items that received copied values. */
  itemId: Array<Maybe<Scalars['ID']['output']>>;
};

/** Definition of a country item */
export type CountryItem = {
  /** The continent of the country */
  continent: Scalars['String']['output'];
  /** The ISO code of the country */
  countryIso: Scalars['String']['output'];
  /** The three Character ISO code of the country */
  countryIso3: Scalars['String']['output'];
  /** The ISO code of the currency used in the country */
  currencyIso: Scalars['String']['output'];
  /** The default culture associated with the country */
  defaultCulture: Scalars['String']['output'];
  /** The display name for states Name in the country */
  displayNameState: Scalars['String']['output'];
  /** Indicates if the country is part of the European Union */
  isEu: Scalars['Boolean']['output'];
  /** List of known states in the country */
  knownStates: Array<CountryStateItem>;
  /** The name of the country */
  name: Scalars['String']['output'];
  /** The numeric ISO code of the country */
  numericIso: Scalars['Int']['output'];
};

/** Definition of a country item */
export type CountryItemFilterInput = {
  and?: InputMaybe<Array<CountryItemFilterInput>>;
  /** The continent of the country */
  continent?: InputMaybe<StringOperationFilterInput>;
  /** The ISO code of the country */
  countryIso?: InputMaybe<StringOperationFilterInput>;
  /** Indicates if the country is part of the European Union */
  isEu?: InputMaybe<ComparableBooleanOperationFilterInput>;
  /** The name of the country */
  name?: InputMaybe<StringOperationFilterInput>;
  /** The numeric ISO code of the country */
  numericIso?: InputMaybe<ComparableInt32OperationFilterInput>;
  or?: InputMaybe<Array<CountryItemFilterInput>>;
};

/** Definition of a country item */
export type CountryItemSortInput = {
  /** The continent of the country */
  continent?: InputMaybe<SortEnumType>;
  /** The ISO code of the country */
  countryIso?: InputMaybe<SortEnumType>;
  /** The ISO code of the currency used in the country */
  currencyIso?: InputMaybe<SortEnumType>;
  /** The name of the country */
  name?: InputMaybe<SortEnumType>;
  /** The numeric ISO code of the country */
  numericIso?: InputMaybe<SortEnumType>;
};

/** Definition of a country state item */
export type CountryStateItem = {
  /** The Full ISO code of the state in ISO 3166-2 */
  isoCode: Scalars['String']['output'];
  /** The name of the state */
  name: Scalars['String']['output'];
  /** The short region code of the state */
  regionCode: Scalars['String']['output'];
};

export type CreateAttributeSalesChannelValuesInput = {
  /** Identifies the saleschannel for this attributevalue */
  salesChannelId: Scalars['ID']['input'];
  /** Contains the values for a saleschannel */
  values?: InputMaybe<Array<InputMaybe<CreateAttributeValueInput>>>;
};

export type CreateAttributeValueInput = {
  /** ISO2 language code that determines the language for this item description (e.g., "DE" for German, "EN" for English). */
  languageIso: Scalars['String']['input'];
  /** Value of this attribute as string. Please consider the Attribute Type for correct formatting. */
  value: Scalars['String']['input'];
};

export type CreateAttributeValuesInput = {
  /** Identifies the attribute */
  attributeId: Scalars['ID']['input'];
  /** Defines the default values for the attribute and item in different languages. */
  defaultValues?: InputMaybe<Array<InputMaybe<CreateAttributeValueInput>>>;
  /** Contains all values for saleschannels for this attribute and item */
  salesChannelValues?: InputMaybe<Array<InputMaybe<CreateAttributeSalesChannelValuesInput>>>;
};

/** Options for copying item attributes. */
export type CreateAttributesCopyOptionsInput = {
  /** Specifies whether to replace existing attributes or attach/merge new attributes with existing ones. */
  copyAction: ItemSettingCopyAction;
  /** Indicates whether attributes should be copied. */
  isActive: Scalars['Boolean']['input'];
};

/** Options for duplicating item attributes. */
export type CreateAttributesDuplicationOptionsInput = {
  /** Indicates whether item attributes should be duplicated. */
  isActive?: InputMaybe<Scalars['Boolean']['input']>;
};

/** Creates a new bill of materials for a production item, including its components. - Request */
export type CreateBillOfMaterialsCommandRequestInput = {
  /** The input for creating a bill of materials as part of a production item. */
  input: CreateBillOfMaterialsInput;
  /** The ID of the production item for which the bill of materials is to be created. */
  productionItemId: Scalars['ID']['input'];
};

/** Creates a new bill of materials for a production item, including its components. - Response */
export type CreateBillOfMaterialsCommandResponse = {
  /** The ID of the newly created bill of materials. */
  id: Scalars['ID']['output'];
};

/** Represents the input for creating a bill of materials as part of a production item. */
export type CreateBillOfMaterialsInput = {
  /** A time span that is added when calculating the shelf life end date of the produced item after completing a lot. Required when ShelfLifeEndDateGenerationMode is ProductionDate; optional when ShelfLifeEndDateGenerationMode is Earliest or Latest; is ignored when ShelfLifeEndDateGenerationMode is not specified. */
  additionalShelfLifeEndDateTime?: InputMaybe<Scalars['TimeSpan']['input']>;
  /** Requirements for the production input of all components of this bill of materials regarding the batch numbers of the stock accounts to be debited. This requirement can be overridden for individual components. Optional; defaults to None. Must not be set to a value other than None if no component's underlying item has a batch number configured. */
  componentPostingsBatchNumberRequirements?: InputMaybe<CreateOverallComponentPostingsInventoryAccountingDataRequirements>;
  /** Requirements for the production input of all components of this bill of materials regarding the shelf life end dates of the stock accounts to be debited. This requirement can be overridden for individual components. Optional; defaults to None. Must not be set to a value other than None if no component's underlying item has a shelf life end date configured. */
  componentPostingsShelfLifeEndDateRequirements?: InputMaybe<CreateOverallComponentPostingsInventoryAccountingDataRequirements>;
  /** An optional description of the bill of materials. */
  description?: InputMaybe<Scalars['String']['input']>;
  /** The name of the bill of materials. */
  name: Scalars['String']['input'];
  /** The operations of this bill of materials. At least one operation is required, and across all operations at least one item must be present. */
  operations: Array<CreateBillOfMaterialsOperationInput>;
  /** Indicates how the shelf life end date of the produced item is calculated after completing a lot. */
  shelfLifeEndDateGenerationMode?: InputMaybe<CreateShelfLifeEndDateGenerationMode>;
};

/** Creates a new bill of materials item for a bill of materials operation. - Request */
export type CreateBillOfMaterialsItemCommandRequestInput = {
  /** The ID of the bill of materials. */
  billOfMaterialsId: Scalars['ID']['input'];
  /** The ID of the bill of materials operation. */
  billOfMaterialsOperationId: Scalars['ID']['input'];
  /** The input for creating a bill of materials item. */
  input: CreateBillOfMaterialsItemInput;
  /** The ID of the production item. */
  productionItemId: Scalars['ID']['input'];
};

/** Creates a new bill of materials item for a bill of materials operation. - Response */
export type CreateBillOfMaterialsItemCommandResponse = {
  /** The ID of the newly created bill of materials item. */
  id: Scalars['ID']['output'];
};

/** Represents the input for creating a bill of materials item as part of a bill of materials operation. */
export type CreateBillOfMaterialsItemInput = {
  /** Requirements for the production input of this component regarding the batch numbers of the stock accounts to be debited. Overrides the corresponding setting on the bill of materials level for this component. Optional; defaults to Inherited, which applies the requirement specified at the bill of materials level. Must not be set to a value other than Inherited if the underlying item does not have a batch number configured. */
  componentPostingsBatchNumberRequirements?: InputMaybe<CreateComponentPostingsInventoryAccountingDataRequirements>;
  /** Requirements for the production input of this component regarding the shelf life end dates of the stock accounts to be debited. Overrides the corresponding setting on the bill of materials level for this component. Optional; defaults to Inherited, which applies the requirement specified at the bill of materials level. Must not be set to a value other than Inherited if the underlying item does not have a shelf life end date configured. */
  componentPostingsShelfLifeEndDateRequirements?: InputMaybe<CreateComponentPostingsInventoryAccountingDataRequirements>;
  /** The ID of the item to be used as a bill of materials item. */
  itemId: Scalars['ID']['input'];
  /** The ID of the measurement unit in which the quantity is managed, or NULL to use the sales unit of the underlying item. */
  measurementUnitId?: InputMaybe<Scalars['ID']['input']>;
  /** The required quantity of this component for the production of the production item. Must be greater than zero. */
  quantity: Scalars['Decimal']['input'];
};

/** Creates a new bill of materials operation for a bill of materials, including its items. - Request */
export type CreateBillOfMaterialsOperationCommandRequestInput = {
  /** The ID of the bill of materials. */
  billOfMaterialsId: Scalars['ID']['input'];
  /** The input for creating a bill of materials operation. */
  input: CreateBillOfMaterialsOperationInput;
  /** The ID of the production item. */
  productionItemId: Scalars['ID']['input'];
};

/** Creates a new bill of materials operation for a bill of materials, including its items. - Response */
export type CreateBillOfMaterialsOperationCommandResponse = {
  /** The ID of the newly created bill of materials operation. */
  id: Scalars['ID']['output'];
};

/** Represents the input for creating a bill of materials operation as part of a new bill of materials. */
export type CreateBillOfMaterialsOperationInput = {
  /** The bill of materials items assigned to this operation. Optional per individual operation, but at least one component must be present across all operations within the bill of materials. */
  items?: InputMaybe<Array<InputMaybe<CreateBillOfMaterialsItemInput>>>;
  /** The ID of the operation to be assigned to this bill of materials operation. The operation must exist. */
  operationId: Scalars['ID']['input'];
};

/** Creates a new bin location in a warehouse. - Request */
export type CreateBinLocationCommandRequestInput = {
  /** Name of the bin location (must be unique within the warehouse, max 50 chars, no apostrophes). */
  name: Scalars['String']['input'];
  /** Optional sort order. */
  sort?: InputMaybe<Scalars['Int']['input']>;
  /** Type of the bin location (0=Standard, 1=Shelf, 2=Floor, 3=Rack, 4=Picking, 5=Transfer, 6=Clarification). */
  type: Scalars['Int']['input'];
  /** Warehouse where the bin location should be created. */
  warehouseId: Scalars['ID']['input'];
};

/** Creates a new bin location in a warehouse. - Response */
export type CreateBinLocationCommandResponse = {
  /** The ID of the newly created bin location. */
  binLocationId: Scalars['ID']['output'];
};

/** Options for copying bill of materials (BOM) components. */
export type CreateBomComponentsCopyOptionsInput = {
  /** Specifies whether to replace all existing BOM components or attach/add new components to the existing BOM structure. */
  copyAction: ItemSettingCopyAction;
  /** Indicates whether BOM components should be copied. */
  isActive: Scalars['Boolean']['input'];
};

/** Options for duplicating bill of materials components. */
export type CreateBomDuplicationOptionsInput = {
  /** Indicates whether bill of materials components should be duplicated. */
  isActive?: InputMaybe<Scalars['Boolean']['input']>;
};

/** Address information for sales entity calculation (tax determination). */
export type CreateCalculateSalesEntityAddressInput = {
  /** The ISO code of the address country for tax calculation. */
  countryIso: Scalars['String']['input'];
  /** The state of the address for tax calculation. */
  state?: InputMaybe<Scalars['String']['input']>;
  /** The VAT ID of the address for tax calculation. */
  vatId?: InputMaybe<Scalars['String']['input']>;
};

/** Request model for a new sales entity line item to be added via a change. */
export type CreateCalculateSalesEntityLineItemRequestAddInput = {
  /** The unique identifier of the item/article. If omitted, a free-text position is created. */
  itemId?: InputMaybe<Scalars['ID']['input']>;
  /** The type of the line item (e.g., Item, Custom, Shipping). */
  lineItemType?: InputMaybe<LineItemType>;
  /** The quantity of the item. Must be greater than 0. */
  quantity: Scalars['Decimal']['input'];
  /** The synchronization identifier for the new line item. Must be unique and greater than 0. */
  syncNumber: Scalars['Int']['input'];
};

/** Represents a change to apply to an existing line item. */
export type CreateCalculateSalesEntityLineItemRequestChangeInput = {
  /** The discount percentage for the line item (e.g., 10.0 for 10% discount). */
  discountPercent?: InputMaybe<Scalars['Decimal']['input']>;
  /** The new quantity of the item. */
  quantity?: InputMaybe<Scalars['Decimal']['input']>;
  /** Determines how the line item price is recalculated when the quantity changes (use the calculated item price or keep the current price). */
  recalculatePriceMode?: InputMaybe<RecalculateLineItemPriceChangeMode>;
  /** Manual override for the gross sales price per unit. When set, the net price is recalculated. Cannot be set simultaneously with SalesPriceNet. */
  salesPriceGross?: InputMaybe<Scalars['Decimal']['input']>;
  /** Manual override for the net sales price per unit. Cannot be set simultaneously with SalesPriceGross. */
  salesPriceNet?: InputMaybe<Scalars['Decimal']['input']>;
  /** The synchronization identifier for the line item to update. */
  syncNumber: Scalars['Int']['input'];
  /** The tax class identifier for this line item. If set, overrides the automatically determined tax class. */
  taxClassId?: InputMaybe<Scalars['ID']['input']>;
};

/** Represents a set of changes to apply to line items. */
export type CreateCalculateSalesEntityLineItemRequestChangeSetInput = {
  /** The list of new line items to create. */
  create?: InputMaybe<Array<InputMaybe<CreateCalculateSalesEntityLineItemRequestAddInput>>>;
  /** The list of sync numbers of line items to delete. */
  delete?: InputMaybe<Array<Scalars['Int']['input']>>;
  /** The list of existing line items to update. */
  update?: InputMaybe<Array<InputMaybe<CreateCalculateSalesEntityLineItemRequestChangeInput>>>;
};

/** Request model for an existing sales entity line item. Carries the full current state of the line item. */
export type CreateCalculateSalesEntityLineItemRequestInput = {
  /** The discount percentage for the line item (e.g., 10.0 for 10% discount). */
  discountPercent?: InputMaybe<Scalars['Decimal']['input']>;
  /** The unique identifier of the item/article. If omitted, a free-text position is assumed. */
  itemId?: InputMaybe<Scalars['ID']['input']>;
  /** The type of the line item (e.g., Item, Custom, Shipping). */
  lineItemType: LineItemType;
  /** The SyncNumber of the parent line item. Used to assign configuration components to their parent configuration item. */
  parentSyncNumber?: InputMaybe<Scalars['Int']['input']>;
  /** The quantity of the item. Must be greater than 0. */
  quantity: Scalars['Decimal']['input'];
  /** The current net sales price per unit. */
  salesPriceNet?: InputMaybe<Scalars['Decimal']['input']>;
  /** The synchronization identifier for the line item. Must be unique and greater than 0. This ID is assigned by the client and remains constant. */
  syncNumber: Scalars['Int']['input'];
  /** The tax class identifier for this line item. */
  taxClassId: Scalars['ID']['input'];
  /** The tax code identifier for this line item. */
  taxCodeId: Scalars['ID']['input'];
  /** The tax rate for this line item (e.g., 19.0 for 19%). */
  taxRate: Scalars['Decimal']['input'];
  /** The total gross sales price for the line item after applying quantity and discount. */
  totalSalesPriceGross: Scalars['Decimal']['input'];
  /** The total net sales price for the line item after applying quantity and discount. */
  totalSalesPriceNet: Scalars['Decimal']['input'];
};

/** Represents a change to apply to the sales entity calculation request. */
export type CreateCalculateSalesEntityRequestChangeInput = {
  /** The billing address information for tax calculation. */
  billingAddress?: InputMaybe<CreateCalculateSalesEntityAddressInput>;
  /** The company ID to use for the calculation. */
  companyId?: InputMaybe<Scalars['ID']['input']>;
  /** Manual override for the currency conversion factor. */
  currencyFactor?: InputMaybe<Scalars['Decimal']['input']>;
  /** The ISO code of the currency for price calculation. */
  currencyIso?: InputMaybe<Scalars['String']['input']>;
  /** The customer ID to use for the calculation. */
  customerId?: InputMaybe<Scalars['ID']['input']>;
  /** The ISO code of the departure country for tax calculation. */
  departureCountryIso?: InputMaybe<Scalars['String']['input']>;
  /** The departure country state/region code for state-level tax calculation. */
  departureCountryStateCode?: InputMaybe<Scalars['String']['input']>;
  /** Additional weight in kg to add to the order for shipping cost calculation. */
  extraWeight?: InputMaybe<Scalars['Decimal']['input']>;
  /** The line item changes to apply. */
  lineItemChanges?: InputMaybe<CreateCalculateSalesEntityLineItemRequestChangeSetInput>;
  /** The shipment address information for tax calculation. */
  shipmentAddress?: InputMaybe<CreateCalculateSalesEntityAddressInput>;
  /** The shipping method ID to use for the calculation. */
  shippingMethodId?: InputMaybe<Scalars['ID']['input']>;
  /** The tax special treatment mode for the sales entity. */
  specialTaxTreatment?: InputMaybe<SpecialTaxTreatment>;
  /** The tax reference of the sales entity. This setting controls which data is used during tax calculation. */
  taxReference?: InputMaybe<TaxReference>;
};

/** Request model for calculating prices, discounts, taxes, and shipping costs for a sales entity. */
export type CreateCalculateSalesEntityRequestInput = {
  /** The billing address information for tax calculation. */
  billingAddress?: InputMaybe<CreateCalculateSalesEntityAddressInput>;
  /** The unique identifier of the company for the sales entity. */
  companyId: Scalars['ID']['input'];
  /** The currency conversion factor. Must be greater than 0. */
  currencyFactor: Scalars['Decimal']['input'];
  /** The ISO code of the currency for price calculation (e.g., EUR, USD). */
  currencyIso: Scalars['String']['input'];
  /** The unique identifier of the customer for whom the sales entity is being calculated. */
  customerId: Scalars['ID']['input'];
  /** The ISO code of the departure country for tax calculation. */
  departureCountryIso: Scalars['String']['input'];
  /** The departure country state/region code for state-level tax calculation (e.g., US states like CA, NY). */
  departureCountryStateCode?: InputMaybe<Scalars['String']['input']>;
  /** Additional weight in kg to add to the order for shipping cost calculation. */
  extraWeight?: InputMaybe<Scalars['Decimal']['input']>;
  /** The list of sales entity line items to be calculated. Each line item carries its full current state. */
  lineItems: Array<CreateCalculateSalesEntityLineItemRequestInput>;
  /** The shipment address information for tax calculation. */
  shipmentAddress?: InputMaybe<CreateCalculateSalesEntityAddressInput>;
  /** The shipping method ID for shipping cost calculation and tax determination. */
  shippingMethodId?: InputMaybe<Scalars['ID']['input']>;
  /** The shop ID for shop-specific price calculation. */
  shopId?: InputMaybe<Scalars['ID']['input']>;
  /** The tax special treatment mode for the sales entity (e.g., ReverseCharge, ExemptFromVat). */
  specialTaxTreatment?: InputMaybe<SpecialTaxTreatment>;
  /** The tax reference of the sales entity. This setting controls which data is used during tax calculation. */
  taxReference?: InputMaybe<TaxReference>;
  /** The tax setting for the sales entity. */
  taxSetting: TaxSetting;
  /** Vat id of the seller. */
  vatId: Scalars['String']['input'];
};

/** Address information for sales order calculation (tax determination). */
export type CreateCalculateSalesOrderAddressInput = {
  /** The ISO code of the address country for tax calculation. */
  countryIso: Scalars['String']['input'];
  /** The state of the address for tax calculation. */
  state?: InputMaybe<Scalars['String']['input']>;
  /** The VAT ID of the address for tax calculation. */
  vatId?: InputMaybe<Scalars['String']['input']>;
};

/** Represents a change to apply to an existing line item. */
export type CreateCalculateSalesOrderLineItemRequestChangeInput = {
  /** The discount percentage for the line item (e.g., 10.0 for 10% discount). */
  discountPercent?: InputMaybe<Scalars['Decimal']['input']>;
  /** The quantity of the item. */
  quantity?: InputMaybe<Scalars['Decimal']['input']>;
  /** Manual override for the gross sales price per unit. When set, the net price is recalculated. Cannot be set simultaneously with SalesPriceNet. */
  salesPriceGross?: InputMaybe<Scalars['Decimal']['input']>;
  /** Manual override for the net sales price per unit. Cannot be set simultaneously with SalesPriceGross. */
  salesPriceNet?: InputMaybe<Scalars['Decimal']['input']>;
  /** The synchronization identifier for the line item to update. */
  syncNumber: Scalars['Int']['input'];
  /** The tax class identifier for this line item. If set, overrides the automatically determined tax class. */
  taxClassId?: InputMaybe<Scalars['ID']['input']>;
};

/** Represents a set of changes to apply to line items. */
export type CreateCalculateSalesOrderLineItemRequestChangeSetInput = {
  /** The list of new line items to create. */
  create?: InputMaybe<Array<InputMaybe<CreateCalculateSalesOrderLineItemRequestInput>>>;
  /** The list of sync numbers of line items to delete. */
  delete?: InputMaybe<Array<Scalars['Int']['input']>>;
  /** The list of existing line items to update. */
  update?: InputMaybe<Array<InputMaybe<CreateCalculateSalesOrderLineItemRequestChangeInput>>>;
};

/** Request model for a sales order line item calculation. */
export type CreateCalculateSalesOrderLineItemRequestInput = {
  /** The discount percentage for the line item (e.g., 10.0 for 10% discount). */
  discountPercent?: InputMaybe<Scalars['Decimal']['input']>;
  /** The unique identifier of the item/article. If omitted, a free-text position is created. */
  itemId?: InputMaybe<Scalars['ID']['input']>;
  /** The SyncNumber of the parent line item. Used to assign configuration components to their parent configuration item. */
  parentSyncNumber?: InputMaybe<Scalars['Int']['input']>;
  /** The quantity of the item. Must be greater than 0. */
  quantity: Scalars['Decimal']['input'];
  /** Manual override for the gross sales price per unit. When set, the net price is recalculated. Cannot be set simultaneously with SalesPriceNet. */
  salesPriceGross?: InputMaybe<Scalars['Decimal']['input']>;
  /** Manual override for the net sales price per unit. If set, overrides the calculated price. Cannot be set simultaneously with SalesPriceGross. */
  salesPriceNet?: InputMaybe<Scalars['Decimal']['input']>;
  /** The synchronization identifier for the line item. Must be unique and greater than 0. This ID is assigned by the client and remains constant. */
  syncNumber: Scalars['Int']['input'];
  /** The tax class identifier for this line item. If set, overrides the automatically determined tax class. */
  taxClassId?: InputMaybe<Scalars['ID']['input']>;
};

/** Represents a change to apply to the sales order calculation request. */
export type CreateCalculateSalesOrderRequestChangeInput = {
  /** The billing address information for tax calculation. */
  billingAddress?: InputMaybe<CreateCalculateSalesOrderAddressInput>;
  /** The company ID to use for the calculation. */
  companyId?: InputMaybe<Scalars['ID']['input']>;
  /** Manual override for the currency conversion factor. */
  currencyFactor?: InputMaybe<Scalars['Decimal']['input']>;
  /** The ISO code of the currency for price calculation. */
  currencyIso?: InputMaybe<Scalars['String']['input']>;
  /** The customer ID to use for the calculation. */
  customerId?: InputMaybe<Scalars['ID']['input']>;
  /** The ISO code of the departure country for tax calculation. */
  departureCountryIso?: InputMaybe<Scalars['String']['input']>;
  /** The departure country state/region code for state-level tax calculation. */
  departureCountryStateCode?: InputMaybe<Scalars['String']['input']>;
  /** Additional weight in kg to add to the order for shipping cost calculation. */
  extraWeight?: InputMaybe<Scalars['Decimal']['input']>;
  /** The line item changes to apply. */
  lineItemChanges?: InputMaybe<CreateCalculateSalesOrderLineItemRequestChangeSetInput>;
  /** The shipment address information for tax calculation. */
  shipmentAddress?: InputMaybe<CreateCalculateSalesOrderAddressInput>;
  /** The shipping method ID to use for the calculation. */
  shippingMethodId?: InputMaybe<Scalars['ID']['input']>;
  /** The tax special treatment mode for the sales order. */
  specialTaxTreatment?: InputMaybe<SpecialTaxTreatment>;
  /** The tax reference of the sales order. This setting controls which data is used during tax calculation. */
  taxReference?: InputMaybe<TaxReference>;
};

/** Request model for calculating prices, discounts, taxes, and shipping costs for a sales order. */
export type CreateCalculateSalesOrderRequestInput = {
  /** The billing address information for tax calculation. */
  billingAddress?: InputMaybe<CreateCalculateSalesOrderAddressInput>;
  /** The unique identifier of the company for the sales order. */
  companyId: Scalars['ID']['input'];
  /** Manual override for the currency conversion factor. If set (greater than 0), overrides the default factor from the currency settings. */
  currencyFactor?: InputMaybe<Scalars['Decimal']['input']>;
  /** The ISO code of the currency for price calculation (e.g., EUR, USD). If not specified, the default currency will be used. */
  currencyIso?: InputMaybe<Scalars['String']['input']>;
  /** The unique identifier of the customer for whom the sales order is being calculated. */
  customerId: Scalars['ID']['input'];
  /** The ISO code of the departure country for tax calculation. */
  departureCountryIso: Scalars['String']['input'];
  /** The departure country state/region code for state-level tax calculation (e.g., US states like CA, NY). */
  departureCountryStateCode?: InputMaybe<Scalars['String']['input']>;
  /** Additional weight in kg to add to the order for shipping cost calculation. */
  extraWeight?: InputMaybe<Scalars['Decimal']['input']>;
  /** The list of sales order line items to be calculated. */
  lineItems: Array<CreateCalculateSalesOrderLineItemRequestInput>;
  /** The shipment address information for tax calculation. */
  shipmentAddress?: InputMaybe<CreateCalculateSalesOrderAddressInput>;
  /** The shipping method ID for shipping cost calculation and tax determination. */
  shippingMethodId?: InputMaybe<Scalars['ID']['input']>;
  /** The shop ID for shop-specific price calculation. */
  shopId?: InputMaybe<Scalars['ID']['input']>;
  /** The tax special treatment mode for the sales order (e.g., ReverseCharge, TaxExempt). */
  specialTaxTreatment?: InputMaybe<SpecialTaxTreatment>;
  /** The tax reference of the sales order. This setting controls which data is used during tax calculation. */
  taxReference?: InputMaybe<TaxReference>;
};

/** Creates a new Category. - Request */
export type CreateCategoryCommandRequestInput = {
  /** The category name. */
  name: Scalars['String']['input'];
  /** The parent category of the category. */
  parentId?: InputMaybe<Scalars['ID']['input']>;
  /** The sort number of the category. */
  sortNumber?: InputMaybe<Scalars['Int']['input']>;
};

/** Creates a new Category. - Response */
export type CreateCategoryCommandResponse = {
  /** Unique ID of the newly created category. */
  categoryId: Scalars['ID']['output'];
};

/** Options for copying item characteristics (Merkmale). */
export type CreateCharacteristicsCopyOptionsInput = {
  /** Specifies whether to replace all existing characteristics or attach/add new characteristics to existing ones. */
  copyAction: ItemSettingCopyAction;
  /** Indicates whether characteristics should be copied. */
  isActive: Scalars['Boolean']['input'];
};

/** Options for duplicating item characteristics. */
export type CreateCharacteristicsDuplicationOptionsInput = {
  /** Indicates whether item characteristics should be duplicated. */
  isActive?: InputMaybe<Scalars['Boolean']['input']>;
};

/** A command to create a new company, including identification, contact, banking, and tax information. - Request */
export type CreateCompanyCommandRequestInput = {
  /** The account holder name of the company. */
  accountHolder?: InputMaybe<Scalars['String']['input']>;
  /** The bank account number of the company. */
  accountNumber?: InputMaybe<Scalars['String']['input']>;
  /** The bank code of the company. */
  bankCode?: InputMaybe<Scalars['String']['input']>;
  /** The bank name of the company. */
  bankName?: InputMaybe<Scalars['String']['input']>;
  /** The Bank Identifier Code (BIC) of the company. */
  bic?: InputMaybe<Scalars['String']['input']>;
  /** The city of the company. */
  city?: InputMaybe<Scalars['String']['input']>;
  /** The name of the company to be created. */
  companyName: Scalars['String']['input'];
  /** The collection of VAT identifiers for this company. */
  companyVatIdentifiers?: InputMaybe<Array<InputMaybe<CreateCompanyVatIdDetailsItemInput>>>;
  /** The country name of the company. */
  country?: InputMaybe<Scalars['String']['input']>;
  /** The country ISO code of the company. */
  countryIsoCode: Scalars['String']['input'];
  /** The creditor ID for SEPA direct debit. */
  creditorId?: InputMaybe<Scalars['String']['input']>;
  /** The DHL Intraship customer ID of the company. */
  dhlIntrashipCustomerId?: InputMaybe<Scalars['String']['input']>;
  /** The email address of the company. */
  emailAddress?: InputMaybe<Scalars['String']['input']>;
  /** The fax number of the company. */
  fax?: InputMaybe<Scalars['String']['input']>;
  /** The International Bank Account Number (IBAN) of the company. */
  iban?: InputMaybe<Scalars['String']['input']>;
  /** A value indicating whether the owner of the company is a small business owner (Kleinunternehmer). This affects the VAT handling of the company. */
  isSmallBusinessOwner: Scalars['Boolean']['input'];
  /** The owner of the company. */
  owner?: InputMaybe<Scalars['String']['input']>;
  /** The PayPal email address of the company. */
  payPalEmailAddress?: InputMaybe<Scalars['String']['input']>;
  /** The phone number of the company. */
  phone?: InputMaybe<Scalars['String']['input']>;
  /** The postal code of the company. */
  postalCode?: InputMaybe<Scalars['String']['input']>;
  /** The street address of the company. */
  street?: InputMaybe<Scalars['String']['input']>;
  /** The tax identification number of the company. */
  taxId?: InputMaybe<Scalars['String']['input']>;
  /** The UPS customer ID of the company. */
  upsCustomerId?: InputMaybe<Scalars['String']['input']>;
  /** The website URL of the company. */
  website?: InputMaybe<Scalars['String']['input']>;
};

/** A command to create a new company, including identification, contact, banking, and tax information. - Response */
export type CreateCompanyCommandResponse = {
  /** Unique ID of the newly created company - this key is used for all further operations with the company. */
  companyId: Scalars['ID']['output'];
};

/** Single row of the company VAT id table */
export type CreateCompanyVatIdDetailsItemInput = {
  /** The company id. */
  companyId?: InputMaybe<Scalars['ID']['input']>;
  /** The country ISO code. */
  countryIsoCode: Scalars['String']['input'];
  /** Unique VAT ID. */
  id?: InputMaybe<Scalars['ID']['input']>;
  /** If this country is a shipping country */
  isShippingCountry: Scalars['Boolean']['input'];
  /** The VAT id. */
  vatIdentifier: Scalars['String']['input'];
};

/** Defines requirements for the production input of a bill of materials component regarding the shelf life end dates or batch numbers of the stock accounts to be debited. */
export type CreateComponentPostingsInventoryAccountingDataRequirements =
  /** For the production input of a bill of materials component, inventory can only be posted from stock accounts with matching shelf life end dates or matching batch numbers. */
  | 'IDENTICAL'
  /** Any requirements for the production input of a bill of materials component are specified by the containing bill of materials. */
  | 'INHERITED'
  /** For the production input of a bill of materials component, inventory can be posted from all stock accounts of the respective item. */
  | 'NONE';

/** Options for copying item configurations. */
export type CreateConfigurationsCopyOptionsInput = {
  /** Specifies whether to replace all existing configurations or attach/add new configurations to existing ones. */
  copyAction: ItemSettingCopyAction;
  /** Indicates whether configurations should be copied. */
  isActive: Scalars['Boolean']['input'];
};

/** Options for duplicating configurations. */
export type CreateConfigurationsDuplicationOptionsInput = {
  /** Indicates whether configurations should be duplicated. */
  isActive?: InputMaybe<Scalars['Boolean']['input']>;
};

export type CreateCreateCustomerAddressInput = {
  /** Additional address information. */
  additionalAddressLine?: InputMaybe<Scalars['String']['input']>;
  /** The customers company additional line */
  additionalCompanyLine?: InputMaybe<Scalars['String']['input']>;
  /** City name of the customer. */
  city: Scalars['String']['input'];
  /** The customers company name */
  companyName?: InputMaybe<Scalars['String']['input']>;
  /** ISO code of the country (2 letters). */
  countryIso: Scalars['String']['input'];
  /** The customers email address. */
  emailAddress?: InputMaybe<Scalars['String']['input']>;
  /** The customers fax number. */
  faxNumber?: InputMaybe<Scalars['String']['input']>;
  /** The customers first name */
  firstName?: InputMaybe<Scalars['String']['input']>;
  /** The customers last name */
  lastName?: InputMaybe<Scalars['String']['input']>;
  /** The customers mobile phone number. */
  mobilePhoneNumber?: InputMaybe<Scalars['String']['input']>;
  /** The customers phone number. */
  phoneNumber?: InputMaybe<Scalars['String']['input']>;
  /** Postal code of the customer. */
  postalCode?: InputMaybe<Scalars['String']['input']>;
  /** The customers salutation (e.g. Mr., Mrs., etc.) */
  salutation?: InputMaybe<Scalars['String']['input']>;
  /** Name of the state. */
  state?: InputMaybe<Scalars['String']['input']>;
  /** Name of the street (including number). */
  street: Scalars['String']['input'];
  /** The customers title (e.g. Dr., Prof., etc.) */
  title?: InputMaybe<Scalars['String']['input']>;
  /** The customers VAT ID. */
  vatId?: InputMaybe<Scalars['String']['input']>;
};

export type CreateCreateCustomerPaymentSettingsInput = {
  /** The customers credit limit. */
  creditLimit?: InputMaybe<Scalars['Int']['input']>;
  /** The customers discount percentage. */
  discount?: InputMaybe<Scalars['Decimal']['input']>;
  /** Whether the customer is blocked for dunning notices. */
  isDunningBlocked?: InputMaybe<Scalars['Boolean']['input']>;
  /** Payment target (in days). */
  paymentDueDateInDays?: InputMaybe<Scalars['Int']['input']>;
};

/** Address details for the sales order. */
export type CreateCreateSalesOrderAddressInput = {
  /** The SalesOrderAddress AdditionalAddressLine */
  additionalAddressLine?: InputMaybe<Scalars['String']['input']>;
  /** The SalesOrderAddress AdditionalCompanyLine */
  additionalCompanyLine?: InputMaybe<Scalars['String']['input']>;
  /** The SalesOrderAddress City */
  city: Scalars['String']['input'];
  /** The SalesOrderAddress Company */
  company?: InputMaybe<Scalars['String']['input']>;
  /** The SalesOrderAddress CountryISO */
  countryIso: Scalars['String']['input'];
  /** The SalesOrderAddress EmailAddress */
  emailAddress?: InputMaybe<Scalars['String']['input']>;
  /** The SalesOrderAddress Fax */
  fax?: InputMaybe<Scalars['String']['input']>;
  /** The SalesOrderAddress FirstName */
  firstName?: InputMaybe<Scalars['String']['input']>;
  /** The SalesOrderAddress LastName */
  lastName?: InputMaybe<Scalars['String']['input']>;
  /** The SalesOrderAddress MobilePhoneNumber */
  mobilePhoneNumber?: InputMaybe<Scalars['String']['input']>;
  /** The SalesOrderAddress PhoneNumber */
  phoneNumber?: InputMaybe<Scalars['String']['input']>;
  /** The SalesOrderAddress PostId */
  postId?: InputMaybe<Scalars['String']['input']>;
  /** The SalesOrderAddress PostalCode */
  postalCode?: InputMaybe<Scalars['String']['input']>;
  /** The SalesOrderAddress Salutation */
  salutation?: InputMaybe<Scalars['String']['input']>;
  /** The SalesOrderAddress State */
  state?: InputMaybe<Scalars['String']['input']>;
  /** The SalesOrderAddress Street */
  street: Scalars['String']['input'];
  /** The SalesOrderAddress Title */
  title?: InputMaybe<Scalars['String']['input']>;
  /** The SalesOrderAddress VAT ID */
  vatId?: InputMaybe<Scalars['String']['input']>;
};

/** Defines the departure country information for a sales order during its creation. */
export type CreateCreateSalesOrderDepartureCountryInput = {
  /** The ISO code of the departure country. */
  countryIso: Scalars['String']['input'];
  /** The sales order departure country currency factor */
  currencyFactor?: InputMaybe<Scalars['Decimal']['input']>;
  /** The sales order departure country currency iso */
  currencyIso: Scalars['String']['input'];
  /** DEPRECATED: do not use; use StateCode instead. The SalesOrder State. */
  state?: InputMaybe<Scalars['String']['input']>;
  /** The SalesOrder State code */
  stateCode?: InputMaybe<Scalars['String']['input']>;
};

/** External details for the sales order. */
export type CreateCreateSalesOrderExternalDetailsInput = {
  /** The SalesOrder ExternalCreatedDate */
  externalCreatedDate?: InputMaybe<Scalars['DateTime']['input']>;
  /** The SalesOrder ExternalInvoiceType */
  externalInvoiceType?: InputMaybe<ExternalSalesInvoiceType>;
  /** The SalesOrder ExternalSalesOrderNumber */
  externalSalesOrderNumber?: InputMaybe<Scalars['String']['input']>;
};

/** Line item details for the new sales order. */
export type CreateCreateSalesOrderLineItemInput = {
  /** The SalesOrderLineItem BillOfMaterialsType */
  billOfMaterialsType?: InputMaybe<BillOfMaterialsType>;
  /** The SalesOrderLineItem ConfigurationItemType */
  configurationItemType?: InputMaybe<ConfigurationItemType>;
  /** The discount of the line item. */
  discountPercent?: InputMaybe<Scalars['Decimal']['input']>;
  /** The SalesOrderLineItem FNSKU */
  fnSku?: InputMaybe<Scalars['String']['input']>;
  /** Unique ID to identify an item. */
  itemId?: InputMaybe<Scalars['ID']['input']>;
  /** Name of the position. */
  name?: InputMaybe<Scalars['String']['input']>;
  /** The SalesOrderLineItem Note */
  note?: InputMaybe<Scalars['String']['input']>;
  /** The SalesOrderLineItem ParentSalesOrderLineItemId */
  parentSalesOrderLineItemId?: InputMaybe<Scalars['ID']['input']>;
  /** The purchase price of the item. */
  purchasePriceNet?: InputMaybe<Scalars['Decimal']['input']>;
  /** The quantity of the line item. */
  quantity?: InputMaybe<Scalars['Decimal']['input']>;
  /** The net sales price of the item. Only net or gross price can be entered. The other price will then be calculated. */
  salesPriceNet?: InputMaybe<Scalars['Decimal']['input']>;
  /** The sales unit of the line item. */
  salesUnit?: InputMaybe<Scalars['String']['input']>;
  /** SKU of the sales order line item. */
  sku?: InputMaybe<Scalars['String']['input']>;
  /** The SalesOrderLineItem TaxClassId */
  taxClassId?: InputMaybe<Scalars['ID']['input']>;
  /** The SalesOrderLineItem TaxCodeId */
  taxCodeId?: InputMaybe<Scalars['ID']['input']>;
  /** The tax rate of the line item. */
  taxRate?: InputMaybe<Scalars['Decimal']['input']>;
  /** The SalesOrderLineItem LineItemType */
  type?: InputMaybe<LineItemType>;
  /** List of SalesOrderLineItemVariant */
  variants?: InputMaybe<Array<InputMaybe<CreateCreateSalesOrderLineItemVariantInput>>>;
};

/** Sales order line item variant details. */
export type CreateCreateSalesOrderLineItemVariantInput = {
  /** The SalesOrderLineItemVariant ExtraWeight */
  extraWeight?: InputMaybe<Scalars['Decimal']['input']>;
  /** The SalesOrderLineItemVariant ItemVariantId */
  itemVariantId: Scalars['ID']['input'];
  /** The SalesOrderLineItemVariant ItemVariantValueId */
  itemVariantValueId?: InputMaybe<Scalars['ID']['input']>;
  /** The SalesOrderLineItemVariant Name */
  name: Scalars['String']['input'];
  /** The SalesOrderLineItemVariant SurchargeNet */
  surchargeNet?: InputMaybe<Scalars['Decimal']['input']>;
  /** The SalesOrderLineItemVariant Value */
  value?: InputMaybe<Scalars['String']['input']>;
};

/** Payment details for the new sales order. */
export type CreateCreateSalesOrderPaymentDetailsInput = {
  /** The SalesOrder CashDiscount */
  cashDiscount?: InputMaybe<Scalars['Decimal']['input']>;
  /** The SalesOrder CashDiscountDays */
  cashDiscountDays?: InputMaybe<Scalars['Int']['input']>;
  /** The sales order departure country currency factor */
  currencyFactor?: InputMaybe<Scalars['Decimal']['input']>;
  /** The sales order departure country currency iso */
  currencyIso: Scalars['String']['input'];
  /** The SalesOrder PaymentDueDateInDays */
  paymentDueDateInDays?: InputMaybe<Scalars['Int']['input']>;
};

/** Payment info for the new sales order. */
export type CreateCreateSalesOrderPaymentInfoInput = {
  /** The SalesOrderPaymentInfo AccountHolder */
  accountHolder?: InputMaybe<Scalars['String']['input']>;
  /** The SalesOrderPaymentInfo BankName */
  bankName?: InputMaybe<Scalars['String']['input']>;
  /** The SalesOrderPaymentInfo BIC */
  bic?: InputMaybe<Scalars['String']['input']>;
  /** The SalesOrderPaymentInfo CreditorId */
  creditorId?: InputMaybe<Scalars['String']['input']>;
  /** The SalesOrderPaymentInfo DueDate */
  dueDate?: InputMaybe<Scalars['DateTime']['input']>;
  /** The SalesOrderPaymentInfo EndToEndId */
  endToEndId?: InputMaybe<Scalars['String']['input']>;
  /** The SalesOrderPaymentInfo IBAN */
  iban?: InputMaybe<Scalars['String']['input']>;
  /** The SalesOrderPaymentInfo MandateReference */
  mandateReference?: InputMaybe<Scalars['String']['input']>;
  /** The SalesOrderPaymentInfo PaymentInfo */
  paymentInfo?: InputMaybe<Scalars['String']['input']>;
  /** The SalesOrderPaymentInfo PaymentReference */
  paymentReference?: InputMaybe<Scalars['String']['input']>;
  /** The SalesOrderPaymentInfo ReferenceEmail */
  referenceEmail?: InputMaybe<Scalars['String']['input']>;
};

/** Shipping details for the new sales order. */
export type CreateCreateSalesOrderShippingDetailsInput = {
  /** The SalesOrder DeliveryFromDate */
  deliveryFromDate?: InputMaybe<Scalars['DateTime']['input']>;
  /** The SalesOrder EstimatedDeliveryDate */
  estimatedDeliveryDate?: InputMaybe<Scalars['DateTime']['input']>;
  /** The SalesOrder ExtraWeight */
  extraWeight?: InputMaybe<Scalars['Decimal']['input']>;
  /** The SalesOrder MaxDeliveryDays */
  maxDeliveryDays?: InputMaybe<Scalars['Int']['input']>;
  /** The SalesOrder ShippingDate */
  shippingDate?: InputMaybe<Scalars['DateTime']['input']>;
  /** The SalesOrder ShippingPriority */
  shippingPriority?: InputMaybe<Scalars['Int']['input']>;
};

/** Tax details for the new sales order. */
export type CreateCreateSalesOrderTaxDetailsInput = {
  /** The SalesOrder SpecialTaxTreatment */
  specialTaxTreatment?: InputMaybe<SpecialTaxTreatment>;
  /** The SalesOrder TaxReference. This setting controls which data is used during tax calculation. */
  taxReference?: InputMaybe<TaxReference>;
  /** The SalesOrder TaxSetting */
  taxSetting?: InputMaybe<TaxSetting>;
};

/** Tax details for the new sales order. */
export type CreateCreateSalesOrderTextInput = {
  /** The SalesOrderText Comment */
  comment?: InputMaybe<Scalars['String']['input']>;
  /** The SalesOrderText CustomerComment */
  customerComment?: InputMaybe<Scalars['String']['input']>;
  /** The SalesOrderText PrintText */
  printText?: InputMaybe<Scalars['String']['input']>;
  /** The SalesOrderText ProcessStatus */
  processStatus?: InputMaybe<Scalars['String']['input']>;
};

/** Billing address details for the sales quotation. */
export type CreateCreateSalesQuotationAddressInput = {
  /** The SalesQuotationAddress AdditionalAddressLine */
  additionalAddressLine?: InputMaybe<Scalars['String']['input']>;
  /** The SalesQuotationAddress AdditionalCompanyLine */
  additionalCompanyLine?: InputMaybe<Scalars['String']['input']>;
  /** The SalesQuotationAddress City */
  city: Scalars['String']['input'];
  /** The SalesQuotationAddress Company */
  company?: InputMaybe<Scalars['String']['input']>;
  /** The SalesQuotationAddress CountryISO */
  countryIso: Scalars['String']['input'];
  /** The SalesQuotationAddress EmailAddress */
  emailAddress?: InputMaybe<Scalars['String']['input']>;
  /** The SalesQuotationAddress Fax */
  fax?: InputMaybe<Scalars['String']['input']>;
  /** The SalesQuotationAddress FirstName */
  firstName?: InputMaybe<Scalars['String']['input']>;
  /** The SalesQuotationAddress LastName */
  lastName?: InputMaybe<Scalars['String']['input']>;
  /** The SalesQuotationAddress MobilePhoneNumber */
  mobilePhoneNumber?: InputMaybe<Scalars['String']['input']>;
  /** The SalesQuotationAddress PhoneNumber */
  phoneNumber?: InputMaybe<Scalars['String']['input']>;
  /** The SalesQuotationAddress PostId */
  postId?: InputMaybe<Scalars['String']['input']>;
  /** The SalesQuotationAddress PostalCode */
  postalCode?: InputMaybe<Scalars['String']['input']>;
  /** The SalesQuotationAddress Salutation */
  salutation?: InputMaybe<Scalars['String']['input']>;
  /** The SalesQuotationAddress State */
  state?: InputMaybe<Scalars['String']['input']>;
  /** The SalesQuotationAddress Street */
  street: Scalars['String']['input'];
  /** The SalesQuotationAddress Title */
  title?: InputMaybe<Scalars['String']['input']>;
};

/** Defines the departure country information for a sales quotation during its creation. */
export type CreateCreateSalesQuotationDepartureCountryInput = {
  /** The ISO code of the departure country. */
  countryIso: Scalars['String']['input'];
  /** The sales quotation departure country currency factor */
  currencyFactor?: InputMaybe<Scalars['Decimal']['input']>;
  /** The sales quotation departure country currency iso */
  currencyIso: Scalars['String']['input'];
  /** The SalesQuotation State */
  state?: InputMaybe<Scalars['String']['input']>;
};

/** External details for the sales quotation. */
export type CreateCreateSalesQuotationExternalDetailsInput = {
  /** The SalesQuotation ExternalCreatedDate */
  externalCreatedDate?: InputMaybe<Scalars['DateTime']['input']>;
  /** The SalesQuotation ExternalInvoiceType */
  externalInvoiceType?: InputMaybe<ExternalSalesInvoiceType>;
  /** The SalesQuotation ExternalSalesQuotationNumber */
  externalSalesQuotationNumber?: InputMaybe<Scalars['String']['input']>;
};

/** Line item details for the new sales quotation. */
export type CreateCreateSalesQuotationLineItemInput = {
  /** The SalesQuotationLineItem BillOfMaterialsType */
  billOfMaterialsType?: InputMaybe<BillOfMaterialsType>;
  /** The SalesQuotationLineItem ConfigurationItemType */
  configurationItemType?: InputMaybe<ConfigurationItemType>;
  /** The discount of the line item. */
  discountPercent?: InputMaybe<Scalars['Decimal']['input']>;
  /** The SalesQuotationLineItem FNSKU */
  fnSku?: InputMaybe<Scalars['String']['input']>;
  /** Unique ID to identify an item. */
  itemId?: InputMaybe<Scalars['ID']['input']>;
  /** Name of the position. */
  name?: InputMaybe<Scalars['String']['input']>;
  /** The SalesQuotationLineItem Note */
  note?: InputMaybe<Scalars['String']['input']>;
  /** The SalesQuotationLineItem ParentSalesQuotationLineItemId */
  parentSalesQuotationLineItemId?: InputMaybe<Scalars['ID']['input']>;
  /** The purchase price of the item. */
  purchasePriceNet?: InputMaybe<Scalars['Decimal']['input']>;
  /** The quantity of the line item. */
  quantity?: InputMaybe<Scalars['Decimal']['input']>;
  /** The net sales price of the item. Only net or gross price can be entered. The other price will then be calculated. */
  salesPriceNet?: InputMaybe<Scalars['Decimal']['input']>;
  /** The sales unit of the line item. */
  salesUnit?: InputMaybe<Scalars['String']['input']>;
  /** SKU of the sales quotation line item. */
  sku?: InputMaybe<Scalars['String']['input']>;
  /** The SalesQuotationLineItem TaxClassId */
  taxClassId?: InputMaybe<Scalars['ID']['input']>;
  /** The SalesQuotationLineItem TaxCodeId */
  taxCodeId?: InputMaybe<Scalars['ID']['input']>;
  /** The tax rate of the line item. */
  taxRate?: InputMaybe<Scalars['Decimal']['input']>;
  /** The SalesQuotationLineItem LineItemType */
  type?: InputMaybe<LineItemType>;
  /** List of SalesQuotationLineItemVariant */
  variants?: InputMaybe<Array<InputMaybe<CreateCreateSalesQuotationLineItemVariantInput>>>;
};

/** Sales quotation line item variant details. */
export type CreateCreateSalesQuotationLineItemVariantInput = {
  /** The SalesQuotationLineItemVariant ExtraWeight */
  extraWeight?: InputMaybe<Scalars['Decimal']['input']>;
  /** The SalesQuotationLineItemVariant ItemVariantId */
  itemVariantId: Scalars['ID']['input'];
  /** The SalesQuotationLineItemVariant ItemVariantValueId */
  itemVariantValueId?: InputMaybe<Scalars['ID']['input']>;
  /** The SalesQuotationLineItemVariant Name */
  name: Scalars['String']['input'];
  /** The SalesQuotationLineItemVariant SurchargeNet */
  surchargeNet?: InputMaybe<Scalars['Decimal']['input']>;
  /** The SalesQuotationLineItemVariant Value */
  value?: InputMaybe<Scalars['String']['input']>;
};

/** Payment details for the new sales quotation. */
export type CreateCreateSalesQuotationPaymentDetailsInput = {
  /** The SalesQuotation CashDiscount */
  cashDiscount?: InputMaybe<Scalars['Decimal']['input']>;
  /** The SalesQuotation CashDiscountDays */
  cashDiscountDays?: InputMaybe<Scalars['Int']['input']>;
  /** The sales quotation departure country currency factor */
  currencyFactor?: InputMaybe<Scalars['Decimal']['input']>;
  /** The sales quotation departure country currency iso */
  currencyIso: Scalars['String']['input'];
  /** The SalesQuotation FinancingCosts */
  financingCosts?: InputMaybe<Scalars['Decimal']['input']>;
  /** The SalesQuotation PaymentDueDateInDays */
  paymentDueDateInDays?: InputMaybe<Scalars['Int']['input']>;
};

/** Payment info for the new sales quotation. */
export type CreateCreateSalesQuotationPaymentInfoInput = {
  /** The SalesQuotationPaymentInfo AccountHolder */
  accountHolder?: InputMaybe<Scalars['String']['input']>;
  /** The SalesQuotationPaymentInfo BankName */
  bankName?: InputMaybe<Scalars['String']['input']>;
  /** The SalesQuotationPaymentInfo BIC */
  bic?: InputMaybe<Scalars['String']['input']>;
  /** The SalesQuotationPaymentInfo CreditorId */
  creditorId?: InputMaybe<Scalars['String']['input']>;
  /** The SalesQuotationPaymentInfo DueDate */
  dueDate?: InputMaybe<Scalars['DateTime']['input']>;
  /** The SalesQuotationPaymentInfo EndToEndId */
  endToEndId?: InputMaybe<Scalars['String']['input']>;
  /** The SalesQuotationPaymentInfo IBAN */
  iban?: InputMaybe<Scalars['String']['input']>;
  /** The SalesQuotationPaymentInfo MandateReference */
  mandateReference?: InputMaybe<Scalars['String']['input']>;
  /** The SalesQuotationPaymentInfo PaymentInfo */
  paymentInfo?: InputMaybe<Scalars['String']['input']>;
  /** The SalesQuotationPaymentInfo PaymentReference */
  paymentReference?: InputMaybe<Scalars['String']['input']>;
  /** The SalesQuotationPaymentInfo ReferenceEmail */
  referenceEmail?: InputMaybe<Scalars['String']['input']>;
};

/** Shipping details for the new sales quotation. */
export type CreateCreateSalesQuotationShippingDetailsInput = {
  /** The SalesQuotation DeliveryFromDate */
  deliveryFromDate?: InputMaybe<Scalars['DateTime']['input']>;
  /** The SalesQuotation EstimatedDeliveryDate */
  estimatedDeliveryDate?: InputMaybe<Scalars['DateTime']['input']>;
  /** The SalesQuotation ExtraWeight */
  extraWeight?: InputMaybe<Scalars['Decimal']['input']>;
  /** The SalesQuotation MaxDeliveryDays */
  maxDeliveryDays?: InputMaybe<Scalars['Int']['input']>;
  /** The SalesQuotation ShippingDate */
  shippingDate?: InputMaybe<Scalars['DateTime']['input']>;
  /** The SalesQuotation ShippingPriority */
  shippingPriority?: InputMaybe<Scalars['Int']['input']>;
};

/** Tax details for the new sales quotation. */
export type CreateCreateSalesQuotationTaxDetailsInput = {
  /** The SalesQuotation SpecialTaxTreatment */
  specialTaxTreatment?: InputMaybe<SpecialTaxTreatment>;
  /** The SalesQuotation TaxSetting */
  taxSetting?: InputMaybe<TaxSetting>;
};

/** Text details for the new sales quotation. */
export type CreateCreateSalesQuotationTextInput = {
  /** The SalesQuotationText Comment */
  comment?: InputMaybe<Scalars['String']['input']>;
  /** The SalesQuotationText CustomerComment */
  customerComment?: InputMaybe<Scalars['String']['input']>;
  /** The SalesQuotationText PrintText */
  printText?: InputMaybe<Scalars['String']['input']>;
  /** The SalesQuotationText ProcessStatus */
  processStatus?: InputMaybe<Scalars['String']['input']>;
};

/** Represents a single cross-selling item. */
export type CreateCrossSellItemInput = {
  /** Id of the item */
  id: Scalars['ID']['input'];
  /** Sku of the item */
  sku?: InputMaybe<Scalars['String']['input']>;
};

/** Options for copying cross-selling data. */
export type CreateCrossSellingCopyOptionsInput = {
  /** Specifies whether to replace existing cross-selling relations or attach/add new ones to existing cross-selling data. */
  copyAction: ItemSettingCopyAction;
  /** Indicates whether cross-selling data should be copied. */
  isActive: Scalars['Boolean']['input'];
};

/** Options for duplicating cross-selling data. */
export type CreateCrossSellingDuplicationOptionsInput = {
  /** Indicates whether cross-selling data should be duplicated. */
  isActive?: InputMaybe<Scalars['Boolean']['input']>;
};

/** Options for copying custom fields (eigene Felder). */
export type CreateCustomFieldsCopyOptionsInput = {
  /** Specifies whether to replace all existing custom field values or attach/merge new custom field values with existing ones. */
  copyAction: ItemSettingCopyAction;
  /** Indicates whether custom fields should be copied. */
  isActive: Scalars['Boolean']['input'];
};

/** Options for duplicating custom fields. */
export type CreateCustomFieldsDuplicationOptionsInput = {
  /** Indicates whether custom fields should be duplicated. */
  isActive?: InputMaybe<Scalars['Boolean']['input']>;
};

/** Creates a customer - Request */
export type CreateCustomerCommandRequestInput = {
  /** The accounts receivable number of the customer. */
  accountsReceivableNumber?: InputMaybe<Scalars['Int']['input']>;
  /** Default billing address of the customer. */
  billingAddress: CreateCreateCustomerAddressInput;
  /** The customer's date of birth. */
  birthday?: InputMaybe<Scalars['DateTime']['input']>;
  /** The customer's commercial register number. */
  commercialRegisterNumber?: InputMaybe<Scalars['String']['input']>;
  /** Id of the company the customer belongs to. Optional — defaults to 0 (no company) when omitted. */
  companyId?: InputMaybe<Scalars['ID']['input']>;
  /** The customers category ID. */
  customerCategoryId?: InputMaybe<Scalars['ID']['input']>;
  /** Customer group for the customer to be in. */
  customerGroupId: Scalars['ID']['input'];
  /** Number of the customer. If no number is given when posting a customer, the number will be generated automatically. */
  customerNumber?: InputMaybe<Scalars['String']['input']>;
  /** The customers ebay name. */
  ebayName?: InputMaybe<Scalars['String']['input']>;
  /** The customers homepage URL. */
  homepage?: InputMaybe<Scalars['String']['input']>;
  /** The source of initial contact. This could be for example a specific sales channel, a convention or a marketing campaign. */
  initialContact?: InputMaybe<Scalars['String']['input']>;
  /** States if a customer is from a cash-register or point of sale and if their data should be synchronized with JTL-POS, for example. */
  isCashRegisterBased?: InputMaybe<Scalars['Boolean']['input']>;
  /** The customer's locked status. */
  isLocked?: InputMaybe<Scalars['Boolean']['input']>;
  /** The customer's preferred language in ISO format (e.g. "de", "en"). */
  languageIso?: InputMaybe<Scalars['String']['input']>;
  /** The customers preferred payment method ID. */
  paymentMethodId?: InputMaybe<Scalars['ID']['input']>;
  /** Settings relevant to payment for the customer. */
  paymentSettings?: InputMaybe<CreateCreateCustomerPaymentSettingsInput>;
  /** Default shipping address of the customer. */
  shipmentAddress?: InputMaybe<CreateCreateCustomerAddressInput>;
  /** The customer's tax identification number. */
  taxIdentificationNumber?: InputMaybe<Scalars['String']['input']>;
};

/** Creates a customer - Response */
export type CreateCustomerCommandResponse = {
  /** Unique ID of the newly created customer. */
  customerId: Scalars['ID']['output'];
};

export type CreateCustomerGroupSurchargeInput = {
  /** Id of the customergroup */
  customerGroupId: Scalars['ID']['input'];
  /** Defines if the surcharges will be synchronized to online saleschannels. Does not apply for the default customer group surcharges, which are always synchronized when not overriden. */
  isActive?: InputMaybe<Scalars['Boolean']['input']>;
  /** Surcharge for that customergroup */
  surcharge?: InputMaybe<Scalars['Decimal']['input']>;
};

/** Defines a default description of an item in a specific language. This description is used as a fallback when no more specific platform or sales channel descriptions are available. */
export type CreateDefaultDescriptionInput = {
  /** Contains the actual description data such as name, short and long description as well as SEO-relevant information. */
  descriptionData: CreateDescriptionDataInput;
  /** ISO2 language code that determines the language for this item description (e.g., "DE" for German, "EN" for English). */
  languageIso: Scalars['String']['input'];
};

/** Delivers an existing Package - Request */
export type CreateDeliverPackageCommandRequestInput = {
  /** ID of the Package to be modified */
  packageId: Scalars['String']['input'];
  /** The Shipping Date of the Package. Only required if configured in the Shipping Method */
  shippingDate?: InputMaybe<Scalars['DateTime']['input']>;
  /** The Tracking Code of the Package. Only required if configured in the Shipping Method */
  trackingCode?: InputMaybe<Scalars['String']['input']>;
};

/** Options for copying delivery options and constraints. */
export type CreateDeliveryOptionsCopyOptionsInput = {
  /** Specifies whether to replace existing delivery options. Only Replace is applicable for delivery options, as they are exclusive settings. */
  copyAction: ItemSettingCopyAction;
  /** Indicates whether delivery options should be copied. */
  isActive: Scalars['Boolean']['input'];
};

/** Options for duplicating delivery options. */
export type CreateDeliveryOptionsDuplicationOptionsInput = {
  /** Indicates whether delivery options should be duplicated. */
  isActive?: InputMaybe<Scalars['Boolean']['input']>;
};

/** Defines the actual description data of an item. This structure contains all textual information of an item including SEO-relevant metadata for online shops. */
export type CreateDescriptionDataInput = {
  /** Detailed description of the item with comprehensive product information and properties. */
  description?: InputMaybe<Scalars['String']['input']>;
  /** The name of the item as displayed in the user interface or shop. */
  itemName?: InputMaybe<Scalars['String']['input']>;
  /** Meta description for search engine optimization (SEO) that is displayed in search results. */
  metaDescription?: InputMaybe<Scalars['String']['input']>;
  /** Meta keywords for search engine optimization to improve discoverability of the item. */
  metaKeywords?: InputMaybe<Scalars['String']['input']>;
  /** Short description of the item for overview displays and search results. */
  shortDescription?: InputMaybe<Scalars['String']['input']>;
  /** HTML title tag for the item that is displayed in the browser tab and search results. */
  titleTag?: InputMaybe<Scalars['String']['input']>;
  /** URL path for the item to create SEO-friendly and speaking URLs. */
  urlPath?: InputMaybe<Scalars['String']['input']>;
};

export type CreateDescriptionInput = {
  /** ISO2 language code that determines the language for this item description (e.g., "DE" for German, "EN" for English). */
  languageIso: Scalars['String']['input'];
  /** Name of the Variation in the specific language */
  name: Scalars['String']['input'];
};

/** Options for copying item texts and descriptions. */
export type CreateDescriptionsCopyOptionsInput = {
  /** Indicates whether the item description (long text) should be copied. */
  considerItemDescription: Scalars['Boolean']['input'];
  /** Indicates whether item metadata (meta description, meta keywords, title tag) should be copied. */
  considerItemMetadata: Scalars['Boolean']['input'];
  /** Indicates whether the item name should be copied. */
  considerItemName: Scalars['Boolean']['input'];
  /** Indicates whether the item URL path (SEO URL) should be copied. */
  considerItemUrlPath: Scalars['Boolean']['input'];
  /** Specifies whether to replace existing texts or attach/merge new texts with existing ones. */
  copyAction: ItemSettingCopyAction;
  /** Indicates whether texts and descriptions should be copied. */
  isActive: Scalars['Boolean']['input'];
};

/** Options for duplicating descriptions. */
export type CreateDescriptionsDuplicationOptionsInput = {
  /** Indicates whether the item description should be considered during duplication. When true, the full description text will be duplicated. */
  considerDescriptions?: InputMaybe<Scalars['Boolean']['input']>;
  /** Indicates whether the item metadata (such as meta description, meta keywords, and title tags) should be considered during duplication. */
  considerMetadata?: InputMaybe<Scalars['Boolean']['input']>;
  /** Indicates whether the item name should be considered during duplication. When true, the item name from descriptions will be duplicated. */
  considerNames?: InputMaybe<Scalars['Boolean']['input']>;
  /** Indicates whether the URL path should be considered during duplication. When true, the SEO-friendly URL path will be duplicated. */
  considerUrlPaths?: InputMaybe<Scalars['Boolean']['input']>;
  /** Indicates whether descriptions should be duplicated. */
  isActive?: InputMaybe<Scalars['Boolean']['input']>;
};

/** Options for copying download files. */
export type CreateDownloadFilesCopyOptionsInput = {
  /** Specifies whether to replace all existing download files or attach/add new download files to existing ones. */
  copyAction: ItemSettingCopyAction;
  /** Indicates whether download files should be copied. */
  isActive: Scalars['Boolean']['input'];
};

/** Options for duplicating download files. */
export type CreateDownloadFilesDuplicationOptionsInput = {
  /** Indicates whether download files should be duplicated. */
  isActive?: InputMaybe<Scalars['Boolean']['input']>;
};

export type CreateEbayImagesInput = {
  /** Unique ID to identify an ebay account. */
  ebayAccountId: Scalars['ID']['input'];
  /** List of images assigned to the eBay account. */
  images?: InputMaybe<Array<InputMaybe<CreateItemImageInput>>>;
};

/** Options for copying item identifiers (EAN, ISBN, HAN, UPC, TARIC, etc.). */
export type CreateIdentifiersCopyOptionsInput = {
  /** Specifies whether to replace existing identifiers. Only Replace is applicable for identifiers as they are unique values. */
  copyAction: ItemSettingCopyAction;
  /** Indicates whether identifiers should be copied. */
  isActive: Scalars['Boolean']['input'];
};

/** Options for duplicating identifiers. */
export type CreateIdentifiersDuplicationOptionsInput = {
  /** Indicates whether the Amazon FNSKU should be considered during duplication. */
  considerAmazonFnsku?: InputMaybe<Scalars['Boolean']['input']>;
  /** Indicates whether the country of origin code should be considered during duplication. */
  considerCountryCode?: InputMaybe<Scalars['Boolean']['input']>;
  /** Indicates whether the EAN (European Article Number) should be considered during duplication. */
  considerEan?: InputMaybe<Scalars['Boolean']['input']>;
  /** Indicates whether the HAN (manufacturer number) should be considered during duplication. */
  considerHan?: InputMaybe<Scalars['Boolean']['input']>;
  /** Indicates whether the hazard identification number should be considered during duplication. */
  considerHazardNumber?: InputMaybe<Scalars['Boolean']['input']>;
  /** Indicates whether the include in price list flag should be considered during duplication. */
  considerIncludeInPriceList?: InputMaybe<Scalars['Boolean']['input']>;
  /** Indicates whether the ISBN (International Standard Book Number) should be considered during duplication. */
  considerIsbn?: InputMaybe<Scalars['Boolean']['input']>;
  /** Indicates whether item notes should be considered during duplication. */
  considerNotes?: InputMaybe<Scalars['Boolean']['input']>;
  /** Indicates whether order suggestions should be considered during duplication. */
  considerOrderSuggestions?: InputMaybe<Scalars['Boolean']['input']>;
  /** Indicates whether search terms should be considered during duplication. */
  considerSearchTerms?: InputMaybe<Scalars['Boolean']['input']>;
  /** Indicates whether the series information should be considered during duplication. */
  considerSeries?: InputMaybe<Scalars['Boolean']['input']>;
  /** Indicates whether the TARIC code should be considered during duplication. */
  considerTaricCode?: InputMaybe<Scalars['Boolean']['input']>;
  /** Indicates whether the UN number should be considered during duplication. */
  considerUnNumber?: InputMaybe<Scalars['Boolean']['input']>;
  /** Indicates whether the UPC (Universal Product Code) should be considered during duplication. */
  considerUpc?: InputMaybe<Scalars['Boolean']['input']>;
  /** Indicates whether identifiers should be duplicated. */
  isActive?: InputMaybe<Scalars['Boolean']['input']>;
};

/** Options for copying item images. */
export type CreateImagesCopyOptionsInput = {
  /** Specifies whether to replace all existing images or attach/add new images to existing ones. */
  copyAction: ItemSettingCopyAction;
  /** Indicates whether images should be copied. */
  isActive: Scalars['Boolean']['input'];
};

/** Options for duplicating images. */
export type CreateImagesDuplicationOptionsInput = {
  /** Indicates whether images should be duplicated. */
  isActive?: InputMaybe<Scalars['Boolean']['input']>;
};

export type CreateItemAttributesInput = {
  /** Contains all attribute values assigned to the item */
  values?: InputMaybe<Array<InputMaybe<CreateAttributeValuesInput>>>;
};

/** Defines the category assignments of an item for creation. This structure manages all categories to which an item can be assigned and enables hierarchical classification for better organization and navigation. */
export type CreateItemCategoriesInput = {
  /** Contains all categories to which the item is assigned. An item can be assigned to multiple categories simultaneously to enable flexible categorization and better discoverability. */
  categories: Array<CreateItemCategoryInput>;
};

/** Defines a single category assignment for an item. This structure represents the link between an item and a specific category in the hierarchical category system of the ERP system. */
export type CreateItemCategoryInput = {
  /** Unique key of the category that identifies the specific category to which the item should be assigned. This key establishes the connection to the category data. */
  categoryId: Scalars['ID']['input'];
};

/** Creates a new regular item with all specified properties. This command enables complete configuration of an item including identifiers, descriptions, prices, and measurements. - Request */
export type CreateItemCommandRequestInput = {
  /** Attributes of an item */
  attributes?: InputMaybe<CreateItemAttributesInput>;
  /** Category assignments of the item. Defines all categories to which the item should be assigned for better organization and navigation. */
  categories: CreateItemCategoriesInput;
  /** CrosssellingGroups of an item */
  crosssellingGroups?: InputMaybe<CreateItemCrosssellingGroupsInput>;
  /** Custom fields defined for the item to store additional information. Useful for special requirements or integrations. */
  customFields?: InputMaybe<CreateItemCustomFieldsInput>;
  /** Descriptions of the item in different languages and for different platforms/sales channels. Includes names, short and long descriptions as well as SEO-relevant information. */
  descriptions: CreateItemDescriptionsInput;
  /** Features of an item */
  features?: InputMaybe<CreateItemFeaturesInput>;
  /** Identifiers of the item with all relevant markings and numbers for unique identification of the item in various systems. */
  identifiers: CreateItemIdentifiersInput;
  /** tbd */
  images?: InputMaybe<CreateItemImagesInput>;
  /** The ID of the manufacturer to which the item should be assigned. */
  manufacturerId?: InputMaybe<Scalars['ID']['input']>;
  /** Physical dimensions and weight specifications of the item for storage, shipping and product presentation. Important for shipping cost calculations and storage space optimization. */
  measurements?: InputMaybe<CreateItemMeasurementsInput>;
  /** Price structures of the item for different sales channels, customer groups and individual customers. Includes sales prices, purchase prices and tier prices. */
  prices?: InputMaybe<CreateItemPricesInput>;
  /** The ID of the product group to which the item should be assigned. Product groups serve for categorical classification of items for reports and analyses. */
  productGroupId?: InputMaybe<Scalars['ID']['input']>;
  /** The ID of the shipping class to which the item should be assigned. */
  shippingClassId?: InputMaybe<Scalars['ID']['input']>;
  /** SpecialPrices information of an item */
  specialPrices?: InputMaybe<CreateItemSpecialPricesInput>;
  /** ItemStorageConstraints information of an item */
  storageConstraints?: InputMaybe<CreateItemStorageConstraintsInput>;
  /** Suppliers associated with the item including supplier-specific information such as purchase prices, delivery times and order intervals. */
  suppliers?: InputMaybe<CreateItemSuppliersInput>;
  /** UnitPricing information of an item */
  unitPricing?: InputMaybe<CreateItemUnitPricingInput>;
  /** Variations of an item */
  variations?: InputMaybe<CreateItemVariationsInput>;
};

/** Creates a new regular item with all specified properties. This command enables complete configuration of an item including identifiers, descriptions, prices, and measurements. - Response */
export type CreateItemCommandResponse = {
  /** Unique ID of the newly created item - this key is used for all further operations with the item. */
  itemId: Scalars['ID']['output'];
};

/** Represents a single cross-selling group with its assigned items. */
export type CreateItemCrosssellingGroupInput = {
  /** Unique identifier of the cross-selling group. */
  crosssellingGroupId: Scalars['ID']['input'];
  /** List of item keys that belong to this cross-selling group. */
  items?: InputMaybe<Array<InputMaybe<CreateCrossSellItemInput>>>;
};

/** Manages cross-selling groups assigned to an item. Cross-selling groups define related products that should be promoted together. */
export type CreateItemCrosssellingGroupsInput = {
  /** Collection of cross-selling groups associated with the item. */
  groups?: InputMaybe<Array<InputMaybe<CreateItemCrosssellingGroupInput>>>;
};

/** Defines a single custom field value for an item. This structure connects a custom field definition with its actual value for a specific item. */
export type CreateItemCustomFieldValueInput = {
  /** Unique identifier of the custom field definition. References the custom field that was previously created in the system. */
  fieldId: Scalars['ID']['input'];
  /** The actual value stored in this custom field. The format and content depend on the custom field type definition (text, number, date, etc.). */
  value: Scalars['String']['input'];
  /** The culture name (e.g., "en-US", "de-DE") associated with the custom field value. This is important for localized fields where the value may vary based on the user's language or region. When returning those values from the server side this Format is always InvariantCulture. When sending values to the server side the culture name is optional and if not provided, it will be treated as InvariantCulture. Otherwise this value initializes a CultureInfo Object. */
  valueCultureName: Scalars['String']['input'];
};

/** Defines custom fields for an item to store additional, user-defined information. Custom fields allow flexible extension of item data beyond standard properties and can be used for special business requirements, integrations, or custom workflows. */
export type CreateItemCustomFieldsInput = {
  /** List of custom field values assigned to the item. Each entry represents a custom field with its corresponding value. */
  fieldValues: Array<CreateItemCustomFieldValueInput>;
};

/** Defines customer group-specific prices for an item. This structure enables differentiated pricing by customer groups, allowing different price levels for different customer segments. */
export type CreateItemCustomerGroupPricesInput = {
  /** Key of the customer group that identifies the specific customer group (e.g., end customers, resellers, wholesalers). */
  customerGroupId: Scalars['ID']['input'];
  /** List of prices for this customer group - can contain different tier prices or volume discounts. */
  prices: Array<CreateItemPriceInput>;
};

/** Defines a customer group-specific special price for an item. This structure represents a single promotional price for a specific customer group in a sales channel. */
export type CreateItemCustomerGroupSpecialPriceInput = {
  /** Key of the customer group that identifies the specific customer group (e.g., end customers, resellers, wholesalers) for which this special price applies. */
  customerGroupId: Scalars['ID']['input'];
  /** Indicates whether this special price is active for this customer group. Automatically set to false when NetPrice is set to null. */
  isActive?: InputMaybe<Scalars['Boolean']['input']>;
  /** Net special price for this customer group without taxes. Setting this to null will deactivate the special price for this customer group. */
  netPrice?: InputMaybe<Scalars['Decimal']['input']>;
};

/** Defines customer-specific prices for an item. This structure enables individual price agreements for specific customers that can deviate from standard or customer group prices. */
export type CreateItemCustomerPricesInput = {
  /** Key of the customer that identifies the specific customer for whom these individual prices apply. */
  customerId: Scalars['ID']['input'];
  /** List of individual prices for this customer - can contain different tier prices or special conditions. */
  prices: Array<CreateItemPriceInput>;
};

/** Defines the collection of all descriptions of an item for creation. This structure manages default, platform, and sales channel-specific item descriptions for different languages and distribution channels. */
export type CreateItemDescriptionsInput = {
  /** Default descriptions of the item. This is used when no more specific platform or sales channel descriptions are available and serves as a fallback description. */
  defaultDescriptions: Array<CreateDefaultDescriptionInput>;
  /** List of platform-specific descriptions for non-sales platforms like print. Allows different descriptions for various output platforms. */
  platformDescriptions?: InputMaybe<Array<InputMaybe<CreatePlatformDescriptionInput>>>;
  /** List of sales channel-specific descriptions for sales platforms like JTL-Shop. Enables individual customization of item descriptions for specific sales channels. */
  salesChannelDescriptions?: InputMaybe<Array<InputMaybe<CreateSalesChannelDescriptionInput>>>;
};

/** Represents the basic information for a duplicated item including SKU and name. */
export type CreateItemDuplicateInput = {
  /** The name of the duplicated item. */
  name: Scalars['String']['input'];
  /** The stock keeping unit (SKU) for the duplicated item. Must be unique. */
  sku: Scalars['String']['input'];
};

/** Defines which item properties should be duplicated when creating item copies. This structure controls the duplication behavior for all relevant item aspects. */
export type CreateItemDuplicationOptionsInput = {
  /** Options for duplicating item attributes. */
  attributesDuplicationOptions?: InputMaybe<CreateAttributesDuplicationOptionsInput>;
  /** Options for duplicating bill of materials components. */
  bomDuplicationOptions?: InputMaybe<CreateBomDuplicationOptionsInput>;
  /** Options for duplicating item characteristics. */
  characteristicsDuplicationOptions?: InputMaybe<CreateCharacteristicsDuplicationOptionsInput>;
  /** Options for duplicating configurations. */
  configurationsDuplicationOptions?: InputMaybe<CreateConfigurationsDuplicationOptionsInput>;
  /** Options for duplicating cross-selling data. */
  crossSellingDuplicationOptions?: InputMaybe<CreateCrossSellingDuplicationOptionsInput>;
  /** Options for duplicating custom fields. */
  customFieldsDuplicationOptions?: InputMaybe<CreateCustomFieldsDuplicationOptionsInput>;
  /** Options for duplicating delivery options. */
  deliveryOptionsDuplicationOptions?: InputMaybe<CreateDeliveryOptionsDuplicationOptionsInput>;
  /** Options for duplicating descriptions. */
  descriptionsDuplicationOptions?: InputMaybe<CreateDescriptionsDuplicationOptionsInput>;
  /** Options for duplicating download files. */
  downloadFilesDuplicationOptions?: InputMaybe<CreateDownloadFilesDuplicationOptionsInput>;
  /** Options for duplicating identifiers. */
  identifiersDuplicationOptions?: InputMaybe<CreateIdentifiersDuplicationOptionsInput>;
  /** Options for duplicating images. */
  imagesDuplicationOptions?: InputMaybe<CreateImagesDuplicationOptionsInput>;
  /** Options for duplicating master data. */
  masterDataDuplicationOptions?: InputMaybe<CreateMasterDataDuplicationOptionsInput>;
  /** Options for duplicating dimensions and weights. */
  measurementssDuplicationOptions?: InputMaybe<CreateMeasurementssDuplicationOptionsInput>;
  /** Options for duplicating media files. */
  mediaFilesDuplicationOptions?: InputMaybe<CreateMediaFilesDuplicationOptionsInput>;
  /** Options for duplicating over-sales settings. */
  oversalesDuplicationOptions?: InputMaybe<CreateOversalesDuplicationOptionsInput>;
  /** Options for duplicating packaging data. */
  packagingDuplicationOptions?: InputMaybe<CreatePackagingDuplicationOptionsInput>;
  /** Options for duplicating purchase prices. */
  purchasePricesDuplicationOptions?: InputMaybe<CreatePurchasePricesDuplicationOptionsInput>;
  /** Options for duplicating sales prices. */
  salesPricesDuplicationOptions?: InputMaybe<CreateSalesPricesDuplicationOptionsInput>;
  /** Options for duplicating saleschannel settings. */
  saleschannelDuplicationOptions?: InputMaybe<CreateSaleschannelDuplicationOptionsInput>;
  /** Options for duplicating SCX data. */
  scxDuplicationOptions?: InputMaybe<CreateScxDuplicationOptionsInput>;
  /** Options for duplicating special prices. */
  specialPricesDuplicationOptions?: InputMaybe<CreateSpecialPricesDuplicationOptionsInput>;
  /** Options for duplicating supplier data. */
  suppliersDuplicationOptions?: InputMaybe<CreateSuppliersDuplicationOptionsInput>;
  /** Options for duplicating upload files. */
  uploadFilesDuplicationOptions?: InputMaybe<CreateUploadFilesDuplicationOptionsInput>;
  /** Options for duplicating variations. */
  variationsDuplicationOptions?: InputMaybe<CreateVariationsDuplicationOptionsInput>;
};

/** Defines a single feature assignment for an item. This structure represents the link between an item and a specific feature value from the feature system, allowing detailed product characterization. */
export type CreateItemFeatureInput = {
  /** Unique key of the feature value that identifies the specific feature characteristic to be assigned to the item. This key establishes the connection to a predefined feature value in the feature system. */
  featureId: Scalars['ID']['input'];
};

/** Defines the feature assignments of an item. This structure manages all features (characteristics/attributes) that describe specific properties or attributes of an item, such as color, size, material, or other custom characteristics used for product differentiation and filtering. */
export type CreateItemFeaturesInput = {
  /** Contains all features assigned to the item. Each feature represents a specific characteristic or attribute that describes the item in more detail, enabling better product differentiation and advanced filtering capabilities. */
  features?: InputMaybe<Array<InputMaybe<CreateItemFeatureInput>>>;
};

/** Defines various identifiers of an item for creation. This structure includes all relevant markings and numbers used for unique identification of an item. */
export type CreateItemIdentifiersInput = {
  /** Amazon FNSKU (Fulfillment Network Stock Keeping Unit) - used by Amazon for inventory management. */
  amazonFnsku?: InputMaybe<Scalars['String']['input']>;
  /** Default ASIN (Amazon Standard Identification Number) - primary Amazon product identification. */
  defaultAsin?: InputMaybe<Scalars['String']['input']>;
  /** GTIN (Global Trade Item Number, formerly EAN) - internationally standardized product identification for global trade. */
  gtin?: InputMaybe<Scalars['String']['input']>;
  /** Hazard number - identifies the type of danger for hazardous goods in transport. */
  hazardNumber?: InputMaybe<Scalars['String']['input']>;
  /** ISBN (International Standard Book Number) - mainly used for books and other publications. */
  isbn?: InputMaybe<Scalars['String']['input']>;
  /** JTL-Fulfillment-SKU (JFSKU) - unique identifier in the JTL Fulfillment Network (FFN) for item identification. */
  jfsku?: InputMaybe<Scalars['String']['input']>;
  /** Manufacturer's item number - the official product number assigned by the manufacturer. */
  manufacturerNumber?: InputMaybe<Scalars['String']['input']>;
  /** Own identifier - user-defined internal identification for company-specific purposes. */
  ownIdentifier?: InputMaybe<Scalars['String']['input']>;
  /** Unique item number (Stock Keeping Unit) - the user-assigned main identification of the item. */
  sku?: InputMaybe<Scalars['String']['input']>;
  /** Taric code - customs tariff number for international trade and customs processing. */
  tariccode?: InputMaybe<Scalars['String']['input']>;
  /** UN number - used for marking dangerous goods in transport. */
  unNumber?: InputMaybe<Scalars['String']['input']>;
  /** UPC (Universal Product Code) - barcode standard mainly used in North America. */
  upc?: InputMaybe<Scalars['String']['input']>;
};

export type CreateItemImageInput = {
  /** Unique ID to identify an image. */
  blobIdentifier: Scalars['UUID']['input'];
  /** Declares the main image of the item. Typically the image with sort order 1. */
  isMainImage: Scalars['Boolean']['input'];
  /** Sort order of the image. */
  sortNumber: Scalars['Int']['input'];
};

export type CreateItemImagesInput = {
  /** List of default images assigned to the item. */
  defaultImages?: InputMaybe<Array<InputMaybe<CreateItemImageInput>>>;
  /** List of images assigned to different eBay accounts. */
  ebayImages?: InputMaybe<Array<InputMaybe<CreateEbayImagesInput>>>;
  /** List of images assigned to different platforms. */
  platformImages?: InputMaybe<Array<InputMaybe<CreatePlatformImagesInput>>>;
  /** List of images assigned to different saleschannels. */
  saleschannelImages?: InputMaybe<Array<InputMaybe<CreateSaleschannelImagesInput>>>;
};

/** Defines the physical dimensions and weight specifications of an item for creation. This structure includes all relevant measurements for storage, shipping and product presentation and is used for shipping cost calculations and storage space optimizations. */
export type CreateItemMeasurementsInput = {
  /** Height of the item in the configured unit of measurement (usually centimeters or millimeters). */
  height?: InputMaybe<Scalars['Decimal']['input']>;
  /** Length of the item in the configured unit of measurement (usually centimeters or millimeters). */
  length?: InputMaybe<Scalars['Decimal']['input']>;
  /** Shipping weight of the item for shipping cost calculation in the configured weight unit (usually kilograms or grams). May differ from the actual item weight. */
  shippingWeight?: InputMaybe<Scalars['Decimal']['input']>;
  /** Actual weight of the item without packaging in the configured weight unit (usually kilograms or grams). */
  weight?: InputMaybe<Scalars['Decimal']['input']>;
  /** Width of the item in the configured unit of measurement (usually centimeters or millimeters). */
  width?: InputMaybe<Scalars['Decimal']['input']>;
};

/** Defines a single price with tiering options and discount possibilities. This structure forms the basis for complex price structures with volume discounts and percentage price reductions from the standard price. */
export type CreateItemPriceInput = {
  /** Minimum quantity from which this price applies - enables tier prices based on order quantity (e.g., from 10 pieces). */
  fromQuantity: Scalars['Int']['input'];
  /** Net price for this price tier without taxes - the actual selling price for the specified quantity tier. */
  netPrice?: InputMaybe<Scalars['Decimal']['input']>;
  /** Percentage discount on the standard price - indicates by what percentage the standard price is reduced for this price tier. Used as an alternative to NetPrice. */
  reduceStandardPriceByPercent?: InputMaybe<Scalars['Decimal']['input']>;
};

/** Defines the complete price structure of an item for creation. This structure includes all price information for different sales channels, customer groups and individual customer prices as well as basic price information. */
export type CreateItemPricesInput = {
  /** Amazon-specific selling price - special price for Amazon sales. */
  amazonPrice?: InputMaybe<Scalars['Decimal']['input']>;
  /** List of customer-specific prices - allows individual price agreements for specific customers. */
  customerPrices?: InputMaybe<Array<InputMaybe<CreateItemCustomerPricesInput>>>;
  /** List of default prices for different customer groups - these prices serve as fallback when no more specific prices are defined. */
  defaultPrices?: InputMaybe<Array<InputMaybe<CreateItemCustomerGroupPricesInput>>>;
  /** eBay-specific selling price - special price for eBay sales. */
  ebayPrice?: InputMaybe<Scalars['Decimal']['input']>;
  /** Indicates whether discounts should be ignored for this item. When set to true, no automatic discounts will be applied to the item prices. */
  ignoreDiscounts?: InputMaybe<Scalars['Boolean']['input']>;
  /** Net purchase price without taxes - the price at which the item was purchased. */
  purchasePriceNet?: InputMaybe<Scalars['Decimal']['input']>;
  /** List of sales channel-specific prices - enables different pricing for various sales channels or shops. */
  salesChannelPrices?: InputMaybe<Array<InputMaybe<CreateItemSaleschannelPricesInput>>>;
  /** Net sales price of the item without taxes and discounts - the basic selling price of the item. */
  salesPriceNet?: InputMaybe<Scalars['Decimal']['input']>;
  /** Manufacturer's suggested retail price (MSRP) - the selling price recommended by the manufacturer. */
  suggestedRetailPrice?: InputMaybe<Scalars['Decimal']['input']>;
};

/** Defines sales channel-specific special prices for an item. This structure enables different promotional pricing for a specific sales channel or shop with customer group-related special price structures. */
export type CreateItemSalesChannelSpecialPricesInput = {
  /** Key of the sales channel that identifies the specific sales channel or shop for which this special price structure applies. */
  salesChannelId: Scalars['ID']['input'];
  /** List of special prices for different customer groups within this sales channel - enables differentiated promotional pricing by customer groups. */
  specialPrices: Array<CreateItemCustomerGroupSpecialPriceInput>;
};

/** Defines sales channel-specific prices for an item. This structure enables different pricing for various sales channels or shops with customer group-related price structures. */
export type CreateItemSaleschannelPricesInput = {
  /** List of prices for different customer groups within this sales channel - enables differentiated pricing by customer groups. */
  customerGroupPrices: Array<CreateItemCustomerGroupPricesInput>;
  /** Indicates whether this sales channel is active for the item - determines whether the item can be sold in this sales channel. */
  isActive?: InputMaybe<Scalars['Boolean']['input']>;
  /** Key of the sales channel that identifies the specific sales channel or shop for which this price structure applies. */
  saleschannelId: Scalars['ID']['input'];
};

/** Defines the special prices (promotional prices) structure of an item. This structure includes time-based and stock-based special pricing for different sales channels and customer groups, as well as Amazon-specific special prices. */
export type CreateItemSpecialPricesInput = {
  /** Date until which the special price remains active. The special price will expire after this date. Only evaluated if IsEndDateActive is true. */
  endDate?: InputMaybe<Scalars['DateTime']['input']>;
  /** Indicates whether special prices are active for this item. When set to true, the special price rules defined below will be applied according to their conditions. */
  isActive?: InputMaybe<Scalars['Boolean']['input']>;
  /** Indicates whether the end date should be considered. If false, the special price has no expiration date. */
  isEndDateActive?: InputMaybe<Scalars['Boolean']['input']>;
  /** Indicates whether the stock restriction should be applied. When true, the special price is only active if the stock level is greater than or equal to MinimumStockQuantity. Can only be activated for items that use stock management. */
  isStockRestrictionActive?: InputMaybe<Scalars['Boolean']['input']>;
  /** Minimum stock quantity that must be available for the special price to remain active. Only evaluated if IsStockRestrictionActive is true. */
  minimumStockQuantity?: InputMaybe<Scalars['Int']['input']>;
  /** List of sales channel-specific special prices - enables different promotional pricing for various sales channels or shops with customer group differentiation. */
  salesChannelSpecialPrices?: InputMaybe<Array<InputMaybe<CreateItemSalesChannelSpecialPricesInput>>>;
  /** Date from which the special price becomes active. The special price will only be valid from this date onwards. */
  startDate?: InputMaybe<Scalars['DateTime']['input']>;
};

/** Defines the storage and inventory management constraints of an item. This structure includes settings for negative stock handling, inventory management, serial numbers, batch tracking, and best-before date management. */
export type CreateItemStorageConstraintsInput = {
  /** Allows selling a higher quantity of the item than is actually in stock. This global setting must be activated first before platform-specific or sales channel-specific negative stock settings can be enabled. */
  allowNegativeStock?: InputMaybe<Scalars['Boolean']['input']>;
  /** Item buffer quantity - defines a safety stock buffer that is reserved and not available for sale. This helps prevent overselling and ensures availability for important orders. */
  buffer?: InputMaybe<Scalars['Int']['input']>;
  /** Global minimum stock level across all warehouses. When the total stock falls below this value, the item is flagged for reordering. Used for automatic order suggestions and low-stock warnings. */
  globalMinimumStockLevel?: InputMaybe<Scalars['Decimal']['input']>;
  /** Indicates whether the item uses batch management. When enabled, the item requires batch numbers to be assigned for each stock movement to enable tracking and traceability. */
  hasBatch?: InputMaybe<Scalars['Boolean']['input']>;
  /** Determines if the item is working with best-before date (MHD - Mindesthaltbarkeitsdatum) management. When enabled, stock items must have an assigned best-before date for tracking perishable goods. */
  isBestBeforeManaged?: InputMaybe<Scalars['Boolean']['input']>;
  /** Determines if the item is working with inventory management. When active, stock levels are tracked and managed; when inactive, the item is treated as always available regardless of stock levels. */
  isInventoryManagementActive?: InputMaybe<Scalars['Boolean']['input']>;
  /** Determines if the item can be sold in split quantities (fractional units). When enabled, stock can be managed in decimal quantities (e.g., 2.5 pieces) instead of only whole numbers. */
  isStockDivisible?: InputMaybe<Scalars['Boolean']['input']>;
  /** List of platform-specific negative stock settings. Activates the ability to sell a higher quantity of the item for specific platforms (e.g., eBay, Amazon). AllowNegativeStock must be activated as well for these settings to take effect. */
  itemPlatformNegativeStocks?: InputMaybe<Array<InputMaybe<CreateNegativeStockPlatformInput>>>;
  /** List of sales channel-specific negative stock settings. Activates the ability to sell a higher quantity of the item for specific sales channels or shops. AllowNegativeStock must be activated as well for these settings to take effect. */
  itemSalesChannelNegativeStocks?: InputMaybe<Array<InputMaybe<CreateNegativeStockSalesChannelInput>>>;
  /** Determines the type of serial number processing. Defines whether serial numbers are inactive, active, or tracked for this item. */
  serialNumberType?: InputMaybe<SerialNumberType>;
};

export type CreateItemSupplierInput = {
  /** Delivery time for this item at the supplier (in days). */
  deliveryTimeInDays?: InputMaybe<Scalars['Int']['input']>;
  /** Whether to include the supplier's stock in own inventory. */
  includeSupplierStock?: InputMaybe<Scalars['Boolean']['input']>;
  /** Indicates if this item uses dropshipping from the supplier. */
  isDropshippingActive?: InputMaybe<Scalars['Boolean']['input']>;
  /** Minimum purchase quantity of the item at the supplier. */
  minimumPurchaseQuantity?: InputMaybe<Scalars['Int']['input']>;
  /** Net purchase price of the item at the supplier. */
  netPurchasePrice?: InputMaybe<Scalars['Decimal']['input']>;
  /** Additional notes (max 512 characters). */
  notes?: InputMaybe<Scalars['String']['input']>;
  /** Description of the packaging unit. */
  packageUnitDescription?: InputMaybe<Scalars['String']['input']>;
  /** Quantity per packaging unit. */
  packageUnitQuantity?: InputMaybe<Scalars['Decimal']['input']>;
  /** Purchase interval for this item at the supplier. */
  purchaseInterval?: InputMaybe<Scalars['Decimal']['input']>;
  /** Scale prices defined by the supplier for this item. */
  scalePrices?: InputMaybe<Array<InputMaybe<CreateSupplierPriceInput>>>;
  /** Stock level of the item at the supplier. */
  stockLevel?: InputMaybe<Scalars['Decimal']['input']>;
  /** Id of the supplier */
  supplierId: Scalars['ID']['input'];
  /** Name of the item at the supplier (max 255 characters). */
  supplierItemName?: InputMaybe<Scalars['String']['input']>;
  /** Item number at the supplier (max 255 characters). */
  supplierItemNumber?: InputMaybe<Scalars['String']['input']>;
  /** Whether to use the supplier's delivery time directly. */
  useSupplierDeliveryTime?: InputMaybe<Scalars['Boolean']['input']>;
  /** VAT rate of the item at the supplier. */
  vatRate?: InputMaybe<Scalars['Decimal']['input']>;
};

export type CreateItemSuppliersInput = {
  /** Sets the default supplier for dropshipping for the item. */
  defaultDropshippingSupplier?: InputMaybe<Scalars['ID']['input']>;
  /** Sets the default supplier for the item. */
  defaultSupplier?: InputMaybe<Scalars['ID']['input']>;
  /** Assigned suppliers for the item */
  suppliers?: InputMaybe<Array<InputMaybe<CreateItemSupplierInput>>>;
};

/** Defines the item unit pricing settings for creation and modification. This structure includes all relevant information about the sales unit, packaging unit, inner quantity and base price details for an item. */
export type CreateItemUnitPricingInput = {
  /** The reference amount used when calculating the base price (e.g. 1 for per liter, 100 for per 100 grams). */
  basePriceReferenceAmount?: InputMaybe<Scalars['Decimal']['input']>;
  /** The measurement unit to which the base price refers (e.g. per liter or per 100 grams). */
  basePriceReferenceUnitId?: InputMaybe<Scalars['ID']['input']>;
  /** The amount of content for one piece of the sales unit, relative to the inner quantity unit. */
  innerQuantity?: InputMaybe<Scalars['Decimal']['input']>;
  /** The measurement unit for the inner quantity (e.g. kg or liter). */
  innerQuantityUnitId?: InputMaybe<Scalars['ID']['input']>;
  /** Indicates whether the base price should be automatically calculated and displayed. */
  isBasePriceDeclared?: InputMaybe<Scalars['Boolean']['input']>;
  /** Id of the packaging unit of the item. */
  packagingUnitId?: InputMaybe<Scalars['ID']['input']>;
  /** Id of the sales unit in which the item is sold (e.g. piece or box). */
  salesUnitId?: InputMaybe<Scalars['ID']['input']>;
};

export type CreateItemVariationsInput = {
  /** Contains all Variations */
  variations?: InputMaybe<Array<InputMaybe<CreateVariationInput>>>;
};

/** Defines which item properties should be copied when copying item details. This structure controls the copy behavior for all relevant item aspects. */
export type CreateItemdetailsCopyOptionsInput = {
  /** Options for copying item attributes. */
  attributesCopyOptions?: InputMaybe<CreateAttributesCopyOptionsInput>;
  /** Options for copying bill of materials components. */
  bomComponentsCopyOptions?: InputMaybe<CreateBomComponentsCopyOptionsInput>;
  /** Options for copying item characteristics. */
  characteristicsCopyOptions?: InputMaybe<CreateCharacteristicsCopyOptionsInput>;
  /** Options for copying item configurations. */
  configurationsCopyOptions?: InputMaybe<CreateConfigurationsCopyOptionsInput>;
  /** Options for copying cross-selling data. */
  crossSellingCopyOptions?: InputMaybe<CreateCrossSellingCopyOptionsInput>;
  /** Options for copying custom fields. */
  customFieldsCopyOptions?: InputMaybe<CreateCustomFieldsCopyOptionsInput>;
  /** Options for copying delivery options. */
  deliveryOptionsCopyOptions?: InputMaybe<CreateDeliveryOptionsCopyOptionsInput>;
  /** Options for copying item texts and descriptions. */
  descriptionsCopyOptions?: InputMaybe<CreateDescriptionsCopyOptionsInput>;
  /** Options for copying download files. */
  downloadFilesCopyOptions?: InputMaybe<CreateDownloadFilesCopyOptionsInput>;
  /** Options for copying item identifiers. */
  identifiersCopyOptions?: InputMaybe<CreateIdentifiersCopyOptionsInput>;
  /** Options for copying item images. */
  imagesCopyOptions?: InputMaybe<CreateImagesCopyOptionsInput>;
  /** Options for copying master data. */
  masterDataCopyOptions?: InputMaybe<CreateMasterDataCopyOptionsInput>;
  /** Options for copying dimensions and weights. */
  measurementsCopyOptions?: InputMaybe<CreateMeasurementsCopyOptionsInput>;
  /** Options for copying media files. */
  mediaFilesCopyOptions?: InputMaybe<CreateMediaFilesCopyOptionsInput>;
  /** Options for copying online shop settings. */
  onlineShopsCopyOptions?: InputMaybe<CreateOnlineShopsCopyOptionsInput>;
  /** Options for copying over-sales settings. */
  oversalesCopyOptions?: InputMaybe<CreateOversalesCopyOptionsInput>;
  /** Options for copying packaging settings. */
  packagingCopyOptions?: InputMaybe<CreatePackagingCopyOptionsInput>;
  /** Options for copying purchase prices. */
  purchasePricesCopyOptions?: InputMaybe<CreatePurchasePricesCopyOptionsInput>;
  /** Options for copying sales prices. */
  salesPricesCopyOptions?: InputMaybe<CreateSalesPricesCopyOptionsInput>;
  /** Options for copying SCX marketplace data. */
  scxCopyOptions?: InputMaybe<CreateScxCopyOptionsInput>;
  /** Options for copying special prices. */
  specialPricesCopyOptions?: InputMaybe<CreateSpecialPricesCopyOptionsInput>;
  /** Options for copying supplier data. */
  suppliersCopyOptions?: InputMaybe<CreateSuppliersCopyOptionsInput>;
  /** Options for copying upload files. */
  uploadFilesCopyOptions?: InputMaybe<CreateUploadFilesCopyOptionsInput>;
  /** Options for copying variations. */
  variationsCopyOptions?: InputMaybe<CreateVariationsCopyOptionsInput>;
};

/** Creates a new lot size for a production item. - Request */
export type CreateLotSizeCommandRequestInput = {
  /** The input for creating a lot size as part of a production item. */
  input: CreateLotSizeInput;
  /** The ID of the production item for which the lot size is to be created. */
  productionItemId: Scalars['ID']['input'];
};

/** Creates a new lot size for a production item. - Response */
export type CreateLotSizeCommandResponse = {
  /** The ID of the newly created lot size. */
  id: Scalars['ID']['output'];
};

/** Represents the input for creating a lot size as part of a production item. */
export type CreateLotSizeInput = {
  /** The lot size value. Must be greater than zero. */
  lotSize: Scalars['Int']['input'];
};

/** Options for copying master data (manufacturer, product group, shipping class, tax class, etc.). */
export type CreateMasterDataCopyOptionsInput = {
  /** Specifies whether to replace existing master data. Only Replace is applicable for master data as these are exclusive assignments. */
  copyAction: ItemSettingCopyAction;
  /** Indicates whether master data should be copied. */
  isActive: Scalars['Boolean']['input'];
};

/** Options for duplicating master data. */
export type CreateMasterDataDuplicationOptionsInput = {
  /** Indicates whether the base price unit should be considered during duplication. */
  considerBasePriceUnit?: InputMaybe<Scalars['Boolean']['input']>;
  /** Indicates whether inventory management settings should be considered during duplication. */
  considerInventoryManagement?: InputMaybe<Scalars['Boolean']['input']>;
  /** Indicates whether the item type should be considered during duplication. */
  considerItemType?: InputMaybe<Scalars['Boolean']['input']>;
  /** Indicates whether the manufacturer should be considered during duplication. */
  considerManufacturer?: InputMaybe<Scalars['Boolean']['input']>;
  /** Indicates whether minimum and maximum inventory levels should be considered during duplication. */
  considerMinMaxInventory?: InputMaybe<Scalars['Boolean']['input']>;
  /** Indicates whether minimum purchase settings should be considered during duplication. */
  considerMinimumPurchaseSettings?: InputMaybe<Scalars['Boolean']['input']>;
  /** Indicates whether the non-discountable flag should be considered during duplication. */
  considerNonDiscountable?: InputMaybe<Scalars['Boolean']['input']>;
  /** Indicates whether packaging information should be considered during duplication. */
  considerPackaging?: InputMaybe<Scalars['Boolean']['input']>;
  /** Indicates whether the product compliance responsible person should be considered during duplication. */
  considerProductCompliancePerson?: InputMaybe<Scalars['Boolean']['input']>;
  /** Indicates whether the product group should be considered during duplication. */
  considerProductGroup?: InputMaybe<Scalars['Boolean']['input']>;
  /** Indicates whether the shipping class should be considered during duplication. */
  considerShippingClass?: InputMaybe<Scalars['Boolean']['input']>;
  /** Indicates whether the tax class should be considered during duplication. */
  considerTaxClass?: InputMaybe<Scalars['Boolean']['input']>;
  /** Indicates whether master data should be duplicated. */
  isActive?: InputMaybe<Scalars['Boolean']['input']>;
};

/** Options for copying dimensions and weights. */
export type CreateMeasurementsCopyOptionsInput = {
  /** Specifies whether to replace existing dimensions and weights. Only Replace is applicable for measurements. */
  copyAction: ItemSettingCopyAction;
  /** Indicates whether dimensions and weights should be copied. */
  isActive: Scalars['Boolean']['input'];
};

/** Options for duplicating dimensions and weights. */
export type CreateMeasurementssDuplicationOptionsInput = {
  /** Indicates whether dimensions and weights should be duplicated. */
  isActive?: InputMaybe<Scalars['Boolean']['input']>;
};

/** Options for copying media files. */
export type CreateMediaFilesCopyOptionsInput = {
  /** Specifies whether to replace all existing media files or attach/add new media files to existing ones. */
  copyAction: ItemSettingCopyAction;
  /** Indicates whether media files should be copied. */
  isActive: Scalars['Boolean']['input'];
};

/** Options for duplicating media files. */
export type CreateMediaFilesDuplicationOptionsInput = {
  /** Indicates whether media files should be duplicated. */
  isActive?: InputMaybe<Scalars['Boolean']['input']>;
};

/** Defines negative stock settings for a specific platform. This structure enables individual configuration of negative stock handling per platform (e.g., eBay, Amazon), allowing overselling for specific marketplaces when the global AllowNegativeStock is enabled. */
export type CreateNegativeStockPlatformInput = {
  /** Determines if negative stock is allowed for this platform. When true, orders can be accepted even when the item is out of stock on this specific marketplace. */
  isNegativeStockAllowed: Scalars['Boolean']['input'];
  /** Key of the platform that identifies the specific marketplace or platform (e.g., eBay, Amazon) for which this negative stock setting applies. */
  platformId: Scalars['ID']['input'];
};

/** Defines negative stock settings for a specific sales channel. This structure enables individual configuration of negative stock handling per sales channel, allowing overselling for specific online shops when the global AllowNegativeStock is enabled. */
export type CreateNegativeStockSalesChannelInput = {
  /** Determines if negative stock is allowed for this sales channel. When true, orders can be accepted even when the item is out of stock in this specific channel. */
  isNegativeStockAllowed: Scalars['Boolean']['input'];
  /** Key of the sales channel that identifies the specific shop or sales channel for which this negative stock setting applies. */
  salesChannelId: Scalars['ID']['input'];
};

/** Options for copying online shop settings and visibility. */
export type CreateOnlineShopsCopyOptionsInput = {
  /** Specifies whether to replace all existing online shop settings or attach/add new shop settings to existing ones. */
  copyAction: ItemSettingCopyAction;
  /** Indicates whether online shop settings should be copied. */
  isActive: Scalars['Boolean']['input'];
};

/** Defines requirements for the production input of all components of a bill of materials regarding the shelf life end dates or batch numbers of the stock accounts to be debited. */
export type CreateOverallComponentPostingsInventoryAccountingDataRequirements =
  /** For the production input of all components of a bill of materials, inventory can only be posted from stock accounts with matching shelf life end dates or matching batch numbers. */
  | 'IDENTICAL'
  /** For the production input of all components of a bill of materials, inventory can be posted from all stock accounts of the respective item. */
  | 'NONE';

/** Options for copying over-sales settings. */
export type CreateOversalesCopyOptionsInput = {
  /** Specifies whether to replace existing over-sales settings or attach new ones. Only Replace is applicable for over-sales settings. */
  copyAction: ItemSettingCopyAction;
  /** Indicates whether over-sales settings should be copied. */
  isActive: Scalars['Boolean']['input'];
};

/** Options for duplicating over-sales settings. */
export type CreateOversalesDuplicationOptionsInput = {
  /** Indicates whether over-sales settings should be duplicated. */
  isActive?: InputMaybe<Scalars['Boolean']['input']>;
};

/** Options for copying item packaging settings. */
export type CreatePackagingCopyOptionsInput = {
  /** Specifies whether to replace all existing configurations or attach/add new configurations to existing ones. */
  copyAction: ItemSettingCopyAction;
  /** Indicates whether configurations should be copied. */
  isActive: Scalars['Boolean']['input'];
};

/** Options for copying item packaging settings. */
export type CreatePackagingDuplicationOptionsInput = {
  /** Indicates whether packaging settings should be duplicated. */
  isActive: Scalars['Boolean']['input'];
};

/** Defines a platform-specific description of an item. This enables different descriptions for various output platforms like print or other non-sales platforms. */
export type CreatePlatformDescriptionInput = {
  /** Contains the platform-specific description data with all relevant texts and SEO information. */
  descriptionData: CreateDescriptionDataInput;
  /** ISO2 language code that determines the language for this item description (e.g., "DE" for German, "EN" for English). */
  languageIso: Scalars['String']['input'];
  /** Unique key of the platform for which this description is intended (e.g., print, labels). */
  platformId: Scalars['ID']['input'];
};

export type CreatePlatformImagesInput = {
  /** List of images assigned to the platform. */
  images?: InputMaybe<Array<InputMaybe<CreateItemImageInput>>>;
  /** Unique ID to identify a platform. */
  platformId: Scalars['ID']['input'];
};

/** Creates a new production item, including its bills of materials with their components. - Request */
export type CreateProductionItemCommandRequestInput = {
  /** The input for creating the production item, including the details of the production item itself and the bills of materials and lot sizes to be created for the production item. */
  input: CreateProductionItemInput;
};

/** Creates a new production item, including its bills of materials with their components. - Response */
export type CreateProductionItemCommandResponse = {
  /** The ID of the newly created production item. */
  id: Scalars['ID']['output'];
};

/** Represents the input for creating a new production item, including the details of the production item itself and the bills of materials and lot sizes to be created for the production item. */
export type CreateProductionItemInput = {
  /** The bills of materials to create for this production item. At least one bill of materials is required. Each bill of materials must contain at least one operation, and across all operations, at least one component must be present. */
  billsOfMaterials: Array<CreateBillOfMaterialsInput>;
  /** Indicates whether this production item is a customized production item (true) or a regular production item (false). */
  isCustomized?: InputMaybe<Scalars['Boolean']['input']>;
  /** The ID of the item for which the production item is to be created. */
  itemId: Scalars['ID']['input'];
  /** The ID of a template to be used for printing an item label when a lot is completed, or NULL if no item label should be printed on completion. */
  lotLabelTemplateId?: InputMaybe<Scalars['ID']['input']>;
  /** The optional lot sizes to create for this production item. */
  lotSizes?: InputMaybe<Array<InputMaybe<CreateLotSizeInput>>>;
  /** The ID of a template to be used for printing an item label for each produced unit when a lot is completed, or NULL if no per-unit item label should be printed on completion. Optional. */
  singleItemLabelTemplateId?: InputMaybe<Scalars['ID']['input']>;
};

/** Creates a new production order. - Request */
export type CreateProductionOrderCommandRequestInput = {
  /** The input for creating the production order, including the production item, bill of materials, lot configuration, and optional scheduling details. */
  input: CreateProductionOrderInput;
};

/** Creates a new production order. - Response */
export type CreateProductionOrderCommandResponse = {
  /** The ID of the newly created production order. */
  id: Scalars['ID']['output'];
};

/** Represents the input for creating a new production order, including references to the production item, the bill of materials as well as the lot configuration and scheduling details. */
export type CreateProductionOrderInput = {
  /** The ID of the bill of materials to be used for production. */
  billOfMaterialsId: Scalars['ID']['input'];
  /** Indicates whether it is allowed for this order to have a target total quantity below the lot size (true) or not (false). Defaults to false. */
  isTargetTotalQuantityBelowLotSizeAllowed?: InputMaybe<Scalars['Boolean']['input']>;
  /** The number of lots to be produced. */
  lotCount: Scalars['Int']['input'];
  /** The size of each lot to be produced. */
  lotSize: Scalars['Decimal']['input'];
  /** Additional note on the order that will be displayed during production. */
  notice?: InputMaybe<Scalars['String']['input']>;
  /** The ID of the production item for which the production order is to be created. */
  productionItemId: Scalars['ID']['input'];
  /** The project number associated with the production order. */
  projectNumber?: InputMaybe<Scalars['String']['input']>;
  /** The reference number associated with the production order. */
  referenceNumber?: InputMaybe<Scalars['String']['input']>;
  /** The planned completion time of the production order. */
  targetCompletionTimestamp?: InputMaybe<Scalars['DateTime']['input']>;
  /** The planned start time of the production order. */
  targetStartTimestamp?: InputMaybe<Scalars['DateTime']['input']>;
  /** The planned total quantity to be produced. */
  targetTotalQuantity: Scalars['Decimal']['input'];
};

/** Options for copying purchase prices. */
export type CreatePurchasePricesCopyOptionsInput = {
  /** Specifies whether to replace existing purchase prices. Only Replace is applicable for purchase prices. */
  copyAction: ItemSettingCopyAction;
  /** Indicates whether purchase prices should be copied. */
  isActive: Scalars['Boolean']['input'];
};

/** Options for duplicating purchase prices. */
export type CreatePurchasePricesDuplicationOptionsInput = {
  /** Indicates whether purchase prices should be duplicated. */
  isActive?: InputMaybe<Scalars['Boolean']['input']>;
};

/** Defines a sales channel-specific description of an item. This enables individual customization of item descriptions for specific sales channels or shops. */
export type CreateSalesChannelDescriptionInput = {
  /** Contains the sales channel-specific description data with all relevant texts and SEO information. */
  descriptionData: CreateDescriptionDataInput;
  /** ISO2 language code that determines the language for this sales channel-specific description. */
  languageIso: Scalars['String']['input'];
  /** Unique key of the sales channel or shop for which this description is intended. */
  salesChannelId: Scalars['ID']['input'];
};

export type CreateSalesChannelSurchargeInput = {
  /** Id of the saleschannel */
  salesChannelId: Scalars['ID']['input'];
  /** Contains the surcharges for that saleschannel and customergroup */
  surcharges: Array<CreateCustomerGroupSurchargeInput>;
};

/** Create a new sales invoice for a salesorder - Request */
export type CreateSalesInvoiceCommandRequestInput = {
  /** If true, the invoice will be created as a draft. An invoice draft has no invoice number yet and can be edited until finalized. */
  asDraft?: InputMaybe<Scalars['Boolean']['input']>;
  /** If true, only the delivered quantities of the sales order line items are added to the new invoice. */
  invoiceOnlyDeliveredQuantity?: InputMaybe<Scalars['Boolean']['input']>;
  /** The ID of the sales order to create the invoice for. */
  salesOrderId: Scalars['ID']['input'];
};

/** Create a new sales invoice for a salesorder - Response */
export type CreateSalesInvoiceCommandResponse = {
  /** The Id of the created sales invoice */
  salesInvoiceId: Scalars['ID']['output'];
};

/** Create a new sales invoice correction from an existing invoice - Request */
export type CreateSalesInvoiceCorrectionCommandRequestInput = {
  /** Indicates if the sales invoice correction should be created as draft. */
  asDraft?: InputMaybe<Scalars['Boolean']['input']>;
  /** If true, the web shop order will be canceled */
  cancelWebShopOrder?: InputMaybe<Scalars['Boolean']['input']>;
  /** If true, the workflows do not trigger automatic. */
  disableAutomaticWorkflows?: InputMaybe<Scalars['Boolean']['input']>;
  /** If true, the delivery quantities will be reduced. */
  reduceDeliveryQuantities?: InputMaybe<Scalars['Boolean']['input']>;
  /** If true, the sales order quantities will be reduced. */
  reduceSalesOrderQuantities?: InputMaybe<Scalars['Boolean']['input']>;
  /** The ID of the sales invoice to create the correction for. */
  salesInvoiceId: Scalars['ID']['input'];
  /** Indicates if only undelivered quantities should be used. */
  useUndeliveredQuantities?: InputMaybe<Scalars['Boolean']['input']>;
};

/** Create a new sales invoice correction from an existing invoice - Response */
export type CreateSalesInvoiceCorrectionCommandResponse = {
  /** The Id of the created sales invoice correction */
  salesInvoiceCorrectionId: Scalars['ID']['output'];
};

/** Creates a new sales order. - Request */
export type CreateSalesOrderCommandRequestInput = {
  /** SalesOrderBillingAddress */
  billingAddress: CreateCreateSalesOrderAddressInput;
  /** The SalesOrder CartonItemId */
  cartonItemId?: InputMaybe<Scalars['ID']['input']>;
  /** The SalesOrder CompanyId */
  companyId: Scalars['ID']['input'];
  /** The customer ID. */
  customerId: Scalars['ID']['input'];
  /** The SalesOrder CustomerSalesOrderNumber */
  customerSalesOrderNumber?: InputMaybe<Scalars['String']['input']>;
  /** DepartureCountry */
  departureCountry: CreateCreateSalesOrderDepartureCountryInput;
  /** Indicates whether automatic workflows should be disabled for this sales order. */
  disableAutomaticWorkflows?: InputMaybe<Scalars['Boolean']['input']>;
  /** ExternalDetails */
  externalDetails?: InputMaybe<CreateCreateSalesOrderExternalDetailsInput>;
  /** The SalesOrder ItemDescriptionType */
  itemDescriptionType?: InputMaybe<ItemDescriptionType>;
  /** The SalesOrder LanguageISO */
  languageIso: Scalars['String']['input'];
  /** List of SalesOrderLineItem */
  lineItems: Array<CreateCreateSalesOrderLineItemInput>;
  /** The SalesOrder OnHoldReasonId */
  onHoldReasonId?: InputMaybe<Scalars['ID']['input']>;
  /** PaymentDetails */
  paymentDetails: CreateCreateSalesOrderPaymentDetailsInput;
  /** SalesOrderPaymentInfo */
  paymentInfo?: InputMaybe<CreateCreateSalesOrderPaymentInfoInput>;
  /** The SalesOrder PaymentMethodId */
  paymentMethodId?: InputMaybe<Scalars['ID']['input']>;
  /** The SalesOrder ProcessColourId */
  processColourId?: InputMaybe<Scalars['ID']['input']>;
  /** The SalesOrder ProcessStatusId */
  processStatusId?: InputMaybe<Scalars['ID']['input']>;
  /** The SalesOrder ReadOnlyType */
  readOnlyType?: InputMaybe<ReadOnlyType>;
  /** The SalesOrder Date */
  salesOrderDate?: InputMaybe<Scalars['DateTime']['input']>;
  /** The SalesOrder SalesOrderNumber */
  salesOrderNumber?: InputMaybe<Scalars['String']['input']>;
  /** SalesOrderShipmentAddress */
  shipmentAddress?: InputMaybe<CreateCreateSalesOrderAddressInput>;
  /** ShippingDetails */
  shippingDetails?: InputMaybe<CreateCreateSalesOrderShippingDetailsInput>;
  /** The SalesOrder ShippingMethodId */
  shippingMethodId?: InputMaybe<Scalars['ID']['input']>;
  /** TaxDetails */
  taxDetails?: InputMaybe<CreateCreateSalesOrderTaxDetailsInput>;
  /** SalesOrderText */
  text?: InputMaybe<CreateCreateSalesOrderTextInput>;
  /** Indicates whether the billing address should be used as the shipment address. If no shipment address is provided and the flag ist not set, the billing address will also be used as shipment address. If the shipment address is provided, this flag will be ignored. */
  useBillingAddressAsShipmentAddress?: InputMaybe<Scalars['Boolean']['input']>;
  /** The SalesOrder VATId */
  vatId: Scalars['String']['input'];
};

/** Creates a new sales order. - Response */
export type CreateSalesOrderCommandResponse = {
  /** Unique ID of the newly created sales order. */
  salesOrderId: Scalars['ID']['output'];
};

/** Create a new sales order for a sales quotation - Request */
export type CreateSalesOrderFromSalesQuotationCommandRequestInput = {
  /** The ID of the sales quotation to create the order from. */
  salesQuotationId: Scalars['ID']['input'];
};

/** Create a new sales order for a sales quotation - Response */
export type CreateSalesOrderFromSalesQuotationCommandResponse = {
  /** The ID of the created sales order */
  salesOrderId: Scalars['ID']['output'];
};

/** Options for copying sales prices including shop-specific and customer group prices. */
export type CreateSalesPricesCopyOptionsInput = {
  /** Specifies whether to replace all existing sales prices or attach/add new price entries to existing ones. */
  copyAction: ItemSettingCopyAction;
  /** Indicates whether sales prices should be copied. */
  isActive: Scalars['Boolean']['input'];
};

/** Options for duplicating sales prices. */
export type CreateSalesPricesDuplicationOptionsInput = {
  /** Indicates whether sales prices should be duplicated. */
  isActive?: InputMaybe<Scalars['Boolean']['input']>;
};

/** Creates a new sales quotation. - Request */
export type CreateSalesQuotationCommandRequestInput = {
  /** SalesQuotationBillingAddress */
  billingAddress: CreateCreateSalesQuotationAddressInput;
  /** The SalesQuotation CartonItemId */
  cartonItemId?: InputMaybe<Scalars['ID']['input']>;
  /** The SalesQuotation CompanyId */
  companyId: Scalars['ID']['input'];
  /** The customer ID. */
  customerId: Scalars['ID']['input'];
  /** The SalesQuotation CustomerSalesQuotationNumber */
  customerSalesQuotationNumber?: InputMaybe<Scalars['String']['input']>;
  /** The VAT ID of the customer. */
  customerVatId?: InputMaybe<Scalars['String']['input']>;
  /** DepartureCountry */
  departureCountry: CreateCreateSalesQuotationDepartureCountryInput;
  /** Indicates whether automatic workflows should be disabled for this sales quotation. */
  disableAutomaticWorkflows?: InputMaybe<Scalars['Boolean']['input']>;
  /** ExternalDetails */
  externalDetails?: InputMaybe<CreateCreateSalesQuotationExternalDetailsInput>;
  /** The SalesQuotation ItemDescriptionType */
  itemDescriptionType?: InputMaybe<ItemDescriptionType>;
  /** The SalesQuotation LanguageISO */
  languageIso: Scalars['String']['input'];
  /** List of SalesQuotationLineItem */
  lineItems: Array<CreateCreateSalesQuotationLineItemInput>;
  /** The SalesQuotation OnHoldReasonId */
  onHoldReasonId?: InputMaybe<Scalars['ID']['input']>;
  /** PaymentDetails */
  paymentDetails: CreateCreateSalesQuotationPaymentDetailsInput;
  /** SalesQuotationPaymentInfo */
  paymentInfo?: InputMaybe<CreateCreateSalesQuotationPaymentInfoInput>;
  /** The SalesQuotation PaymentMethodId */
  paymentMethodId?: InputMaybe<Scalars['ID']['input']>;
  /** The SalesQuotation ProcessColourId */
  processColourId?: InputMaybe<Scalars['ID']['input']>;
  /** The SalesQuotation ProcessStatusId */
  processStatusId?: InputMaybe<Scalars['ID']['input']>;
  /** The SalesQuotation ReadOnlyType */
  readOnlyType?: InputMaybe<ReadOnlyType>;
  /** The SalesQuotation Date */
  salesQuotationDate?: InputMaybe<Scalars['DateTime']['input']>;
  /** The SalesQuotation SalesQuotationNumber */
  salesQuotationNumber?: InputMaybe<Scalars['String']['input']>;
  /** SalesQuotationShipmentAddress */
  shipmentAddress?: InputMaybe<CreateCreateSalesQuotationAddressInput>;
  /** ShippingDetails */
  shippingDetails?: InputMaybe<CreateCreateSalesQuotationShippingDetailsInput>;
  /** The SalesQuotation ShippingMethodId */
  shippingMethodId?: InputMaybe<Scalars['ID']['input']>;
  /** TaxDetails */
  taxDetails?: InputMaybe<CreateCreateSalesQuotationTaxDetailsInput>;
  /** SalesQuotationText */
  text?: InputMaybe<CreateCreateSalesQuotationTextInput>;
  /** Indicates whether the billing address should be used as the shipment address. If no shipment address is provided and the flag ist not set, the billing address will also be used as shipment address. If the shipment address is provided, this flag will be ignored. */
  useBillingAddressAsShipmentAddress?: InputMaybe<Scalars['Boolean']['input']>;
  /** The SalesQuotation VATId */
  vatId: Scalars['String']['input'];
};

/** Creates a new sales quotation. - Response */
export type CreateSalesQuotationCommandResponse = {
  /** Unique ID of the newly created sales quotation. */
  salesQuotationId: Scalars['ID']['output'];
};

/** Options for duplicating saleschannel settings. */
export type CreateSaleschannelDuplicationOptionsInput = {
  /** Indicates whether item highlight options should be considered during duplication. When true, special highlighting and promotional settings for sales channels will be duplicated. */
  considerHighlightOptions?: InputMaybe<Scalars['Boolean']['input']>;
  /** Indicates whether saleschannel settings should be duplicated. */
  isActive?: InputMaybe<Scalars['Boolean']['input']>;
};

export type CreateSaleschannelImagesInput = {
  /** List of images assigned to the saleschannel. */
  images?: InputMaybe<Array<InputMaybe<CreateItemImageInput>>>;
  /** Unique ID to identify a saleschannel. */
  saleschannelId: Scalars['ID']['input'];
};

/** Options for copying SCX (shopping.com XML) marketplace data. */
export type CreateScxCopyOptionsInput = {
  /** Specifies whether to replace existing SCX data or attach/add new SCX data to existing ones. */
  copyAction: ItemSettingCopyAction;
  /** Indicates whether SCX data should be copied. */
  isActive: Scalars['Boolean']['input'];
};

/** Options for duplicating SCX data. */
export type CreateScxDuplicationOptionsInput = {
  /** Indicates whether assigned categories should be considered during duplication. When true, category assignments for sales channels will be duplicated. */
  considerCategoryMappings?: InputMaybe<Scalars['Boolean']['input']>;
  /** Indicates whether all shops should be considered during duplication. When true, SCX data will be duplicated for all configured sales channels. */
  considerEveryShop?: InputMaybe<Scalars['Boolean']['input']>;
  /** Indicates whether custom field values should be considered during duplication. When true, sales channel-specific custom field values will be duplicated. */
  considerSalesChannelFieldValues?: InputMaybe<Scalars['Boolean']['input']>;
  /** Indicates whether SCX data should be duplicated. */
  isActive?: InputMaybe<Scalars['Boolean']['input']>;
  /** List of sales channel keys for which the SCX data should be duplicated. Only data for the specified sales channels will be copied to the new item. */
  shopsToConsider?: InputMaybe<Array<InputMaybe<Scalars['ID']['input']>>>;
};

/** Indicates how a product’s shelf life end date is calculated after completing a lot. */
export type CreateShelfLifeEndDateGenerationMode =
  /** The product’s shelf life end date is based on the earliest shelf life end date of the components used. */
  | 'EARLIEST'
  /** The product’s shelf life end date is based on the latest shelf life end date of the components used. */
  | 'LATEST'
  /** The product’s shelf life end date is based on the production date plus a separately configurable time span. */
  | 'PRODUCTION_DATE';

/** Creates a new shipping box within a warehouse. - Request */
export type CreateShippingBoxCommandRequestInput = {
  /** Optional list of free-form attributes. */
  attributes: Array<Scalars['String']['input']>;
  /** Bin location to assign the box to. */
  binLocationId: Scalars['ID']['input'];
  /** Display name for the box (must be unique within warehouse). */
  displayId: Scalars['String']['input'];
  /** Box type (immutable after creation). */
  typeId: Scalars['ID']['input'];
  /** Warehouse to create the box in. */
  warehouseId: Scalars['ID']['input'];
};

/** Creates a new shipping box within a warehouse. - Response */
export type CreateShippingBoxCommandResponse = {
  /** The ID of the newly created shipping box. */
  shippingBoxId: Scalars['ID']['output'];
};

/** Creates a new shipping class - Request */
export type CreateShippingClassCommandRequestInput = {
  /** The name of the shipping class. */
  name: Scalars['String']['input'];
};

/** Creates a new shipping class - Response */
export type CreateShippingClassCommandResponse = {
  /** Id of the new ShippingClass */
  id: Scalars['ID']['output'];
};

/** Options for copying special prices (Sonderpreise) including time-based promotional prices. */
export type CreateSpecialPricesCopyOptionsInput = {
  /** Specifies whether to replace all existing special prices or attach/add new special price entries to existing ones. */
  copyAction: ItemSettingCopyAction;
  /** Indicates whether special prices should be copied. */
  isActive: Scalars['Boolean']['input'];
};

/** Options for duplicating special prices. */
export type CreateSpecialPricesDuplicationOptionsInput = {
  /** Indicates whether special prices should be duplicated. */
  isActive?: InputMaybe<Scalars['Boolean']['input']>;
};

export type CreateSupplierPriceInput = {
  /** Quantity from which the price applies. This value is not editable. To change it, a new scale must be created. */
  fromQuantity: Scalars['Decimal']['input'];
  /** Net price for this scale. */
  netPrice?: InputMaybe<Scalars['Decimal']['input']>;
  /** The percentage discount applied in this scale. */
  percentageDiscount?: InputMaybe<Scalars['Decimal']['input']>;
  /** Indicates whether the scale uses a percentage discount of the NetPurchasePrice. */
  usePercentageDiscount: Scalars['Boolean']['input'];
};

/** Options for copying supplier data. */
export type CreateSuppliersCopyOptionsInput = {
  /** Specifies whether to replace all existing suppliers or attach/add new suppliers to the existing supplier list. */
  copyAction: ItemSettingCopyAction;
  /** Indicates whether supplier data should be copied. */
  isActive: Scalars['Boolean']['input'];
  /** Indicates whether the supplier-specific item name should be copied. When true, the item name used by the supplier will be copied to the target items. */
  keepItemName: Scalars['Boolean']['input'];
  /** Indicates whether the supplier-specific item SKU (article number) should be copied. When true, the SKU used by the supplier will be copied to the target items. */
  keepItemNumber: Scalars['Boolean']['input'];
};

/** Options for duplicating supplier data. */
export type CreateSuppliersDuplicationOptionsInput = {
  /** Indicates whether supplier data should be duplicated. */
  isActive?: InputMaybe<Scalars['Boolean']['input']>;
  /** Indicates whether the supplier-specific item name should be kept during duplication. When true, the item name used by the supplier will be duplicated. */
  keepItemName?: InputMaybe<Scalars['Boolean']['input']>;
  /** Indicates whether the supplier-specific item SKU (article number) should be kept during duplication. When true, the SKU used by the supplier will be duplicated. */
  keepItemNumber?: InputMaybe<Scalars['Boolean']['input']>;
};

/** Creates a new tax class in the system - Request */
export type CreateTaxClassCommandRequestInput = {
  /** Whether this tax class is the standard tax class. Setting this to true will set all other tax classes to non-standard. */
  isStandard: Scalars['Boolean']['input'];
  /** The name of the new tax class */
  name: Scalars['String']['input'];
  /** The type of the tax class */
  taxType: TaxType;
};

/** Creates a new tax code in the system - Request */
export type CreateTaxCodeCommandRequestInput = {
  /** The cash discount account of the new tax code */
  cashDiscountAccount: Scalars['String']['input'];
  /** The general ledger account of the new tax code */
  generalLedgerAccount: Scalars['String']['input'];
  /** Whether this tax code is automatic */
  isAutomatic: Scalars['Boolean']['input'];
  /** The name of the new tax code */
  name: Scalars['String']['input'];
  /** The number of the new tax code. If not provided, a number will be auto-assigned. */
  number?: InputMaybe<Scalars['Int']['input']>;
};

/** Options for copying upload files. */
export type CreateUploadFilesCopyOptionsInput = {
  /** Specifies whether to replace all existing upload files or attach/add new upload files to existing ones. */
  copyAction: ItemSettingCopyAction;
  /** Indicates whether upload files should be copied. */
  isActive: Scalars['Boolean']['input'];
};

/** Options for duplicating upload files. */
export type CreateUploadFilesDuplicationOptionsInput = {
  /** Indicates whether upload files should be duplicated. */
  isActive?: InputMaybe<Scalars['Boolean']['input']>;
};

export type CreateVariationInput = {
  /** Descriptions of this Variation in multiple Languages */
  descriptions: Array<CreateDescriptionInput>;
  /** Position of this Variation in the List */
  position?: InputMaybe<Scalars['Int']['input']>;
  /** Values for this Variation */
  values?: InputMaybe<Array<InputMaybe<CreateVariationValueInput>>>;
  /** Id of the Variation */
  variationId?: InputMaybe<Scalars['ID']['input']>;
  /** Type of the Variation */
  variationType: VariationType;
};

export type CreateVariationValueInput = {
  /** Descriptions of this VariationValue in multiple Languages */
  descriptions: Array<CreateDescriptionInput>;
  /** GTIN for this variationvalue */
  gtin?: InputMaybe<Scalars['String']['input']>;
  /** Image for this variation value. This image will be used as the main image for the variation combination if this variation value is part of it and the variation combination doesn't have its own image. */
  image?: InputMaybe<Scalars['ID']['input']>;
  /** Itemnumber for this variationvalue */
  itemNumber?: InputMaybe<Scalars['String']['input']>;
  /** Position of this VariationValue in the List */
  position?: InputMaybe<Scalars['Int']['input']>;
  /** Surcharges of this VariationValue */
  surcharges?: InputMaybe<CreateVariationValueSurchargesInput>;
  /** Id of the VariationValue */
  variationValueId?: InputMaybe<Scalars['ID']['input']>;
  /** Offset for the weight of this variationvalue */
  weightOffset?: InputMaybe<Scalars['Decimal']['input']>;
};

export type CreateVariationValueSurchargesInput = {
  /** Default Surcharges for specific customergroups in general, independent of saleschannel */
  customerGroupSurcharges?: InputMaybe<Array<InputMaybe<CreateCustomerGroupSurchargeInput>>>;
  /** Default Surcharge if there is none specified for a specific saleschannel + customergroup */
  defaultSurchargeNet?: InputMaybe<Scalars['Decimal']['input']>;
  /** Surcharge for specific saleschannels + customergroups */
  salesChannelSurcharges?: InputMaybe<Array<InputMaybe<CreateSalesChannelSurchargeInput>>>;
};

/** Options for copying item variations. */
export type CreateVariationsCopyOptionsInput = {
  /** Specifies whether to replace all existing variations or attach/add new variations to existing ones. */
  copyAction: ItemSettingCopyAction;
  /** Indicates whether variations should be copied. */
  isActive: Scalars['Boolean']['input'];
};

/** Options for duplicating variations. */
export type CreateVariationsDuplicationOptionsInput = {
  /** Indicates whether variations should be duplicated. */
  isActive?: InputMaybe<Scalars['Boolean']['input']>;
};

/** Creates a new warehouse zone. - Request */
export type CreateWarehouseZoneCommandRequestInput = {
  /** Zone short code (must be unique within the warehouse). */
  code: Scalars['String']['input'];
  /** Optional zone description. */
  description?: InputMaybe<Scalars['String']['input']>;
  /** Warehouse to create the zone in. */
  warehouseId: Scalars['ID']['input'];
  /** Zone type (0=Standard, 1=Picking, 2=Replenishment, 3=Reserve). */
  zoneType: Scalars['Int']['input'];
};

/** Creates a new warehouse zone. - Response */
export type CreateWarehouseZoneCommandResponse = {
  /** The ID of the newly created warehouse zone. */
  zoneId: Scalars['ID']['output'];
};

/** Creates a new workbench resource - Request */
export type CreateWorkbenchResourceCommandRequestInput = {
  /** Specifies whether the dialog for displaying and/or capturing process parameter values in the context of production should be displayed automatically when process parameter values can/must be displayed or captured. */
  autoShowProcessParameterValuesInProduction: Scalars['Boolean']['input'];
  /** This workbench resource's description. */
  description: Scalars['String']['input'];
  /** Specifies whether and to what extent the use of expired components is permitted. */
  expiredComponentsUsage: ExpiredComponentsUsage;
  /** The name of the host assigned to this workbench resource. */
  hostName: Scalars['String']['input'];
  /** This workbench resource's name. */
  name: Scalars['String']['input'];
  /** This workbench resource's unique number. */
  number: Scalars['String']['input'];
  /** Specifies wthether and how available stock should be reserved when creating a replenishment order. */
  replenishmentCreationStockReservationMode: ReplenishmentCreationAvailableStockReservationMode;
  /** The reservation mode of this workbench resource. */
  reservationMode: ReservationMode;
  /** The ID of the warehouse assigned to this workbench resource. */
  warehouseId: Scalars['ID']['input'];
  /** The ID of the resource type assigned to this workbench resource. */
  workbenchResourceTypeId: Scalars['ID']['input'];
};

/** Creates a new workbench resource - Response */
export type CreateWorkbenchResourceCommandResponse = {
  /** The new workbench resource's ID. */
  id: Scalars['ID']['output'];
};

/** Creates a new workbench resource type - Request */
export type CreateWorkbenchResourceTypeCommandRequestInput = {
  /** The workbench resource type's name. */
  name: Scalars['String']['input'];
};

/** Creates a new workbench resource type - Response */
export type CreateWorkbenchResourceTypeCommandResponse = {
  /** The new workbench resource type's ID */
  id: Scalars['ID']['output'];
};

/** Represents a single cross-selling item. */
export type CrossSellItem = {
  /** Id of the item */
  id: Scalars['ID']['output'];
  /** Sku of the item */
  sku?: Maybe<Scalars['String']['output']>;
};

/** Single row of the currencies overview table */
export type Currency = {
  /** Currency factor */
  factor: Scalars['Decimal']['output'];
  /** Currency id */
  id: Scalars['ID']['output'];
  /** Is default currency */
  isDefault: Scalars['Boolean']['output'];
  /** ISO code of the currency */
  iso: Scalars['String']['output'];
  /** Name of the currency */
  name?: Maybe<Scalars['String']['output']>;
  /** Date and time of the last update */
  updated?: Maybe<Scalars['DateTime']['output']>;
};

/** Single row of the currencies overview table */
export type CurrencyFilterInput = {
  and?: InputMaybe<Array<CurrencyFilterInput>>;
  /** Currency factor */
  factor?: InputMaybe<ComparableDecimalOperationFilterInput>;
  /** Currency id */
  id?: InputMaybe<ComparableWaehrungKeyOperationFilterInput>;
  /** Is default currency */
  isDefault?: InputMaybe<ComparableBooleanOperationFilterInput>;
  /** ISO code of the currency */
  iso?: InputMaybe<StringOperationFilterInput>;
  /** Name of the currency */
  name?: InputMaybe<StringOperationFilterInput>;
  or?: InputMaybe<Array<CurrencyFilterInput>>;
  /** Date and time of the last update */
  updated?: InputMaybe<ComparableNullableOfDateTimeOffsetOperationFilterInput>;
};

/** Single row of the currencies overview table */
export type CurrencySortInput = {
  /** Currency factor */
  factor?: InputMaybe<SortEnumType>;
  /** Currency id */
  id?: InputMaybe<WaehrungKeySortInput>;
  /** Is default currency */
  isDefault?: InputMaybe<SortEnumType>;
  /** ISO code of the currency */
  iso?: InputMaybe<SortEnumType>;
  /** Name of the currency */
  name?: InputMaybe<SortEnumType>;
  /** Date and time of the last update */
  updated?: InputMaybe<SortEnumType>;
};

/** Metadata definition of custom fields (Eigene Felder) */
export type CustomFieldListItem = {
  /** Unique identifier of the custom field. */
  customFieldKey: Scalars['ID']['output'];
  /** Data type of the custom field. Possible values: Kein = No specific type, Ganzzahl = Integer number, FliesskommaZahl = Floating point number, Text = Free text, Checkbox = Boolean checkbox, Liste = Selection list, Url = Website URL, EMail = Email address, TelNr = Phone number, LandIso = Country ISO code, Preis = Price/Currency, Datum = Date, KurzText = Short text */
  customFieldType: CustomFieldType;
  /** The underlying .NET data type of the CustomFieldType: 'int' for Ganzzahl and Checkbox, 'string' for Text, KurzText, Url, EMail, TelNr, LandIso, Liste, and Kein, 'decimal' for FliesskommaZahl and Preis, 'DateTime' for Datum */
  dataType: Scalars['String']['output'];
  /** Description of the custom field. */
  description?: Maybe<Scalars['String']['output']>;
  /** Group name where the custom field belongs to. */
  group?: Maybe<Scalars['String']['output']>;
  /** Indicates whether the field is hidden in UI. */
  isInvisible: Scalars['Boolean']['output'];
  /** Indicates whether the field value is readonly. */
  isReadonly: Scalars['Boolean']['output'];
  /** Indicates whether the field is mandatory. */
  isRequired: Scalars['Boolean']['output'];
  /** Name of the custom field in the specified language. */
  name: Scalars['String']['output'];
  /** Entity type the custom field belongs to (e.g., Artikel, Kategorie, Kunde). */
  referenceType: CustomFieldReferenceType;
  /** Sort order within the group. */
  sort: Scalars['Int']['output'];
};

/** Metadata definition of custom fields (Eigene Felder) */
export type CustomFieldListItemFilterInput = {
  and?: InputMaybe<Array<CustomFieldListItemFilterInput>>;
  /** Unique identifier of the custom field. */
  customFieldKey?: InputMaybe<ComparableEigenesFeldKeyOperationFilterInput>;
  /** Data type of the custom field. Possible values: Kein = No specific type, Ganzzahl = Integer number, FliesskommaZahl = Floating point number, Text = Free text, Checkbox = Boolean checkbox, Liste = Selection list, Url = Website URL, EMail = Email address, TelNr = Phone number, LandIso = Country ISO code, Preis = Price/Currency, Datum = Date, KurzText = Short text */
  customFieldType?: InputMaybe<ComparableCustomFieldTypeOperationFilterInput>;
  /** The underlying .NET data type of the CustomFieldType: 'int' for Ganzzahl and Checkbox, 'string' for Text, KurzText, Url, EMail, TelNr, LandIso, Liste, and Kein, 'decimal' for FliesskommaZahl and Preis, 'DateTime' for Datum */
  dataType?: InputMaybe<StringOperationFilterInput>;
  /** Group name where the custom field belongs to. */
  group?: InputMaybe<StringOperationFilterInput>;
  /** Indicates whether the field is hidden in UI. */
  isInvisible?: InputMaybe<ComparableBooleanOperationFilterInput>;
  /** Indicates whether the field value is readonly. */
  isReadonly?: InputMaybe<ComparableBooleanOperationFilterInput>;
  /** Indicates whether the field is mandatory. */
  isRequired?: InputMaybe<ComparableBooleanOperationFilterInput>;
  /** Name of the custom field in the specified language. */
  name?: InputMaybe<StringOperationFilterInput>;
  or?: InputMaybe<Array<CustomFieldListItemFilterInput>>;
  /** Entity type the custom field belongs to (e.g., Artikel, Kategorie, Kunde). */
  referenceType?: InputMaybe<ComparableCustomFieldReferenceTypeOperationFilterInput>;
};

/** Metadata definition of custom fields (Eigene Felder) */
export type CustomFieldListItemSortInput = {
  /** Unique identifier of the custom field. */
  customFieldKey?: InputMaybe<EigenesFeldKeySortInput>;
  /** Data type of the custom field. Possible values: Kein = No specific type, Ganzzahl = Integer number, FliesskommaZahl = Floating point number, Text = Free text, Checkbox = Boolean checkbox, Liste = Selection list, Url = Website URL, EMail = Email address, TelNr = Phone number, LandIso = Country ISO code, Preis = Price/Currency, Datum = Date, KurzText = Short text */
  customFieldType?: InputMaybe<SortEnumType>;
  /** The underlying .NET data type of the CustomFieldType: 'int' for Ganzzahl and Checkbox, 'string' for Text, KurzText, Url, EMail, TelNr, LandIso, Liste, and Kein, 'decimal' for FliesskommaZahl and Preis, 'DateTime' for Datum */
  dataType?: InputMaybe<SortEnumType>;
  /** Group name where the custom field belongs to. */
  group?: InputMaybe<SortEnumType>;
  /** Name of the custom field in the specified language. */
  name?: InputMaybe<SortEnumType>;
  /** Sort order within the group. */
  sort?: InputMaybe<SortEnumType>;
};

export type CustomFieldReferenceType =
  /** Category (Kategorie) */
  | 'CATEGORY'
  /** Company (Firma) */
  | 'COMPANY'
  /** Customer (Kunde) */
  | 'CUSTOMER'
  /** Item/Product (Artikel) */
  | 'ITEM'
  /** Operations */
  | 'OPERATIONS'
  /** Production Order */
  | 'PRODUCTION_ORDER'
  /** Sales Order (Auftrag) */
  | 'SALES_ORDER';

export type CustomFieldType =
  /** Boolean checkbox */
  | 'CHECKBOX'
  /** Country ISO code (LandIso) */
  | 'COUNTRY_ISO'
  /** Date (Datum) */
  | 'DATE'
  /** Email address */
  | 'E_MAIL'
  /** Floating point number (FliesskommaZahl) */
  | 'FLOATING_POINT_NUMBER'
  /** Free text */
  | 'FREE_TEXT'
  /** Integer number (Ganzzahl) */
  | 'INTEGER'
  /** Selection list */
  | 'LIST'
  /** No specific type (Kein) */
  | 'NONE'
  /** Phone number (TelNr) */
  | 'PHONE_NUMBER'
  /** Price/Currency (Preis) */
  | 'PRICE'
  /** Short text (KurzText) */
  | 'SHORT_TEXT'
  /** Website URL */
  | 'URL';

/** A single customer by its id */
export type Customer = {
  /** Date when the customer was created */
  createdDate: Scalars['DateTime']['output'];
  /** List of addresses of the customer */
  customerAddresses: Array<CustomerAddress>;
  /** The customer group of the customer */
  customerGroup: CustomerGroup;
  /** Id of the customer group */
  customerGroupId: Scalars['ID']['output'];
  /** Customer id */
  customerId: Scalars['ID']['output'];
  /** Customer number */
  customerNumber: Scalars['String']['output'];
  /** The language iso code of the customer */
  languageIso: Scalars['String']['output'];
};

export type CustomerAddress = {
  /** Additional address information. */
  additionalAddressLine: Scalars['String']['output'];
  /** Additional company information line. */
  additionalCompanyLine: Scalars['String']['output'];
  /** Type of the address (shipment, billing, etc.). */
  addressType: CustomerAddressType;
  /** City name of the customer. */
  city: Scalars['String']['output'];
  /** Company name of the customer */
  companyName: Scalars['String']['output'];
  /** ISO code of the country */
  countryIso: Scalars['String']['output'];
  /** Unique ID of the address. */
  customerAddressId: Scalars['ID']['output'];
  /** Unique ID of the customer. */
  customerId: Scalars['ID']['output'];
  /** The customers email address. */
  emailAddress: Scalars['String']['output'];
  /** The customers fax number. */
  faxNumber: Scalars['String']['output'];
  /** First name of the customer */
  firstName: Scalars['String']['output'];
  /** Indicates whether this is the default address of the customer. */
  isDefault: Scalars['Boolean']['output'];
  /** Last name of the customer */
  lastName: Scalars['String']['output'];
  /** The customers mobile phone number. */
  mobilePhoneNumber: Scalars['String']['output'];
  /** The customers phone number. */
  phoneNumber: Scalars['String']['output'];
  /** Postal code of the customer. */
  postalCode: Scalars['String']['output'];
  /** Salutation of the customer (e.g. Mr., Mrs., etc.) */
  salutation: Scalars['String']['output'];
  /** Name of the state. */
  state: Scalars['String']['output'];
  /** Name of the street (including number). */
  street: Scalars['String']['output'];
  /** Title of the customer (e.g. Dr., Prof., etc.) */
  title: Scalars['String']['output'];
  /** The customers VAT identification number. */
  vatId: Scalars['String']['output'];
};

/** The type of customer address. */
export type CustomerAddressType =
  /** Address used for invoicing and payment documents. */
  | 'BILLING_ADDRESS'
  /** Address without direct relation to delivery or billing. */
  | 'OTHER'
  /** Address to which the goods are sent. */
  | 'SHIPMENT_ADDRESS';

export type CustomerCategory = {
  /** Unique internal ID of the customer category. */
  id: Scalars['ID']['output'];
  /** The name of the customer category. */
  name: Scalars['String']['output'];
};

/** Model Class: CustomerCategory */
export type CustomerCategoryFilterInput = {
  and?: InputMaybe<Array<CustomerCategoryFilterInput>>;
  /** Unique internal ID of the customer category. */
  id?: InputMaybe<ComparableKundenKategorieKeyOperationFilterInput>;
  /** The name of the customer category. */
  name?: InputMaybe<StringOperationFilterInput>;
  or?: InputMaybe<Array<CustomerCategoryFilterInput>>;
};

/** Model Class: CustomerCategory */
export type CustomerCategorySortInput = {
  /** Unique internal ID of the customer category. */
  id?: InputMaybe<KundenKategorieKeySortInput>;
  /** The name of the customer category. */
  name?: InputMaybe<SortEnumType>;
};

export type CustomerGroup = {
  /** The discounted percentage for the customer group. */
  discount: Scalars['Decimal']['output'];
  /** Unique internal ID of the customer group. */
  id: Scalars['ID']['output'];
  /** Indicates if the customer group is the default group. Only one group can be selected as the default group. */
  isDefault: Scalars['Boolean']['output'];
  /** Indicates if the customer group sees the net price in the online shop. */
  isNetPrice: Scalars['Boolean']['output'];
  /** The name of the customer group. */
  name: Scalars['String']['output'];
};

/** Model Class: CustomerGroup */
export type CustomerGroupFilterInput = {
  and?: InputMaybe<Array<CustomerGroupFilterInput>>;
  /** The discounted percentage for the customer group. */
  discount?: InputMaybe<ComparableDecimalOperationFilterInput>;
  /** Unique internal ID of the customer group. */
  id?: InputMaybe<ComparableKundenGruppeKeyOperationFilterInput>;
  /** Indicates if the customer group is the default group. Only one group can be selected as the default group. */
  isDefault?: InputMaybe<ComparableBooleanOperationFilterInput>;
  /** Indicates if the customer group sees the net price in the online shop. */
  isNetPrice?: InputMaybe<ComparableBooleanOperationFilterInput>;
  /** The name of the customer group. */
  name?: InputMaybe<StringOperationFilterInput>;
  or?: InputMaybe<Array<CustomerGroupFilterInput>>;
};

/** Model Class: CustomerGroup */
export type CustomerGroupSortInput = {
  /** The discounted percentage for the customer group. */
  discount?: InputMaybe<SortEnumType>;
  /** Unique internal ID of the customer group. */
  id?: InputMaybe<KundenGruppeKeySortInput>;
  /** Indicates if the customer group is the default group. Only one group can be selected as the default group. */
  isDefault?: InputMaybe<SortEnumType>;
  /** Indicates if the customer group sees the net price in the online shop. */
  isNetPrice?: InputMaybe<SortEnumType>;
  /** The name of the customer group. */
  name?: InputMaybe<SortEnumType>;
};

export type CustomerGroupSurcharge = {
  /** Id of the customergroup */
  customerGroupId: Scalars['ID']['output'];
  /** Defines if the surcharges will be synchronized to online saleschannels. Does not apply for the default customer group surcharges, which are always synchronized when not overriden. */
  isActive: Scalars['Boolean']['output'];
  /** Surcharge for that customergroup */
  surcharge: Scalars['Decimal']['output'];
};

/** Single row of the customers overview table */
export type CustomerListItem = {
  /** Accounts receivable number for accounting. */
  accountsReceivableNumber?: Maybe<Scalars['Int']['output']>;
  /** Additional address information. */
  additionalAddressLine?: Maybe<Scalars['String']['output']>;
  /** Company extension. */
  additionalCompanyLine?: Maybe<Scalars['String']['output']>;
  /** Customer's date of birth. */
  birthday?: Maybe<Scalars['String']['output']>;
  /** City. */
  city?: Maybe<Scalars['String']['output']>;
  /** Commercial register number. */
  commercialRegisterNumber?: Maybe<Scalars['String']['output']>;
  /** Company name (if applicable). */
  companyName?: Maybe<Scalars['String']['output']>;
  /** ISO-Code of the country. */
  countryIso?: Maybe<Scalars['String']['output']>;
  /** Country name. */
  countryName?: Maybe<Scalars['String']['output']>;
  /** Date the customer record was created. */
  createdDate?: Maybe<Scalars['DateTime']['output']>;
  /** Key/ID of the customer category. */
  customerCategoryId?: Maybe<Scalars['ID']['output']>;
  /** Name of the customer category. */
  customerCategoryName?: Maybe<Scalars['String']['output']>;
  /** Key/ID of the customer group. */
  customerGroupId?: Maybe<Scalars['ID']['output']>;
  /** Name of the customer group. */
  customerGroupName?: Maybe<Scalars['String']['output']>;
  /** Customer number */
  customerNumber?: Maybe<Scalars['String']['output']>;
  /** Customer-specific discount rate. */
  discountRate?: Maybe<Scalars['Decimal']['output']>;
  /** Customer's eBay user name. */
  ebayName?: Maybe<Scalars['String']['output']>;
  /** Email address. */
  emailAddress?: Maybe<Scalars['String']['output']>;
  /** Fax number. */
  faxNumber?: Maybe<Scalars['String']['output']>;
  /** First name of the customer */
  firstName?: Maybe<Scalars['String']['output']>;
  /** Subscription status for the newsletter. */
  hasNewsletter: Scalars['Boolean']['output'];
  /** Customer's homepage URL. */
  homepage?: Maybe<Scalars['String']['output']>;
  /** Customer id */
  id: Scalars['ID']['output'];
  /** Source or origin of the customer. */
  initialContact?: Maybe<Scalars['String']['output']>;
  /** Flag indicating if the customer is a cash register/POS customer. */
  isCashRegisterBased: Scalars['Boolean']['output'];
  /** Flag indicating participation in JTL Fulfillment. */
  isJtlFulfillment: Scalars['Boolean']['output'];
  /** Account lock status. */
  isLocked: Scalars['Boolean']['output'];
  /** Comma-separated list of all assigned customer labels. */
  labels?: Maybe<Scalars['String']['output']>;
  /** The language iso code of the customer */
  languageIso?: Maybe<Scalars['String']['output']>;
  /** Last name of the customer */
  lastName?: Maybe<Scalars['String']['output']>;
  /** Mobile phone number. */
  mobilePhoneNumber?: Maybe<Scalars['String']['output']>;
  /** Number of days for payment terms. */
  paymentDueDateInDays?: Maybe<Scalars['Int']['output']>;
  /** Phone number. */
  phoneNumber?: Maybe<Scalars['String']['output']>;
  /** Customer's PostID (specific delivery identifier). */
  postId?: Maybe<Scalars['String']['output']>;
  /** Postal code. */
  postalCode?: Maybe<Scalars['String']['output']>;
  /** Formal salutation (e.g., Mr., Ms.). */
  salutation?: Maybe<Scalars['String']['output']>;
  /** Federal state or province. */
  state?: Maybe<Scalars['String']['output']>;
  /** Street and house number. */
  street?: Maybe<Scalars['String']['output']>;
  /** Academic or professional title. */
  title?: Maybe<Scalars['String']['output']>;
  /** VAT identification number. */
  vatId?: Maybe<Scalars['String']['output']>;
};

/** Single row of the customers overview table */
export type CustomerListItemFilterInput = {
  /** Accounts receivable number for accounting. */
  accountsReceivableNumber?: InputMaybe<ComparableNullableOfInt32OperationFilterInput>;
  /** Additional address information. */
  additionalAddressLine?: InputMaybe<StringOperationFilterInput>;
  /** Company extension. */
  additionalCompanyLine?: InputMaybe<StringOperationFilterInput>;
  and?: InputMaybe<Array<CustomerListItemFilterInput>>;
  /** Customer's date of birth. */
  birthday?: InputMaybe<StringOperationFilterInput>;
  /** City. */
  city?: InputMaybe<StringOperationFilterInput>;
  /** Commercial register number. */
  commercialRegisterNumber?: InputMaybe<StringOperationFilterInput>;
  /** Company name (if applicable). */
  companyName?: InputMaybe<StringOperationFilterInput>;
  /** ISO-Code of the country. */
  countryIso?: InputMaybe<StringOperationFilterInput>;
  /** Country name. */
  countryName?: InputMaybe<StringOperationFilterInput>;
  /** Date the customer record was created. */
  createdDate?: InputMaybe<ComparableNullableOfDateTimeOffsetOperationFilterInput>;
  /** Key/ID of the customer category. */
  customerCategoryId?: InputMaybe<ComparableKundenKategorieKeyOperationFilterInput>;
  /** Name of the customer category. */
  customerCategoryName?: InputMaybe<StringOperationFilterInput>;
  /** Key/ID of the customer group. */
  customerGroupId?: InputMaybe<ComparableKundenGruppeKeyOperationFilterInput>;
  /** Name of the customer group. */
  customerGroupName?: InputMaybe<StringOperationFilterInput>;
  /** Customer number */
  customerNumber?: InputMaybe<StringOperationFilterInput>;
  /** Customer-specific discount rate. */
  discountRate?: InputMaybe<ComparableNullableOfDecimalOperationFilterInput>;
  /** Customer's eBay user name. */
  ebayName?: InputMaybe<StringOperationFilterInput>;
  /** Email address. */
  emailAddress?: InputMaybe<StringOperationFilterInput>;
  /** Fax number. */
  faxNumber?: InputMaybe<StringOperationFilterInput>;
  /** First name of the customer */
  firstName?: InputMaybe<StringOperationFilterInput>;
  /** Subscription status for the newsletter. */
  hasNewsletter?: InputMaybe<ComparableBooleanOperationFilterInput>;
  /** Customer's homepage URL. */
  homepage?: InputMaybe<StringOperationFilterInput>;
  /** Customer id */
  id?: InputMaybe<ComparableKundeKeyOperationFilterInput>;
  /** Source or origin of the customer. */
  initialContact?: InputMaybe<StringOperationFilterInput>;
  /** Flag indicating if the customer is a cash register/POS customer. */
  isCashRegisterBased?: InputMaybe<ComparableBooleanOperationFilterInput>;
  /** Flag indicating participation in JTL Fulfillment. */
  isJtlFulfillment?: InputMaybe<ComparableBooleanOperationFilterInput>;
  /** Account lock status. */
  isLocked?: InputMaybe<ComparableBooleanOperationFilterInput>;
  /** Comma-separated list of all assigned customer labels. */
  labels?: InputMaybe<StringOperationFilterInput>;
  /** The language iso code of the customer */
  languageIso?: InputMaybe<StringOperationFilterInput>;
  /** Last name of the customer */
  lastName?: InputMaybe<StringOperationFilterInput>;
  /** Mobile phone number. */
  mobilePhoneNumber?: InputMaybe<StringOperationFilterInput>;
  or?: InputMaybe<Array<CustomerListItemFilterInput>>;
  /** Number of days for payment terms. */
  paymentDueDateInDays?: InputMaybe<ComparableNullableOfInt32OperationFilterInput>;
  /** Phone number. */
  phoneNumber?: InputMaybe<StringOperationFilterInput>;
  /** Customer's PostID (specific delivery identifier). */
  postId?: InputMaybe<StringOperationFilterInput>;
  /** Postal code. */
  postalCode?: InputMaybe<StringOperationFilterInput>;
  /** Formal salutation (e.g., Mr., Ms.). */
  salutation?: InputMaybe<StringOperationFilterInput>;
  /** Federal state or province. */
  state?: InputMaybe<StringOperationFilterInput>;
  /** Street and house number. */
  street?: InputMaybe<StringOperationFilterInput>;
  /** Academic or professional title. */
  title?: InputMaybe<StringOperationFilterInput>;
  /** VAT identification number. */
  vatId?: InputMaybe<StringOperationFilterInput>;
};

/** Single row of the customers overview table */
export type CustomerListItemSortInput = {
  /** Accounts receivable number for accounting. */
  accountsReceivableNumber?: InputMaybe<SortEnumType>;
  /** Additional address information. */
  additionalAddressLine?: InputMaybe<SortEnumType>;
  /** Company extension. */
  additionalCompanyLine?: InputMaybe<SortEnumType>;
  /** Customer's date of birth. */
  birthday?: InputMaybe<SortEnumType>;
  /** City. */
  city?: InputMaybe<SortEnumType>;
  /** Commercial register number. */
  commercialRegisterNumber?: InputMaybe<SortEnumType>;
  /** Company name (if applicable). */
  companyName?: InputMaybe<SortEnumType>;
  /** ISO-Code of the country. */
  countryIso?: InputMaybe<SortEnumType>;
  /** Country name. */
  countryName?: InputMaybe<SortEnumType>;
  /** Date the customer record was created. */
  createdDate?: InputMaybe<SortEnumType>;
  /** Key/ID of the customer category. */
  customerCategoryId?: InputMaybe<KundenKategorieKeySortInput>;
  /** Name of the customer category. */
  customerCategoryName?: InputMaybe<SortEnumType>;
  /** Key/ID of the customer group. */
  customerGroupId?: InputMaybe<KundenGruppeKeySortInput>;
  /** Name of the customer group. */
  customerGroupName?: InputMaybe<SortEnumType>;
  /** Customer number */
  customerNumber?: InputMaybe<SortEnumType>;
  /** Customer-specific discount rate. */
  discountRate?: InputMaybe<SortEnumType>;
  /** Customer's eBay user name. */
  ebayName?: InputMaybe<SortEnumType>;
  /** Email address. */
  emailAddress?: InputMaybe<SortEnumType>;
  /** Fax number. */
  faxNumber?: InputMaybe<SortEnumType>;
  /** First name of the customer */
  firstName?: InputMaybe<SortEnumType>;
  /** Subscription status for the newsletter. */
  hasNewsletter?: InputMaybe<SortEnumType>;
  /** Customer's homepage URL. */
  homepage?: InputMaybe<SortEnumType>;
  /** Customer id */
  id?: InputMaybe<KundeKeySortInput>;
  /** Source or origin of the customer. */
  initialContact?: InputMaybe<SortEnumType>;
  /** Flag indicating if the customer is a cash register/POS customer. */
  isCashRegisterBased?: InputMaybe<SortEnumType>;
  /** Flag indicating participation in JTL Fulfillment. */
  isJtlFulfillment?: InputMaybe<SortEnumType>;
  /** Account lock status. */
  isLocked?: InputMaybe<SortEnumType>;
  /** Comma-separated list of all assigned customer labels. */
  labels?: InputMaybe<SortEnumType>;
  /** The language iso code of the customer */
  languageIso?: InputMaybe<SortEnumType>;
  /** Last name of the customer */
  lastName?: InputMaybe<SortEnumType>;
  /** Mobile phone number. */
  mobilePhoneNumber?: InputMaybe<SortEnumType>;
  /** Number of days for payment terms. */
  paymentDueDateInDays?: InputMaybe<SortEnumType>;
  /** Phone number. */
  phoneNumber?: InputMaybe<SortEnumType>;
  /** Customer's PostID (specific delivery identifier). */
  postId?: InputMaybe<SortEnumType>;
  /** Postal code. */
  postalCode?: InputMaybe<SortEnumType>;
  /** Formal salutation (e.g., Mr., Ms.). */
  salutation?: InputMaybe<SortEnumType>;
  /** Federal state or province. */
  state?: InputMaybe<SortEnumType>;
  /** Street and house number. */
  street?: InputMaybe<SortEnumType>;
  /** Academic or professional title. */
  title?: InputMaybe<SortEnumType>;
  /** VAT identification number. */
  vatId?: InputMaybe<SortEnumType>;
};

/**
 * Search fields available for customer quick search.
 * Values correspond to nId in tKunde_suche.
 */
export type CustomerSearchField =
  /** Additional company line. */
  | 'ADDITIONAL_COMPANY_LINE'
  /** City. */
  | 'CITY'
  /** Company name. */
  | 'COMPANY_NAME'
  /** Customer number. */
  | 'CUSTOMER_NUMBER'
  /** eBay user name. */
  | 'EBAY_NAME'
  /** Email address. */
  | 'EMAIL_ADDRESS'
  /** Mobile phone number. */
  | 'MOBILE_PHONE_NUMBER'
  /** Customer name (first name + last name permutations). */
  | 'NAME'
  /** Phone number. */
  | 'PHONE_NUMBER'
  /** Postal code. */
  | 'POSTAL_CODE'
  /** Street address. */
  | 'STREET'
  /** VAT identification number. */
  | 'VAT_ID';

/** The type of search operator used for customer quick search. */
export type CustomerSearchOperator =
  /** Matches values that contain the search term. */
  | 'CONTAINS'
  /** Matches values that start with the search term. */
  | 'STARTS_WITH';

/** Deactivates a bin location, making it unavailable for operations. - Request */
export type DeactivateBinLocationCommandRequestInput = {
  /** Unique identifier of the bin location to deactivate. */
  binLocationId: Scalars['ID']['input'];
};

/** Deactivates a language in the system - Request */
export type DeactivateLanguageCommandRequestInput = {
  /** The culture or ISO code of the language to be deactivate. */
  cultureOrIso: Scalars['String']['input'];
};

/** Defines a default description of an item in a specific language. This description is used as a fallback when no more specific platform or sales channel descriptions are available. */
export type DefaultDescription = {
  /** Contains the actual description data such as name, short and long description as well as SEO-relevant information. */
  descriptionData: DescriptionData;
  /** ISO2 language code that determines the language for this item description (e.g., "DE" for German, "EN" for English). */
  languageIso: Scalars['String']['output'];
};

/** Deletes a bill of materials. - Request */
export type DeleteBillOfMaterialsCommandRequestInput = {
  /** The ID of the bill of materials to be deleted. */
  id: Scalars['ID']['input'];
};

/** Deletes a bill of materials item from a bill of materials. - Request */
export type DeleteBillOfMaterialsItemCommandRequestInput = {
  /** The ID of the bill of materials item to be deleted. */
  id: Scalars['ID']['input'];
};

/** Deletes a bill of materials operation from a bill of materials. - Request */
export type DeleteBillOfMaterialsOperationCommandRequestInput = {
  /** The ID of the bill of materials operation to be deleted. */
  id: Scalars['ID']['input'];
};

/** Deletes a bin location from the warehouse. - Request */
export type DeleteBinLocationCommandRequestInput = {
  /** Unique identifier of the bin location to delete. */
  binLocationId: Scalars['ID']['input'];
};

/** Delete a Category - Request */
export type DeleteCategoryCommandRequestInput = {
  /** The category to delete */
  id: Scalars['ID']['input'];
  /** The destination category to which all remaining child categories will be moved. */
  moveChildrenTargetId?: InputMaybe<Scalars['ID']['input']>;
};

/** Removes an existing variation from an item. All associated variation values and combinations will also be removed. - Request */
export type DeleteItemVariationCommandRequestInput = {
  /** Unique ID of the variation to be deleted. */
  variationId: Scalars['ID']['input'];
};

/** Removes an existing variation from an item. All associated variation values and combinations will also be removed. - Response */
export type DeleteItemVariationCommandResponse = {
  /** Unique ID of the deleted variation. */
  variationId: Scalars['ID']['output'];
};

/** Removes a specific value from an item variation. - Request */
export type DeleteItemVariationValueCommandRequestInput = {
  /** Unique ID of the variation value to be deleted. */
  variationValueId: Scalars['ID']['input'];
};

/** Removes a specific value from an item variation. - Response */
export type DeleteItemVariationValueCommandResponse = {
  /** Unique ID of the deleted variation value. */
  variationValueId: Scalars['ID']['output'];
};

/** Deletes the specified marketplace offers. - Request */
export type DeleteMarketplaceOfferCommandRequestInput = {
  /** Marketplace offer keys to delete. */
  offerKeys: Array<InputMaybe<Scalars['ID']['input']>>;
  /** If true, related marketplace assignment data is removed from items as well. */
  removeDataFromItem: Scalars['Boolean']['input'];
};

/** Deletes an existing payment. - Request */
export type DeletePaymentCommandRequestInput = {
  /** The ID of the payment to delete. */
  id: Scalars['ID']['input'];
};

/** Delete existing product groups. - Request */
export type DeleteProductGroupsCommandRequestInput = {
  /** IDs of the product groups to delete. */
  ids: Array<InputMaybe<Scalars['ID']['input']>>;
};

/** Permanently deletes a shipping box and all its attributes (Rule SB-8). - Request */
export type DeleteShippingBoxCommandRequestInput = {
  /** The shipping box to delete. */
  shippingBoxId: Scalars['ID']['input'];
};

/** Deletes an existing tax class - Request */
export type DeleteTaxClassCommandRequestInput = {
  /** The ID of the tax class to delete */
  id: Scalars['ID']['input'];
};

/** Deletes an existing tax code - Request */
export type DeleteTaxCodeCommandRequestInput = {
  /** The ID of the tax code to delete */
  id: Scalars['ID']['input'];
};

/** Deletes a warehouse zone. - Request */
export type DeleteWarehouseZoneCommandRequestInput = {
  /** The zone to delete. */
  zoneId: Scalars['ID']['input'];
};

/** Status of delivery completion for a sales order */
export type DeliveryCompleteStatus =
  /** The order is delivered with a delivery note. */
  | 'DELIVERY_COMPLETE'
  /** The order has been delivered without a delivery note. */
  | 'DELIVERY_COMPLETE_WITHOUT_DELIVERY_NOTE'
  /** The order is not completely delivered. */
  | 'DELIVERY_NOT_COMPLETE';

/** A delivery note item */
export type DeliveryNoteItem = {
  /** Created at timestamp */
  createdAt: Scalars['DateTime']['output'];
  /** Unique ID to identify a delivery note. */
  id: Scalars['ID']['output'];
  /** Delivery note number */
  number: Scalars['String']['output'];
};

/** Status of a delivery */
export type DeliveryStatus =
  /** Cancelled */
  | 'CANCELLED'
  /** CompletedWithoutShipment */
  | 'COMPLETED_WITHOUT_SHIPMENT'
  /** CompletelyOnDeliveryNote */
  | 'COMPLETELY_ON_DELIVERY_NOTE'
  /** CompletelyShipped */
  | 'COMPLETELY_SHIPPED'
  /** Credited */
  | 'CREDITED'
  /** Open */
  | 'OPEN'
  /** PartiallyOnDeliveryNote */
  | 'PARTIALLY_ON_DELIVERY_NOTE'
  /** PartiallyShipped */
  | 'PARTIALLY_SHIPPED';

export type Description = {
  /** ISO2 language code that determines the language for this item description (e.g., "DE" for German, "EN" for English). */
  languageIso: Scalars['String']['output'];
  /** Name of the Variation in the specific language */
  name: Scalars['String']['output'];
};

/** Defines the actual description data of an item. This structure contains all textual information of an item including SEO-relevant metadata for online shops. */
export type DescriptionData = {
  /** Detailed description of the item with comprehensive product information and properties. */
  description?: Maybe<Scalars['String']['output']>;
  /** The name of the item as displayed in the user interface or shop. */
  itemName?: Maybe<Scalars['String']['output']>;
  /** Meta description for search engine optimization (SEO) that is displayed in search results. */
  metaDescription?: Maybe<Scalars['String']['output']>;
  /** Meta keywords for search engine optimization to improve discoverability of the item. */
  metaKeywords?: Maybe<Scalars['String']['output']>;
  /** Short description of the item for overview displays and search results. */
  shortDescription?: Maybe<Scalars['String']['output']>;
  /** HTML title tag for the item that is displayed in the browser tab and search results. */
  titleTag?: Maybe<Scalars['String']['output']>;
  /** URL path for the item to create SEO-friendly and speaking URLs. */
  urlPath?: Maybe<Scalars['String']['output']>;
};

/** A single sales channel with the available endpoints. */
export type DiscoverableSalesChannel = {
  /** Indicates which parts of categories can be manipulated for a specific sales channel via REST-API. */
  categoryCapabilities: CategoryCapabilities;
  /** Machine-readable, type-specific URL of the detail endpoint for this specific sales channel. */
  detailUrl?: Maybe<Scalars['String']['output']>;
  /** URL for the documentation of the available endpoints for this specific sales channel. */
  documentationUrl?: Maybe<Scalars['String']['output']>;
  /** Unique ID to identify a sales channel. */
  id: Scalars['ID']['output'];
  /** Indicates which parts of items can be manipulated for a specific sales channel via REST-API. */
  itemCapabilities: ItemCapabilities;
  /** Name of the sales channel, e.g. eBay.de, amazon.uk, myshop.de. */
  name: Scalars['String']['output'];
  /** Type of the sales channel. */
  type: SalesChannelType;
};

/** Creates one or more duplicates of an existing item with specified duplication options. - Request */
export type DuplicateItemsCommandRequestInput = {
  /** The unique identifier of the source item to be duplicated. */
  duplicateItemId: Scalars['ID']['input'];
  /** The basic information (SKU and name) for the items to be created as duplicates. */
  duplicatesToCreate: Array<CreateItemDuplicateInput>;
  /** Indicates whether the item creation workflow should be executed after creating the duplicates. */
  executeItemCreatedWorkflowOnCreation: Scalars['Boolean']['input'];
  /** Specifies which properties and aspects of the source item should be duplicated to the new items. */
  itemDuplicationOptions: CreateItemDuplicationOptionsInput;
};

/** Creates one or more duplicates of an existing item with specified duplication options. - Response */
export type DuplicateItemsCommandResponse = {
  /** The list of unique identifiers (ArtikelKeys) for all successfully created duplicate items. */
  createdItems: Array<Maybe<Scalars['ID']['output']>>;
};

export type EbayImages = {
  /** Unique ID to identify an ebay account. */
  ebayAccountId: Scalars['ID']['output'];
  /** List of images assigned to the eBay account. */
  images: Array<ItemImage>;
};

export type EigenesFeldKeySortInput = {
  kAttribut?: InputMaybe<SortEnumType>;
};

/** Last tracked bin location activity per employee. */
export type EmployeeLocationItem = {
  /** Activity type of the last activity. */
  activityTypeId: Scalars['ID']['output'];
  /** Display name of the activity type. */
  activityTypeName: Scalars['String']['output'];
  /** Article involved in the activity, if available. */
  articleId?: Maybe<Scalars['ID']['output']>;
  /** Article display name or number, if available. */
  articleName?: Maybe<Scalars['String']['output']>;
  /** Bin location where the last activity occurred. */
  binLocationId: Scalars['ID']['output'];
  /** Timestamp of the last tracked activity. */
  lastActivityTimestamp: Scalars['DateTime']['output'];
  /** Employee user ID (kBenutzer). */
  userIdentifier: Scalars['Int']['output'];
  /** Employee display name. */
  userName: Scalars['String']['output'];
};

/** Last tracked bin location activity per employee. */
export type EmployeeLocationItemFilterInput = {
  /** Activity type of the last activity. */
  activityTypeId?: InputMaybe<ComparableBuchungsArtKeyOperationFilterInput>;
  /** Display name of the activity type. */
  activityTypeName?: InputMaybe<StringOperationFilterInput>;
  and?: InputMaybe<Array<EmployeeLocationItemFilterInput>>;
  /** Bin location where the last activity occurred. */
  binLocationId?: InputMaybe<ComparableWarenLagerPlatzKeyOperationFilterInput>;
  /** Timestamp of the last tracked activity. */
  lastActivityTimestamp?: InputMaybe<ComparableDateTimeOperationFilterInput>;
  or?: InputMaybe<Array<EmployeeLocationItemFilterInput>>;
  /** Employee user ID (kBenutzer). */
  userIdentifier?: InputMaybe<ComparableInt32OperationFilterInput>;
  /** Employee display name. */
  userName?: InputMaybe<StringOperationFilterInput>;
};

/** Last tracked bin location activity per employee. */
export type EmployeeLocationItemSortInput = {
  /** Display name of the activity type. */
  activityTypeName?: InputMaybe<SortEnumType>;
  /** Timestamp of the last tracked activity. */
  lastActivityTimestamp?: InputMaybe<SortEnumType>;
  /** Employee user ID (kBenutzer). */
  userIdentifier?: InputMaybe<SortEnumType>;
  /** Employee display name. */
  userName?: InputMaybe<SortEnumType>;
};

/** An empty sales order with default values. */
export type EmptySalesOrder = {
  /** The default additional weight from global settings. */
  additionalWeight: Scalars['Decimal']['output'];
  /** The initialized empty billing address. */
  billingAddress: EmptySalesOrderAddress;
  /** The company ID the sales order is initialized for. */
  companyId: Scalars['ID']['output'];
  /** The departure country information. */
  departureCountry: EmptySalesOrderDepartureCountry;
  /** The default item description type from global settings. */
  itemDescriptionType: ItemDescriptionType;
  /** The default language ID. */
  languageId: Scalars['ID']['output'];
  /** The payment details. */
  paymentDetails: EmptySalesOrderPaymentDetails;
  /** The default read-only type. */
  readOnlyType: ReadOnlyType;
  /** The default sales order date (current date/time). */
  salesOrderDate?: Maybe<Scalars['DateTime']['output']>;
  /** The initialized empty shipment address. */
  shipmentAddress: EmptySalesOrderAddress;
  /** The special tax treatment setting. */
  specialTaxTreatment: SpecialTaxTreatment;
  /** The tax setting. */
  taxSetting: TaxSetting;
  /** The VAT ID of the company. */
  vatId?: Maybe<Scalars['String']['output']>;
};

/** An empty initialized address for the sales order. */
export type EmptySalesOrderAddress = {
  /** Additional address line. */
  additionalAddressLine?: Maybe<Scalars['String']['output']>;
  /** Additional company line. */
  additionalCompanyLine?: Maybe<Scalars['String']['output']>;
  /** The city. */
  city?: Maybe<Scalars['String']['output']>;
  /** The company name. */
  company?: Maybe<Scalars['String']['output']>;
  /** The country ISO code. */
  countryIso?: Maybe<Scalars['String']['output']>;
  /** The country name. */
  countryName?: Maybe<Scalars['String']['output']>;
  /** The email address. */
  emailAddress?: Maybe<Scalars['String']['output']>;
  /** The fax number. */
  fax?: Maybe<Scalars['String']['output']>;
  /** The first name. */
  firstName?: Maybe<Scalars['String']['output']>;
  /** The last name. */
  lastName?: Maybe<Scalars['String']['output']>;
  /** The mobile phone number. */
  mobilePhoneNumber?: Maybe<Scalars['String']['output']>;
  /** The phone number. */
  phoneNumber?: Maybe<Scalars['String']['output']>;
  /** The postal code. */
  postalCode?: Maybe<Scalars['String']['output']>;
  /** The address salutation. */
  salutation?: Maybe<Scalars['String']['output']>;
  /** The state or region. */
  state?: Maybe<Scalars['String']['output']>;
  /** The street address. */
  street?: Maybe<Scalars['String']['output']>;
  /** The address title. */
  title?: Maybe<Scalars['String']['output']>;
};

/** Departure country information for the empty sales order. */
export type EmptySalesOrderDepartureCountry = {
  /** The ISO code of the departure country (default is company headquarters). */
  countryIso: Scalars['String']['output'];
  /** The currency factor. */
  currencyFactor: Scalars['Decimal']['output'];
  /** The currency ISO code of the departure country. */
  currencyIso: Scalars['String']['output'];
};

/** Payment details for the empty sales order. */
export type EmptySalesOrderPaymentDetails = {
  /** The default cash discount percentage. */
  cashDiscount: Scalars['Decimal']['output'];
  /** The default cash discount days. */
  cashDiscountDays: Scalars['Int']['output'];
  /** The default currency factor. */
  currencyFactor: Scalars['Decimal']['output'];
  /** The default currency ISO code. */
  currencyIso: Scalars['String']['output'];
  /** The default payment due date in days. */
  paymentDueDateInDays: Scalars['Int']['output'];
};

/** Ends the specified marketplace offers for a shop. - Request */
export type EndMarketplaceOfferCommandRequestInput = {
  /** Marketplace offer keys to end. */
  offerKeys: Array<InputMaybe<Scalars['ID']['input']>>;
  /** Shop key identifying the shop where the offers are listed. */
  shopKey: Scalars['ID']['input'];
};

/** Exclude marketplace invoice corrections from upload. - Request */
export type ExcludeMarketplaceInvoiceCorrectionFromUploadCommandRequestInput = {
  /** Marketplace order keys of invoice corrections to exclude from upload. */
  orderKeys: Array<InputMaybe<Scalars['ID']['input']>>;
};

/** Exclude marketplace invoice correction PDFs from upload. - Request */
export type ExcludeMarketplaceInvoiceCorrectionPdfFromUploadCommandRequestInput = {
  /** Upload document IDs of invoice correction PDFs to exclude from upload. */
  documentUploadQueueKeys: Array<InputMaybe<Scalars['ID']['input']>>;
};

/** Exclude marketplace invoice PDFs from upload. - Request */
export type ExcludeMarketplaceInvoicePdfFromUploadCommandRequestInput = {
  /** Upload document IDs of invoice PDFs to exclude from upload. */
  documentUploadQueueKeys: Array<InputMaybe<Scalars['ID']['input']>>;
};

/** Exclude marketplace order cancellation uploads from upload. - Request */
export type ExcludeMarketplaceOrderCancellationUploadFromUploadCommandRequestInput = {
  /** Marketplace order keys of cancellation uploads to exclude from upload. */
  orderKeys: Array<InputMaybe<Scalars['ID']['input']>>;
};

/** Exclude marketplace payment uploads from upload. - Request */
export type ExcludeMarketplacePaymentUploadFromUploadCommandRequestInput = {
  /** Marketplace order keys of payment uploads to exclude from upload. */
  orderKeys: Array<InputMaybe<Scalars['ID']['input']>>;
};

/** Exclude marketplace return uploads from upload. - Request */
export type ExcludeMarketplaceReturnUploadFromUploadCommandRequestInput = {
  /** Marketplace order keys of return uploads to exclude from upload. */
  orderKeys: Array<InputMaybe<Scalars['ID']['input']>>;
};

/** Exclude marketplace shipping information uploads from upload. - Request */
export type ExcludeMarketplaceShippingInformationUploadFromUploadCommandRequestInput = {
  /** Marketplace order shipping keys of shipping information uploads to exclude from upload. */
  orderShippingKeys: Array<InputMaybe<Scalars['ID']['input']>>;
};

export type ExpiredComponentsUsage =
  /** The use of components with expired best-before date is not permitted. */
  | 'NOT_PERMITTED'
  /** The use of components with expired best-before date is permitted. */
  | 'PERMITTED';

/** External document M&A */
export type ExternalDocumentInternal = {
  /** Debtor number */
  accountsReceivableNumber?: Maybe<Scalars['Int']['output']>;
  /** Invoice additional address information */
  billingAddressAdditionalAddressLine?: Maybe<Scalars['String']['output']>;
  /** Invoice city */
  billingAddressCity?: Maybe<Scalars['String']['output']>;
  /** Invoice company name */
  billingAddressCompany?: Maybe<Scalars['String']['output']>;
  /** Invoice country ISO code */
  billingAddressCountryIso?: Maybe<Scalars['String']['output']>;
  /** Invoice last name */
  billingAddressLastName?: Maybe<Scalars['String']['output']>;
  /** Invoice phone number */
  billingAddressPhoneNumber?: Maybe<Scalars['String']['output']>;
  /** Invoice ZIP code */
  billingAddressPostalCode?: Maybe<Scalars['String']['output']>;
  /** Invoice street address */
  billingAddressStreet?: Maybe<Scalars['String']['output']>;
  /** Invoice VAT ID */
  billingAddressVatIdNumber?: Maybe<Scalars['String']['output']>;
  /** Primary key of company */
  companyId?: Maybe<Scalars['ID']['output']>;
  /** Country VAT ID */
  companyVatIdNumber?: Maybe<Scalars['String']['output']>;
  /** Currency code */
  currency?: Maybe<Scalars['String']['output']>;
  /** Currency factor */
  currencyFactor: Scalars['Decimal']['output'];
  /** Customer city */
  customerDefaultBillingAddressCity?: Maybe<Scalars['String']['output']>;
  /** Customer company name */
  customerDefaultBillingAddressCompany?: Maybe<Scalars['String']['output']>;
  /** Customer country */
  customerDefaultBillingAddressCountry?: Maybe<Scalars['String']['output']>;
  /** Customer country ISO code */
  customerDefaultBillingAddressCountryIso?: Maybe<Scalars['String']['output']>;
  /** Customer email address */
  customerDefaultBillingAddressEmailAddress?: Maybe<Scalars['String']['output']>;
  /** Customer fax number */
  customerDefaultBillingAddressFaxNumber?: Maybe<Scalars['String']['output']>;
  /** Customer first name */
  customerDefaultBillingAddressFirstName?: Maybe<Scalars['String']['output']>;
  /** Customer additional information */
  customerDefaultBillingAddressForTheAttentionOf?: Maybe<Scalars['String']['output']>;
  /** Customer last name */
  customerDefaultBillingAddressLastName?: Maybe<Scalars['String']['output']>;
  /** Customer phone number */
  customerDefaultBillingAddressPhoneNumber?: Maybe<Scalars['String']['output']>;
  /** Customer ZIP code */
  customerDefaultBillingAddressPostalCode?: Maybe<Scalars['String']['output']>;
  /** Customer salutation */
  customerDefaultBillingAddressSalutation?: Maybe<Scalars['String']['output']>;
  /** Customer street address */
  customerDefaultBillingAddressStreet?: Maybe<Scalars['String']['output']>;
  /** Customer title */
  customerDefaultBillingAddressTitle?: Maybe<Scalars['String']['output']>;
  /** Customer VAT ID */
  customerDefaultBillingAddressVatIdNumber?: Maybe<Scalars['String']['output']>;
  /** Customer group */
  customerGroupName?: Maybe<Scalars['String']['output']>;
  /** Primary key of customer */
  customerId?: Maybe<Scalars['ID']['output']>;
  /** Customer number */
  customerNumber?: Maybe<Scalars['String']['output']>;
  /** Seller VAT ID */
  customerVatIdNumber?: Maybe<Scalars['String']['output']>;
  /** Shipping currency code */
  departureCountryCurrencyIso?: Maybe<Scalars['String']['output']>;
  /** Shipping currency factor */
  departureCountryCurrenyFactor?: Maybe<Scalars['Decimal']['output']>;
  /** Shipping country ISO code */
  departureCountryIso?: Maybe<Scalars['String']['output']>;
  /** Document date */
  externalDocumentDate: Scalars['DateTime']['output'];
  /** Credit note number */
  externalDocumentNumber?: Maybe<Scalars['String']['output']>;
  /** External order number */
  externalDocumentOrderNumber?: Maybe<Scalars['String']['output']>;
  /** Document total gross value */
  externalDocumentTotalGrossValue: Scalars['Decimal']['output'];
  /** Document total net value */
  externalDocumentTotalNetValue: Scalars['Decimal']['output'];
  /** Primary key of document */
  externalDocumentTransactionId: Scalars['ID']['output'];
  /** Document type */
  externalDocumentType: Scalars['Byte']['output'];
  /** Primary key of invoice */
  externalInvoiceDocumentId?: Maybe<Scalars['ID']['output']>;
  /** Order date */
  orderDate: Scalars['DateTime']['output'];
  /** Order payment type */
  orderPaymentMethodName?: Maybe<Scalars['String']['output']>;
  /** Payment date */
  payDate: Scalars['DateTime']['output'];
  /** Payment due date in days */
  paymentDueDateInDays: Scalars['Int']['output'];
  /** Primary key of payment type document */
  paymentMethodId?: Maybe<Scalars['ID']['output']>;
  /** Payment information */
  paymentMethodName?: Maybe<Scalars['String']['output']>;
  /** Primary key of platform */
  platformId?: Maybe<Scalars['ID']['output']>;
  /** Platform ID */
  platformIdentifier?: Maybe<Scalars['String']['output']>;
  /** Invoice number */
  salesInvoiceNumber?: Maybe<Scalars['String']['output']>;
  /** Customer number from sales order */
  salesOrderCustomerNumber?: Maybe<Scalars['String']['output']>;
  /** Service date */
  serviceDate: Scalars['DateTime']['output'];
  /** Shipping additional address information */
  shipmentAddressAdditionalAddressLine?: Maybe<Scalars['String']['output']>;
  /** Shipping city */
  shipmentAddressCity?: Maybe<Scalars['String']['output']>;
  /** Shipping company name */
  shipmentAddressCompany?: Maybe<Scalars['String']['output']>;
  /** Shipping country ISO code */
  shipmentAddressCountryIso?: Maybe<Scalars['String']['output']>;
  /** Shipping last name */
  shipmentAddressLastName?: Maybe<Scalars['String']['output']>;
  /** Shipping phone number */
  shipmentAddressPhoneNumber?: Maybe<Scalars['String']['output']>;
  /** Shipping ZIP code */
  shipmentAddressPostalCode?: Maybe<Scalars['String']['output']>;
  /** Shipping street address */
  shipmentAddressStreet?: Maybe<Scalars['String']['output']>;
  /** Shipping VAT ID */
  shipmentAddressVatIdNumber?: Maybe<Scalars['String']['output']>;
  /** Shipping country count */
  shipmentCountryCount: Scalars['Int']['output'];
  /** Shipping date */
  shipmentDate?: Maybe<Scalars['DateTime']['output']>;
  /** Tax setting */
  taxSetting: Scalars['Byte']['output'];
};

export type ExternalDocumentInternalFilterInput = {
  /** Debtor number */
  accountsReceivableNumber?: InputMaybe<ComparableNullableOfInt32OperationFilterInput>;
  and?: InputMaybe<Array<ExternalDocumentInternalFilterInput>>;
  /** Invoice additional address information */
  billingAddressAdditionalAddressLine?: InputMaybe<StringOperationFilterInput>;
  /** Invoice city */
  billingAddressCity?: InputMaybe<StringOperationFilterInput>;
  /** Invoice company name */
  billingAddressCompany?: InputMaybe<StringOperationFilterInput>;
  /** Invoice country ISO code */
  billingAddressCountryIso?: InputMaybe<StringOperationFilterInput>;
  /** Invoice last name */
  billingAddressLastName?: InputMaybe<StringOperationFilterInput>;
  /** Invoice phone number */
  billingAddressPhoneNumber?: InputMaybe<StringOperationFilterInput>;
  /** Invoice ZIP code */
  billingAddressPostalCode?: InputMaybe<StringOperationFilterInput>;
  /** Invoice street address */
  billingAddressStreet?: InputMaybe<StringOperationFilterInput>;
  /** Invoice VAT ID */
  billingAddressVatIdNumber?: InputMaybe<StringOperationFilterInput>;
  /** Primary key of company */
  companyId?: InputMaybe<ComparableFirmaKeyOperationFilterInput>;
  /** Country VAT ID */
  companyVatIdNumber?: InputMaybe<StringOperationFilterInput>;
  /** Currency code */
  currency?: InputMaybe<StringOperationFilterInput>;
  /** Currency factor */
  currencyFactor?: InputMaybe<ComparableDecimalOperationFilterInput>;
  /** Customer city */
  customerDefaultBillingAddressCity?: InputMaybe<StringOperationFilterInput>;
  /** Customer company name */
  customerDefaultBillingAddressCompany?: InputMaybe<StringOperationFilterInput>;
  /** Customer country */
  customerDefaultBillingAddressCountry?: InputMaybe<StringOperationFilterInput>;
  /** Customer country ISO code */
  customerDefaultBillingAddressCountryIso?: InputMaybe<StringOperationFilterInput>;
  /** Customer email address */
  customerDefaultBillingAddressEmailAddress?: InputMaybe<StringOperationFilterInput>;
  /** Customer fax number */
  customerDefaultBillingAddressFaxNumber?: InputMaybe<StringOperationFilterInput>;
  /** Customer first name */
  customerDefaultBillingAddressFirstName?: InputMaybe<StringOperationFilterInput>;
  /** Customer additional information */
  customerDefaultBillingAddressForTheAttentionOf?: InputMaybe<StringOperationFilterInput>;
  /** Customer last name */
  customerDefaultBillingAddressLastName?: InputMaybe<StringOperationFilterInput>;
  /** Customer phone number */
  customerDefaultBillingAddressPhoneNumber?: InputMaybe<StringOperationFilterInput>;
  /** Customer ZIP code */
  customerDefaultBillingAddressPostalCode?: InputMaybe<StringOperationFilterInput>;
  /** Customer salutation */
  customerDefaultBillingAddressSalutation?: InputMaybe<StringOperationFilterInput>;
  /** Customer street address */
  customerDefaultBillingAddressStreet?: InputMaybe<StringOperationFilterInput>;
  /** Customer title */
  customerDefaultBillingAddressTitle?: InputMaybe<StringOperationFilterInput>;
  /** Customer VAT ID */
  customerDefaultBillingAddressVatIdNumber?: InputMaybe<StringOperationFilterInput>;
  /** Customer group */
  customerGroupName?: InputMaybe<StringOperationFilterInput>;
  /** Primary key of customer */
  customerId?: InputMaybe<ComparableKundeKeyOperationFilterInput>;
  /** Customer number */
  customerNumber?: InputMaybe<StringOperationFilterInput>;
  /** Seller VAT ID */
  customerVatIdNumber?: InputMaybe<StringOperationFilterInput>;
  /** Shipping currency code */
  departureCountryCurrencyIso?: InputMaybe<StringOperationFilterInput>;
  /** Shipping currency factor */
  departureCountryCurrenyFactor?: InputMaybe<ComparableNullableOfDecimalOperationFilterInput>;
  /** Shipping country ISO code */
  departureCountryIso?: InputMaybe<StringOperationFilterInput>;
  /** Document date */
  externalDocumentDate?: InputMaybe<ComparableDateTimeOffsetOperationFilterInput>;
  /** Credit note number */
  externalDocumentNumber?: InputMaybe<StringOperationFilterInput>;
  /** External order number */
  externalDocumentOrderNumber?: InputMaybe<StringOperationFilterInput>;
  /** Document total gross value */
  externalDocumentTotalGrossValue?: InputMaybe<ComparableDecimalOperationFilterInput>;
  /** Document total net value */
  externalDocumentTotalNetValue?: InputMaybe<ComparableDecimalOperationFilterInput>;
  /** Primary key of document */
  externalDocumentTransactionId?: InputMaybe<ComparableExternerBelegTransaktionKeyOperationFilterInput>;
  /** Document type */
  externalDocumentType?: InputMaybe<ComparableByteOperationFilterInput>;
  /** Primary key of invoice */
  externalInvoiceDocumentId?: InputMaybe<ComparableExternerBelegKeyOperationFilterInput>;
  or?: InputMaybe<Array<ExternalDocumentInternalFilterInput>>;
  /** Order date */
  orderDate?: InputMaybe<ComparableDateTimeOffsetOperationFilterInput>;
  /** Order payment type */
  orderPaymentMethodName?: InputMaybe<StringOperationFilterInput>;
  /** Payment date */
  payDate?: InputMaybe<ComparableDateTimeOffsetOperationFilterInput>;
  /** Payment due date in days */
  paymentDueDateInDays?: InputMaybe<ComparableInt32OperationFilterInput>;
  /** Primary key of payment type document */
  paymentMethodId?: InputMaybe<ComparableZahlungsartKeyOperationFilterInput>;
  /** Payment information */
  paymentMethodName?: InputMaybe<StringOperationFilterInput>;
  /** Primary key of platform */
  platformId?: InputMaybe<ComparablePlattformKeyOperationFilterInput>;
  /** Platform ID */
  platformIdentifier?: InputMaybe<StringOperationFilterInput>;
  /** Invoice number */
  salesInvoiceNumber?: InputMaybe<StringOperationFilterInput>;
  /** Customer number from sales order */
  salesOrderCustomerNumber?: InputMaybe<StringOperationFilterInput>;
  /** Service date */
  serviceDate?: InputMaybe<ComparableDateTimeOffsetOperationFilterInput>;
  /** Shipping additional address information */
  shipmentAddressAdditionalAddressLine?: InputMaybe<StringOperationFilterInput>;
  /** Shipping city */
  shipmentAddressCity?: InputMaybe<StringOperationFilterInput>;
  /** Shipping company name */
  shipmentAddressCompany?: InputMaybe<StringOperationFilterInput>;
  /** Shipping country ISO code */
  shipmentAddressCountryIso?: InputMaybe<StringOperationFilterInput>;
  /** Shipping last name */
  shipmentAddressLastName?: InputMaybe<StringOperationFilterInput>;
  /** Shipping phone number */
  shipmentAddressPhoneNumber?: InputMaybe<StringOperationFilterInput>;
  /** Shipping ZIP code */
  shipmentAddressPostalCode?: InputMaybe<StringOperationFilterInput>;
  /** Shipping street address */
  shipmentAddressStreet?: InputMaybe<StringOperationFilterInput>;
  /** Shipping VAT ID */
  shipmentAddressVatIdNumber?: InputMaybe<StringOperationFilterInput>;
  /** Shipping country count */
  shipmentCountryCount?: InputMaybe<ComparableInt32OperationFilterInput>;
  /** Shipping date */
  shipmentDate?: InputMaybe<ComparableNullableOfDateTimeOffsetOperationFilterInput>;
  /** Tax setting */
  taxSetting?: InputMaybe<ComparableByteOperationFilterInput>;
};

export type ExternalDocumentInternalSortInput = {
  /** Debtor number */
  accountsReceivableNumber?: InputMaybe<SortEnumType>;
  /** Invoice additional address information */
  billingAddressAdditionalAddressLine?: InputMaybe<SortEnumType>;
  /** Invoice city */
  billingAddressCity?: InputMaybe<SortEnumType>;
  /** Invoice company name */
  billingAddressCompany?: InputMaybe<SortEnumType>;
  /** Invoice country ISO code */
  billingAddressCountryIso?: InputMaybe<SortEnumType>;
  /** Invoice last name */
  billingAddressLastName?: InputMaybe<SortEnumType>;
  /** Invoice phone number */
  billingAddressPhoneNumber?: InputMaybe<SortEnumType>;
  /** Invoice ZIP code */
  billingAddressPostalCode?: InputMaybe<SortEnumType>;
  /** Invoice street address */
  billingAddressStreet?: InputMaybe<SortEnumType>;
  /** Invoice VAT ID */
  billingAddressVatIdNumber?: InputMaybe<SortEnumType>;
  /** Primary key of company */
  companyId?: InputMaybe<FirmaKeySortInput>;
  /** Country VAT ID */
  companyVatIdNumber?: InputMaybe<SortEnumType>;
  /** Currency code */
  currency?: InputMaybe<SortEnumType>;
  /** Currency factor */
  currencyFactor?: InputMaybe<SortEnumType>;
  /** Customer city */
  customerDefaultBillingAddressCity?: InputMaybe<SortEnumType>;
  /** Customer company name */
  customerDefaultBillingAddressCompany?: InputMaybe<SortEnumType>;
  /** Customer country */
  customerDefaultBillingAddressCountry?: InputMaybe<SortEnumType>;
  /** Customer country ISO code */
  customerDefaultBillingAddressCountryIso?: InputMaybe<SortEnumType>;
  /** Customer email address */
  customerDefaultBillingAddressEmailAddress?: InputMaybe<SortEnumType>;
  /** Customer fax number */
  customerDefaultBillingAddressFaxNumber?: InputMaybe<SortEnumType>;
  /** Customer first name */
  customerDefaultBillingAddressFirstName?: InputMaybe<SortEnumType>;
  /** Customer additional information */
  customerDefaultBillingAddressForTheAttentionOf?: InputMaybe<SortEnumType>;
  /** Customer last name */
  customerDefaultBillingAddressLastName?: InputMaybe<SortEnumType>;
  /** Customer phone number */
  customerDefaultBillingAddressPhoneNumber?: InputMaybe<SortEnumType>;
  /** Customer ZIP code */
  customerDefaultBillingAddressPostalCode?: InputMaybe<SortEnumType>;
  /** Customer salutation */
  customerDefaultBillingAddressSalutation?: InputMaybe<SortEnumType>;
  /** Customer street address */
  customerDefaultBillingAddressStreet?: InputMaybe<SortEnumType>;
  /** Customer title */
  customerDefaultBillingAddressTitle?: InputMaybe<SortEnumType>;
  /** Customer VAT ID */
  customerDefaultBillingAddressVatIdNumber?: InputMaybe<SortEnumType>;
  /** Customer group */
  customerGroupName?: InputMaybe<SortEnumType>;
  /** Primary key of customer */
  customerId?: InputMaybe<KundeKeySortInput>;
  /** Customer number */
  customerNumber?: InputMaybe<SortEnumType>;
  /** Seller VAT ID */
  customerVatIdNumber?: InputMaybe<SortEnumType>;
  /** Shipping currency code */
  departureCountryCurrencyIso?: InputMaybe<SortEnumType>;
  /** Shipping currency factor */
  departureCountryCurrenyFactor?: InputMaybe<SortEnumType>;
  /** Shipping country ISO code */
  departureCountryIso?: InputMaybe<SortEnumType>;
  /** Document date */
  externalDocumentDate?: InputMaybe<SortEnumType>;
  /** Credit note number */
  externalDocumentNumber?: InputMaybe<SortEnumType>;
  /** External order number */
  externalDocumentOrderNumber?: InputMaybe<SortEnumType>;
  /** Document total gross value */
  externalDocumentTotalGrossValue?: InputMaybe<SortEnumType>;
  /** Document total net value */
  externalDocumentTotalNetValue?: InputMaybe<SortEnumType>;
  /** Primary key of document */
  externalDocumentTransactionId?: InputMaybe<ExternerBelegTransaktionKeySortInput>;
  /** Document type */
  externalDocumentType?: InputMaybe<SortEnumType>;
  /** Primary key of invoice */
  externalInvoiceDocumentId?: InputMaybe<ExternerBelegKeySortInput>;
  /** Order date */
  orderDate?: InputMaybe<SortEnumType>;
  /** Order payment type */
  orderPaymentMethodName?: InputMaybe<SortEnumType>;
  /** Payment date */
  payDate?: InputMaybe<SortEnumType>;
  /** Payment due date in days */
  paymentDueDateInDays?: InputMaybe<SortEnumType>;
  /** Primary key of payment type document */
  paymentMethodId?: InputMaybe<ZahlungsartKeySortInput>;
  /** Payment information */
  paymentMethodName?: InputMaybe<SortEnumType>;
  /** Primary key of platform */
  platformId?: InputMaybe<PlattformKeySortInput>;
  /** Platform ID */
  platformIdentifier?: InputMaybe<SortEnumType>;
  /** Invoice number */
  salesInvoiceNumber?: InputMaybe<SortEnumType>;
  /** Customer number from sales order */
  salesOrderCustomerNumber?: InputMaybe<SortEnumType>;
  /** Service date */
  serviceDate?: InputMaybe<SortEnumType>;
  /** Shipping additional address information */
  shipmentAddressAdditionalAddressLine?: InputMaybe<SortEnumType>;
  /** Shipping city */
  shipmentAddressCity?: InputMaybe<SortEnumType>;
  /** Shipping company name */
  shipmentAddressCompany?: InputMaybe<SortEnumType>;
  /** Shipping country ISO code */
  shipmentAddressCountryIso?: InputMaybe<SortEnumType>;
  /** Shipping last name */
  shipmentAddressLastName?: InputMaybe<SortEnumType>;
  /** Shipping phone number */
  shipmentAddressPhoneNumber?: InputMaybe<SortEnumType>;
  /** Shipping ZIP code */
  shipmentAddressPostalCode?: InputMaybe<SortEnumType>;
  /** Shipping street address */
  shipmentAddressStreet?: InputMaybe<SortEnumType>;
  /** Shipping VAT ID */
  shipmentAddressVatIdNumber?: InputMaybe<SortEnumType>;
  /** Shipping country count */
  shipmentCountryCount?: InputMaybe<SortEnumType>;
  /** Shipping date */
  shipmentDate?: InputMaybe<SortEnumType>;
  /** Tax setting */
  taxSetting?: InputMaybe<SortEnumType>;
};

/** External document position for M&A system */
export type ExternalDocumentLineItemInternal = {
  /** External document ID */
  externalDocumentId: Scalars['ID']['output'];
  /** External document invoice line item ID */
  externalDocumentInvoiceLineItemId: Scalars['ID']['output'];
  /** External document line item ID */
  externalDocumentLineItemId: Scalars['ID']['output'];
  /** External document purchase price net */
  externalDocumentPurchasePriceNet?: Maybe<Scalars['Decimal']['output']>;
  /** Sales price gross */
  externalDocumentSalesPriceGross: Scalars['Decimal']['output'];
  /** External document sales price net */
  externalDocumentSalesPriceNet: Scalars['Decimal']['output'];
  /** Item name */
  itemName?: Maybe<Scalars['String']['output']>;
  /** Item volume */
  itemVolume?: Maybe<Scalars['Decimal']['output']>;
  /** Item weight */
  itemWeight?: Maybe<Scalars['Decimal']['output']>;
  /** Product group */
  productGroup?: Maybe<Scalars['String']['output']>;
  /** Product group ID */
  productGroupId?: Maybe<Scalars['ID']['output']>;
  /** Purchase price net */
  purchasePriceNet?: Maybe<Scalars['Decimal']['output']>;
  /** Quantity */
  quantity: Scalars['Decimal']['output'];
  /** SKU */
  sku?: Maybe<Scalars['String']['output']>;
  /** Taric code */
  taric?: Maybe<Scalars['String']['output']>;
  /** Tax class ID */
  taxClassId?: Maybe<Scalars['ID']['output']>;
  /** Tax rate */
  taxRate: Scalars['Decimal']['output'];
  /** Warehouse ID */
  warehouseId?: Maybe<Scalars['ID']['output']>;
};

export type ExternalDocumentLineItemInternalFilterInput = {
  and?: InputMaybe<Array<ExternalDocumentLineItemInternalFilterInput>>;
  /** External document ID */
  externalDocumentId?: InputMaybe<ComparableExternerBelegKeyOperationFilterInput>;
  /** External document invoice line item ID */
  externalDocumentInvoiceLineItemId?: InputMaybe<ComparableExternerBelegPositionKeyOperationFilterInput>;
  /** External document line item ID */
  externalDocumentLineItemId?: InputMaybe<ComparableExternerBelegPositionKeyOperationFilterInput>;
  /** External document purchase price net */
  externalDocumentPurchasePriceNet?: InputMaybe<ComparableNullableOfDecimalOperationFilterInput>;
  /** Sales price gross */
  externalDocumentSalesPriceGross?: InputMaybe<ComparableDecimalOperationFilterInput>;
  /** External document sales price net */
  externalDocumentSalesPriceNet?: InputMaybe<ComparableDecimalOperationFilterInput>;
  /** Item name */
  itemName?: InputMaybe<StringOperationFilterInput>;
  /** Item volume */
  itemVolume?: InputMaybe<ComparableNullableOfDecimalOperationFilterInput>;
  /** Item weight */
  itemWeight?: InputMaybe<ComparableNullableOfDecimalOperationFilterInput>;
  or?: InputMaybe<Array<ExternalDocumentLineItemInternalFilterInput>>;
  /** Product group */
  productGroup?: InputMaybe<StringOperationFilterInput>;
  /** Product group ID */
  productGroupId?: InputMaybe<ComparableWarengruppeKeyOperationFilterInput>;
  /** Purchase price net */
  purchasePriceNet?: InputMaybe<ComparableNullableOfDecimalOperationFilterInput>;
  /** Quantity */
  quantity?: InputMaybe<ComparableDecimalOperationFilterInput>;
  /** SKU */
  sku?: InputMaybe<StringOperationFilterInput>;
  /** Taric code */
  taric?: InputMaybe<StringOperationFilterInput>;
  /** Tax class ID */
  taxClassId?: InputMaybe<ComparableSteuerklasseKeyOperationFilterInput>;
  /** Tax rate */
  taxRate?: InputMaybe<ComparableDecimalOperationFilterInput>;
  /** Warehouse ID */
  warehouseId?: InputMaybe<ComparableWarenlagerKeyOperationFilterInput>;
};

export type ExternalDocumentLineItemInternalSortInput = {
  /** External document ID */
  externalDocumentId?: InputMaybe<ExternerBelegKeySortInput>;
  /** External document invoice line item ID */
  externalDocumentInvoiceLineItemId?: InputMaybe<ExternerBelegPositionKeySortInput>;
  /** External document line item ID */
  externalDocumentLineItemId?: InputMaybe<ExternerBelegPositionKeySortInput>;
  /** External document purchase price net */
  externalDocumentPurchasePriceNet?: InputMaybe<SortEnumType>;
  /** Sales price gross */
  externalDocumentSalesPriceGross?: InputMaybe<SortEnumType>;
  /** External document sales price net */
  externalDocumentSalesPriceNet?: InputMaybe<SortEnumType>;
  /** Item name */
  itemName?: InputMaybe<SortEnumType>;
  /** Item volume */
  itemVolume?: InputMaybe<SortEnumType>;
  /** Item weight */
  itemWeight?: InputMaybe<SortEnumType>;
  /** Product group */
  productGroup?: InputMaybe<SortEnumType>;
  /** Product group ID */
  productGroupId?: InputMaybe<WarengruppeKeySortInput>;
  /** Purchase price net */
  purchasePriceNet?: InputMaybe<SortEnumType>;
  /** Quantity */
  quantity?: InputMaybe<SortEnumType>;
  /** SKU */
  sku?: InputMaybe<SortEnumType>;
  /** Taric code */
  taric?: InputMaybe<SortEnumType>;
  /** Tax class ID */
  taxClassId?: InputMaybe<SteuerklasseKeySortInput>;
  /** Tax rate */
  taxRate?: InputMaybe<SortEnumType>;
  /** Warehouse ID */
  warehouseId?: InputMaybe<WarenlagerKeySortInput>;
};

/** Type of external sales invoice */
export type ExternalSalesInvoiceType =
  /** None */
  | 'NONE'
  /** NoInvoice */
  | 'NO_INVOICE'
  /** NoInvoiceNoOutput */
  | 'NO_INVOICE_NO_OUTPUT';

/** ExternerBeleg Key */
export type ExternerBelegKeySortInput = {
  /** Gets the identifier for ExternerBeleg */
  kExternerBeleg?: InputMaybe<SortEnumType>;
};

/** ExternerBeleg Key */
export type ExternerBelegPositionKeySortInput = {
  /** Gets the identifier for ExternerBeleg */
  kExternerBelegPosition?: InputMaybe<SortEnumType>;
};

/** ExternerBeleg Key */
export type ExternerBelegTransaktionKeySortInput = {
  /** Gets the identifier for ExternerBelegTransaktion */
  kExternerBelegTransaktion?: InputMaybe<SortEnumType>;
};

/** Represents a key for identifying a firm within the application. */
export type FirmaKeySortInput = {
  /** Gets the unique identifier for the firm. */
  kFirma?: InputMaybe<SortEnumType>;
};

/** A connection to a list of items. */
export type GetItemSuppliersByIdConnection = {
  /** A list of edges. */
  edges?: Maybe<Array<GetItemSuppliersByIdEdge>>;
  /** A flattened list of the nodes. */
  nodes?: Maybe<Array<ItemSupplierListItem>>;
  /** Information to aid in pagination. */
  pageInfo: PageInfo;
  /** Identifies the total count of items in the connection. */
  totalCount: Scalars['Int']['output'];
};

/** An edge in a connection. */
export type GetItemSuppliersByIdEdge = {
  /** A cursor for use in pagination. */
  cursor: Scalars['String']['output'];
  /** The item at the end of the edge. */
  node: ItemSupplierListItem;
};

export type GutschriftKeySortInput = {
  kGutschrift?: InputMaybe<SortEnumType>;
};

export type GutschriftPosKeySortInput = {
  kGutschriftPos?: InputMaybe<SortEnumType>;
};

export type HerstellerKeySortInput = {
  kHersteller?: InputMaybe<SortEnumType>;
};

/** Payment status of the document. */
export type InvoicePaymentStatus =
  /** The document is completely paid. */
  | 'COMPLETELY_PAID'
  /** The payment status cannot be determined. */
  | 'NOT_DETERMINABLE'
  /** The document is partially paid. */
  | 'PARTIALLY_PAID'
  /** The document is unpaid. */
  | 'UNPAID';

/** Status of a sales invoice */
export type InvoiceStatus =
  /** Completely invoiced */
  | 'COMPLETELY_INVOICED'
  /** Not invoiced */
  | 'NOT_INVOICED'
  /** Partially invoiced */
  | 'PARTIALLY_INVOICED';

export type ItemAttributes = {
  /** Contains all attribute values assigned to the item */
  values: Array<AttributeValues>;
};

export type ItemCapabilities = {
  /** Indicates if the category descriptions for this sales channel can be created or changed via REST-API. */
  descriptions: Scalars['Boolean']['output'];
  /** Indicates if the images for this sales channel can be manipulated. */
  images: Scalars['Boolean']['output'];
  /** Indicates if the category for this sales channel can be activated. Categories can only be activated for online shops or JTL-POS. */
  onlineShopActivation: Scalars['Boolean']['output'];
  /** Indicates if the prices for this sales channel can be manipulated. */
  prices: Scalars['Boolean']['output'];
  /** Indicates if the special prices for this sales channel can be manipulated. */
  specialPrices: Scalars['Boolean']['output'];
};

/** Defines the category assignments of an item for creation. This structure manages all categories to which an item can be assigned and enables hierarchical classification for better organization and navigation. */
export type ItemCategories = {
  /** Contains all categories to which the item is assigned. An item can be assigned to multiple categories simultaneously to enable flexible categorization and better discoverability. */
  categories: Array<ItemCategory>;
};

/** Defines a single category assignment for an item. This structure represents the link between an item and a specific category in the hierarchical category system of the ERP system. */
export type ItemCategory = {
  /** Unique key of the category that identifies the specific category to which the item should be assigned. This key establishes the connection to the category data. */
  categoryId: Scalars['ID']['output'];
};

/** Represents a single cross-selling group with its assigned items. */
export type ItemCrosssellingGroup = {
  /** Unique identifier of the cross-selling group. */
  crosssellingGroupId: Scalars['ID']['output'];
  /** List of item keys that belong to this cross-selling group. */
  items: Array<CrossSellItem>;
};

/** Manages cross-selling groups assigned to an item. Cross-selling groups define related products that should be promoted together. */
export type ItemCrosssellingGroups = {
  /** Collection of cross-selling groups associated with the item. */
  groups: Array<ItemCrosssellingGroup>;
};

/** Defines a single custom field value for an item. This structure connects a custom field definition with its actual value for a specific item. */
export type ItemCustomFieldValue = {
  /** Unique identifier of the custom field definition. References the custom field that was previously created in the system. */
  fieldId: Scalars['ID']['output'];
  /** The actual value stored in this custom field. The format and content depend on the custom field type definition (text, number, date, etc.). */
  value: Scalars['String']['output'];
  /** The culture name (e.g., "en-US", "de-DE") associated with the custom field value. This is important for localized fields where the value may vary based on the user's language or region. When returning those values from the server side this Format is always InvariantCulture. When sending values to the server side the culture name is optional and if not provided, it will be treated as InvariantCulture. Otherwise this value initializes a CultureInfo Object. */
  valueCultureName: Scalars['String']['output'];
};

/** Defines custom fields for an item to store additional, user-defined information. Custom fields allow flexible extension of item data beyond standard properties and can be used for special business requirements, integrations, or custom workflows. */
export type ItemCustomFields = {
  /** List of custom field values assigned to the item. Each entry represents a custom field with its corresponding value. */
  fieldValues: Array<ItemCustomFieldValue>;
};

/** Defines customer group-specific prices for an item. This structure enables differentiated pricing by customer groups, allowing different price levels for different customer segments. */
export type ItemCustomerGroupPrices = {
  /** Key of the customer group that identifies the specific customer group (e.g., end customers, resellers, wholesalers). */
  customerGroupId: Scalars['ID']['output'];
  /** List of prices for this customer group - can contain different tier prices or volume discounts. */
  prices: Array<ItemPrice>;
};

/** Defines a customer group-specific special price for an item. This structure represents a single promotional price for a specific customer group in a sales channel. */
export type ItemCustomerGroupSpecialPrice = {
  /** Key of the customer group that identifies the specific customer group (e.g., end customers, resellers, wholesalers) for which this special price applies. */
  customerGroupId: Scalars['ID']['output'];
  /** Indicates whether this special price is active for this customer group. Automatically set to false when NetPrice is set to null. */
  isActive: Scalars['Boolean']['output'];
  /** Net special price for this customer group without taxes. Setting this to null will deactivate the special price for this customer group. */
  netPrice?: Maybe<Scalars['Decimal']['output']>;
};

/** Defines customer-specific prices for an item. This structure enables individual price agreements for specific customers that can deviate from standard or customer group prices. */
export type ItemCustomerPrices = {
  /** Key of the customer that identifies the specific customer for whom these individual prices apply. */
  customerId: Scalars['ID']['output'];
  /** List of individual prices for this customer - can contain different tier prices or special conditions. */
  prices: Array<ItemPrice>;
};

/** Type of item description */
export type ItemDescriptionType =
  /** Brief */
  | 'BRIEF'
  /** Long */
  | 'LONG'
  /** None */
  | 'NONE';

/** Defines the collection of all descriptions of an item for creation. This structure manages default, platform, and sales channel-specific item descriptions for different languages and distribution channels. */
export type ItemDescriptions = {
  /** Default descriptions of the item. This is used when no more specific platform or sales channel descriptions are available and serves as a fallback description. */
  defaultDescriptions: Array<DefaultDescription>;
  /** List of platform-specific descriptions for non-sales platforms like print. Allows different descriptions for various output platforms. */
  platformDescriptions: Array<PlatformDescription>;
  /** List of sales channel-specific descriptions for sales platforms like JTL-Shop. Enables individual customization of item descriptions for specific sales channels. */
  salesChannelDescriptions: Array<SalesChannelDescription>;
};

/** Defines a single feature assignment for an item. This structure represents the link between an item and a specific feature value from the feature system, allowing detailed product characterization. */
export type ItemFeature = {
  /** Unique key of the feature value that identifies the specific feature characteristic to be assigned to the item. This key establishes the connection to a predefined feature value in the feature system. */
  featureId: Scalars['ID']['output'];
};

/** Defines the feature assignments of an item. This structure manages all features (characteristics/attributes) that describe specific properties or attributes of an item, such as color, size, material, or other custom characteristics used for product differentiation and filtering. */
export type ItemFeatures = {
  /** Contains all features assigned to the item. Each feature represents a specific characteristic or attribute that describes the item in more detail, enabling better product differentiation and advanced filtering capabilities. */
  features: Array<ItemFeature>;
};

/** Defines various identifiers of an item for creation. This structure includes all relevant markings and numbers used for unique identification of an item. */
export type ItemIdentifiers = {
  /** Amazon FNSKU (Fulfillment Network Stock Keeping Unit) - used by Amazon for inventory management. */
  amazonFnsku?: Maybe<Scalars['String']['output']>;
  /** Default ASIN (Amazon Standard Identification Number) - primary Amazon product identification. */
  defaultAsin?: Maybe<Scalars['String']['output']>;
  /** GTIN (Global Trade Item Number, formerly EAN) - internationally standardized product identification for global trade. */
  gtin?: Maybe<Scalars['String']['output']>;
  /** Hazard number - identifies the type of danger for hazardous goods in transport. */
  hazardNumber?: Maybe<Scalars['String']['output']>;
  /** ISBN (International Standard Book Number) - mainly used for books and other publications. */
  isbn?: Maybe<Scalars['String']['output']>;
  /** JTL-Fulfillment-SKU (JFSKU) - unique identifier in the JTL Fulfillment Network (FFN) for item identification. */
  jfsku?: Maybe<Scalars['String']['output']>;
  /** Manufacturer's item number - the official product number assigned by the manufacturer. */
  manufacturerNumber?: Maybe<Scalars['String']['output']>;
  /** Own identifier - user-defined internal identification for company-specific purposes. */
  ownIdentifier?: Maybe<Scalars['String']['output']>;
  /** Unique item number (Stock Keeping Unit) - the user-assigned main identification of the item. */
  sku: Scalars['String']['output'];
  /** Taric code - customs tariff number for international trade and customs processing. */
  tariccode?: Maybe<Scalars['String']['output']>;
  /** UN number - used for marking dangerous goods in transport. */
  unNumber?: Maybe<Scalars['String']['output']>;
  /** UPC (Universal Product Code) - barcode standard mainly used in North America. */
  upc?: Maybe<Scalars['String']['output']>;
};

export type ItemImage = {
  /** Unique ID to identify an image. */
  blobIdentifier?: Maybe<Scalars['UUID']['output']>;
  /** File size of the image in kilobytes (bytes divided by 1024, truncated to integer). */
  fileSizeKilobytes?: Maybe<Scalars['Int']['output']>;
  /** Original source filename of the image including its extension. */
  filename?: Maybe<Scalars['String']['output']>;
  /** Height of the image in pixels. */
  height?: Maybe<Scalars['Int']['output']>;
  /** Declares the main image of the item. Typically the image with sort order 1. */
  isMainImage: Scalars['Boolean']['output'];
  /** Last modification timestamp of the image. */
  modificationDate?: Maybe<Scalars['DateTime']['output']>;
  /** Platform the image is assigned to. For default images this is 1 (Wawi). */
  platform?: Maybe<Scalars['ID']['output']>;
  /** Download URL for the preview-sized image. */
  previewUrl?: Maybe<Scalars['String']['output']>;
  /** Sort order of the image. */
  sortNumber: Scalars['Int']['output'];
  /** Download Url for the image. */
  url?: Maybe<Scalars['String']['output']>;
  /** Width of the image in pixels. */
  width?: Maybe<Scalars['Int']['output']>;
};

export type ItemImages = {
  /** List of default images assigned to the item. */
  defaultImages: Array<ItemImage>;
  /** List of images assigned to different eBay accounts. */
  ebayImages: Array<EbayImages>;
  /** List of images assigned to different platforms. */
  platformImages: Array<PlatformImages>;
  /** List of images assigned to different saleschannels. */
  saleschannelImages: Array<SaleschannelImages>;
};

/** Single row of the item overview */
export type ItemListItem = {
  /** Additional processing time in days */
  additionalProcessingTime?: Maybe<Scalars['Int']['output']>;
  /** Determines if negative stock is allowed for this item */
  allowNegativeStock: Scalars['Boolean']['output'];
  /** Amazon FNSKU */
  amazonFnsku?: Maybe<Scalars['String']['output']>;
  /** AmazonPrice Net Price */
  amazonPrice: Scalars['Decimal']['output'];
  /** Average purchase price net */
  averagePurchasePriceNet: Scalars['Decimal']['output'];
  /** Base price unit display code */
  basePriceUnit?: Maybe<Scalars['String']['output']>;
  /** Base price value */
  basePriceValue?: Maybe<Scalars['Decimal']['output']>;
  /** Bill of materials ID */
  billOfMaterialsId?: Maybe<Scalars['Int']['output']>;
  /** The item buffer */
  buffer: Scalars['Int']['output'];
  /** Company ID */
  companyId?: Maybe<Scalars['ID']['output']>;
  /** Condition ID */
  conditionId?: Maybe<Scalars['ID']['output']>;
  /** Condition name */
  conditionName?: Maybe<Scalars['String']['output']>;
  /** Country of origin */
  countryOfOrigin?: Maybe<Scalars['String']['output']>;
  /** Creation date of the item */
  createdDate?: Maybe<Scalars['DateTime']['output']>;
  /** Default ASIN of the item */
  defaultAsin?: Maybe<Scalars['String']['output']>;
  /** The id of the default image. */
  defaultImageId?: Maybe<Scalars['ID']['output']>;
  /**
   * Returns the preview URL of the default image for this list row, or null when
   * the item has no default image. The URL is resolved lazily via
   * DefaultImageUrlByBildIdDataLoader and batched across all list rows.
   */
  defaultImageUrl?: Maybe<Scalars['String']['output']>;
  /** Name of the Default Supplier */
  defaultSupplier?: Maybe<Scalars['String']['output']>;
  /** Default supplier ID */
  defaultSupplierId?: Maybe<Scalars['ID']['output']>;
  /** Delivery status name */
  deliveryStatus?: Maybe<Scalars['String']['output']>;
  /** Item description (first 255 chars) */
  description?: Maybe<Scalars['String']['output']>;
  /** EbayPrice Net Price */
  ebayPrice: Scalars['Decimal']['output'];
  /** Stock in eBay listings */
  ebayStock: Scalars['Decimal']['output'];
  /** GTIN (former EAN) of the item */
  gtin?: Maybe<Scalars['String']['output']>;
  /** The Item HasBatch */
  hasBatch: Scalars['Boolean']['output'];
  /** Determines if the item is working with best before date (MHD) */
  hasBestBeforeDate: Scalars['Boolean']['output'];
  /** Has minimum stock level */
  hasMinimumStock: Scalars['Boolean']['output'];
  /** HazardNumber of the item */
  hazardNumber?: Maybe<Scalars['String']['output']>;
  /** Item height */
  height: Scalars['Decimal']['output'];
  /** Item id */
  id: Scalars['ID']['output'];
  /**
   * Returns the full image structure (default, platform, saleschannel and eBay buckets)
   * associated with this list row. The DataLoader always returns a value (possibly empty)
   * for any requested key, so the field never resolves to null.
   */
  images: ItemImages;
  /** Indicates if the item is active */
  isActive: Scalars['Boolean']['output'];
  /** Is bill of materials */
  isBillOfMaterials: Scalars['Boolean']['output'];
  /** Is bill of materials component */
  isBillOfMaterialsComponent: Scalars['Boolean']['output'];
  /** Is blocked for order suggestions */
  isBlockedForOrderSuggestions: Scalars['Boolean']['output'];
  /** Automatic delivery time calculation active */
  isDeliveryTimeAutomatic: Scalars['Boolean']['output'];
  /** Determines if the item is working with split quantities in stock */
  isDivisible: Scalars['Boolean']['output'];
  /** Determines if the item is being shared in the JTL Fulfillment Network */
  isFulfillmentActive: Scalars['Boolean']['output'];
  /** Determines if the item is managed by this client */
  isFulfillmentOwn: Scalars['Boolean']['output'];
  /** Determines if the item is working with inventory management */
  isInventoryManagementActive: Scalars['Boolean']['output'];
  /** Is new item flag */
  isNew: Scalars['Boolean']['output'];
  /** Is on price list flag */
  isOnPriceList: Scalars['Boolean']['output'];
  /** No order process flag */
  isOrderProcessProhibited: Scalars['Boolean']['output'];
  /** If the item uses serial number management. */
  isSerialNumberManaged: Scalars['Boolean']['output'];
  /** Is active in at least one shop */
  isShopActive: Scalars['Boolean']['output'];
  /** Is top item flag */
  isTopItem: Scalars['Boolean']['output'];
  /** Is variation child */
  isVariationChild: Scalars['Boolean']['output'];
  /** Is variation parent */
  isVariationParent: Scalars['Boolean']['output'];
  /** ISBN of the item */
  isbn?: Maybe<Scalars['String']['output']>;
  /** Item id for category search */
  itemIdForCategoryItemId?: Maybe<Scalars['ID']['output']>;
  /** Identifier for JTL Fulfillment Network */
  jfsku?: Maybe<Scalars['String']['output']>;
  /** Label names */
  labels?: Maybe<Scalars['String']['output']>;
  /** Language ID for descriptions */
  languageId?: Maybe<Scalars['ID']['output']>;
  /** Name of the last editor */
  lastEditor?: Maybe<Scalars['String']['output']>;
  /** Date of last purchase */
  lastPurchaseDate?: Maybe<Scalars['DateTime']['output']>;
  /** Last Purchase Net Price */
  lastPurchasePrice: Scalars['Decimal']['output'];
  /** Item length */
  length: Scalars['Decimal']['output'];
  /** Manual delivery time in days */
  manualDeliveryTimeDays?: Maybe<Scalars['Int']['output']>;
  /** Manufacturer ID */
  manufacturerId?: Maybe<Scalars['ID']['output']>;
  /** Name of the manufacturer */
  manufacturerName?: Maybe<Scalars['String']['output']>;
  /** Manufacturer number of the item */
  manufacturerNumber?: Maybe<Scalars['String']['output']>;
  /** Measurement unit name */
  measurementUnit?: Maybe<Scalars['String']['output']>;
  /** Meta description for SEO (first 255 chars) */
  metaDescription?: Maybe<Scalars['String']['output']>;
  /** Meta keywords for SEO (first 255 chars) */
  metaKeywords?: Maybe<Scalars['String']['output']>;
  /** Minimum order quantity */
  minimumOrderQuantity: Scalars['Decimal']['output'];
  /** The Item minimum stock level */
  minimumStock: Scalars['Decimal']['output'];
  /** Last modification date (date only) */
  modifiedDate?: Maybe<Scalars['DateTime']['output']>;
  /** Last modification timestamp (date and time) */
  modifiedTimestamp?: Maybe<Scalars['DateTime']['output']>;
  /** Name of the item in the requested language */
  name?: Maybe<Scalars['String']['output']>;
  /** Notes of the item */
  notes?: Maybe<Scalars['String']['output']>;
  /** Parent item ID (for variation children) */
  parentItemId?: Maybe<Scalars['ID']['output']>;
  /** Product group ID */
  productGroupId?: Maybe<Scalars['ID']['output']>;
  /** Name of the ProductGroup */
  productGroupName?: Maybe<Scalars['String']['output']>;
  /** Profit of this item */
  profit?: Maybe<Scalars['Decimal']['output']>;
  /** Profit in percent */
  profitPercent: Scalars['Decimal']['output'];
  /** Purchase interval */
  purchaseInterval: Scalars['Decimal']['output'];
  /** Release date of the item */
  releaseDate?: Maybe<Scalars['DateTime']['output']>;
  /** Sales packaging unit (VPE) */
  salesPackagingUnit?: Maybe<Scalars['Byte']['output']>;
  /** Sales price gross (including tax) */
  salesPriceGross: Scalars['Decimal']['output'];
  /** Item Net Price */
  salesPriceNet: Scalars['Decimal']['output'];
  /** Serial number tracking flag */
  serialNumberTrackingMode: SerialNumberTrackingMode;
  /** Series name */
  series?: Maybe<Scalars['String']['output']>;
  /** Shipping class ID */
  shippingClassId?: Maybe<Scalars['ID']['output']>;
  /** Shipping class name */
  shippingClassName?: Maybe<Scalars['String']['output']>;
  /** Shipping weight */
  shippingWeight: Scalars['Decimal']['output'];
  /** Short description (first 255 chars) */
  shortDescription?: Maybe<Scalars['String']['output']>;
  /** Item number */
  sku: Scalars['String']['output'];
  /** Sort number for display ordering */
  sortNumber: Scalars['Int']['output'];
  /** Special price status (0 = no special price, 1 = expired, 2 = active) */
  specialPriceStatus: Scalars['Int']['output'];
  /** Available stock */
  stockAvailable: Scalars['Decimal']['output'];
  /** Stock in Amazon offers */
  stockInAmazonOffers: Scalars['Int']['output'];
  /** Total stock in orders */
  stockInOrders: Scalars['Decimal']['output'];
  /** Stock incoming */
  stockIncoming: Scalars['Decimal']['output'];
  /** Stock on purchase list */
  stockOnPurchaseList: Scalars['Decimal']['output'];
  /** Own Stock (without children/variations) */
  stockOwn: Scalars['Decimal']['output'];
  /** Total stock reserved */
  stockReservedTotal: Scalars['Decimal']['output'];
  /** Total stock in all warehouses */
  stockTotal: Scalars['Decimal']['output'];
  /** UVP */
  suggestedRetailPrice: Scalars['Decimal']['output'];
  /** TaricCode of the item */
  taricCode?: Maybe<Scalars['String']['output']>;
  /** Tax class ID */
  taxClassId?: Maybe<Scalars['ID']['output']>;
  /** Name of the tax class */
  taxClassName?: Maybe<Scalars['String']['output']>;
  /** Title tag for SEO (first 255 chars) */
  titleTag?: Maybe<Scalars['String']['output']>;
  /** UNNumber of the item */
  unNumber?: Maybe<Scalars['String']['output']>;
  /** Sales unit name */
  unit?: Maybe<Scalars['String']['output']>;
  /** UPC of the item */
  upc?: Maybe<Scalars['String']['output']>;
  /** Item weight (without packaging) */
  weight: Scalars['Decimal']['output'];
  /** Item width */
  width: Scalars['Decimal']['output'];
};

/** Single row of the item overview */
export type ItemListItemFilterInput = {
  /** Additional processing time in days */
  additionalProcessingTime?: InputMaybe<ComparableNullableOfInt32OperationFilterInput>;
  /** Determines if negative stock is allowed for this item */
  allowNegativeStock?: InputMaybe<ComparableBooleanOperationFilterInput>;
  /** Amazon FNSKU */
  amazonFnsku?: InputMaybe<StringOperationFilterInput>;
  /** AmazonPrice Net Price */
  amazonPrice?: InputMaybe<ComparableDecimalOperationFilterInput>;
  and?: InputMaybe<Array<ItemListItemFilterInput>>;
  /** Average purchase price net */
  averagePurchasePriceNet?: InputMaybe<ComparableDecimalOperationFilterInput>;
  /** Base price unit display code */
  basePriceUnit?: InputMaybe<StringOperationFilterInput>;
  /** Base price value */
  basePriceValue?: InputMaybe<ComparableNullableOfDecimalOperationFilterInput>;
  /** Bill of materials ID */
  billOfMaterialsId?: InputMaybe<ComparableNullableOfInt32OperationFilterInput>;
  /** The item buffer */
  buffer?: InputMaybe<ComparableInt32OperationFilterInput>;
  /** Company ID */
  companyId?: InputMaybe<ComparableFirmaKeyOperationFilterInput>;
  /** Condition ID */
  conditionId?: InputMaybe<ComparableZustandKeyOperationFilterInput>;
  /** Condition name */
  conditionName?: InputMaybe<StringOperationFilterInput>;
  /** Country of origin */
  countryOfOrigin?: InputMaybe<StringOperationFilterInput>;
  /** Creation date of the item */
  createdDate?: InputMaybe<ComparableNullableOfDateTimeOffsetOperationFilterInput>;
  /** Default ASIN of the item */
  defaultAsin?: InputMaybe<StringOperationFilterInput>;
  /** The id of the default image. */
  defaultImageId?: InputMaybe<ComparableBildKeyOperationFilterInput>;
  /** Name of the Default Supplier */
  defaultSupplier?: InputMaybe<StringOperationFilterInput>;
  /** Default supplier ID */
  defaultSupplierId?: InputMaybe<ComparableLieferantKeyOperationFilterInput>;
  /** Delivery status name */
  deliveryStatus?: InputMaybe<StringOperationFilterInput>;
  /** Item description (first 255 chars) */
  description?: InputMaybe<StringOperationFilterInput>;
  /** EbayPrice Net Price */
  ebayPrice?: InputMaybe<ComparableDecimalOperationFilterInput>;
  /** Stock in eBay listings */
  ebayStock?: InputMaybe<ComparableDecimalOperationFilterInput>;
  /** GTIN (former EAN) of the item */
  gtin?: InputMaybe<StringOperationFilterInput>;
  /** The Item HasBatch */
  hasBatch?: InputMaybe<ComparableBooleanOperationFilterInput>;
  /** Determines if the item is working with best before date (MHD) */
  hasBestBeforeDate?: InputMaybe<ComparableBooleanOperationFilterInput>;
  /** Has minimum stock level */
  hasMinimumStock?: InputMaybe<ComparableBooleanOperationFilterInput>;
  /** HazardNumber of the item */
  hazardNumber?: InputMaybe<StringOperationFilterInput>;
  /** Item height */
  height?: InputMaybe<ComparableDecimalOperationFilterInput>;
  /** Item id */
  id?: InputMaybe<ComparableArtikelKeyOperationFilterInput>;
  /** Indicates if the item is active */
  isActive?: InputMaybe<ComparableBooleanOperationFilterInput>;
  /** Is bill of materials */
  isBillOfMaterials?: InputMaybe<ComparableBooleanOperationFilterInput>;
  /** Is bill of materials component */
  isBillOfMaterialsComponent?: InputMaybe<ComparableBooleanOperationFilterInput>;
  /** Is blocked for order suggestions */
  isBlockedForOrderSuggestions?: InputMaybe<ComparableBooleanOperationFilterInput>;
  /** Automatic delivery time calculation active */
  isDeliveryTimeAutomatic?: InputMaybe<ComparableBooleanOperationFilterInput>;
  /** Determines if the item is working with split quantities in stock */
  isDivisible?: InputMaybe<ComparableBooleanOperationFilterInput>;
  /** Determines if the item is being shared in the JTL Fulfillment Network */
  isFulfillmentActive?: InputMaybe<ComparableBooleanOperationFilterInput>;
  /** Determines if the item is managed by this client */
  isFulfillmentOwn?: InputMaybe<ComparableBooleanOperationFilterInput>;
  /** Determines if the item is working with inventory management */
  isInventoryManagementActive?: InputMaybe<ComparableBooleanOperationFilterInput>;
  /** Is new item flag */
  isNew?: InputMaybe<ComparableBooleanOperationFilterInput>;
  /** Is on price list flag */
  isOnPriceList?: InputMaybe<ComparableBooleanOperationFilterInput>;
  /** No order process flag */
  isOrderProcessProhibited?: InputMaybe<ComparableBooleanOperationFilterInput>;
  /** If the item uses serial number management. */
  isSerialNumberManaged?: InputMaybe<ComparableBooleanOperationFilterInput>;
  /** Is active in at least one shop */
  isShopActive?: InputMaybe<ComparableBooleanOperationFilterInput>;
  /** Is top item flag */
  isTopItem?: InputMaybe<ComparableBooleanOperationFilterInput>;
  /** Is variation child */
  isVariationChild?: InputMaybe<ComparableBooleanOperationFilterInput>;
  /** Is variation parent */
  isVariationParent?: InputMaybe<ComparableBooleanOperationFilterInput>;
  /** ISBN of the item */
  isbn?: InputMaybe<StringOperationFilterInput>;
  /** Item id for category search */
  itemIdForCategoryItemId?: InputMaybe<ComparableArtikelKeyOperationFilterInput>;
  /** Identifier for JTL Fulfillment Network */
  jfsku?: InputMaybe<StringOperationFilterInput>;
  /** Label names */
  labels?: InputMaybe<StringOperationFilterInput>;
  /** Language ID for descriptions */
  languageId?: InputMaybe<ComparableSpracheKeyOperationFilterInput>;
  /** Name of the last editor */
  lastEditor?: InputMaybe<StringOperationFilterInput>;
  /** Date of last purchase */
  lastPurchaseDate?: InputMaybe<ComparableNullableOfDateTimeOffsetOperationFilterInput>;
  /** Last Purchase Net Price */
  lastPurchasePrice?: InputMaybe<ComparableDecimalOperationFilterInput>;
  /** Item length */
  length?: InputMaybe<ComparableDecimalOperationFilterInput>;
  /** Manual delivery time in days */
  manualDeliveryTimeDays?: InputMaybe<ComparableNullableOfInt32OperationFilterInput>;
  /** Manufacturer ID */
  manufacturerId?: InputMaybe<ComparableHerstellerKeyOperationFilterInput>;
  /** Name of the manufacturer */
  manufacturerName?: InputMaybe<StringOperationFilterInput>;
  /** Manufacturer number of the item */
  manufacturerNumber?: InputMaybe<StringOperationFilterInput>;
  /** Measurement unit name */
  measurementUnit?: InputMaybe<StringOperationFilterInput>;
  /** Meta description for SEO (first 255 chars) */
  metaDescription?: InputMaybe<StringOperationFilterInput>;
  /** Meta keywords for SEO (first 255 chars) */
  metaKeywords?: InputMaybe<StringOperationFilterInput>;
  /** Minimum order quantity */
  minimumOrderQuantity?: InputMaybe<ComparableDecimalOperationFilterInput>;
  /** The Item minimum stock level */
  minimumStock?: InputMaybe<ComparableDecimalOperationFilterInput>;
  /** Last modification date (date only) */
  modifiedDate?: InputMaybe<ComparableNullableOfDateTimeOffsetOperationFilterInput>;
  /** Last modification timestamp (date and time) */
  modifiedTimestamp?: InputMaybe<ComparableNullableOfDateTimeOffsetOperationFilterInput>;
  /** Name of the item in the requested language */
  name?: InputMaybe<StringOperationFilterInput>;
  /** Notes of the item */
  notes?: InputMaybe<StringOperationFilterInput>;
  or?: InputMaybe<Array<ItemListItemFilterInput>>;
  /** Parent item ID (for variation children) */
  parentItemId?: InputMaybe<ComparableArtikelKeyOperationFilterInput>;
  /** Product group ID */
  productGroupId?: InputMaybe<ComparableWarengruppeKeyOperationFilterInput>;
  /** Name of the ProductGroup */
  productGroupName?: InputMaybe<StringOperationFilterInput>;
  /** Profit of this item */
  profit?: InputMaybe<ComparableNullableOfDecimalOperationFilterInput>;
  /** Profit in percent */
  profitPercent?: InputMaybe<ComparableDecimalOperationFilterInput>;
  /** Purchase interval */
  purchaseInterval?: InputMaybe<ComparableDecimalOperationFilterInput>;
  /** Release date of the item */
  releaseDate?: InputMaybe<ComparableNullableOfDateTimeOffsetOperationFilterInput>;
  /** Sales packaging unit (VPE) */
  salesPackagingUnit?: InputMaybe<ComparableNullableOfByteOperationFilterInput>;
  /** Sales price gross (including tax) */
  salesPriceGross?: InputMaybe<ComparableDecimalOperationFilterInput>;
  /** Item Net Price */
  salesPriceNet?: InputMaybe<ComparableDecimalOperationFilterInput>;
  /** Serial number tracking flag */
  serialNumberTrackingMode?: InputMaybe<ComparableSerialNumberTrackingModeOperationFilterInput>;
  /** Series name */
  series?: InputMaybe<StringOperationFilterInput>;
  /** Shipping class ID */
  shippingClassId?: InputMaybe<ComparableVersandklasseKeyOperationFilterInput>;
  /** Shipping class name */
  shippingClassName?: InputMaybe<StringOperationFilterInput>;
  /** Shipping weight */
  shippingWeight?: InputMaybe<ComparableDecimalOperationFilterInput>;
  /** Short description (first 255 chars) */
  shortDescription?: InputMaybe<StringOperationFilterInput>;
  /** Item number */
  sku?: InputMaybe<StringOperationFilterInput>;
  /** Sort number for display ordering */
  sortNumber?: InputMaybe<ComparableInt32OperationFilterInput>;
  /** Special price status (0 = no special price, 1 = expired, 2 = active) */
  specialPriceStatus?: InputMaybe<ComparableInt32OperationFilterInput>;
  /** Available stock */
  stockAvailable?: InputMaybe<ComparableDecimalOperationFilterInput>;
  /** Stock in Amazon offers */
  stockInAmazonOffers?: InputMaybe<ComparableInt32OperationFilterInput>;
  /** Total stock in orders */
  stockInOrders?: InputMaybe<ComparableDecimalOperationFilterInput>;
  /** Stock incoming */
  stockIncoming?: InputMaybe<ComparableDecimalOperationFilterInput>;
  /** Stock on purchase list */
  stockOnPurchaseList?: InputMaybe<ComparableDecimalOperationFilterInput>;
  /** Own Stock (without children/variations) */
  stockOwn?: InputMaybe<ComparableDecimalOperationFilterInput>;
  /** Total stock reserved */
  stockReservedTotal?: InputMaybe<ComparableDecimalOperationFilterInput>;
  /** Total stock in all warehouses */
  stockTotal?: InputMaybe<ComparableDecimalOperationFilterInput>;
  /** UVP */
  suggestedRetailPrice?: InputMaybe<ComparableDecimalOperationFilterInput>;
  /** TaricCode of the item */
  taricCode?: InputMaybe<StringOperationFilterInput>;
  /** Tax class ID */
  taxClassId?: InputMaybe<ComparableSteuerklasseKeyOperationFilterInput>;
  /** Name of the tax class */
  taxClassName?: InputMaybe<StringOperationFilterInput>;
  /** Title tag for SEO (first 255 chars) */
  titleTag?: InputMaybe<StringOperationFilterInput>;
  /** UNNumber of the item */
  unNumber?: InputMaybe<StringOperationFilterInput>;
  /** Sales unit name */
  unit?: InputMaybe<StringOperationFilterInput>;
  /** UPC of the item */
  upc?: InputMaybe<StringOperationFilterInput>;
  /** Item weight (without packaging) */
  weight?: InputMaybe<ComparableDecimalOperationFilterInput>;
  /** Item width */
  width?: InputMaybe<ComparableDecimalOperationFilterInput>;
};

/** Single row of the item overview */
export type ItemListItemSortInput = {
  /** Additional processing time in days */
  additionalProcessingTime?: InputMaybe<SortEnumType>;
  /** Determines if negative stock is allowed for this item */
  allowNegativeStock?: InputMaybe<SortEnumType>;
  /** Amazon FNSKU */
  amazonFnsku?: InputMaybe<SortEnumType>;
  /** AmazonPrice Net Price */
  amazonPrice?: InputMaybe<SortEnumType>;
  /** Average purchase price net */
  averagePurchasePriceNet?: InputMaybe<SortEnumType>;
  /** Base price unit display code */
  basePriceUnit?: InputMaybe<SortEnumType>;
  /** Base price value */
  basePriceValue?: InputMaybe<SortEnumType>;
  /** Bill of materials ID */
  billOfMaterialsId?: InputMaybe<SortEnumType>;
  /** The item buffer */
  buffer?: InputMaybe<SortEnumType>;
  /** Company ID */
  companyId?: InputMaybe<FirmaKeySortInput>;
  /** Condition ID */
  conditionId?: InputMaybe<ZustandKeySortInput>;
  /** Condition name */
  conditionName?: InputMaybe<SortEnumType>;
  /** Country of origin */
  countryOfOrigin?: InputMaybe<SortEnumType>;
  /** Creation date of the item */
  createdDate?: InputMaybe<SortEnumType>;
  /** Default ASIN of the item */
  defaultAsin?: InputMaybe<SortEnumType>;
  /** The id of the default image. */
  defaultImageId?: InputMaybe<BildKeySortInput>;
  /** Name of the Default Supplier */
  defaultSupplier?: InputMaybe<SortEnumType>;
  /** Default supplier ID */
  defaultSupplierId?: InputMaybe<LieferantKeySortInput>;
  /** Delivery status name */
  deliveryStatus?: InputMaybe<SortEnumType>;
  /** Item description (first 255 chars) */
  description?: InputMaybe<SortEnumType>;
  /** EbayPrice Net Price */
  ebayPrice?: InputMaybe<SortEnumType>;
  /** Stock in eBay listings */
  ebayStock?: InputMaybe<SortEnumType>;
  /** GTIN (former EAN) of the item */
  gtin?: InputMaybe<SortEnumType>;
  /** The Item HasBatch */
  hasBatch?: InputMaybe<SortEnumType>;
  /** Determines if the item is working with best before date (MHD) */
  hasBestBeforeDate?: InputMaybe<SortEnumType>;
  /** Has minimum stock level */
  hasMinimumStock?: InputMaybe<SortEnumType>;
  /** HazardNumber of the item */
  hazardNumber?: InputMaybe<SortEnumType>;
  /** Item height */
  height?: InputMaybe<SortEnumType>;
  /** Item id */
  id?: InputMaybe<ArtikelKeySortInput>;
  /** Indicates if the item is active */
  isActive?: InputMaybe<SortEnumType>;
  /** Is bill of materials */
  isBillOfMaterials?: InputMaybe<SortEnumType>;
  /** Is bill of materials component */
  isBillOfMaterialsComponent?: InputMaybe<SortEnumType>;
  /** Is blocked for order suggestions */
  isBlockedForOrderSuggestions?: InputMaybe<SortEnumType>;
  /** Automatic delivery time calculation active */
  isDeliveryTimeAutomatic?: InputMaybe<SortEnumType>;
  /** Determines if the item is working with split quantities in stock */
  isDivisible?: InputMaybe<SortEnumType>;
  /** Determines if the item is being shared in the JTL Fulfillment Network */
  isFulfillmentActive?: InputMaybe<SortEnumType>;
  /** Determines if the item is managed by this client */
  isFulfillmentOwn?: InputMaybe<SortEnumType>;
  /** Determines if the item is working with inventory management */
  isInventoryManagementActive?: InputMaybe<SortEnumType>;
  /** Is new item flag */
  isNew?: InputMaybe<SortEnumType>;
  /** Is on price list flag */
  isOnPriceList?: InputMaybe<SortEnumType>;
  /** No order process flag */
  isOrderProcessProhibited?: InputMaybe<SortEnumType>;
  /** If the item uses serial number management. */
  isSerialNumberManaged?: InputMaybe<SortEnumType>;
  /** Is active in at least one shop */
  isShopActive?: InputMaybe<SortEnumType>;
  /** Is top item flag */
  isTopItem?: InputMaybe<SortEnumType>;
  /** Is variation child */
  isVariationChild?: InputMaybe<SortEnumType>;
  /** Is variation parent */
  isVariationParent?: InputMaybe<SortEnumType>;
  /** ISBN of the item */
  isbn?: InputMaybe<SortEnumType>;
  /** Item id for category search */
  itemIdForCategoryItemId?: InputMaybe<ArtikelKeySortInput>;
  /** Identifier for JTL Fulfillment Network */
  jfsku?: InputMaybe<SortEnumType>;
  /** Label names */
  labels?: InputMaybe<SortEnumType>;
  /** Language ID for descriptions */
  languageId?: InputMaybe<SpracheKeySortInput>;
  /** Name of the last editor */
  lastEditor?: InputMaybe<SortEnumType>;
  /** Date of last purchase */
  lastPurchaseDate?: InputMaybe<SortEnumType>;
  /** Last Purchase Net Price */
  lastPurchasePrice?: InputMaybe<SortEnumType>;
  /** Item length */
  length?: InputMaybe<SortEnumType>;
  /** Manual delivery time in days */
  manualDeliveryTimeDays?: InputMaybe<SortEnumType>;
  /** Manufacturer ID */
  manufacturerId?: InputMaybe<HerstellerKeySortInput>;
  /** Name of the manufacturer */
  manufacturerName?: InputMaybe<SortEnumType>;
  /** Manufacturer number of the item */
  manufacturerNumber?: InputMaybe<SortEnumType>;
  /** Measurement unit name */
  measurementUnit?: InputMaybe<SortEnumType>;
  /** Meta description for SEO (first 255 chars) */
  metaDescription?: InputMaybe<SortEnumType>;
  /** Meta keywords for SEO (first 255 chars) */
  metaKeywords?: InputMaybe<SortEnumType>;
  /** Minimum order quantity */
  minimumOrderQuantity?: InputMaybe<SortEnumType>;
  /** The Item minimum stock level */
  minimumStock?: InputMaybe<SortEnumType>;
  /** Last modification date (date only) */
  modifiedDate?: InputMaybe<SortEnumType>;
  /** Last modification timestamp (date and time) */
  modifiedTimestamp?: InputMaybe<SortEnumType>;
  /** Name of the item in the requested language */
  name?: InputMaybe<SortEnumType>;
  /** Notes of the item */
  notes?: InputMaybe<SortEnumType>;
  /** Parent item ID (for variation children) */
  parentItemId?: InputMaybe<ArtikelKeySortInput>;
  /** Product group ID */
  productGroupId?: InputMaybe<WarengruppeKeySortInput>;
  /** Name of the ProductGroup */
  productGroupName?: InputMaybe<SortEnumType>;
  /** Profit of this item */
  profit?: InputMaybe<SortEnumType>;
  /** Profit in percent */
  profitPercent?: InputMaybe<SortEnumType>;
  /** Purchase interval */
  purchaseInterval?: InputMaybe<SortEnumType>;
  /** Release date of the item */
  releaseDate?: InputMaybe<SortEnumType>;
  /** Sales packaging unit (VPE) */
  salesPackagingUnit?: InputMaybe<SortEnumType>;
  /** Sales price gross (including tax) */
  salesPriceGross?: InputMaybe<SortEnumType>;
  /** Item Net Price */
  salesPriceNet?: InputMaybe<SortEnumType>;
  /** Serial number tracking flag */
  serialNumberTrackingMode?: InputMaybe<SortEnumType>;
  /** Series name */
  series?: InputMaybe<SortEnumType>;
  /** Shipping class ID */
  shippingClassId?: InputMaybe<VersandklasseKeySortInput>;
  /** Shipping class name */
  shippingClassName?: InputMaybe<SortEnumType>;
  /** Shipping weight */
  shippingWeight?: InputMaybe<SortEnumType>;
  /** Short description (first 255 chars) */
  shortDescription?: InputMaybe<SortEnumType>;
  /** Item number */
  sku?: InputMaybe<SortEnumType>;
  /** Sort number for display ordering */
  sortNumber?: InputMaybe<SortEnumType>;
  /** Special price status (0 = no special price, 1 = expired, 2 = active) */
  specialPriceStatus?: InputMaybe<SortEnumType>;
  /** Available stock */
  stockAvailable?: InputMaybe<SortEnumType>;
  /** Stock in Amazon offers */
  stockInAmazonOffers?: InputMaybe<SortEnumType>;
  /** Total stock in orders */
  stockInOrders?: InputMaybe<SortEnumType>;
  /** Stock incoming */
  stockIncoming?: InputMaybe<SortEnumType>;
  /** Stock on purchase list */
  stockOnPurchaseList?: InputMaybe<SortEnumType>;
  /** Own Stock (without children/variations) */
  stockOwn?: InputMaybe<SortEnumType>;
  /** Total stock reserved */
  stockReservedTotal?: InputMaybe<SortEnumType>;
  /** Total stock in all warehouses */
  stockTotal?: InputMaybe<SortEnumType>;
  /** UVP */
  suggestedRetailPrice?: InputMaybe<SortEnumType>;
  /** TaricCode of the item */
  taricCode?: InputMaybe<SortEnumType>;
  /** Tax class ID */
  taxClassId?: InputMaybe<SteuerklasseKeySortInput>;
  /** Name of the tax class */
  taxClassName?: InputMaybe<SortEnumType>;
  /** Title tag for SEO (first 255 chars) */
  titleTag?: InputMaybe<SortEnumType>;
  /** UNNumber of the item */
  unNumber?: InputMaybe<SortEnumType>;
  /** Sales unit name */
  unit?: InputMaybe<SortEnumType>;
  /** UPC of the item */
  upc?: InputMaybe<SortEnumType>;
  /** Item weight (without packaging) */
  weight?: InputMaybe<SortEnumType>;
  /** Item width */
  width?: InputMaybe<SortEnumType>;
};

/** Defines the physical dimensions and weight specifications of an item for creation. This structure includes all relevant measurements for storage, shipping and product presentation and is used for shipping cost calculations and storage space optimizations. */
export type ItemMeasurements = {
  /** Height of the item in the configured unit of measurement (usually centimeters or millimeters). */
  height: Scalars['Decimal']['output'];
  /** Length of the item in the configured unit of measurement (usually centimeters or millimeters). */
  length: Scalars['Decimal']['output'];
  /** Shipping weight of the item for shipping cost calculation in the configured weight unit (usually kilograms or grams). May differ from the actual item weight. */
  shippingWeight: Scalars['Decimal']['output'];
  /** Actual weight of the item without packaging in the configured weight unit (usually kilograms or grams). */
  weight: Scalars['Decimal']['output'];
  /** Width of the item in the configured unit of measurement (usually centimeters or millimeters). */
  width: Scalars['Decimal']['output'];
};

/** Defines a single price with tiering options and discount possibilities. This structure forms the basis for complex price structures with volume discounts and percentage price reductions from the standard price. */
export type ItemPrice = {
  /** Minimum quantity from which this price applies - enables tier prices based on order quantity (e.g., from 10 pieces). */
  fromQuantity: Scalars['Int']['output'];
  /** Net price for this price tier without taxes - the actual selling price for the specified quantity tier. */
  netPrice: Scalars['Decimal']['output'];
  /** Percentage discount on the standard price - indicates by what percentage the standard price is reduced for this price tier. Used as an alternative to NetPrice. */
  reduceStandardPriceByPercent: Scalars['Decimal']['output'];
};

/** Price details for an item. */
export type ItemPriceDetails = {
  /** The latest net sales price of the item for a specific customer. */
  customersLatestSalesPriceNet?: Maybe<Scalars['Decimal']['output']>;
  /** The default net sales price of the item. */
  defaultSalesPriceNet?: Maybe<Scalars['Decimal']['output']>;
  /** Unique ID to identify an item. */
  itemId: Scalars['ID']['output'];
  /** The latest purchase price of the item. */
  latestPurchasePriceNet?: Maybe<Scalars['Decimal']['output']>;
  /** The latest net sales price of the item. */
  latestSalesPriceNet?: Maybe<Scalars['Decimal']['output']>;
  /** The purchase price of the item. */
  purchasePriceNet?: Maybe<Scalars['Decimal']['output']>;
};

/** Defines the complete price structure of an item for creation. This structure includes all price information for different sales channels, customer groups and individual customer prices as well as basic price information. */
export type ItemPrices = {
  /** Amazon-specific selling price - special price for Amazon sales. */
  amazonPrice: Scalars['Decimal']['output'];
  /** List of customer-specific prices - allows individual price agreements for specific customers. */
  customerPrices: Array<ItemCustomerPrices>;
  /** List of default prices for different customer groups - these prices serve as fallback when no more specific prices are defined. */
  defaultPrices: Array<ItemCustomerGroupPrices>;
  /** eBay-specific selling price - special price for eBay sales. */
  ebayPrice: Scalars['Decimal']['output'];
  /** Indicates whether discounts should be ignored for this item. When set to true, no automatic discounts will be applied to the item prices. */
  ignoreDiscounts: Scalars['Boolean']['output'];
  /** Net purchase price without taxes - the price at which the item was purchased. */
  purchasePriceNet: Scalars['Decimal']['output'];
  /** List of sales channel-specific prices - enables different pricing for various sales channels or shops. */
  salesChannelPrices: Array<ItemSaleschannelPrices>;
  /** Net sales price of the item without taxes and discounts - the basic selling price of the item. */
  salesPriceNet: Scalars['Decimal']['output'];
  /** Manufacturer's suggested retail price (MSRP) - the selling price recommended by the manufacturer. */
  suggestedRetailPrice: Scalars['Decimal']['output'];
};

/** Defines sales channel-specific special prices for an item. This structure enables different promotional pricing for a specific sales channel or shop with customer group-related special price structures. */
export type ItemSalesChannelSpecialPrices = {
  /** Key of the sales channel that identifies the specific sales channel or shop for which this special price structure applies. */
  salesChannelId: Scalars['ID']['output'];
  /** List of special prices for different customer groups within this sales channel - enables differentiated promotional pricing by customer groups. */
  specialPrices: Array<ItemCustomerGroupSpecialPrice>;
};

/** Defines sales channel-specific prices for an item. This structure enables different pricing for various sales channels or shops with customer group-related price structures. */
export type ItemSaleschannelPrices = {
  /** List of prices for different customer groups within this sales channel - enables differentiated pricing by customer groups. */
  customerGroupPrices: Array<ItemCustomerGroupPrices>;
  /** Indicates whether this sales channel is active for the item - determines whether the item can be sold in this sales channel. */
  isActive: Scalars['Boolean']['output'];
  /** Key of the sales channel that identifies the specific sales channel or shop for which this price structure applies. */
  saleschannelId: Scalars['ID']['output'];
};

/** An enum of all supported item search fields. */
export type ItemSearchField =
  /** The item ASIN. */
  | 'ASIN'
  /** The item's container GTIN. */
  | 'CONTAINER_GTIN'
  /** The item's container UPC. */
  | 'CONTAINER_UPC'
  /** The item FNSKU. */
  | 'FNSKU'
  /** The item GTIN (former EAN). */
  | 'GTIN'
  /** The item ISBN. */
  | 'ISBN'
  /** The item SKU. */
  | 'ITEM_NUMBER'
  /** The item JFSKU. */
  | 'JFSKU'
  /** The item number of the manufacturer (HAN). */
  | 'MANUFACTURER_NUMBER'
  /** The shop search terms. */
  | 'META_KEYWORDS'
  /** The item name. */
  | 'NAME'
  /** The item subset number. */
  | 'SUBSET_NUMBER'
  /** The item's supplier item id. */
  | 'SUPPLIER_ITEM_NUMBER'
  /** The item UPC. */
  | 'UPC';

/** Specifies whether item properties should be replaced or attached when copying. */
export type ItemSettingCopyAction =
  /** Attaches/appends the copied information to existing data without replacing it. */
  | 'ATTACH'
  /** Replaces all existing information with the copied data. */
  | 'REPLACE';

/** Defines the special prices (promotional prices) structure of an item. This structure includes time-based and stock-based special pricing for different sales channels and customer groups, as well as Amazon-specific special prices. */
export type ItemSpecialPrices = {
  /** Date until which the special price remains active. The special price will expire after this date. Only evaluated if IsEndDateActive is true. */
  endDate?: Maybe<Scalars['DateTime']['output']>;
  /** Indicates whether special prices are active for this item. When set to true, the special price rules defined below will be applied according to their conditions. */
  isActive: Scalars['Boolean']['output'];
  /** Indicates whether the end date should be considered. If false, the special price has no expiration date. */
  isEndDateActive: Scalars['Boolean']['output'];
  /** Indicates whether the stock restriction should be applied. When true, the special price is only active if the stock level is greater than or equal to MinimumStockQuantity. Can only be activated for items that use stock management. */
  isStockRestrictionActive: Scalars['Boolean']['output'];
  /** Minimum stock quantity that must be available for the special price to remain active. Only evaluated if IsStockRestrictionActive is true. */
  minimumStockQuantity?: Maybe<Scalars['Int']['output']>;
  /** List of sales channel-specific special prices - enables different promotional pricing for various sales channels or shops with customer group differentiation. */
  salesChannelSpecialPrices: Array<ItemSalesChannelSpecialPrices>;
  /** Date from which the special price becomes active. The special price will only be valid from this date onwards. */
  startDate?: Maybe<Scalars['DateTime']['output']>;
};

/** Defines the storage and inventory management constraints of an item. This structure includes settings for negative stock handling, inventory management, serial numbers, batch tracking, and best-before date management. */
export type ItemStorageConstraints = {
  /** Allows selling a higher quantity of the item than is actually in stock. This global setting must be activated first before platform-specific or sales channel-specific negative stock settings can be enabled. */
  allowNegativeStock: Scalars['Boolean']['output'];
  /** Item buffer quantity - defines a safety stock buffer that is reserved and not available for sale. This helps prevent overselling and ensures availability for important orders. */
  buffer?: Maybe<Scalars['Int']['output']>;
  /** Global minimum stock level across all warehouses. When the total stock falls below this value, the item is flagged for reordering. Used for automatic order suggestions and low-stock warnings. */
  globalMinimumStockLevel: Scalars['Decimal']['output'];
  /** Indicates whether the item uses batch management. When enabled, the item requires batch numbers to be assigned for each stock movement to enable tracking and traceability. */
  hasBatch: Scalars['Boolean']['output'];
  /** Determines if the item is working with best-before date (MHD - Mindesthaltbarkeitsdatum) management. When enabled, stock items must have an assigned best-before date for tracking perishable goods. */
  isBestBeforeManaged: Scalars['Boolean']['output'];
  /** Determines if the item is working with inventory management. When active, stock levels are tracked and managed; when inactive, the item is treated as always available regardless of stock levels. */
  isInventoryManagementActive: Scalars['Boolean']['output'];
  /** Determines if the item can be sold in split quantities (fractional units). When enabled, stock can be managed in decimal quantities (e.g., 2.5 pieces) instead of only whole numbers. */
  isStockDivisible: Scalars['Boolean']['output'];
  /** List of platform-specific negative stock settings. Activates the ability to sell a higher quantity of the item for specific platforms (e.g., eBay, Amazon). AllowNegativeStock must be activated as well for these settings to take effect. */
  itemPlatformNegativeStocks: Array<NegativeStockPlatform>;
  /** List of sales channel-specific negative stock settings. Activates the ability to sell a higher quantity of the item for specific sales channels or shops. AllowNegativeStock must be activated as well for these settings to take effect. */
  itemSalesChannelNegativeStocks: Array<NegativeStockSalesChannel>;
  /** Determines the type of serial number processing. Defines whether serial numbers are inactive, active, or tracked for this item. */
  serialNumberType: SerialNumberType;
};

export type ItemSupplier = {
  /** Delivery time for this item at the supplier (in days). */
  deliveryTimeInDays?: Maybe<Scalars['Int']['output']>;
  /** Whether to include the supplier's stock in own inventory. */
  includeSupplierStock: Scalars['Boolean']['output'];
  /** Indicates if this item uses dropshipping from the supplier. */
  isDropshippingActive: Scalars['Boolean']['output'];
  /** Minimum purchase quantity of the item at the supplier. */
  minimumPurchaseQuantity?: Maybe<Scalars['Int']['output']>;
  /** Net purchase price of the item at the supplier. */
  netPurchasePrice: Scalars['Decimal']['output'];
  /** Additional notes (max 512 characters). */
  notes?: Maybe<Scalars['String']['output']>;
  /** Description of the packaging unit. */
  packageUnitDescription?: Maybe<Scalars['String']['output']>;
  /** Quantity per packaging unit. */
  packageUnitQuantity?: Maybe<Scalars['Decimal']['output']>;
  /** Purchase interval for this item at the supplier. */
  purchaseInterval: Scalars['Decimal']['output'];
  /** Scale prices defined by the supplier for this item. */
  scalePrices: Array<SupplierPrice>;
  /** Stock level of the item at the supplier. */
  stockLevel: Scalars['Decimal']['output'];
  /** Id of the supplier */
  supplierId: Scalars['ID']['output'];
  /** Name of the item at the supplier (max 255 characters). */
  supplierItemName?: Maybe<Scalars['String']['output']>;
  /** Item number at the supplier (max 255 characters). */
  supplierItemNumber?: Maybe<Scalars['String']['output']>;
  /** Whether to use the supplier's delivery time directly. */
  useSupplierDeliveryTime: Scalars['Boolean']['output'];
  /** VAT rate of the item at the supplier. */
  vatRate: Scalars['Decimal']['output'];
};

export type ItemSupplierListItem = {
  /** Average delivery time based on historical data. */
  averageDeliveryTime: Scalars['Decimal']['output'];
  /** Delivery period as text (max 255 characters). */
  deliveryPeriod?: Maybe<Scalars['String']['output']>;
  /** Delivery time for this item at the supplier (in days). */
  deliveryTimeInDays?: Maybe<Scalars['Int']['output']>;
  /** Id of the item supplier */
  id: Scalars['ID']['output'];
  /** Whether to include the supplier's stock in own inventory. */
  includeSupplierStock: Scalars['Boolean']['output'];
  /** Indicates if this supplier is the default dropshipping supplier for the item. */
  isDefaultDropshippingSupplier: Scalars['Boolean']['output'];
  /** Indicates if this supplier is the default supplier for the item. */
  isDefaultSupplier: Scalars['Boolean']['output'];
  /** Indicates if this item uses dropshipping from the supplier. */
  isDropshippingActive: Scalars['Boolean']['output'];
  /** Indicates if the supplier supports dropshipping. */
  isDropshippingSupported: Scalars['Boolean']['output'];
  /** Id of the item */
  itemId: Scalars['ID']['output'];
  /** Minimum purchase quantity of the item at the supplier. */
  minimumPurchaseQuantity?: Maybe<Scalars['Int']['output']>;
  /** Net purchase price of the item at the supplier. */
  netPurchasePrice: Scalars['Decimal']['output'];
  /** Additional notes (max 512 characters). */
  notes?: Maybe<Scalars['String']['output']>;
  /** Description of the packaging unit. */
  packageUnitDescription?: Maybe<Scalars['String']['output']>;
  /** Quantity per packaging unit. */
  packageUnitQuantity?: Maybe<Scalars['Decimal']['output']>;
  /** Purchase interval for this item at the supplier. */
  purchaseInterval: Scalars['Decimal']['output'];
  /** Scale prices defined by the supplier for this item. */
  scalePrices: Array<ItemSupplierPriceListItem>;
  /** Stock level of the item at the supplier. */
  stockLevel: Scalars['Decimal']['output'];
  /** Date when the stock level was last updated. */
  stockLevelLastModified?: Maybe<Scalars['DateTime']['output']>;
  /** Currency used by the supplier */
  supplierCurrency?: Maybe<Scalars['String']['output']>;
  /** The delivery time of the supplier. */
  supplierDeliveryTimeInDays?: Maybe<Scalars['Int']['output']>;
  /** Id of the supplier */
  supplierId: Scalars['ID']['output'];
  /** Name of the item at the supplier (max 255 characters). */
  supplierItemName?: Maybe<Scalars['String']['output']>;
  /** Item number at the supplier (max 255 characters). */
  supplierItemNumber?: Maybe<Scalars['String']['output']>;
  /** Name of the supplier */
  supplierName?: Maybe<Scalars['String']['output']>;
  /** Whether to use the supplier's delivery time directly. */
  useSupplierDeliveryTime: Scalars['Boolean']['output'];
  /** VAT rate of the item at the supplier. */
  vatRate: Scalars['Decimal']['output'];
};

/** Model Class: ItemSupplierListItem */
export type ItemSupplierListItemFilterInput = {
  and?: InputMaybe<Array<ItemSupplierListItemFilterInput>>;
  /** Average delivery time based on historical data. */
  averageDeliveryTime?: InputMaybe<ComparableDecimalOperationFilterInput>;
  /** Delivery period as text (max 255 characters). */
  deliveryPeriod?: InputMaybe<StringOperationFilterInput>;
  /** Delivery time for this item at the supplier (in days). */
  deliveryTimeInDays?: InputMaybe<ComparableNullableOfInt32OperationFilterInput>;
  /** Id of the item supplier */
  id?: InputMaybe<ComparableLieferantenArtikelKeyOperationFilterInput>;
  /** Whether to include the supplier's stock in own inventory. */
  includeSupplierStock?: InputMaybe<ComparableBooleanOperationFilterInput>;
  /** Indicates if this supplier is the default dropshipping supplier for the item. */
  isDefaultDropshippingSupplier?: InputMaybe<ComparableBooleanOperationFilterInput>;
  /** Indicates if this supplier is the default supplier for the item. */
  isDefaultSupplier?: InputMaybe<ComparableBooleanOperationFilterInput>;
  /** Indicates if this item uses dropshipping from the supplier. */
  isDropshippingActive?: InputMaybe<ComparableBooleanOperationFilterInput>;
  /** Indicates if the supplier supports dropshipping. */
  isDropshippingSupported?: InputMaybe<ComparableBooleanOperationFilterInput>;
  /** Id of the item */
  itemId?: InputMaybe<ComparableArtikelKeyOperationFilterInput>;
  /** Minimum purchase quantity of the item at the supplier. */
  minimumPurchaseQuantity?: InputMaybe<ComparableNullableOfInt32OperationFilterInput>;
  /** Net purchase price of the item at the supplier. */
  netPurchasePrice?: InputMaybe<ComparableDecimalOperationFilterInput>;
  /** Additional notes (max 512 characters). */
  notes?: InputMaybe<StringOperationFilterInput>;
  or?: InputMaybe<Array<ItemSupplierListItemFilterInput>>;
  /** Description of the packaging unit. */
  packageUnitDescription?: InputMaybe<StringOperationFilterInput>;
  /** Quantity per packaging unit. */
  packageUnitQuantity?: InputMaybe<ComparableNullableOfDecimalOperationFilterInput>;
  /** Purchase interval for this item at the supplier. */
  purchaseInterval?: InputMaybe<ComparableDecimalOperationFilterInput>;
  /** Stock level of the item at the supplier. */
  stockLevel?: InputMaybe<ComparableDecimalOperationFilterInput>;
  /** Date when the stock level was last updated. */
  stockLevelLastModified?: InputMaybe<ComparableNullableOfDateTimeOperationFilterInput>;
  /** Currency used by the supplier */
  supplierCurrency?: InputMaybe<StringOperationFilterInput>;
  /** The delivery time of the supplier. */
  supplierDeliveryTimeInDays?: InputMaybe<ComparableNullableOfInt32OperationFilterInput>;
  /** Id of the supplier */
  supplierId?: InputMaybe<ComparableLieferantKeyOperationFilterInput>;
  /** Name of the item at the supplier (max 255 characters). */
  supplierItemName?: InputMaybe<StringOperationFilterInput>;
  /** Item number at the supplier (max 255 characters). */
  supplierItemNumber?: InputMaybe<StringOperationFilterInput>;
  /** Name of the supplier */
  supplierName?: InputMaybe<StringOperationFilterInput>;
  /** Whether to use the supplier's delivery time directly. */
  useSupplierDeliveryTime?: InputMaybe<ComparableBooleanOperationFilterInput>;
  /** VAT rate of the item at the supplier. */
  vatRate?: InputMaybe<ComparableDecimalOperationFilterInput>;
};

/** Model Class: ItemSupplierListItem */
export type ItemSupplierListItemSortInput = {
  /** Average delivery time based on historical data. */
  averageDeliveryTime?: InputMaybe<SortEnumType>;
  /** Delivery period as text (max 255 characters). */
  deliveryPeriod?: InputMaybe<SortEnumType>;
  /** Delivery time for this item at the supplier (in days). */
  deliveryTimeInDays?: InputMaybe<SortEnumType>;
  /** Id of the item supplier */
  id?: InputMaybe<LieferantenArtikelKeySortInput>;
  /** Whether to include the supplier's stock in own inventory. */
  includeSupplierStock?: InputMaybe<SortEnumType>;
  /** Indicates if this supplier is the default dropshipping supplier for the item. */
  isDefaultDropshippingSupplier?: InputMaybe<SortEnumType>;
  /** Indicates if this supplier is the default supplier for the item. */
  isDefaultSupplier?: InputMaybe<SortEnumType>;
  /** Indicates if this item uses dropshipping from the supplier. */
  isDropshippingActive?: InputMaybe<SortEnumType>;
  /** Indicates if the supplier supports dropshipping. */
  isDropshippingSupported?: InputMaybe<SortEnumType>;
  /** Id of the item */
  itemId?: InputMaybe<ArtikelKeySortInput>;
  /** Minimum purchase quantity of the item at the supplier. */
  minimumPurchaseQuantity?: InputMaybe<SortEnumType>;
  /** Net purchase price of the item at the supplier. */
  netPurchasePrice?: InputMaybe<SortEnumType>;
  /** Additional notes (max 512 characters). */
  notes?: InputMaybe<SortEnumType>;
  /** Description of the packaging unit. */
  packageUnitDescription?: InputMaybe<SortEnumType>;
  /** Quantity per packaging unit. */
  packageUnitQuantity?: InputMaybe<SortEnumType>;
  /** Purchase interval for this item at the supplier. */
  purchaseInterval?: InputMaybe<SortEnumType>;
  /** Stock level of the item at the supplier. */
  stockLevel?: InputMaybe<SortEnumType>;
  /** Date when the stock level was last updated. */
  stockLevelLastModified?: InputMaybe<SortEnumType>;
  /** Currency used by the supplier */
  supplierCurrency?: InputMaybe<SortEnumType>;
  /** The delivery time of the supplier. */
  supplierDeliveryTimeInDays?: InputMaybe<SortEnumType>;
  /** Id of the supplier */
  supplierId?: InputMaybe<LieferantKeySortInput>;
  /** Name of the item at the supplier (max 255 characters). */
  supplierItemName?: InputMaybe<SortEnumType>;
  /** Item number at the supplier (max 255 characters). */
  supplierItemNumber?: InputMaybe<SortEnumType>;
  /** Name of the supplier */
  supplierName?: InputMaybe<SortEnumType>;
  /** Whether to use the supplier's delivery time directly. */
  useSupplierDeliveryTime?: InputMaybe<SortEnumType>;
  /** VAT rate of the item at the supplier. */
  vatRate?: InputMaybe<SortEnumType>;
};

export type ItemSupplierPriceListItem = {
  /** Quantity from which the price applies. This value is not editable. To change it, a new scale must be created. */
  fromQuantity: Scalars['Decimal']['output'];
  /** Net price for this scale. */
  netPrice: Scalars['Decimal']['output'];
  /** The percentage discount applied in this scale. */
  percentageDiscount: Scalars['Decimal']['output'];
  /** Indicates whether the scale uses a percentage discount of the NetPurchasePrice. */
  usePercentageDiscount: Scalars['Boolean']['output'];
};

export type ItemSuppliers = {
  /** Sets the default supplier for dropshipping for the item. */
  defaultDropshippingSupplier?: Maybe<Scalars['ID']['output']>;
  /** Sets the default supplier for the item. */
  defaultSupplier?: Maybe<Scalars['ID']['output']>;
  /** Assigned suppliers for the item */
  suppliers: Array<ItemSupplier>;
};

/** Single row of the item type information */
export type ItemTypeListItem = {
  /** Indicates whether the item has a configuration attached. */
  hasConfigurationGroup: Scalars['Boolean']['output'];
  /** Indicates whether the item currently has a positive stock quantity. */
  hasStock: Scalars['Boolean']['output'];
  /** Indicates whether the item has variations defined. */
  hasVariations: Scalars['Boolean']['output'];
  /** Item id */
  id: Scalars['ID']['output'];
  /** Indicates whether the item is a bill of materials (BOM / Stückliste). */
  isBillOfMaterials: Scalars['Boolean']['output'];
  /** Indicates whether the item is used as a component within a bill of materials. */
  isBillOfMaterialsComponent: Scalars['Boolean']['output'];
  /** Indicates whether the item is a configuration component. */
  isConfigurationComponent: Scalars['Boolean']['output'];
  /** Indicates whether the item can be divided into partial quantities. */
  isDivisibleStock: Scalars['Boolean']['output'];
  /** Indicates whether the item is a packaging item. */
  isPackaging: Scalars['Boolean']['output'];
  /** Indicates whether the item requires serial number tracking. */
  isSerialNumberItem: Scalars['Boolean']['output'];
  /** Indicates whether the item is managed as a stock item. */
  isStockItem: Scalars['Boolean']['output'];
  /** Indicates whether the item is a child (variant) of a variation combination. */
  isVariationCombinationChild: Scalars['Boolean']['output'];
  /** Indicates whether the item is a parent of a variation combination. */
  isVariationCombinationParent: Scalars['Boolean']['output'];
  /** Indicates whether the item represents a voucher. */
  isVoucher: Scalars['Boolean']['output'];
  /** Indicates whether the item has an expiration or best-before date (MHD). */
  stockHasExpirationDate: Scalars['Boolean']['output'];
  /** Indicates whether the item is managed as a batch or lot item. */
  stockIsBatch: Scalars['Boolean']['output'];
};

/** Single row of the item type information */
export type ItemTypeListItemFilterInput = {
  and?: InputMaybe<Array<ItemTypeListItemFilterInput>>;
  /** Indicates whether the item has a configuration attached. */
  hasConfigurationGroup?: InputMaybe<ComparableBooleanOperationFilterInput>;
  /** Indicates whether the item currently has a positive stock quantity. */
  hasStock?: InputMaybe<ComparableBooleanOperationFilterInput>;
  /** Indicates whether the item has variations defined. */
  hasVariations?: InputMaybe<ComparableBooleanOperationFilterInput>;
  /** Item id */
  id?: InputMaybe<ComparableArtikelKeyOperationFilterInput>;
  /** Indicates whether the item is a bill of materials (BOM / Stückliste). */
  isBillOfMaterials?: InputMaybe<ComparableBooleanOperationFilterInput>;
  /** Indicates whether the item is used as a component within a bill of materials. */
  isBillOfMaterialsComponent?: InputMaybe<ComparableBooleanOperationFilterInput>;
  /** Indicates whether the item is a configuration component. */
  isConfigurationComponent?: InputMaybe<ComparableBooleanOperationFilterInput>;
  /** Indicates whether the item can be divided into partial quantities. */
  isDivisibleStock?: InputMaybe<ComparableBooleanOperationFilterInput>;
  /** Indicates whether the item is a packaging item. */
  isPackaging?: InputMaybe<ComparableBooleanOperationFilterInput>;
  /** Indicates whether the item requires serial number tracking. */
  isSerialNumberItem?: InputMaybe<ComparableBooleanOperationFilterInput>;
  /** Indicates whether the item is managed as a stock item. */
  isStockItem?: InputMaybe<ComparableBooleanOperationFilterInput>;
  /** Indicates whether the item is a child (variant) of a variation combination. */
  isVariationCombinationChild?: InputMaybe<ComparableBooleanOperationFilterInput>;
  /** Indicates whether the item is a parent of a variation combination. */
  isVariationCombinationParent?: InputMaybe<ComparableBooleanOperationFilterInput>;
  /** Indicates whether the item represents a voucher. */
  isVoucher?: InputMaybe<ComparableBooleanOperationFilterInput>;
  or?: InputMaybe<Array<ItemTypeListItemFilterInput>>;
  /** Indicates whether the item has an expiration or best-before date (MHD). */
  stockHasExpirationDate?: InputMaybe<ComparableBooleanOperationFilterInput>;
  /** Indicates whether the item is managed as a batch or lot item. */
  stockIsBatch?: InputMaybe<ComparableBooleanOperationFilterInput>;
};

/** Single row of the item type information */
export type ItemTypeListItemSortInput = {
  /** Indicates whether the item has a configuration attached. */
  hasConfigurationGroup?: InputMaybe<SortEnumType>;
  /** Indicates whether the item currently has a positive stock quantity. */
  hasStock?: InputMaybe<SortEnumType>;
  /** Indicates whether the item has variations defined. */
  hasVariations?: InputMaybe<SortEnumType>;
  /** Item id */
  id?: InputMaybe<ArtikelKeySortInput>;
  /** Indicates whether the item is a bill of materials (BOM / Stückliste). */
  isBillOfMaterials?: InputMaybe<SortEnumType>;
  /** Indicates whether the item is used as a component within a bill of materials. */
  isBillOfMaterialsComponent?: InputMaybe<SortEnumType>;
  /** Indicates whether the item is a configuration component. */
  isConfigurationComponent?: InputMaybe<SortEnumType>;
  /** Indicates whether the item can be divided into partial quantities. */
  isDivisibleStock?: InputMaybe<SortEnumType>;
  /** Indicates whether the item is a packaging item. */
  isPackaging?: InputMaybe<SortEnumType>;
  /** Indicates whether the item requires serial number tracking. */
  isSerialNumberItem?: InputMaybe<SortEnumType>;
  /** Indicates whether the item is managed as a stock item. */
  isStockItem?: InputMaybe<SortEnumType>;
  /** Indicates whether the item is a child (variant) of a variation combination. */
  isVariationCombinationChild?: InputMaybe<SortEnumType>;
  /** Indicates whether the item is a parent of a variation combination. */
  isVariationCombinationParent?: InputMaybe<SortEnumType>;
  /** Indicates whether the item represents a voucher. */
  isVoucher?: InputMaybe<SortEnumType>;
  /** Indicates whether the item has an expiration or best-before date (MHD). */
  stockHasExpirationDate?: InputMaybe<SortEnumType>;
  /** Indicates whether the item is managed as a batch or lot item. */
  stockIsBatch?: InputMaybe<SortEnumType>;
};

/** Defines the item unit pricing settings for creation and modification. This structure includes all relevant information about the sales unit, packaging unit, inner quantity and base price details for an item. */
export type ItemUnitPricing = {
  /** The reference amount used when calculating the base price (e.g. 1 for per liter, 100 for per 100 grams). */
  basePriceReferenceAmount: Scalars['Decimal']['output'];
  /** The measurement unit to which the base price refers (e.g. per liter or per 100 grams). */
  basePriceReferenceUnitId?: Maybe<Scalars['ID']['output']>;
  /** The amount of content for one piece of the sales unit, relative to the inner quantity unit. */
  innerQuantity: Scalars['Decimal']['output'];
  /** The measurement unit for the inner quantity (e.g. kg or liter). */
  innerQuantityUnitId?: Maybe<Scalars['ID']['output']>;
  /** Indicates whether the base price should be automatically calculated and displayed. */
  isBasePriceDeclared: Scalars['Boolean']['output'];
  /** Id of the packaging unit of the item. */
  packagingUnitId?: Maybe<Scalars['ID']['output']>;
  /** Id of the sales unit in which the item is sold (e.g. piece or box). */
  salesUnitId?: Maybe<Scalars['ID']['output']>;
};

export type ItemVariations = {
  /** Contains all Variations */
  variations: Array<Variation>;
};

/** Complete item details including all sub-elements */
export type ItemdetailsItem = {
  /** Attributes of an item */
  attributes: ItemAttributes;
  /** Categories to which the item is assigned */
  categories: ItemCategories;
  /** Country of origin (Herkunftsland) - ISO code or country name. Max length 64. From Tab 'Sonstiges'. */
  countryOfOrigin?: Maybe<Scalars['String']['output']>;
  /** CrosssellingGroups of an item */
  crosssellingGroups: ItemCrosssellingGroups;
  /** Custom fields defined for the item to store additional information. Useful for special requirements or integrations. */
  customFields: ItemCustomFields;
  /** List of item descriptions in different languages */
  descriptions: ItemDescriptions;
  /** Features of an item */
  features: ItemFeatures;
  /** Item id */
  id: Scalars['ID']['output'];
  /** Various identifiers of the item for unique identification (SKU, GTIN, ISBN, etc.) */
  identifiers: ItemIdentifiers;
  /** Indicates whether the item is not eligible for discounts (Rabatte ignorieren / Nicht Rabattfähig). From Tab 'Sonstiges'. */
  ignoreDiscounts: Scalars['Boolean']['output'];
  /** Indicates whether order suggestions should be ignored for this item. If true, the item will not appear in automatic order suggestions. From Tab 'Sonstiges'. */
  ignoreOrderSuggestions: Scalars['Boolean']['output'];
  /** Images associated with the item */
  images: ItemImages;
  /** Indicates whether the item can be included in exported price lists. From Tab 'Sonstiges'. */
  includeInPriceList: Scalars['Boolean']['output'];
  /** The ID of the manufacturer to which the item should be assigned. */
  manufacturerId?: Maybe<Scalars['ID']['output']>;
  /** Physical dimensions and weight specifications of the item for storage, shipping and product presentation. Important for shipping cost calculations and storage space optimization. */
  measurements: ItemMeasurements;
  /** Last modification timestamp (date and time) of the item. */
  modifiedTimestamp?: Maybe<Scalars['DateTime']['output']>;
  /** Additional notes (Anmerkung) for the item - unlimited length. From Tab 'Sonstiges'. */
  notes?: Maybe<Scalars['String']['output']>;
  /** Price structures of the item for different sales channels, customer groups and individual customers. Includes sales prices, purchase prices and tier prices. */
  prices: ItemPrices;
  /** The ID of the product group to which the item should be assigned. Product groups serve for categorical classification of items for reports and analyses. */
  productGroupId?: Maybe<Scalars['ID']['output']>;
  /** The ID of the shipping class to which the item should be assigned. */
  shippingClassId?: Maybe<Scalars['ID']['output']>;
  /** SpecialPrices information of an item */
  specialPrices: ItemSpecialPrices;
  /** ItemStorageConstraints information of an item */
  storageConstraints: ItemStorageConstraints;
  /** Suppliers associated with the item including supplier-specific information such as purchase prices, delivery times and order intervals. */
  suppliers: ItemSuppliers;
  /** UnitPricing information of an item */
  unitPricing: ItemUnitPricing;
  /** Variations of an item */
  variations: ItemVariations;
};

export type KategorieKeySortInput = {
  kKategorie?: InputMaybe<SortEnumType>;
};

/** Represents a unique key for identifying a customer in the JTL system. */
export type KundeKeySortInput = {
  /** Gets a value indicating whether the customer key represents an existing customer. */
  isExisting?: InputMaybe<SortEnumType>;
  /** Gets the unique identifier for the customer. */
  kKunde?: InputMaybe<SortEnumType>;
};

export type KundenGruppeKeySortInput = {
  kKundenGruppe?: InputMaybe<SortEnumType>;
};

export type KundenKategorieKeySortInput = {
  kKundenKategorie?: InputMaybe<SortEnumType>;
};

/** Represents a language item in the system */
export type LanguageItem = {
  /** The culture ISO code of the language */
  cultureIso: Scalars['String']['output'];
  /** Indicates if this language is the default language */
  isDefault: Scalars['Boolean']['output'];
  /** The two-letter ISO code of the language */
  languageIso2: Scalars['String']['output'];
  /** The three-letter ISO code of the language */
  languageIso3: Scalars['String']['output'];
  /** The name of the language in the Accept-Language header */
  name: Scalars['String']['output'];
};

/** Represents a language item in the system */
export type LanguageItemFilterInput = {
  and?: InputMaybe<Array<LanguageItemFilterInput>>;
  /** The culture ISO code of the language */
  cultureIso?: InputMaybe<StringOperationFilterInput>;
  /** The two-letter ISO code of the language */
  languageIso2?: InputMaybe<StringOperationFilterInput>;
  /** The three-letter ISO code of the language */
  languageIso3?: InputMaybe<StringOperationFilterInput>;
  /** The name of the language in the Accept-Language header */
  name?: InputMaybe<StringOperationFilterInput>;
  or?: InputMaybe<Array<LanguageItemFilterInput>>;
};

/** Represents a language item in the system */
export type LanguageItemSortInput = {
  /** The culture ISO code of the language */
  cultureIso?: InputMaybe<SortEnumType>;
  /** The two-letter ISO code of the language */
  languageIso2?: InputMaybe<SortEnumType>;
  /** The three-letter ISO code of the language */
  languageIso3?: InputMaybe<SortEnumType>;
  /** The name of the language in the Accept-Language header */
  name?: InputMaybe<SortEnumType>;
};

export type LhmKeySortInput = {
  kLhm?: InputMaybe<SortEnumType>;
};

/** Represents a unique key for identifying a lhm type in the JTL system. */
export type LhmTypeKeySortInput = {
  /** Gets the unique identifier for the lhm type. */
  kLHMTyp?: InputMaybe<SortEnumType>;
};

export type LieferantKeySortInput = {
  kLieferant?: InputMaybe<SortEnumType>;
};

/** LieferArtikel Schlüssel */
export type LieferantenArtikelKeySortInput = {
  /** Der Interne Named Key */
  kLiefArtikel?: InputMaybe<SortEnumType>;
};

/**
 * The first Wawi image of the article referenced by a sales order/quotation line item,
 * resolved cross-domain from the ArtikelVerwaltung domain so the frontend can render the
 * line-item image from blob storage without re-fetching the article.
 */
export type LineItemImage = {
  /** Gets or sets the blob identifier referencing the image binary in blob storage. */
  blobIdentifier?: Maybe<Scalars['UUID']['output']>;
  /** Gets or sets the source filename of the image file including its extension. */
  filename?: Maybe<Scalars['String']['output']>;
  /** Gets or sets the height of the image in pixels. */
  height?: Maybe<Scalars['Int']['output']>;
  /** Gets or sets the resolved download URL of the preview-sized image. */
  previewUrl?: Maybe<Scalars['URL']['output']>;
  /** Gets or sets the resolved download URL of the full-size image. */
  url?: Maybe<Scalars['URL']['output']>;
  /** Gets or sets the width of the image in pixels. */
  width?: Maybe<Scalars['Int']['output']>;
};

/** Type of line item. */
export type LineItemType =
  /** Carton */
  | 'CARTON'
  /** CashOnDelivery */
  | 'CASH_ON_DELIVERY'
  /** Coupon */
  | 'COUPON'
  /** Custom line item */
  | 'CUSTOM'
  /** GiftForFree */
  | 'GIFT_FOR_FREE'
  /** InterestPremium */
  | 'INTEREST_PREMIUM'
  /** Item */
  | 'ITEM'
  /** MultiPurposeVoucher */
  | 'MULTI_PURPOSE_VOUCHER'
  /** MultiPurposeVoucherDigital */
  | 'MULTI_PURPOSE_VOUCHER_DIGITAL'
  /** NewCustomerCoupon */
  | 'NEW_CUSTOMER_COUPON'
  /** Packing */
  | 'PACKING'
  /** Payment */
  | 'PAYMENT'
  /** ProcessingFee */
  | 'PROCESSING_FEE'
  /** ReturnDelivery */
  | 'RETURN_DELIVERY'
  /** Shipping */
  | 'SHIPPING'
  /** ShippingSurcharge */
  | 'SHIPPING_SURCHARGE'
  /** ShippingSurchargeItem */
  | 'SHIPPING_SURCHARGE_ITEM'
  /** SinglePurposeVoucher */
  | 'SINGLE_PURPOSE_VOUCHER'
  /** SinglePurposeVoucherDigital */
  | 'SINGLE_PURPOSE_VOUCHER_DIGITAL'
  /** SinglePurposeVoucherRedemption */
  | 'SINGLE_PURPOSE_VOUCHER_REDEMPTION'
  /** TrustedShops */
  | 'TRUSTED_SHOPS'
  /** Voucher */
  | 'VOUCHER';

/** Locks a bin location, preventing stock movements. - Request */
export type LockBinLocationCommandRequestInput = {
  /** Unique identifier of the bin location to lock. */
  binLocationId: Scalars['ID']['input'];
};

/** Locks a bin location for available stock, preventing it from being used for stock allocation. - Request */
export type LockBinLocationForAvailableStockCommandRequestInput = {
  /** Unique identifier of the bin location to lock for available stock. */
  binLocationId: Scalars['ID']['input'];
};

/** A lot size for a production item. It defines the quantity of a production item that is produced in one lot. */
export type LotSize = {
  /** The ID of this lot size. */
  id: Scalars['ID']['output'];
  /** The ID of the production item of this lot size. */
  productionItemId: Scalars['ID']['output'];
  /** The quantity of the production item that is produced in one lot. */
  quantity: Scalars['Int']['output'];
};

/** A lot size for a production item. It defines the quantity of a production item that is produced in one lot. */
export type LotSizeFilterInput = {
  and?: InputMaybe<Array<LotSizeFilterInput>>;
  /** The ID of this lot size. */
  id?: InputMaybe<ComparableLotSizeKeyOperationFilterInput>;
  or?: InputMaybe<Array<LotSizeFilterInput>>;
  /** The ID of the production item of this lot size. */
  productionItemId?: InputMaybe<ComparableProdItemKeyOperationFilterInput>;
  /** The quantity of the production item that is produced in one lot. */
  quantity?: InputMaybe<ComparableInt32OperationFilterInput>;
};

export type LotSizeKeySortInput = {
  kLotSize?: InputMaybe<SortEnumType>;
};

/** A lot size for a production item. It defines the quantity of a production item that is produced in one lot. */
export type LotSizeSortInput = {
  /** The ID of this lot size. */
  id?: InputMaybe<LotSizeKeySortInput>;
  /** The ID of the production item of this lot size. */
  productionItemId?: InputMaybe<ProdItemKeySortInput>;
  /** The quantity of the production item that is produced in one lot. */
  quantity?: InputMaybe<SortEnumType>;
};

/** Defines the type of lot size configuration for a production item. */
export type LotType =
  /** No lot sizes are defined for the production item. The quantity to be produced must always be specified when creating a production order or at the start of an ad-hoc production. */
  | 'NONE'
  /** Fixed lot sizes are defined for the production item. */
  | 'OWN';

/** Single Row of the manufacturer overview */
export type ManufacturerListItem = {
  /** Id of the manufacturer. */
  id: Scalars['ID']['output'];
  /** Default manufacturer Name */
  name: Scalars['String']['output'];
  /** Sortnumber of the manufacturer. */
  sortNumber: Scalars['Int']['output'];
};

/** Single Row of the manufacturer overview */
export type ManufacturerListItemFilterInput = {
  and?: InputMaybe<Array<ManufacturerListItemFilterInput>>;
  /** Id of the manufacturer. */
  id?: InputMaybe<ComparableHerstellerKeyOperationFilterInput>;
  /** Default manufacturer Name */
  name?: InputMaybe<StringOperationFilterInput>;
  or?: InputMaybe<Array<ManufacturerListItemFilterInput>>;
};

/** Single Row of the manufacturer overview */
export type ManufacturerListItemSortInput = {
  /** Id of the manufacturer. */
  id?: InputMaybe<HerstellerKeySortInput>;
  /** Default manufacturer Name */
  name?: InputMaybe<SortEnumType>;
  /** Sortnumber of the manufacturer. */
  sortNumber?: InputMaybe<SortEnumType>;
};

/** Marks a given sales order as completely paid by creating a payment with the open amount of the sales order. - Request */
export type MarkSalesOrderAsPaidCommandRequestInput = {
  /** Comment for the payment. If not provided, no comment will be added to the payment. */
  comment?: InputMaybe<Scalars['String']['input']>;
  /** Whether to distribute the payment to associated invoices. If not provided, it will default to true. */
  distribute?: InputMaybe<Scalars['Boolean']['input']>;
  /** Unique ID of the sales order to be marked as paid. */
  id: Scalars['ID']['input'];
  /** Date when the payment was made. If not provided, the current date and time will be used. */
  paymentDate?: InputMaybe<Scalars['DateTime']['input']>;
  /** ID of the payment method to be used for the payment. If not provided, the default payment method will be used. */
  paymentMethodId?: InputMaybe<Scalars['ID']['input']>;
  /** Whether to send a confirmation email after payment processing. If not provided, it will default to false. */
  sendMail?: InputMaybe<Scalars['Boolean']['input']>;
};

/** Marks a given sales order as completely paid by creating a payment with the open amount of the sales order. - Response */
export type MarkSalesOrderAsPaidCommandResponse = {
  /** List of the created payment Ids. */
  paymentIds: Array<Maybe<Scalars['ID']['output']>>;
};

/** API mode type for marketplace seller metadata and event entries. */
export type MarketplaceApiModeType =
  /** Channel download state. */
  | 'CHANNEL'
  /** Event-based download state. */
  | 'EVENT'
  /** Metadata polling-based download state. */
  | 'METADATA'
  /** Metadata pull-based download state. */
  | 'METADATA_PULL'
  /** Report download state. */
  | 'REPORT';

/** Single row of the external document overview list. */
export type MarketplaceExternalDocumentListItem = {
  /** ID of the credit note. */
  creditNoteId?: Maybe<Scalars['ID']['output']>;
  /** Currency code. */
  currency?: Maybe<Scalars['String']['output']>;
  /** ID of the associated document file. */
  documentFileId?: Maybe<Scalars['ID']['output']>;
  /** Document number. */
  documentNumber?: Maybe<Scalars['String']['output']>;
  /** Type of the external document. */
  documentType: MarketplaceExternalDocumentType;
  /** External sales order number. */
  externalSalesOrderNumber?: Maybe<Scalars['String']['output']>;
  /** Gross total amount. */
  grossTotal: Scalars['Decimal']['output'];
  /** Invoice date. */
  invoiceDate?: Maybe<Scalars['DateTime']['output']>;
  /** ID of the invoice. */
  invoiceId?: Maybe<Scalars['ID']['output']>;
  /** Origin of the external document. */
  origin: MarketplaceExternalDocumentOrigin;
  /** ID of the sales order. */
  salesOrderId?: Maybe<Scalars['ID']['output']>;
  /** ID of the seller. */
  sellerId: Scalars['ID']['output'];
  /** Name of the shop. */
  shopName?: Maybe<Scalars['String']['output']>;
};

/** Single row of the external document overview list. */
export type MarketplaceExternalDocumentListItemFilterInput = {
  and?: InputMaybe<Array<MarketplaceExternalDocumentListItemFilterInput>>;
  /** Document number. */
  documentNumber?: InputMaybe<StringOperationFilterInput>;
  /** Type of the external document. */
  documentType?: InputMaybe<ComparableMarketplaceExternalDocumentTypeOperationFilterInput>;
  /** External sales order number. */
  externalSalesOrderNumber?: InputMaybe<StringOperationFilterInput>;
  /** Invoice date. */
  invoiceDate?: InputMaybe<ComparableNullableOfDateTimeOperationFilterInput>;
  or?: InputMaybe<Array<MarketplaceExternalDocumentListItemFilterInput>>;
  /** Name of the shop. */
  shopName?: InputMaybe<StringOperationFilterInput>;
};

/** Single row of the external document overview list. */
export type MarketplaceExternalDocumentListItemSortInput = {
  /** Currency code. */
  currency?: InputMaybe<SortEnumType>;
  /** Document number. */
  documentNumber?: InputMaybe<SortEnumType>;
  /** Type of the external document. */
  documentType?: InputMaybe<SortEnumType>;
  /** External sales order number. */
  externalSalesOrderNumber?: InputMaybe<SortEnumType>;
  /** Gross total amount. */
  grossTotal?: InputMaybe<SortEnumType>;
  /** Invoice date. */
  invoiceDate?: InputMaybe<SortEnumType>;
  /** Name of the shop. */
  shopName?: InputMaybe<SortEnumType>;
};

/** Defines the origin of an external document. */
export type MarketplaceExternalDocumentOrigin =
  /** The document originates from an external source. */
  | 'EXTERNAL'
  /** The document originates from Wawi. */
  | 'WAWI';

/** Defines the type of an external document. */
export type MarketplaceExternalDocumentType =
  /** The document is a credit note (invoice correction). */
  | 'CREDIT_NOTE'
  /** The document is an invoice. */
  | 'INVOICE';

/** Single row of the invoice correction PDF upload overview list. */
export type MarketplaceInvoiceCorrectionPdfUploadListItem = {
  /** UTC timestamp when the queue entry was created. */
  createdAt: Scalars['DateTime']['output'];
  /** External sales order number. */
  externalSalesOrderNumber: Scalars['String']['output'];
  /** ID of the document upload queue entry. */
  id: Scalars['ID']['output'];
  /** Invoice correction creation timestamp. */
  invoiceCorrectionCreatedAt?: Maybe<Scalars['DateTime']['output']>;
  /** Invoice correction gross amount. */
  invoiceCorrectionGrossAmount: Scalars['Decimal']['output'];
  /** Invoice correction number. */
  invoiceCorrectionNumber: Scalars['String']['output'];
  /** Status message. */
  message?: Maybe<Scalars['String']['output']>;
  /** Number of print attempts. */
  printAttemptCount: Scalars['Int']['output'];
  /** Remaining print attempts. */
  printAttemptsRemaining?: Maybe<Scalars['Int']['output']>;
  /** UTC timestamp when PDF generation finished. */
  printCompletedAt?: Maybe<Scalars['DateTime']['output']>;
  /** UTC timestamp when PDF generation started. */
  printStartedAt?: Maybe<Scalars['DateTime']['output']>;
  /** Print status of the invoice correction PDF. */
  printStatus: MarketplaceInvoicePdfPrintStatus;
  /** Display name of the sales channel. */
  salesChannelDisplayName: Scalars['String']['output'];
  /** Sales order gross amount. */
  salesOrderGrossAmount: Scalars['Decimal']['output'];
  /** ID of the sales order. */
  salesOrderId: Scalars['ID']['output'];
  /** Sales order number. */
  salesOrderNumber: Scalars['String']['output'];
  /** ID of the seller. */
  sellerId: Scalars['ID']['output'];
  /** ID of the shop. */
  shopId: Scalars['ID']['output'];
  /** Name of the shop. */
  shopName?: Maybe<Scalars['String']['output']>;
  /** Overall queue status. */
  status: MarketplaceUploadQueueStatus;
  /** Number of upload attempts. */
  uploadAttemptCount: Scalars['Int']['output'];
  /** Remaining upload attempts. */
  uploadAttemptsRemaining?: Maybe<Scalars['Int']['output']>;
  /** UTC timestamp when upload to the channel succeeded. */
  uploadCompletedAt?: Maybe<Scalars['DateTime']['output']>;
  /** Upload status of the invoice correction PDF. */
  uploadStatus: MarketplaceInvoicePdfUploadStatus;
};

/** Single row of the invoice correction PDF upload overview list. */
export type MarketplaceInvoiceCorrectionPdfUploadListItemFilterInput = {
  and?: InputMaybe<Array<MarketplaceInvoiceCorrectionPdfUploadListItemFilterInput>>;
  /** UTC timestamp when the queue entry was created. */
  createdAt?: InputMaybe<ComparableDateTimeOperationFilterInput>;
  /** External sales order number. */
  externalSalesOrderNumber?: InputMaybe<StringOperationFilterInput>;
  /** Invoice correction number. */
  invoiceCorrectionNumber?: InputMaybe<StringOperationFilterInput>;
  or?: InputMaybe<Array<MarketplaceInvoiceCorrectionPdfUploadListItemFilterInput>>;
  /** Print status of the invoice correction PDF. */
  printStatus?: InputMaybe<ComparableMarketplaceInvoicePdfPrintStatusOperationFilterInput>;
  /** Sales order number. */
  salesOrderNumber?: InputMaybe<StringOperationFilterInput>;
  /** ID of the shop. */
  shopId?: InputMaybe<ComparableShopKeyOperationFilterInput>;
  /** Overall queue status. */
  status?: InputMaybe<ComparableMarketplaceUploadQueueStatusOperationFilterInput>;
  /** Upload status of the invoice correction PDF. */
  uploadStatus?: InputMaybe<ComparableMarketplaceInvoicePdfUploadStatusOperationFilterInput>;
};

/** Single row of the invoice correction PDF upload overview list. */
export type MarketplaceInvoiceCorrectionPdfUploadListItemSortInput = {
  /** UTC timestamp when the queue entry was created. */
  createdAt?: InputMaybe<SortEnumType>;
  /** External sales order number. */
  externalSalesOrderNumber?: InputMaybe<SortEnumType>;
  /** Invoice correction creation timestamp. */
  invoiceCorrectionCreatedAt?: InputMaybe<SortEnumType>;
  /** Invoice correction number. */
  invoiceCorrectionNumber?: InputMaybe<SortEnumType>;
  /** Print status of the invoice correction PDF. */
  printStatus?: InputMaybe<SortEnumType>;
  /** Display name of the sales channel. */
  salesChannelDisplayName?: InputMaybe<SortEnumType>;
  /** Sales order number. */
  salesOrderNumber?: InputMaybe<SortEnumType>;
  /** Name of the shop. */
  shopName?: InputMaybe<SortEnumType>;
  /** Overall queue status. */
  status?: InputMaybe<SortEnumType>;
  /** Upload status of the invoice correction PDF. */
  uploadStatus?: InputMaybe<SortEnumType>;
};

/** Single row of the invoice correction upload line item overview list. */
export type MarketplaceInvoiceCorrectionUploadLineItemListItem = {
  /** Amount. */
  amount: Scalars['Decimal']['output'];
  /** Article name. */
  articleName?: Maybe<Scalars['String']['output']>;
  /** Article number. */
  articleNumber?: Maybe<Scalars['String']['output']>;
  /** Currency. */
  currency?: Maybe<Scalars['String']['output']>;
  /** ID of the order item. */
  id: Scalars['ID']['output'];
  /** ID of the order. */
  orderId: Scalars['ID']['output'];
  /** Quantity of the line item. */
  quantity: Scalars['Decimal']['output'];
};

/** Single row of the invoice correction upload line item overview list. */
export type MarketplaceInvoiceCorrectionUploadLineItemListItemSortInput = {
  /** Amount. */
  amount?: InputMaybe<SortEnumType>;
  /** Article name. */
  articleName?: InputMaybe<SortEnumType>;
  /** Article number. */
  articleNumber?: InputMaybe<SortEnumType>;
  /** Currency. */
  currency?: InputMaybe<SortEnumType>;
  /** Quantity of the line item. */
  quantity?: InputMaybe<SortEnumType>;
};

/** Single row of the invoice correction upload overview list. */
export type MarketplaceInvoiceCorrectionUploadListItem = {
  /** Creation timestamp. */
  createdAt?: Maybe<Scalars['DateTime']['output']>;
  /** External sales order number. */
  externalSalesOrderNumber?: Maybe<Scalars['String']['output']>;
  /** ID of the order. */
  id: Scalars['ID']['output'];
  /** Invoice correction gross amount. */
  invoiceCorrectionGrossAmount: Scalars['Decimal']['output'];
  /** Invoice correction number. */
  invoiceCorrectionNumber?: Maybe<Scalars['String']['output']>;
  /** Number of refund upload attempts. */
  refundUploadCount?: Maybe<Scalars['Int']['output']>;
  /** Timestamp of the last failed refund upload in UTC. */
  refundUploadFailedAt?: Maybe<Scalars['DateTime']['output']>;
  /** Display name of the sales channel. */
  salesChannelDisplayName: Scalars['String']['output'];
  /** ID of the sales order. */
  salesOrderId: Scalars['ID']['output'];
  /** Sales order number. */
  salesOrderNumber: Scalars['String']['output'];
  /** ID of the seller. */
  sellerId: Scalars['ID']['output'];
  /** ID of the shop. */
  shopId: Scalars['ID']['output'];
  /** Name of the shop. */
  shopName?: Maybe<Scalars['String']['output']>;
  /** Status of the invoice correction upload. */
  status: MarketplaceInvoiceCorrectionUploadStatus;
  /** Remaining upload attempt count. */
  uploadCountRemaining?: Maybe<Scalars['Int']['output']>;
};

/** Single row of the invoice correction upload overview list. */
export type MarketplaceInvoiceCorrectionUploadListItemFilterInput = {
  and?: InputMaybe<Array<MarketplaceInvoiceCorrectionUploadListItemFilterInput>>;
  /** Creation timestamp. */
  createdAt?: InputMaybe<ComparableNullableOfDateTimeOperationFilterInput>;
  /** External sales order number. */
  externalSalesOrderNumber?: InputMaybe<StringOperationFilterInput>;
  or?: InputMaybe<Array<MarketplaceInvoiceCorrectionUploadListItemFilterInput>>;
  /** Sales order number. */
  salesOrderNumber?: InputMaybe<StringOperationFilterInput>;
  /** ID of the shop. */
  shopId?: InputMaybe<ComparableShopKeyOperationFilterInput>;
  /** Status of the invoice correction upload. */
  status?: InputMaybe<ComparableMarketplaceInvoiceCorrectionUploadStatusOperationFilterInput>;
};

/** Single row of the invoice correction upload overview list. */
export type MarketplaceInvoiceCorrectionUploadListItemSortInput = {
  /** Creation timestamp. */
  createdAt?: InputMaybe<SortEnumType>;
  /** External sales order number. */
  externalSalesOrderNumber?: InputMaybe<SortEnumType>;
  /** Invoice correction number. */
  invoiceCorrectionNumber?: InputMaybe<SortEnumType>;
  /** Number of refund upload attempts. */
  refundUploadCount?: InputMaybe<SortEnumType>;
  /** Display name of the sales channel. */
  salesChannelDisplayName?: InputMaybe<SortEnumType>;
  /** Sales order number. */
  salesOrderNumber?: InputMaybe<SortEnumType>;
  /** Name of the shop. */
  shopName?: InputMaybe<SortEnumType>;
  /** Status of the invoice correction upload. */
  status?: InputMaybe<SortEnumType>;
};

/** Defines the status of an invoice correction upload request. */
export type MarketplaceInvoiceCorrectionUploadStatus =
  /** The invoice correction upload is in an error state. */
  | 'ERROR'
  /** The invoice correction upload is pending and waiting to be uploaded. */
  | 'WAITING_FOR_UPLOAD';

/** Invoice document transfer mode between seller and channel. */
export type MarketplaceInvoiceDocumentTransferType =
  /** Documents are imported from the channel. */
  | 'FROM_CHANNEL'
  /** Documents are uploaded from the seller to the channel. */
  | 'FROM_SELLER'
  /** Neither upload nor download of documents is supported. */
  | 'NOT_SUPPORTED';

/** Defines the print (PDF generation) status of an invoice or invoice correction PDF upload. */
export type MarketplaceInvoicePdfPrintStatus =
  /** Further print attempts are available. */
  | 'HAS_REMAINING_ATTEMPTS'
  /** No further print attempts are available. */
  | 'NO_REMAINING_ATTEMPTS'
  /** The PDF has been generated successfully. */
  | 'PDF_GENERATED';

/** Single row of the invoice PDF upload overview list. */
export type MarketplaceInvoicePdfUploadListItem = {
  /** UTC timestamp when the queue entry was created. */
  createdAt: Scalars['DateTime']['output'];
  /** External sales order number. */
  externalSalesOrderNumber: Scalars['String']['output'];
  /** ID of the document upload queue entry. */
  id: Scalars['ID']['output'];
  /** Invoice creation timestamp. */
  invoiceCreatedAt: Scalars['DateTime']['output'];
  /** Invoice gross amount. */
  invoiceGrossAmount: Scalars['Decimal']['output'];
  /** Invoice number. */
  invoiceNumber: Scalars['String']['output'];
  /** Status message. */
  message?: Maybe<Scalars['String']['output']>;
  /** Number of print attempts. */
  printAttemptCount: Scalars['Int']['output'];
  /** Remaining print attempts. */
  printAttemptsRemaining?: Maybe<Scalars['Int']['output']>;
  /** UTC timestamp when PDF generation finished. */
  printCompletedAt?: Maybe<Scalars['DateTime']['output']>;
  /** UTC timestamp when PDF generation started. */
  printStartedAt?: Maybe<Scalars['DateTime']['output']>;
  /** Print status of the invoice PDF. */
  printStatus: MarketplaceInvoicePdfPrintStatus;
  /** Display name of the sales channel. */
  salesChannelDisplayName: Scalars['String']['output'];
  /** Sales order gross amount. */
  salesOrderGrossAmount: Scalars['Decimal']['output'];
  /** ID of the sales order. */
  salesOrderId: Scalars['ID']['output'];
  /** Sales order number. */
  salesOrderNumber: Scalars['String']['output'];
  /** ID of the seller. */
  sellerId: Scalars['ID']['output'];
  /** ID of the shop. */
  shopId: Scalars['ID']['output'];
  /** Name of the shop. */
  shopName?: Maybe<Scalars['String']['output']>;
  /** Overall queue status. */
  status: MarketplaceUploadQueueStatus;
  /** Number of upload attempts. */
  uploadAttemptCount: Scalars['Int']['output'];
  /** Remaining upload attempts. */
  uploadAttemptsRemaining?: Maybe<Scalars['Int']['output']>;
  /** UTC timestamp when upload to the channel succeeded. */
  uploadCompletedAt?: Maybe<Scalars['DateTime']['output']>;
  /** Upload status of the invoice PDF. */
  uploadStatus: MarketplaceInvoicePdfUploadStatus;
};

/** Single row of the invoice PDF upload overview list. */
export type MarketplaceInvoicePdfUploadListItemFilterInput = {
  and?: InputMaybe<Array<MarketplaceInvoicePdfUploadListItemFilterInput>>;
  /** UTC timestamp when the queue entry was created. */
  createdAt?: InputMaybe<ComparableDateTimeOperationFilterInput>;
  /** External sales order number. */
  externalSalesOrderNumber?: InputMaybe<StringOperationFilterInput>;
  /** Invoice number. */
  invoiceNumber?: InputMaybe<StringOperationFilterInput>;
  or?: InputMaybe<Array<MarketplaceInvoicePdfUploadListItemFilterInput>>;
  /** Print status of the invoice PDF. */
  printStatus?: InputMaybe<ComparableMarketplaceInvoicePdfPrintStatusOperationFilterInput>;
  /** Sales order number. */
  salesOrderNumber?: InputMaybe<StringOperationFilterInput>;
  /** ID of the shop. */
  shopId?: InputMaybe<ComparableShopKeyOperationFilterInput>;
  /** Overall queue status. */
  status?: InputMaybe<ComparableMarketplaceUploadQueueStatusOperationFilterInput>;
  /** Upload status of the invoice PDF. */
  uploadStatus?: InputMaybe<ComparableMarketplaceInvoicePdfUploadStatusOperationFilterInput>;
};

/** Single row of the invoice PDF upload overview list. */
export type MarketplaceInvoicePdfUploadListItemSortInput = {
  /** UTC timestamp when the queue entry was created. */
  createdAt?: InputMaybe<SortEnumType>;
  /** External sales order number. */
  externalSalesOrderNumber?: InputMaybe<SortEnumType>;
  /** Invoice creation timestamp. */
  invoiceCreatedAt?: InputMaybe<SortEnumType>;
  /** Invoice number. */
  invoiceNumber?: InputMaybe<SortEnumType>;
  /** Print status of the invoice PDF. */
  printStatus?: InputMaybe<SortEnumType>;
  /** Display name of the sales channel. */
  salesChannelDisplayName?: InputMaybe<SortEnumType>;
  /** Sales order number. */
  salesOrderNumber?: InputMaybe<SortEnumType>;
  /** Name of the shop. */
  shopName?: InputMaybe<SortEnumType>;
  /** Overall queue status. */
  status?: InputMaybe<SortEnumType>;
  /** Upload status of the invoice PDF. */
  uploadStatus?: InputMaybe<SortEnumType>;
};

/** Defines the upload status of an invoice or invoice correction PDF upload. */
export type MarketplaceInvoicePdfUploadStatus =
  /** Further upload attempts are available. */
  | 'HAS_REMAINING_ATTEMPTS'
  /** No further upload attempts are available. */
  | 'NO_REMAINING_ATTEMPTS'
  /** The upload has been completed successfully. */
  | 'UPLOAD_COMPLETED';

/** Single row of the notification detail overview list. */
export type MarketplaceNotificationDetailListItem = {
  /** Detail code of the notification. */
  code?: Maybe<Scalars['String']['output']>;
  /** ID of the notification detail. */
  id: Scalars['ID']['output'];
  /** Detailed message of the notification. */
  message?: Maybe<Scalars['String']['output']>;
  /** ID of the notification. */
  notificationId: Scalars['ID']['output'];
};

/** Single row of the notification detail overview list. */
export type MarketplaceNotificationDetailListItemSortInput = {
  /** Detail code of the notification. */
  code?: InputMaybe<SortEnumType>;
  /** Detailed message of the notification. */
  message?: InputMaybe<SortEnumType>;
};

/** Single Row of the notification overview list. */
export type MarketplaceNotificationListItem = {
  /** Name of the marketplace channel. */
  channel: Scalars['String']['output'];
  /** Creation timestamp. */
  creationDate: Scalars['DateTime']['output'];
  /** Event identifier that triggered this notification. */
  eventId: Scalars['String']['output'];
  /** ID of the notification. */
  id: Scalars['ID']['output'];
  /** Whether the notification has been read. */
  isRead: Scalars['Boolean']['output'];
  /** Type of the notification. */
  notificationType: MarketplaceNotificationType;
  /** Optional title of the associated offer. */
  offerTitle?: Maybe<Scalars['String']['output']>;
  /** Optional order cancellation request identifier. */
  orderCancellationRequestId?: Maybe<Scalars['String']['output']>;
  /** Optional reference string providing additional context. */
  reference?: Maybe<Scalars['String']['output']>;
  /** Reference key associated with the notification. */
  referenceId?: Maybe<Scalars['ID']['output']>;
  /** Severity level of the notification. */
  severity: MarketplaceNotificationSeverity;
  /** ID of the shop. */
  shopId: Scalars['ID']['output'];
  /** Optional display name of the shop. */
  shopName?: Maybe<Scalars['String']['output']>;
  /** Optional short message summarizing the notification. */
  shortMessage?: Maybe<Scalars['String']['output']>;
};

/** Single Row of the notification overview list. */
export type MarketplaceNotificationListItemFilterInput = {
  and?: InputMaybe<Array<MarketplaceNotificationListItemFilterInput>>;
  /** Whether the notification has been read. */
  isRead?: InputMaybe<ComparableBooleanOperationFilterInput>;
  /** Type of the notification. */
  notificationType?: InputMaybe<ComparableMarketplaceNotificationTypeOperationFilterInput>;
  /** Optional title of the associated offer. */
  offerTitle?: InputMaybe<StringOperationFilterInput>;
  or?: InputMaybe<Array<MarketplaceNotificationListItemFilterInput>>;
  /** Severity level of the notification. */
  severity?: InputMaybe<ComparableMarketplaceNotificationSeverityOperationFilterInput>;
  /** Optional display name of the shop. */
  shopName?: InputMaybe<StringOperationFilterInput>;
};

/** Single Row of the notification overview list. */
export type MarketplaceNotificationListItemSortInput = {
  /** Name of the marketplace channel. */
  channel?: InputMaybe<SortEnumType>;
  /** Creation timestamp. */
  creationDate?: InputMaybe<SortEnumType>;
  /** Event identifier that triggered this notification. */
  eventId?: InputMaybe<SortEnumType>;
  /** Whether the notification has been read. */
  isRead?: InputMaybe<SortEnumType>;
  /** Type of the notification. */
  notificationType?: InputMaybe<SortEnumType>;
  /** Severity level of the notification. */
  severity?: InputMaybe<SortEnumType>;
  /** Optional display name of the shop. */
  shopName?: InputMaybe<SortEnumType>;
  /** Optional short message summarizing the notification. */
  shortMessage?: InputMaybe<SortEnumType>;
};

/** Defines the severity level of a marketplace notification. */
export type MarketplaceNotificationSeverity =
  /** Error notification. */
  | 'ERROR'
  /** Informational notification. */
  | 'INFO'
  /** Warning notification. */
  | 'WARNING';

/** Defines the type of a marketplace notification. */
export type MarketplaceNotificationType =
  /** Credit note-related notification. */
  | 'CREDIT_NOTES'
  /** Invoice-related notification. */
  | 'INVOICES'
  /** Metadata changed notification. */
  | 'META_DATA_CHANGED'
  /** Offer-related notification. */
  | 'OFFERS'
  /** Order-related notification. */
  | 'ORDERS'
  /** Outdated categories in offers notification. */
  | 'OUTDATED_CATEGORIES_IN_OFFERS'
  /** Return-related notification. */
  | 'RETURNS';

/** Strategy for automatically mapping SCX offers to products. */
export type MarketplaceOfferAutomappingType =
  /** Matches offers based on the product EAN. */
  | 'EAN'
  /** Matches offers directly by the internal product ID. */
  | 'PRODUCT_ID'
  /** Matches offers based on the product SKU. */
  | 'SKU';

/** Single row of the offer failure list. */
export type MarketplaceOfferFailureListItem = {
  /** Error code. */
  code: Scalars['String']['output'];
  /** Creation timestamp (UTC). */
  createdAt: Scalars['DateTime']['output'];
  /** ID of the offer failure. */
  id: Scalars['ID']['output'];
  /** Detailed error message. */
  longMessage?: Maybe<Scalars['String']['output']>;
  /** Short error message. */
  message: Scalars['String']['output'];
  /** ID of the associated offer. */
  offerId: Scalars['ID']['output'];
};

/** Single row of the offer failure list. */
export type MarketplaceOfferFailureListItemSortInput = {
  /** Error code. */
  code?: InputMaybe<SortEnumType>;
  /** Creation timestamp (UTC). */
  createdAt?: InputMaybe<SortEnumType>;
  /** Short error message. */
  message?: InputMaybe<SortEnumType>;
};

/** Single row of the marketplace offer overview list. */
export type MarketplaceOfferListItem = {
  /** Timestamp since the offer is active. */
  activeSince?: Maybe<Scalars['DateTime']['output']>;
  /** Amazon Standard Identification Number. */
  asin?: Maybe<Scalars['String']['output']>;
  /** Available stock quantity. */
  availableQuantity?: Maybe<Scalars['Decimal']['output']>;
  /** ID of the channel category. */
  categoryId: Scalars['ID']['output'];
  /** Internal channel identifier. */
  channel?: Maybe<Scalars['String']['output']>;
  /** Channel-specific category identifier. */
  channelCategoryId?: Maybe<Scalars['String']['output']>;
  /** Display name of the channel category. */
  channelCategoryName?: Maybe<Scalars['String']['output']>;
  /** ID of the channel. */
  channelId: Scalars['ID']['output'];
  /** Display name of the sales channel. */
  channelName?: Maybe<Scalars['String']['output']>;
  /** Channel-specific offer identifier. */
  channelOfferId?: Maybe<Scalars['String']['output']>;
  /** ID of the company. */
  companyId: Scalars['ID']['output'];
  /** Currency code of the channel. */
  currency?: Maybe<Scalars['String']['output']>;
  /** ID of the customer group. */
  customerGroupId: Scalars['ID']['output'];
  /** Number of days after which pending offers are deleted. */
  deletionIntervalPendingOffer: Scalars['Int']['output'];
  /** Expiration date of the offer. */
  expirationDate?: Maybe<Scalars['DateTime']['output']>;
  /** Global Trade Item Number. */
  gtin?: Maybe<Scalars['String']['output']>;
  /** Date when inbound stock becomes available. */
  inboundAvailableAt?: Maybe<Scalars['DateTime']['output']>;
  /** Expected inbound quantity. */
  inboundQuantity?: Maybe<Scalars['Decimal']['output']>;
  /** Whether the offer is external. */
  isExtern: Scalars['Boolean']['output'];
  /** Whether the offer is currently listed. */
  isListed: Scalars['Boolean']['output'];
  /** International Standard Book Number. */
  isbn?: Maybe<Scalars['String']['output']>;
  /** ID of the linked article. */
  itemId: Scalars['ID']['output'];
  /** Timestamp of the last upload. */
  lastUpload?: Maybe<Scalars['DateTime']['output']>;
  /** Last uploaded price value. */
  lastUploadedPrice?: Maybe<Scalars['Decimal']['output']>;
  /** URL of the offer listing on the channel. */
  listingUrl?: Maybe<Scalars['String']['output']>;
  /** Name of the manufacturer. */
  manufacturer?: Maybe<Scalars['String']['output']>;
  /** Maximum stock threshold. */
  maximumStock?: Maybe<Scalars['Decimal']['output']>;
  /** Minimum stock threshold. */
  minimumStock?: Maybe<Scalars['Decimal']['output']>;
  /** Manufacturer Part Number. */
  mpn?: Maybe<Scalars['String']['output']>;
  /** Net price of the offer. */
  netPrice?: Maybe<Scalars['Decimal']['output']>;
  /** ID of the offer. */
  offerId: Scalars['ID']['output'];
  /** Combined lifecycle and action status of the offer. */
  offerStatus: MarketplaceOfferViewStatus;
  /** Title of the offer. */
  offerTitle?: Maybe<Scalars['String']['output']>;
  /** Type of the offer. */
  offerType: MarketplaceOfferType;
  /** Percentage discount. */
  percent?: Maybe<Scalars['Decimal']['output']>;
  /** ID of the price entry. */
  priceId: Scalars['ID']['output'];
  /** Timestamp when the price was last updated. UTC. */
  priceUpdatedAt?: Maybe<Scalars['DateTime']['output']>;
  /** Processing time in days. */
  processingTime?: Maybe<Scalars['Int']['output']>;
  /** Product number of the article. */
  productNumber?: Maybe<Scalars['String']['output']>;
  /** Product weight. */
  productWeight?: Maybe<Scalars['Decimal']['output']>;
  /** Net purchase price. */
  purchasePriceNet?: Maybe<Scalars['Decimal']['output']>;
  /** Current quantity. */
  quantity: Scalars['Decimal']['output'];
  /** Quantity reserved in orders. */
  quantityInOrders?: Maybe<Scalars['Decimal']['output']>;
  /** Timestamp when the quantity was last updated. */
  quantityUpdatedAt?: Maybe<Scalars['DateTime']['output']>;
  /** Net sale price from the article. */
  salePriceNet?: Maybe<Scalars['Decimal']['output']>;
  /** ID of the sales channel article data. */
  salesChannelItemDataId?: Maybe<Scalars['Int']['output']>;
  /** ID of the shop. */
  shopId: Scalars['ID']['output'];
  /** Name of the shop. */
  shopName?: Maybe<Scalars['String']['output']>;
  /** ID of the seller. */
  shopScxId: Scalars['ID']['output'];
  /** Stock keeping unit. */
  sku?: Maybe<Scalars['String']['output']>;
  /** Timestamp when the status was last received. UTC. */
  statusReceivedAt?: Maybe<Scalars['DateTime']['output']>;
  /** Whether automatic stock updates are enabled for this seller. */
  stockUpdateEnabled: Scalars['Boolean']['output'];
  /** ID of the tax class. */
  taxClassId: Scalars['ID']['output'];
};

/** Single row of the marketplace offer overview list. */
export type MarketplaceOfferListItemFilterInput = {
  and?: InputMaybe<Array<MarketplaceOfferListItemFilterInput>>;
  /** ID of the channel. */
  channelId?: InputMaybe<ComparableScxChannelKeyOperationFilterInput>;
  /** Display name of the sales channel. */
  channelName?: InputMaybe<StringOperationFilterInput>;
  /** Whether the offer is external. */
  isExtern?: InputMaybe<ComparableBooleanOperationFilterInput>;
  /** Whether the offer is currently listed. */
  isListed?: InputMaybe<ComparableBooleanOperationFilterInput>;
  /** Combined lifecycle and action status of the offer. */
  offerStatus?: InputMaybe<ComparableMarketplaceOfferViewStatusOperationFilterInput>;
  /** Title of the offer. */
  offerTitle?: InputMaybe<StringOperationFilterInput>;
  /** Type of the offer. */
  offerType?: InputMaybe<ComparableMarketplaceOfferTypeOperationFilterInput>;
  or?: InputMaybe<Array<MarketplaceOfferListItemFilterInput>>;
  /** Product number of the article. */
  productNumber?: InputMaybe<StringOperationFilterInput>;
  /** ID of the shop. */
  shopId?: InputMaybe<ComparableShopKeyOperationFilterInput>;
  /** Name of the shop. */
  shopName?: InputMaybe<StringOperationFilterInput>;
  /** ID of the seller. */
  shopScxId?: InputMaybe<ComparableScxShopKeyOperationFilterInput>;
  /** Stock keeping unit. */
  sku?: InputMaybe<StringOperationFilterInput>;
  /** Whether automatic stock updates are enabled for this seller. */
  stockUpdateEnabled?: InputMaybe<ComparableBooleanOperationFilterInput>;
};

/** Single row of the marketplace offer overview list. */
export type MarketplaceOfferListItemSortInput = {
  /** Timestamp since the offer is active. */
  activeSince?: InputMaybe<SortEnumType>;
  /** Display name of the sales channel. */
  channelName?: InputMaybe<SortEnumType>;
  /** Whether the offer is currently listed. */
  isListed?: InputMaybe<SortEnumType>;
  /** Timestamp of the last upload. */
  lastUpload?: InputMaybe<SortEnumType>;
  /** Net price of the offer. */
  netPrice?: InputMaybe<SortEnumType>;
  /** Combined lifecycle and action status of the offer. */
  offerStatus?: InputMaybe<SortEnumType>;
  /** Title of the offer. */
  offerTitle?: InputMaybe<SortEnumType>;
  /** Product number of the article. */
  productNumber?: InputMaybe<SortEnumType>;
  /** Current quantity. */
  quantity?: InputMaybe<SortEnumType>;
  /** Name of the shop. */
  shopName?: InputMaybe<SortEnumType>;
  /** Stock keeping unit. */
  sku?: InputMaybe<SortEnumType>;
};

/** Type of an SCX offer. */
export type MarketplaceOfferType =
  /** External offer without article assignment. */
  | 'EXTERNAL_OFFER'
  /** Offer that is assigned to an article. */
  | 'WAWI_OFFER';

/** Combined lifecycle and action status of an SCX offer. */
export type MarketplaceOfferViewStatus =
  /** Offer has been ended or terminated. */
  | 'ENDED'
  /** Offer has an error reported by the channel. */
  | 'ERROR'
  /** Offer is being reviewed by the channel. */
  | 'IN_REVIEW'
  /** Offer is actively listed on the channel. */
  | 'LISTED'
  /** No pending action. */
  | 'NOTHING_TO_DO'
  /** Offer needs to be created. */
  | 'PENDING_CREATION'
  /** Offer is scheduled for deletion. */
  | 'PENDING_DELETION'
  /** Offer needs to be updated. */
  | 'PENDING_UPDATE'
  /** Transfer is blocked for this seller. */
  | 'TRANSFER_BLOCKED'
  /** Offer has been uploaded to SCX, waiting for channel response. */
  | 'UPLOADED'
  /** Offer is ready and waiting for upload. */
  | 'WAITING_FOR_UPLOAD';

/** Single row of the order cancellation request upload overview list. */
export type MarketplaceOrderCancellationRequestUploadListItem = {
  /** Creation timestamp. */
  createdAt: Scalars['DateTime']['output'];
  /** External sales order number. */
  externalSalesOrderNumber?: Maybe<Scalars['String']['output']>;
  /** ID of the cancellation event. */
  id: Scalars['ID']['output'];
  /** ID of the order. */
  orderId: Scalars['ID']['output'];
  /** Display name of the sales channel. */
  salesChannelDisplayName: Scalars['String']['output'];
  /** ID of the sales order. */
  salesOrderId: Scalars['ID']['output'];
  /** Sales order number. */
  salesOrderNumber: Scalars['String']['output'];
  /** ID of the seller. */
  sellerId: Scalars['ID']['output'];
  /** ID of the shop. */
  shopId: Scalars['ID']['output'];
  /** Name of the shop. */
  shopName?: Maybe<Scalars['String']['output']>;
  /** Status of the cancellation request upload. */
  status: MarketplaceOrderCancellationRequestUploadStatus;
  /** Upload attempt count. */
  uploadCount: Scalars['Byte']['output'];
  /** Remaining upload attempt count. */
  uploadCountRemaining?: Maybe<Scalars['Int']['output']>;
};

/** Single row of the order cancellation request upload overview list. */
export type MarketplaceOrderCancellationRequestUploadListItemFilterInput = {
  and?: InputMaybe<Array<MarketplaceOrderCancellationRequestUploadListItemFilterInput>>;
  /** Creation timestamp. */
  createdAt?: InputMaybe<ComparableDateTimeOperationFilterInput>;
  /** External sales order number. */
  externalSalesOrderNumber?: InputMaybe<StringOperationFilterInput>;
  or?: InputMaybe<Array<MarketplaceOrderCancellationRequestUploadListItemFilterInput>>;
  /** Sales order number. */
  salesOrderNumber?: InputMaybe<StringOperationFilterInput>;
  /** ID of the shop. */
  shopId?: InputMaybe<ComparableShopKeyOperationFilterInput>;
  /** Status of the cancellation request upload. */
  status?: InputMaybe<ComparableMarketplaceOrderCancellationRequestUploadStatusOperationFilterInput>;
};

/** Single row of the order cancellation request upload overview list. */
export type MarketplaceOrderCancellationRequestUploadListItemSortInput = {
  /** Creation timestamp. */
  createdAt?: InputMaybe<SortEnumType>;
  /** External sales order number. */
  externalSalesOrderNumber?: InputMaybe<SortEnumType>;
  /** Display name of the sales channel. */
  salesChannelDisplayName?: InputMaybe<SortEnumType>;
  /** Sales order number. */
  salesOrderNumber?: InputMaybe<SortEnumType>;
  /** Name of the shop. */
  shopName?: InputMaybe<SortEnumType>;
  /** Status of the cancellation request upload. */
  status?: InputMaybe<SortEnumType>;
};

/** Defines the upload status of an order cancellation request. */
export type MarketplaceOrderCancellationRequestUploadStatus =
  /** The cancellation request upload has failed. */
  | 'ERROR'
  /** The cancellation request upload is pending and waiting to be uploaded. */
  | 'WAITING_FOR_UPLOAD';

/** Single Row of the order cancellation upload overview list. */
export type MarketplaceOrderCancellationUploadListItem = {
  /** Number of cancellation upload attempts. */
  cancellationUploadCount: Scalars['Int']['output'];
  /** Timestamp of the last failed cancellation upload in UTC. */
  cancellationUploadFailedAt?: Maybe<Scalars['DateTime']['output']>;
  /** Indicates whether cancellation upload is required for the order. */
  cancellationUploadRequired: Scalars['Boolean']['output'];
  /** Creation timestamp. */
  createdAt: Scalars['DateTime']['output'];
  /** External sales order number. */
  externalSalesOrderNumber?: Maybe<Scalars['String']['output']>;
  /** ID of the order. */
  id: Scalars['ID']['output'];
  /** Display name of the sales channel. */
  salesChannelDisplayName: Scalars['String']['output'];
  /** Gross sales order amount. */
  salesOrderGrossAmount: Scalars['Decimal']['output'];
  /** ID of the sales order. */
  salesOrderId: Scalars['ID']['output'];
  /** Sales order number. */
  salesOrderNumber: Scalars['String']['output'];
  /** ID of the seller. */
  sellerId: Scalars['ID']['output'];
  /** ID of the shop. */
  shopId: Scalars['ID']['output'];
  /** Name of the shop. */
  shopName?: Maybe<Scalars['String']['output']>;
  /** Status of the cancellation upload. */
  status: MarketplaceOrderCancellationUploadStatus;
  /** Remaining upload attempt count. */
  uploadCountRemaining: Scalars['Int']['output'];
};

/** Single Row of the order cancellation upload overview list. */
export type MarketplaceOrderCancellationUploadListItemFilterInput = {
  and?: InputMaybe<Array<MarketplaceOrderCancellationUploadListItemFilterInput>>;
  /** Creation timestamp. */
  createdAt?: InputMaybe<ComparableDateTimeOperationFilterInput>;
  /** External sales order number. */
  externalSalesOrderNumber?: InputMaybe<StringOperationFilterInput>;
  or?: InputMaybe<Array<MarketplaceOrderCancellationUploadListItemFilterInput>>;
  /** Sales order number. */
  salesOrderNumber?: InputMaybe<StringOperationFilterInput>;
  /** ID of the shop. */
  shopId?: InputMaybe<ComparableShopKeyOperationFilterInput>;
  /** Status of the cancellation upload. */
  status?: InputMaybe<ComparableMarketplaceOrderCancellationUploadStatusOperationFilterInput>;
};

/** Single Row of the order cancellation upload overview list. */
export type MarketplaceOrderCancellationUploadListItemSortInput = {
  /** Creation timestamp. */
  createdAt?: InputMaybe<SortEnumType>;
  /** External sales order number. */
  externalSalesOrderNumber?: InputMaybe<SortEnumType>;
  /** Display name of the sales channel. */
  salesChannelDisplayName?: InputMaybe<SortEnumType>;
  /** Sales order number. */
  salesOrderNumber?: InputMaybe<SortEnumType>;
  /** Name of the shop. */
  shopName?: InputMaybe<SortEnumType>;
  /** Status of the cancellation upload. */
  status?: InputMaybe<SortEnumType>;
};

/** Defines the upload status of order cancellation information sent from Wawi to the marketplace. */
export type MarketplaceOrderCancellationUploadStatus =
  /** The upload of order cancellation information has failed. */
  | 'ERROR'
  /** The order cancellation information is pending and waiting to be uploaded. */
  | 'WAITING_FOR_UPLOAD';

/** Order confirmation strategy. */
export type MarketplaceOrderConfirmType =
  /** Accept the order only when there is enough stock. */
  | 'ACCEPT_ONLY_WHEN_ENOUGH_STOCK'
  /** Always accept the order. */
  | 'ALWAYS_ACCEPT';

/** Single Row of the payment upload overview list. */
export type MarketplacePaymentUploadListItem = {
  /** Creation timestamp. */
  createdAt: Scalars['DateTime']['output'];
  /** External sales order number. */
  externalSalesOrderNumber?: Maybe<Scalars['String']['output']>;
  /** ID of the order. */
  id: Scalars['ID']['output'];
  /** Number of payment upload attempts. */
  paymentUploadCount: Scalars['Int']['output'];
  /** Timestamp of the last failed payment upload in UTC. */
  paymentUploadFailedAt?: Maybe<Scalars['DateTime']['output']>;
  /** Indicates whether payment upload is required for the order. */
  paymentUploadRequired: Scalars['Boolean']['output'];
  /** Display name of the sales channel. */
  salesChannelDisplayName: Scalars['String']['output'];
  /** Gross sales order amount. */
  salesOrderGrossAmount: Scalars['Decimal']['output'];
  /** ID of the sales order. */
  salesOrderId: Scalars['ID']['output'];
  /** Sales order number. */
  salesOrderNumber: Scalars['String']['output'];
  /** Gross paid amount of the sales order. */
  salesOrderPaymentGrossAmount: Scalars['Decimal']['output'];
  /** ID of the seller. */
  sellerId: Scalars['ID']['output'];
  /** ID of the shop. */
  shopId: Scalars['ID']['output'];
  /** Name of the shop. */
  shopName?: Maybe<Scalars['String']['output']>;
  /** Status of the payment upload. */
  status: MarketplacePaymentUploadStatus;
  /** Remaining upload attempt count. */
  uploadCountRemaining: Scalars['Int']['output'];
};

/** Single Row of the payment upload overview list. */
export type MarketplacePaymentUploadListItemFilterInput = {
  and?: InputMaybe<Array<MarketplacePaymentUploadListItemFilterInput>>;
  /** Creation timestamp. */
  createdAt?: InputMaybe<ComparableDateTimeOperationFilterInput>;
  /** External sales order number. */
  externalSalesOrderNumber?: InputMaybe<StringOperationFilterInput>;
  or?: InputMaybe<Array<MarketplacePaymentUploadListItemFilterInput>>;
  /** Sales order number. */
  salesOrderNumber?: InputMaybe<StringOperationFilterInput>;
  /** ID of the shop. */
  shopId?: InputMaybe<ComparableShopKeyOperationFilterInput>;
  /** Status of the payment upload. */
  status?: InputMaybe<ComparableMarketplacePaymentUploadStatusOperationFilterInput>;
};

/** Single Row of the payment upload overview list. */
export type MarketplacePaymentUploadListItemSortInput = {
  /** Creation timestamp. */
  createdAt?: InputMaybe<SortEnumType>;
  /** External sales order number. */
  externalSalesOrderNumber?: InputMaybe<SortEnumType>;
  /** Number of payment upload attempts. */
  paymentUploadCount?: InputMaybe<SortEnumType>;
  /** Display name of the sales channel. */
  salesChannelDisplayName?: InputMaybe<SortEnumType>;
  /** Sales order number. */
  salesOrderNumber?: InputMaybe<SortEnumType>;
  /** Name of the shop. */
  shopName?: InputMaybe<SortEnumType>;
  /** Status of the payment upload. */
  status?: InputMaybe<SortEnumType>;
};

/** Defines the status of a payment upload request. */
export type MarketplacePaymentUploadStatus =
  /** The payment upload is in an invalid state. */
  | 'ERROR'
  /** The payment upload is pending and waiting to be uploaded. */
  | 'WAITING_FOR_UPLOAD';

/** Transmission behavior for refunds to the marketplace. */
export type MarketplaceRefundTransmissionType =
  /** Refunds are always transmitted to the marketplace. */
  | 'ALWAYS'
  /** Refunds are never transmitted to the marketplace. */
  | 'NEVER'
  /** Transmission is determined individually per refund. */
  | 'ON_SETTING_PER_REFUND';

/** Transmission behavior for return information to the marketplace. */
export type MarketplaceReturnTransmissionType =
  /** Return information is always transmitted. */
  | 'ALWAYS'
  /** Return information is never transmitted. */
  | 'NEVER'
  /** Transmission is determined individually per return. */
  | 'ON_SETTING_PER_RETURN';

/** Single row of the return upload line item overview list. */
export type MarketplaceReturnUploadLineItemListItem = {
  /** Indicates whether the line item is credited in the credit note. */
  creditNoteRequired: Scalars['Boolean']['output'];
  /** ID of the return line item. */
  id: Scalars['ID']['output'];
  /** Name of the return line item. */
  name?: Maybe<Scalars['String']['output']>;
  /** ID of the order. */
  orderId: Scalars['ID']['output'];
  /** Quantity of the return line item. */
  quantity: Scalars['Decimal']['output'];
  /** ID of the return. */
  returnId: Scalars['ID']['output'];
  /** SKU of the item. */
  sku?: Maybe<Scalars['String']['output']>;
};

/** Single row of the return upload line item overview list. */
export type MarketplaceReturnUploadLineItemListItemSortInput = {
  /** Name of the return line item. */
  name?: InputMaybe<SortEnumType>;
  /** Quantity of the return line item. */
  quantity?: InputMaybe<SortEnumType>;
  /** SKU of the item. */
  sku?: InputMaybe<SortEnumType>;
};

/** Single Row of the return upload overview list. */
export type MarketplaceReturnUploadListItem = {
  /** Creation timestamp. */
  createdAt: Scalars['DateTime']['output'];
  /** Gross amount of the linked credit note. */
  creditNoteGrossAmount: Scalars['Decimal']['output'];
  /** External sales order number. */
  externalSalesOrderNumber?: Maybe<Scalars['String']['output']>;
  /** ID of the order. */
  id: Scalars['ID']['output'];
  /** ID of the return. */
  returnId: Scalars['ID']['output'];
  /** Return number. */
  returnNumber: Scalars['String']['output'];
  /** Number of return upload attempts. */
  returnUploadCount: Scalars['Int']['output'];
  /** Timestamp of the last failed return upload in UTC. */
  returnUploadFailedAt?: Maybe<Scalars['DateTime']['output']>;
  /** Indicates whether return upload is required for the order. */
  returnUploadRequired: Scalars['Boolean']['output'];
  /** Display name of the sales channel. */
  salesChannelDisplayName: Scalars['String']['output'];
  /** Gross sales order amount. */
  salesOrderGrossAmount: Scalars['Decimal']['output'];
  /** ID of the sales order. */
  salesOrderId: Scalars['ID']['output'];
  /** Sales order number. */
  salesOrderNumber: Scalars['String']['output'];
  /** ID of the seller. */
  sellerId: Scalars['ID']['output'];
  /** ID of the shop. */
  shopId: Scalars['ID']['output'];
  /** Name of the shop. */
  shopName?: Maybe<Scalars['String']['output']>;
  /** Status of the return upload. */
  status: MarketplaceReturnUploadStatus;
  /** Remaining upload attempt count. */
  uploadCountRemaining: Scalars['Int']['output'];
};

/** Single Row of the return upload overview list. */
export type MarketplaceReturnUploadListItemFilterInput = {
  and?: InputMaybe<Array<MarketplaceReturnUploadListItemFilterInput>>;
  /** Creation timestamp. */
  createdAt?: InputMaybe<ComparableDateTimeOperationFilterInput>;
  /** External sales order number. */
  externalSalesOrderNumber?: InputMaybe<StringOperationFilterInput>;
  or?: InputMaybe<Array<MarketplaceReturnUploadListItemFilterInput>>;
  /** Return number. */
  returnNumber?: InputMaybe<StringOperationFilterInput>;
  /** Sales order number. */
  salesOrderNumber?: InputMaybe<StringOperationFilterInput>;
  /** ID of the shop. */
  shopId?: InputMaybe<ComparableShopKeyOperationFilterInput>;
  /** Status of the return upload. */
  status?: InputMaybe<ComparableMarketplaceReturnUploadStatusOperationFilterInput>;
};

/** Single Row of the return upload overview list. */
export type MarketplaceReturnUploadListItemSortInput = {
  /** Creation timestamp. */
  createdAt?: InputMaybe<SortEnumType>;
  /** External sales order number. */
  externalSalesOrderNumber?: InputMaybe<SortEnumType>;
  /** Number of return upload attempts. */
  returnUploadCount?: InputMaybe<SortEnumType>;
  /** Display name of the sales channel. */
  salesChannelDisplayName?: InputMaybe<SortEnumType>;
  /** Sales order number. */
  salesOrderNumber?: InputMaybe<SortEnumType>;
  /** Name of the shop. */
  shopName?: InputMaybe<SortEnumType>;
  /** Status of the return upload. */
  status?: InputMaybe<SortEnumType>;
};

/** Defines the status of a return upload request. */
export type MarketplaceReturnUploadStatus =
  /** The return upload is in an invalid state. */
  | 'ERROR'
  /** The return upload is pending and waiting to be uploaded. */
  | 'WAITING_FOR_UPLOAD';

/** Seller detail sub-elements (price types, shipping rules, metadata, supported marketplaces). */
export type MarketplaceSellerDetailsItem = {
  /** Event entries for this seller (with CreatedAfter date). */
  events: MarketplaceSellerEvents;
  /** Metadata entries for this seller (no date required). */
  metaData: MarketplaceSellerMetaData;
  /** Price types assigned to this seller channel. */
  priceTypes: MarketplaceSellerPriceTypes;
  /** Return tracking settings for this seller. */
  returnSettings: MarketplaceSellerReturnSettings;
  /** Shipping rules assigned to this seller channel. */
  shippingRules: MarketplaceSellerShippingRules;
  /** Supported marketplaces for this seller channel. */
  supportedMarketplaces: MarketplaceSellerSupportedMarketplaces;
};

/** Wrapper containing a list of all marketplace sellers with complete details. */
export type MarketplaceSellerDetailsListItem = {
  /** List of sellers with all nested detail data. */
  sellers: Array<MarketplaceSellerWithDetailsItem>;
};

/** Single event entry for a seller (CreatedAfter date is relevant). */
export type MarketplaceSellerEventItem = {
  /** API mode type (0=Event). */
  apiModeType: MarketplaceApiModeType;
  /** ID of the channel. */
  channelId: Scalars['ID']['output'];
  /** Events created after this timestamp will be fetched. */
  createdAfter?: Maybe<Scalars['DateTime']['output']>;
  /** Whether import is enabled for this event type. */
  isImportEnabled: Scalars['Boolean']['output'];
  /** ID of the metadata entry. Null if not yet persisted. */
  metaDataEntryId?: Maybe<Scalars['ID']['output']>;
  /** Resource identifier. */
  resource?: Maybe<Scalars['String']['output']>;
  /** Seller identifier. */
  sellerId: Scalars['String']['output'];
  /** Event type (e.g. Channel:Order, Channel:OfferListing:Failed). Unique key per seller. */
  type: Scalars['String']['output'];
};

/** Event entries for a marketplace seller (with CreatedAfter date). */
export type MarketplaceSellerEvents = {
  /** List of event entries. */
  events: Array<MarketplaceSellerEventItem>;
};

/** Flat read model of a marketplace seller from SCX.lvSeller. */
export type MarketplaceSellerListItem = {
  /** Channel code. */
  channel: Scalars['String']['output'];
  /** Currency of the channel. */
  channelCurrency: Scalars['String']['output'];
  /** Display name of the channel. */
  channelDisplayName: Scalars['String']['output'];
  /** ID of the channel. */
  channelId: Scalars['ID']['output'];
  /** ID of the company. */
  companyId?: Maybe<Scalars['ID']['output']>;
  /** Deletion interval for completed offers in days. */
  completedOfferDeletionIntervalDays: Scalars['Int']['output'];
  /** Creation timestamp. */
  createdAt: Scalars['DateTime']['output'];
  /** Invoice document transfer mode. */
  invoiceDocumentTransfer: MarketplaceInvoiceDocumentTransferType;
  /** Shop is active. */
  isActive: Scalars['Boolean']['output'];
  /** Channel allows combining orders. */
  isAllowCombineOrders: Scalars['Boolean']['output'];
  /** Attribute import is enabled. */
  isAttributeImportEnabled: Scalars['Boolean']['output'];
  /** Shop blocked state. */
  isBlocked?: Maybe<Scalars['Byte']['output']>;
  /** SCX shop assignment is marked as deleted. */
  isDeleted: Scalars['Boolean']['output'];
  /** Document storage is enabled. */
  isDocumentStorageEnabled: Scalars['Boolean']['output'];
  /** Offer automapping is enabled. */
  isOfferAutomappingEnabled: Scalars['Boolean']['output'];
  /** Channel supports quantity prices. */
  isQuantityPriceSupported: Scalars['Boolean']['output'];
  /** Stock update is enabled. */
  isStockUpdateEnabled: Scalars['Boolean']['output'];
  /** Channel supports variations. */
  isVariationsSupported: Scalars['Boolean']['output'];
  /** ID of the language. */
  languageId?: Maybe<Scalars['ID']['output']>;
  /** Name of the shop. */
  name?: Maybe<Scalars['String']['output']>;
  /** Offer automapping type. */
  offerAutomappingType: MarketplaceOfferAutomappingType;
  /** Order confirm type. */
  orderConfirmType: MarketplaceOrderConfirmType;
  /** ID of the payment method. */
  paymentMethodId?: Maybe<Scalars['ID']['output']>;
  /** Deletion interval for pending offers in days. */
  pendingOfferDeletionIntervalDays: Scalars['Int']['output'];
  /** Reason text. */
  reason?: Maybe<Scalars['String']['output']>;
  /** ID of the SCX shop assignment. */
  scxShopId: Scalars['ID']['output'];
  /** Seller identifier on the marketplace channel. */
  sellerId: Scalars['String']['output'];
  /** ID of the default shipping method. */
  shippingMethodId?: Maybe<Scalars['ID']['output']>;
  /** ID of the shop. */
  shopId: Scalars['ID']['output'];
  /** Last update timestamp. */
  updatedAt?: Maybe<Scalars['DateTime']['output']>;
  /** ID of the warehouse. */
  warehouseId?: Maybe<Scalars['ID']['output']>;
};

/** Flat read model of a marketplace seller from SCX.lvSeller. */
export type MarketplaceSellerListItemFilterInput = {
  and?: InputMaybe<Array<MarketplaceSellerListItemFilterInput>>;
  /** Channel code. */
  channel?: InputMaybe<StringOperationFilterInput>;
  /** Display name of the channel. */
  channelDisplayName?: InputMaybe<StringOperationFilterInput>;
  /** ID of the channel. */
  channelId?: InputMaybe<ComparableScxChannelKeyOperationFilterInput>;
  /** Creation timestamp. */
  createdAt?: InputMaybe<ComparableDateTimeOperationFilterInput>;
  /** Shop is active. */
  isActive?: InputMaybe<ComparableBooleanOperationFilterInput>;
  /** SCX shop assignment is marked as deleted. */
  isDeleted?: InputMaybe<ComparableBooleanOperationFilterInput>;
  /** Name of the shop. */
  name?: InputMaybe<StringOperationFilterInput>;
  or?: InputMaybe<Array<MarketplaceSellerListItemFilterInput>>;
  /** ID of the SCX shop assignment. */
  scxShopId?: InputMaybe<ComparableScxShopKeyOperationFilterInput>;
  /** Seller identifier on the marketplace channel. */
  sellerId?: InputMaybe<StringOperationFilterInput>;
  /** ID of the shop. */
  shopId?: InputMaybe<ComparableShopKeyOperationFilterInput>;
  /** Last update timestamp. */
  updatedAt?: InputMaybe<ComparableNullableOfDateTimeOperationFilterInput>;
};

/** Flat read model of a marketplace seller from SCX.lvSeller. */
export type MarketplaceSellerListItemSortInput = {
  /** Channel code. */
  channel?: InputMaybe<SortEnumType>;
  /** Display name of the channel. */
  channelDisplayName?: InputMaybe<SortEnumType>;
  /** ID of the channel. */
  channelId?: InputMaybe<ScxChannelKeySortInput>;
  /** Creation timestamp. */
  createdAt?: InputMaybe<SortEnumType>;
  /** Shop is active. */
  isActive?: InputMaybe<SortEnumType>;
  /** SCX shop assignment is marked as deleted. */
  isDeleted?: InputMaybe<SortEnumType>;
  /** Name of the shop. */
  name?: InputMaybe<SortEnumType>;
  /** ID of the SCX shop assignment. */
  scxShopId?: InputMaybe<ScxShopKeySortInput>;
  /** Seller identifier on the marketplace channel. */
  sellerId?: InputMaybe<SortEnumType>;
  /** ID of the shop. */
  shopId?: InputMaybe<ShopKeySortInput>;
  /** Last update timestamp. */
  updatedAt?: InputMaybe<SortEnumType>;
};

/** Metadata entries for a marketplace seller (no date required). */
export type MarketplaceSellerMetaData = {
  /** List of metadata entries. */
  metaData: Array<MarketplaceSellerMetaDataItem>;
};

/** Single metadata entry for a seller (ApiModeType = Metadata/MetadataPull). */
export type MarketplaceSellerMetaDataItem = {
  /** API mode type (1=Metadata, 4=MetadataPull). */
  apiModeType: MarketplaceApiModeType;
  /** ID of the channel. */
  channelId: Scalars['ID']['output'];
  /** Whether import is enabled for this metadata type. */
  isImportEnabled: Scalars['Boolean']['output'];
  /** ID of the metadata entry. Null if not yet persisted. */
  metaDataEntryId?: Maybe<Scalars['ID']['output']>;
  /** Resource identifier. */
  resource?: Maybe<Scalars['String']['output']>;
  /** Seller identifier. */
  sellerId: Scalars['String']['output'];
  /** Download type (e.g. CATEGORY, GLOBAL_ATTRIBUTES). Unique key per seller. */
  type: Scalars['String']['output'];
};

/** Single price type assigned to a seller channel. */
export type MarketplaceSellerPriceType = {
  /** ID of the channel. */
  channelId: Scalars['ID']['output'];
  /** ID of the channel price type. */
  channelPriceTypeId: Scalars['ID']['output'];
  /** ID of the mapped customer group. */
  customerGroupId?: Maybe<Scalars['ID']['output']>;
  /** Description of the price type. */
  description?: Maybe<Scalars['String']['output']>;
  /** Display name of the price type. */
  displayName?: Maybe<Scalars['String']['output']>;
  /** Price type identifier on the channel. */
  priceTypeId?: Maybe<Scalars['String']['output']>;
  /** ID of the shop. */
  shopId: Scalars['ID']['output'];
};

/** Price types assigned to a marketplace seller. */
export type MarketplaceSellerPriceTypes = {
  /** List of price types. */
  priceTypes: Array<MarketplaceSellerPriceType>;
};

/** Return tracking settings for a marketplace seller. */
export type MarketplaceSellerReturnSettings = {
  /** Return ID limit warning is enabled. */
  isReturnIdLimitWarningEnabled: Scalars['Boolean']['output'];
  /** Return tracking ID generation is enabled. */
  isReturnTrackingIdEnabled: Scalars['Boolean']['output'];
  /** Channel requires return tracking. */
  isReturnTrackingRequired: Scalars['Boolean']['output'];
  /** Refund transmission type. */
  refundTransmissionType: MarketplaceRefundTransmissionType;
  /** Remaining IDs threshold for warning. */
  returnIdLimitWarningCount: Scalars['Int']['output'];
  /** Email address for return ID limit warning. */
  returnIdLimitWarningEmail?: Maybe<Scalars['String']['output']>;
  /** Current return number in the range. */
  returnNumberRangeCurrent: Scalars['Long']['output'];
  /** Start of return number range. */
  returnNumberRangeFrom: Scalars['Long']['output'];
  /** Prefix for return number range. */
  returnNumberRangePrefix?: Maybe<Scalars['String']['output']>;
  /** Suffix for return number range. */
  returnNumberRangeSuffix?: Maybe<Scalars['String']['output']>;
  /** End of return number range. */
  returnNumberRangeTo: Scalars['Long']['output'];
  /** ID of the return shipping rule (carrier code). */
  returnShippingRuleId?: Maybe<Scalars['ID']['output']>;
  /** Return transmission type. */
  returnTransmissionType: MarketplaceReturnTransmissionType;
  /** ID of the return warehouse. */
  returnWarehouseId?: Maybe<Scalars['ID']['output']>;
};

/** Single shipping rule assigned to a seller channel. */
export type MarketplaceSellerShippingRule = {
  /** Carrier identifier. */
  carrierId: Scalars['String']['output'];
  /** ID of the channel. */
  channelId: Scalars['ID']['output'];
  /** Custom carrier code override. */
  customCarrierId?: Maybe<Scalars['String']['output']>;
  /** Display name of the shipping rule. */
  displayName?: Maybe<Scalars['String']['output']>;
  /** ID of the mapped shipping method. */
  shippingMethodId?: Maybe<Scalars['ID']['output']>;
  /** ID of the shipping rule. */
  shippingRuleId: Scalars['ID']['output'];
  /** ID of the shop. */
  shopId?: Maybe<Scalars['ID']['output']>;
};

/** Shipping rules assigned to a marketplace seller. */
export type MarketplaceSellerShippingRules = {
  /** List of shipping rules. */
  shippingRules: Array<MarketplaceSellerShippingRule>;
};

/** Single supported marketplace (country) for a seller channel. */
export type MarketplaceSellerSupportedMarketplace = {
  /** ID of the channel. */
  channelId: Scalars['ID']['output'];
  /** ISO code of the marketplace country. */
  iso: Scalars['String']['output'];
  /** Country name. */
  name: Scalars['String']['output'];
  /** Sort order. */
  sort: Scalars['Byte']['output'];
};

/** Supported marketplaces for a seller channel. */
export type MarketplaceSellerSupportedMarketplaces = {
  /** List of supported marketplaces. */
  supportedMarketplaces: Array<MarketplaceSellerSupportedMarketplace>;
};

/** Complete marketplace seller including base info and all detail sub-elements. */
export type MarketplaceSellerWithDetailsItem = {
  /** Channel code. */
  channel: Scalars['String']['output'];
  /** Currency of the channel. */
  channelCurrency: Scalars['String']['output'];
  /** Display name of the channel. */
  channelDisplayName: Scalars['String']['output'];
  /** ID of the channel. */
  channelId: Scalars['ID']['output'];
  /** ID of the company. */
  companyId?: Maybe<Scalars['ID']['output']>;
  /** Deletion interval for completed offers in days. */
  completedOfferDeletionIntervalDays: Scalars['Int']['output'];
  /** Creation timestamp. */
  createdAt: Scalars['DateTime']['output'];
  /** Event entries for this seller (with CreatedAfter date). */
  events: MarketplaceSellerEvents;
  /** Invoice document transfer mode. */
  invoiceDocumentTransfer: MarketplaceInvoiceDocumentTransferType;
  /** Shop is active. */
  isActive: Scalars['Boolean']['output'];
  /** Channel allows combining orders. */
  isAllowCombineOrders: Scalars['Boolean']['output'];
  /** Attribute import is enabled. */
  isAttributeImportEnabled: Scalars['Boolean']['output'];
  /** Shop blocked state. */
  isBlocked?: Maybe<Scalars['Byte']['output']>;
  /** SCX shop assignment is marked as deleted. */
  isDeleted: Scalars['Boolean']['output'];
  /** Document storage is enabled. */
  isDocumentStorageEnabled: Scalars['Boolean']['output'];
  /** Offer automapping is enabled. */
  isOfferAutomappingEnabled: Scalars['Boolean']['output'];
  /** Channel supports quantity prices. */
  isQuantityPriceSupported: Scalars['Boolean']['output'];
  /** Stock update is enabled. */
  isStockUpdateEnabled: Scalars['Boolean']['output'];
  /** Channel supports variations. */
  isVariationsSupported: Scalars['Boolean']['output'];
  /** ID of the language. */
  languageId?: Maybe<Scalars['ID']['output']>;
  /** Metadata entries for this seller (no date required). */
  metaData: MarketplaceSellerMetaData;
  /** Name of the shop. */
  name?: Maybe<Scalars['String']['output']>;
  /** Offer automapping type. */
  offerAutomappingType: MarketplaceOfferAutomappingType;
  /** Order confirm type. */
  orderConfirmType: MarketplaceOrderConfirmType;
  /** ID of the payment method. */
  paymentMethodId?: Maybe<Scalars['ID']['output']>;
  /** Deletion interval for pending offers in days. */
  pendingOfferDeletionIntervalDays: Scalars['Int']['output'];
  /** Price types assigned to this seller channel. */
  priceTypes: MarketplaceSellerPriceTypes;
  /** Reason text. */
  reason?: Maybe<Scalars['String']['output']>;
  /** Return tracking settings for this seller. */
  returnSettings: MarketplaceSellerReturnSettings;
  /** ID of the SCX shop assignment. */
  scxShopId: Scalars['ID']['output'];
  /** Seller identifier on the marketplace channel. */
  sellerId: Scalars['String']['output'];
  /** ID of the default shipping method. */
  shippingMethodId?: Maybe<Scalars['ID']['output']>;
  /** Shipping rules assigned to this seller channel. */
  shippingRules: MarketplaceSellerShippingRules;
  /** ID of the shop. */
  shopId: Scalars['ID']['output'];
  /** Supported marketplaces for this seller channel. */
  supportedMarketplaces: MarketplaceSellerSupportedMarketplaces;
  /** Last update timestamp. */
  updatedAt?: Maybe<Scalars['DateTime']['output']>;
  /** ID of the warehouse. */
  warehouseId?: Maybe<Scalars['ID']['output']>;
};

/** Single row of the shipping information upload overview list. */
export type MarketplaceShippingInformationUploadListItem = {
  /** Creation timestamp. */
  createdAt: Scalars['DateTime']['output'];
  /** ID of the delivery note. */
  deliveryNoteId: Scalars['ID']['output'];
  /** Delivery note number. */
  deliveryNoteNumber?: Maybe<Scalars['String']['output']>;
  /** External sales order number. */
  externalSalesOrderNumber?: Maybe<Scalars['String']['output']>;
  /** ID of the shipping information upload entry. */
  id: Scalars['ID']['output'];
  /** ID of the order. */
  orderId: Scalars['ID']['output'];
  /** Display name of the sales channel. */
  salesChannelDisplayName: Scalars['String']['output'];
  /** ID of the sales order. */
  salesOrderId: Scalars['ID']['output'];
  /** Sales order number. */
  salesOrderNumber: Scalars['String']['output'];
  /** ID of the seller. */
  sellerId: Scalars['ID']['output'];
  /** ID of the shop. */
  shopId: Scalars['ID']['output'];
  /** Name of the shop. */
  shopName?: Maybe<Scalars['String']['output']>;
  /** Status of the shipping information upload. */
  status: MarketplaceShippingInformationUploadStatus;
  /** Upload attempt count. */
  uploadCount: Scalars['Byte']['output'];
  /** Remaining upload attempt count. */
  uploadCountRemaining: Scalars['Int']['output'];
  /** Timestamp of the last failed upload in UTC. */
  uploadFailedAt?: Maybe<Scalars['DateTime']['output']>;
};

/** Single row of the shipping information upload overview list. */
export type MarketplaceShippingInformationUploadListItemFilterInput = {
  and?: InputMaybe<Array<MarketplaceShippingInformationUploadListItemFilterInput>>;
  /** Creation timestamp. */
  createdAt?: InputMaybe<ComparableDateTimeOperationFilterInput>;
  /** External sales order number. */
  externalSalesOrderNumber?: InputMaybe<StringOperationFilterInput>;
  or?: InputMaybe<Array<MarketplaceShippingInformationUploadListItemFilterInput>>;
  /** Sales order number. */
  salesOrderNumber?: InputMaybe<StringOperationFilterInput>;
  /** ID of the shop. */
  shopId?: InputMaybe<ComparableShopKeyOperationFilterInput>;
  /** Status of the shipping information upload. */
  status?: InputMaybe<ComparableMarketplaceShippingInformationUploadStatusOperationFilterInput>;
};

/** Single row of the shipping information upload overview list. */
export type MarketplaceShippingInformationUploadListItemSortInput = {
  /** Creation timestamp. */
  createdAt?: InputMaybe<SortEnumType>;
  /** External sales order number. */
  externalSalesOrderNumber?: InputMaybe<SortEnumType>;
  /** Display name of the sales channel. */
  salesChannelDisplayName?: InputMaybe<SortEnumType>;
  /** Sales order number. */
  salesOrderNumber?: InputMaybe<SortEnumType>;
  /** Name of the shop. */
  shopName?: InputMaybe<SortEnumType>;
  /** Status of the shipping information upload. */
  status?: InputMaybe<SortEnumType>;
  /** Upload attempt count. */
  uploadCount?: InputMaybe<SortEnumType>;
};

/** Defines the status of a shipping information upload request. */
export type MarketplaceShippingInformationUploadStatus =
  /** The shipping information upload is in an invalid state. */
  | 'ERROR'
  /** The shipping information upload is pending and waiting to be uploaded. */
  | 'WAITING_FOR_UPLOAD';

/** Defines the status of an upload queue entry. */
export type MarketplaceUploadQueueStatus =
  /** PDF generation has started. */
  | 'PDF_GENERATION_STARTED'
  /** The entry has been selected for PDF generation and will be processed shortly. */
  | 'QUEUED_FOR_PDF_GENERATION'
  /** The upload has been completed. */
  | 'UPLOAD_COMPLETED'
  /** The entry has been queued and the PDF generation process can start. */
  | 'WAITING_FOR_PDF_GENERATION'
  /** PDF generation is finished and the upload can be performed. */
  | 'WAITING_FOR_UPLOAD';

/** Mutation collection of the BillOfMaterialsComponents domain */
export type Mutation = {
  /** Activates a bin location, making it available for operations. */
  ActivateBinLocation: Scalars['Boolean']['output'];
  /** Activates a language in the system */
  ActivateLanguage: Scalars['Boolean']['output'];
  /** Adds bin locations to a warehouse zone. */
  AddBinLocationsToZone: Scalars['Boolean']['output'];
  /** Adds supplier information to an existing regular item. This command allows the association of suppliers with the item, including details such as purchase prices, delivery times, and order intervals. */
  AddItemSupplier: AddItemSupplierCommandResponse;
  /** Adds a new variation (e.g., color, size) to an existing item. Variations allow customers to select different product options. */
  AddItemVariation: AddItemVariationCommandResponse;
  /** Adds a new value to an existing item variation. */
  AddItemVariationValue: AddItemVariationValueCommandResponse;
  /** Add new product groups. */
  AddProductGroups: Scalars['Boolean']['output'];
  /** Assigns the specified item to the specified marketplace offer. */
  AssignItemToMarketplaceOffer: Scalars['Boolean']['output'];
  /** Reassigns a shipping box to a different bin location (Rule SB-5). */
  AssignShippingBoxToLocation: Scalars['Boolean']['output'];
  /** Recalculate prices, discounts, and taxes for a sales entity from a client-supplied state without persisting it. */
  CalculateSalesEntity: CalculateSalesEntityCommandResponse;
  /** Calculate prices, discounts, and taxes for a sales order without persisting it. */
  CalculateSalesOrder: CalculateSalesOrderCommandResponse;
  /** Cancel marketplace order cancellation request uploads. */
  CancelMarketplaceOrderCancellationRequestUpload: Scalars['Boolean']['output'];
  /** Cancel a sales invoice */
  CancelSalesInvoice: Scalars['Boolean']['output'];
  /** Cancel a sales invoice correction */
  CancelSalesInvoiceCorrection: Scalars['Boolean']['output'];
  /** Cancel a sales quotation */
  CancelSalesQuotation: Scalars['Boolean']['output'];
  /** A command to modify an existing company, including identification, contact, banking, and tax information. */
  ChangeCompany: ChangeCompanyCommandResponse;
  /** Modifies an existing regular item with all specified properties. This command enables complete reconfiguration of an item including identifiers, descriptions, prices, measurements, and miscellaneous information. */
  ChangeItem: ChangeItemCommandResponse;
  /** Modifies an existing Package Weight */
  ChangePackageWeight: Scalars['Boolean']['output'];
  /** Configures a worker sync (interval and configuration values). */
  ConfigureWorkerSync: WorkerSyncItem;
  /** Controls a worker sync (start, stop or restart). */
  ControlWorkerSync: Scalars['Boolean']['output'];
  CopyItemdetails: CopyItemdetailsCommandResponse;
  /** Creates a new bill of materials for a production item, including its components. */
  CreateBillOfMaterials: CreateBillOfMaterialsCommandResponse;
  /** Creates a new bill of materials item for a bill of materials operation. */
  CreateBillOfMaterialsItem: CreateBillOfMaterialsItemCommandResponse;
  /** Creates a new bill of materials operation for a bill of materials, including its items. */
  CreateBillOfMaterialsOperation: CreateBillOfMaterialsOperationCommandResponse;
  /** Creates a new bin location in a warehouse. */
  CreateBinLocation: CreateBinLocationCommandResponse;
  /** Creates a new Category. */
  CreateCategory: CreateCategoryCommandResponse;
  /** A command to create a new company, including identification, contact, banking, and tax information. */
  CreateCompany: CreateCompanyCommandResponse;
  /** Creates a customer */
  CreateCustomer: CreateCustomerCommandResponse;
  /** Delivers an existing Package */
  CreateDeliverPackage: Scalars['Boolean']['output'];
  /** Creates a new regular item with all specified properties. This command enables complete configuration of an item including identifiers, descriptions, prices, and measurements. */
  CreateItem: CreateItemCommandResponse;
  /** Creates a new lot size for a production item. */
  CreateLotSize: CreateLotSizeCommandResponse;
  /** Creates a new production item, including its bills of materials with their components. */
  CreateProductionItem: CreateProductionItemCommandResponse;
  /** Creates a new production order. */
  CreateProductionOrder: CreateProductionOrderCommandResponse;
  /** Create a new sales invoice for a salesorder */
  CreateSalesInvoice: CreateSalesInvoiceCommandResponse;
  /** Create a new sales invoice correction from an existing invoice */
  CreateSalesInvoiceCorrection: CreateSalesInvoiceCorrectionCommandResponse;
  /** Creates a new sales order. */
  CreateSalesOrder: CreateSalesOrderCommandResponse;
  /** Create a new sales order for a sales quotation */
  CreateSalesOrderFromSalesQuotation: CreateSalesOrderFromSalesQuotationCommandResponse;
  /** Creates a new sales quotation. */
  CreateSalesQuotation: CreateSalesQuotationCommandResponse;
  /** Creates a new shipping box within a warehouse. */
  CreateShippingBox: CreateShippingBoxCommandResponse;
  /** Creates a new shipping class */
  CreateShippingClass: CreateShippingClassCommandResponse;
  /** Creates a new tax class in the system */
  CreateTaxClass: Scalars['ID']['output'];
  /** Creates a new tax code in the system */
  CreateTaxCode: Scalars['ID']['output'];
  /** Creates a new warehouse zone. */
  CreateWarehouseZone: CreateWarehouseZoneCommandResponse;
  /** Creates a new workbench resource */
  CreateWorkbenchResource: CreateWorkbenchResourceCommandResponse;
  /** Creates a new workbench resource type */
  CreateWorkbenchResourceType: CreateWorkbenchResourceTypeCommandResponse;
  /** Deactivates a bin location, making it unavailable for operations. */
  DeactivateBinLocation: Scalars['Boolean']['output'];
  /** Deactivates a language in the system */
  DeactivateLanguage: Scalars['Boolean']['output'];
  /** Deletes a bill of materials. */
  DeleteBillOfMaterials: Scalars['Boolean']['output'];
  /** Deletes a bill of materials item from a bill of materials. */
  DeleteBillOfMaterialsItem: Scalars['Boolean']['output'];
  /** Deletes a bill of materials operation from a bill of materials. */
  DeleteBillOfMaterialsOperation: Scalars['Boolean']['output'];
  /** Deletes a bin location from the warehouse. */
  DeleteBinLocation: Scalars['Boolean']['output'];
  /** Delete a Category */
  DeleteCategory: Scalars['Boolean']['output'];
  /** Removes an existing variation from an item. All associated variation values and combinations will also be removed. */
  DeleteItemVariation: DeleteItemVariationCommandResponse;
  /** Removes a specific value from an item variation. */
  DeleteItemVariationValue: DeleteItemVariationValueCommandResponse;
  /** Deletes the specified marketplace offers. */
  DeleteMarketplaceOffer: Scalars['Boolean']['output'];
  /** Deletes an existing payment. */
  DeletePayment: Scalars['Boolean']['output'];
  /** Delete existing product groups. */
  DeleteProductGroups: Scalars['Boolean']['output'];
  /** Permanently deletes a shipping box and all its attributes (Rule SB-8). */
  DeleteShippingBox: Scalars['Boolean']['output'];
  /** Deletes an existing tax class */
  DeleteTaxClass: Scalars['Boolean']['output'];
  /** Deletes an existing tax code */
  DeleteTaxCode: Scalars['Boolean']['output'];
  /** Deletes a warehouse zone. */
  DeleteWarehouseZone: Scalars['Boolean']['output'];
  /** Creates one or more duplicates of an existing item with specified duplication options. */
  DuplicateItems: DuplicateItemsCommandResponse;
  /** Ends the specified marketplace offers for a shop. */
  EndMarketplaceOffer: Scalars['Boolean']['output'];
  /** Exclude marketplace invoice corrections from upload. */
  ExcludeMarketplaceInvoiceCorrectionFromUpload: Scalars['Boolean']['output'];
  /** Exclude marketplace invoice correction PDFs from upload. */
  ExcludeMarketplaceInvoiceCorrectionPdfFromUpload: Scalars['Boolean']['output'];
  /** Exclude marketplace invoice PDFs from upload. */
  ExcludeMarketplaceInvoicePdfFromUpload: Scalars['Boolean']['output'];
  /** Exclude marketplace order cancellation uploads from upload. */
  ExcludeMarketplaceOrderCancellationUploadFromUpload: Scalars['Boolean']['output'];
  /** Exclude marketplace payment uploads from upload. */
  ExcludeMarketplacePaymentUploadFromUpload: Scalars['Boolean']['output'];
  /** Exclude marketplace return uploads from upload. */
  ExcludeMarketplaceReturnUploadFromUpload: Scalars['Boolean']['output'];
  /** Exclude marketplace shipping information uploads from upload. */
  ExcludeMarketplaceShippingInformationUploadFromUpload: Scalars['Boolean']['output'];
  /** Locks a bin location, preventing stock movements. */
  LockBinLocation: Scalars['Boolean']['output'];
  /** Locks a bin location for available stock, preventing it from being used for stock allocation. */
  LockBinLocationForAvailableStock: Scalars['Boolean']['output'];
  /** Marks a given sales order as completely paid by creating a payment with the open amount of the sales order. */
  MarkSalesOrderAsPaid: MarkSalesOrderAsPaidCommandResponse;
  /** Physically print the stored PDF files of marketplace external documents using the configured PDF print template set. */
  PrintMarketplaceExternalDocument: Scalars['Boolean']['output'];
  /** Releases an existing production order. */
  ReleaseProductionOrder: ReleaseProductionOrderCommandResponse;
  /** Removes bin locations from a warehouse zone. */
  RemoveBinLocationsFromZone: Scalars['Boolean']['output'];
  /** Removes the item assignment from the specified marketplace offers. */
  RemoveItemFromMarketplaceOffer: Scalars['Boolean']['output'];
  /** Reset the upload counter for marketplace invoice correction PDFs. */
  ResetMarketplaceInvoiceCorrectionPdfUploadCounter: Scalars['Boolean']['output'];
  /** Reset the upload counter for marketplace invoice corrections. */
  ResetMarketplaceInvoiceCorrectionUploadCounter: Scalars['Boolean']['output'];
  /** Resets PDF generation for marketplace invoices/invoice corrections so they can be reprinted and uploaded again. */
  ResetMarketplaceInvoicePdfPrinting: Scalars['Boolean']['output'];
  /** Reset the upload counter for marketplace order cancellation request uploads. */
  ResetMarketplaceOrderCancellationRequestUploadCounter: Scalars['Boolean']['output'];
  /** Reset the upload counter for marketplace order cancellation uploads. */
  ResetMarketplaceOrderCancellationUploadCounter: Scalars['Boolean']['output'];
  /** Reset the upload counter for marketplace payment uploads. */
  ResetMarketplacePaymentUploadCounter: Scalars['Boolean']['output'];
  /** Reset the upload counter for marketplace return uploads. */
  ResetMarketplaceReturnUploadCounter: Scalars['Boolean']['output'];
  /** Reset the upload counter for marketplace shipping information uploads. */
  ResetMarketplaceShippingInformationUploadCounter: Scalars['Boolean']['output'];
  /** Batch saves the entire tax configuration in a single transaction. Zones with an Id are updated, zones without an Id are created, and zones in the database but not in the list are deleted. */
  SaveTaxConfiguration: Scalars['Boolean']['output'];
  /** Sets the maximum stock quantity for the specified marketplace offers. */
  SetMarketplaceOfferMaxQuantity: Scalars['Boolean']['output'];
  /** Sets the minimum stock quantity for the specified marketplace offers. */
  SetMarketplaceOfferMinQuantity: Scalars['Boolean']['output'];
  /** Triggers offer synchronisation for the specified marketplace offers. */
  TriggerMarketplaceOfferSynchronisation: Scalars['Boolean']['output'];
  /** Triggers stock synchronisation for the specified marketplace offers. */
  TriggerMarketplaceStockSynchronisation: Scalars['Boolean']['output'];
  /** Unlocks a bin location for available stock, allowing it to be used for stock allocation. */
  UnlockBinLocationForAvailableStock: Scalars['Boolean']['output'];
  /** Updates metadata of an existing bin location (name, type, sort order). */
  UpdateBinLocationMetadata: Scalars['Boolean']['output'];
  /** Updates a new Category */
  UpdateCategory: UpdateCategoryCommandResponse;
  /** Updates a customer */
  UpdateCustomer: UpdateCustomerCommandResponse;
  /** Updates the active sales channels for a set of items */
  UpdateItemSalesChannels: Scalars['Boolean']['output'];
  /** Update the properties of product groups. */
  UpdateProductGroups: Scalars['Boolean']['output'];
  /** Updates a production order. */
  UpdateProductionOrder: UpdateProductionOrderCommandResponse;
  /** Modifies an existing sales order. */
  UpdateSalesOrder: UpdateSalesOrderCommandResponse;
  /** Updates mutable metadata of an existing shipping box. TypeId is immutable (Rule SB-3). */
  UpdateShippingBoxMetadata: Scalars['Boolean']['output'];
  /** Updates an existing tax class */
  UpdateTaxClass: Scalars['Boolean']['output'];
  /** Updates an existing tax code */
  UpdateTaxCode: Scalars['Boolean']['output'];
  /** Updates mutable metadata (code, description, type) of an existing warehouse zone. */
  UpdateWarehouseZoneMetadata: Scalars['Boolean']['output'];
};


/** Mutation collection of the BillOfMaterialsComponents domain */
export type MutationActivateBinLocationArgs = {
  request: ActivateBinLocationCommandRequestInput;
};


/** Mutation collection of the BillOfMaterialsComponents domain */
export type MutationActivateLanguageArgs = {
  request: ActivateLanguageCommandRequestInput;
};


/** Mutation collection of the BillOfMaterialsComponents domain */
export type MutationAddBinLocationsToZoneArgs = {
  request: AddBinLocationsToZoneCommandRequestInput;
};


/** Mutation collection of the BillOfMaterialsComponents domain */
export type MutationAddItemSupplierArgs = {
  request: AddItemSupplierCommandRequestInput;
};


/** Mutation collection of the BillOfMaterialsComponents domain */
export type MutationAddItemVariationArgs = {
  request: AddItemVariationCommandRequestInput;
};


/** Mutation collection of the BillOfMaterialsComponents domain */
export type MutationAddItemVariationValueArgs = {
  request: AddItemVariationValueCommandRequestInput;
};


/** Mutation collection of the BillOfMaterialsComponents domain */
export type MutationAddProductGroupsArgs = {
  request: AddProductGroupsCommandRequestInput;
};


/** Mutation collection of the BillOfMaterialsComponents domain */
export type MutationAssignItemToMarketplaceOfferArgs = {
  request: AssignItemToMarketplaceOfferCommandRequestInput;
};


/** Mutation collection of the BillOfMaterialsComponents domain */
export type MutationAssignShippingBoxToLocationArgs = {
  request: AssignShippingBoxToLocationCommandRequestInput;
};


/** Mutation collection of the BillOfMaterialsComponents domain */
export type MutationCalculateSalesEntityArgs = {
  request: CalculateSalesEntityCommandRequestInput;
};


/** Mutation collection of the BillOfMaterialsComponents domain */
export type MutationCalculateSalesOrderArgs = {
  request: CalculateSalesOrderCommandRequestInput;
};


/** Mutation collection of the BillOfMaterialsComponents domain */
export type MutationCancelMarketplaceOrderCancellationRequestUploadArgs = {
  request: CancelMarketplaceOrderCancellationRequestUploadCommandRequestInput;
};


/** Mutation collection of the BillOfMaterialsComponents domain */
export type MutationCancelSalesInvoiceArgs = {
  request: CancelSalesInvoiceCommandRequestInput;
};


/** Mutation collection of the BillOfMaterialsComponents domain */
export type MutationCancelSalesInvoiceCorrectionArgs = {
  request: CancelSalesInvoiceCorrectionCommandRequestInput;
};


/** Mutation collection of the BillOfMaterialsComponents domain */
export type MutationCancelSalesQuotationArgs = {
  request: CancelSalesQuotationCommandRequestInput;
};


/** Mutation collection of the BillOfMaterialsComponents domain */
export type MutationChangeCompanyArgs = {
  request: ChangeCompanyCommandRequestInput;
};


/** Mutation collection of the BillOfMaterialsComponents domain */
export type MutationChangeItemArgs = {
  request: ChangeItemCommandRequestInput;
};


/** Mutation collection of the BillOfMaterialsComponents domain */
export type MutationChangePackageWeightArgs = {
  request: ChangePackageWeightCommandRequestInput;
};


/** Mutation collection of the BillOfMaterialsComponents domain */
export type MutationConfigureWorkerSyncArgs = {
  request: ConfigureWorkerSyncCommandRequestInput;
};


/** Mutation collection of the BillOfMaterialsComponents domain */
export type MutationControlWorkerSyncArgs = {
  request: ControlWorkerSyncCommandRequestInput;
};


/** Mutation collection of the BillOfMaterialsComponents domain */
export type MutationCopyItemdetailsArgs = {
  request: CopyItemdetailsCommandRequestInput;
};


/** Mutation collection of the BillOfMaterialsComponents domain */
export type MutationCreateBillOfMaterialsArgs = {
  request: CreateBillOfMaterialsCommandRequestInput;
};


/** Mutation collection of the BillOfMaterialsComponents domain */
export type MutationCreateBillOfMaterialsItemArgs = {
  request: CreateBillOfMaterialsItemCommandRequestInput;
};


/** Mutation collection of the BillOfMaterialsComponents domain */
export type MutationCreateBillOfMaterialsOperationArgs = {
  request: CreateBillOfMaterialsOperationCommandRequestInput;
};


/** Mutation collection of the BillOfMaterialsComponents domain */
export type MutationCreateBinLocationArgs = {
  request: CreateBinLocationCommandRequestInput;
};


/** Mutation collection of the BillOfMaterialsComponents domain */
export type MutationCreateCategoryArgs = {
  request: CreateCategoryCommandRequestInput;
};


/** Mutation collection of the BillOfMaterialsComponents domain */
export type MutationCreateCompanyArgs = {
  request: CreateCompanyCommandRequestInput;
};


/** Mutation collection of the BillOfMaterialsComponents domain */
export type MutationCreateCustomerArgs = {
  request: CreateCustomerCommandRequestInput;
};


/** Mutation collection of the BillOfMaterialsComponents domain */
export type MutationCreateDeliverPackageArgs = {
  request: CreateDeliverPackageCommandRequestInput;
};


/** Mutation collection of the BillOfMaterialsComponents domain */
export type MutationCreateItemArgs = {
  request: CreateItemCommandRequestInput;
};


/** Mutation collection of the BillOfMaterialsComponents domain */
export type MutationCreateLotSizeArgs = {
  request: CreateLotSizeCommandRequestInput;
};


/** Mutation collection of the BillOfMaterialsComponents domain */
export type MutationCreateProductionItemArgs = {
  request: CreateProductionItemCommandRequestInput;
};


/** Mutation collection of the BillOfMaterialsComponents domain */
export type MutationCreateProductionOrderArgs = {
  request: CreateProductionOrderCommandRequestInput;
};


/** Mutation collection of the BillOfMaterialsComponents domain */
export type MutationCreateSalesInvoiceArgs = {
  request: CreateSalesInvoiceCommandRequestInput;
};


/** Mutation collection of the BillOfMaterialsComponents domain */
export type MutationCreateSalesInvoiceCorrectionArgs = {
  request: CreateSalesInvoiceCorrectionCommandRequestInput;
};


/** Mutation collection of the BillOfMaterialsComponents domain */
export type MutationCreateSalesOrderArgs = {
  request: CreateSalesOrderCommandRequestInput;
};


/** Mutation collection of the BillOfMaterialsComponents domain */
export type MutationCreateSalesOrderFromSalesQuotationArgs = {
  request: CreateSalesOrderFromSalesQuotationCommandRequestInput;
};


/** Mutation collection of the BillOfMaterialsComponents domain */
export type MutationCreateSalesQuotationArgs = {
  request: CreateSalesQuotationCommandRequestInput;
};


/** Mutation collection of the BillOfMaterialsComponents domain */
export type MutationCreateShippingBoxArgs = {
  request: CreateShippingBoxCommandRequestInput;
};


/** Mutation collection of the BillOfMaterialsComponents domain */
export type MutationCreateShippingClassArgs = {
  request: CreateShippingClassCommandRequestInput;
};


/** Mutation collection of the BillOfMaterialsComponents domain */
export type MutationCreateTaxClassArgs = {
  request: CreateTaxClassCommandRequestInput;
};


/** Mutation collection of the BillOfMaterialsComponents domain */
export type MutationCreateTaxCodeArgs = {
  request: CreateTaxCodeCommandRequestInput;
};


/** Mutation collection of the BillOfMaterialsComponents domain */
export type MutationCreateWarehouseZoneArgs = {
  request: CreateWarehouseZoneCommandRequestInput;
};


/** Mutation collection of the BillOfMaterialsComponents domain */
export type MutationCreateWorkbenchResourceArgs = {
  request: CreateWorkbenchResourceCommandRequestInput;
};


/** Mutation collection of the BillOfMaterialsComponents domain */
export type MutationCreateWorkbenchResourceTypeArgs = {
  request: CreateWorkbenchResourceTypeCommandRequestInput;
};


/** Mutation collection of the BillOfMaterialsComponents domain */
export type MutationDeactivateBinLocationArgs = {
  request: DeactivateBinLocationCommandRequestInput;
};


/** Mutation collection of the BillOfMaterialsComponents domain */
export type MutationDeactivateLanguageArgs = {
  request: DeactivateLanguageCommandRequestInput;
};


/** Mutation collection of the BillOfMaterialsComponents domain */
export type MutationDeleteBillOfMaterialsArgs = {
  request: DeleteBillOfMaterialsCommandRequestInput;
};


/** Mutation collection of the BillOfMaterialsComponents domain */
export type MutationDeleteBillOfMaterialsItemArgs = {
  request: DeleteBillOfMaterialsItemCommandRequestInput;
};


/** Mutation collection of the BillOfMaterialsComponents domain */
export type MutationDeleteBillOfMaterialsOperationArgs = {
  request: DeleteBillOfMaterialsOperationCommandRequestInput;
};


/** Mutation collection of the BillOfMaterialsComponents domain */
export type MutationDeleteBinLocationArgs = {
  request: DeleteBinLocationCommandRequestInput;
};


/** Mutation collection of the BillOfMaterialsComponents domain */
export type MutationDeleteCategoryArgs = {
  request: DeleteCategoryCommandRequestInput;
};


/** Mutation collection of the BillOfMaterialsComponents domain */
export type MutationDeleteItemVariationArgs = {
  request: DeleteItemVariationCommandRequestInput;
};


/** Mutation collection of the BillOfMaterialsComponents domain */
export type MutationDeleteItemVariationValueArgs = {
  request: DeleteItemVariationValueCommandRequestInput;
};


/** Mutation collection of the BillOfMaterialsComponents domain */
export type MutationDeleteMarketplaceOfferArgs = {
  request: DeleteMarketplaceOfferCommandRequestInput;
};


/** Mutation collection of the BillOfMaterialsComponents domain */
export type MutationDeletePaymentArgs = {
  request: DeletePaymentCommandRequestInput;
};


/** Mutation collection of the BillOfMaterialsComponents domain */
export type MutationDeleteProductGroupsArgs = {
  request: DeleteProductGroupsCommandRequestInput;
};


/** Mutation collection of the BillOfMaterialsComponents domain */
export type MutationDeleteShippingBoxArgs = {
  request: DeleteShippingBoxCommandRequestInput;
};


/** Mutation collection of the BillOfMaterialsComponents domain */
export type MutationDeleteTaxClassArgs = {
  request: DeleteTaxClassCommandRequestInput;
};


/** Mutation collection of the BillOfMaterialsComponents domain */
export type MutationDeleteTaxCodeArgs = {
  request: DeleteTaxCodeCommandRequestInput;
};


/** Mutation collection of the BillOfMaterialsComponents domain */
export type MutationDeleteWarehouseZoneArgs = {
  request: DeleteWarehouseZoneCommandRequestInput;
};


/** Mutation collection of the BillOfMaterialsComponents domain */
export type MutationDuplicateItemsArgs = {
  request: DuplicateItemsCommandRequestInput;
};


/** Mutation collection of the BillOfMaterialsComponents domain */
export type MutationEndMarketplaceOfferArgs = {
  request: EndMarketplaceOfferCommandRequestInput;
};


/** Mutation collection of the BillOfMaterialsComponents domain */
export type MutationExcludeMarketplaceInvoiceCorrectionFromUploadArgs = {
  request: ExcludeMarketplaceInvoiceCorrectionFromUploadCommandRequestInput;
};


/** Mutation collection of the BillOfMaterialsComponents domain */
export type MutationExcludeMarketplaceInvoiceCorrectionPdfFromUploadArgs = {
  request: ExcludeMarketplaceInvoiceCorrectionPdfFromUploadCommandRequestInput;
};


/** Mutation collection of the BillOfMaterialsComponents domain */
export type MutationExcludeMarketplaceInvoicePdfFromUploadArgs = {
  request: ExcludeMarketplaceInvoicePdfFromUploadCommandRequestInput;
};


/** Mutation collection of the BillOfMaterialsComponents domain */
export type MutationExcludeMarketplaceOrderCancellationUploadFromUploadArgs = {
  request: ExcludeMarketplaceOrderCancellationUploadFromUploadCommandRequestInput;
};


/** Mutation collection of the BillOfMaterialsComponents domain */
export type MutationExcludeMarketplacePaymentUploadFromUploadArgs = {
  request: ExcludeMarketplacePaymentUploadFromUploadCommandRequestInput;
};


/** Mutation collection of the BillOfMaterialsComponents domain */
export type MutationExcludeMarketplaceReturnUploadFromUploadArgs = {
  request: ExcludeMarketplaceReturnUploadFromUploadCommandRequestInput;
};


/** Mutation collection of the BillOfMaterialsComponents domain */
export type MutationExcludeMarketplaceShippingInformationUploadFromUploadArgs = {
  request: ExcludeMarketplaceShippingInformationUploadFromUploadCommandRequestInput;
};


/** Mutation collection of the BillOfMaterialsComponents domain */
export type MutationLockBinLocationArgs = {
  request: LockBinLocationCommandRequestInput;
};


/** Mutation collection of the BillOfMaterialsComponents domain */
export type MutationLockBinLocationForAvailableStockArgs = {
  request: LockBinLocationForAvailableStockCommandRequestInput;
};


/** Mutation collection of the BillOfMaterialsComponents domain */
export type MutationMarkSalesOrderAsPaidArgs = {
  request: MarkSalesOrderAsPaidCommandRequestInput;
};


/** Mutation collection of the BillOfMaterialsComponents domain */
export type MutationPrintMarketplaceExternalDocumentArgs = {
  request: PrintMarketplaceExternalDocumentCommandRequestInput;
};


/** Mutation collection of the BillOfMaterialsComponents domain */
export type MutationReleaseProductionOrderArgs = {
  request: ReleaseProductionOrderCommandRequestInput;
};


/** Mutation collection of the BillOfMaterialsComponents domain */
export type MutationRemoveBinLocationsFromZoneArgs = {
  request: RemoveBinLocationsFromZoneCommandRequestInput;
};


/** Mutation collection of the BillOfMaterialsComponents domain */
export type MutationRemoveItemFromMarketplaceOfferArgs = {
  request: RemoveItemFromMarketplaceOfferCommandRequestInput;
};


/** Mutation collection of the BillOfMaterialsComponents domain */
export type MutationResetMarketplaceInvoiceCorrectionPdfUploadCounterArgs = {
  request: ResetMarketplaceInvoiceCorrectionPdfUploadCounterCommandRequestInput;
};


/** Mutation collection of the BillOfMaterialsComponents domain */
export type MutationResetMarketplaceInvoiceCorrectionUploadCounterArgs = {
  request: ResetMarketplaceInvoiceCorrectionUploadCounterCommandRequestInput;
};


/** Mutation collection of the BillOfMaterialsComponents domain */
export type MutationResetMarketplaceInvoicePdfPrintingArgs = {
  request: ResetMarketplaceInvoicePdfPrintingCommandRequestInput;
};


/** Mutation collection of the BillOfMaterialsComponents domain */
export type MutationResetMarketplaceOrderCancellationRequestUploadCounterArgs = {
  request: ResetMarketplaceOrderCancellationRequestUploadCounterCommandRequestInput;
};


/** Mutation collection of the BillOfMaterialsComponents domain */
export type MutationResetMarketplaceOrderCancellationUploadCounterArgs = {
  request: ResetMarketplaceOrderCancellationUploadCounterCommandRequestInput;
};


/** Mutation collection of the BillOfMaterialsComponents domain */
export type MutationResetMarketplacePaymentUploadCounterArgs = {
  request: ResetMarketplacePaymentUploadCounterCommandRequestInput;
};


/** Mutation collection of the BillOfMaterialsComponents domain */
export type MutationResetMarketplaceReturnUploadCounterArgs = {
  request: ResetMarketplaceReturnUploadCounterCommandRequestInput;
};


/** Mutation collection of the BillOfMaterialsComponents domain */
export type MutationResetMarketplaceShippingInformationUploadCounterArgs = {
  request: ResetMarketplaceShippingInformationUploadCounterCommandRequestInput;
};


/** Mutation collection of the BillOfMaterialsComponents domain */
export type MutationSaveTaxConfigurationArgs = {
  request: SaveTaxConfigurationCommandRequestInput;
};


/** Mutation collection of the BillOfMaterialsComponents domain */
export type MutationSetMarketplaceOfferMaxQuantityArgs = {
  request: SetMarketplaceOfferMaxQuantityCommandRequestInput;
};


/** Mutation collection of the BillOfMaterialsComponents domain */
export type MutationSetMarketplaceOfferMinQuantityArgs = {
  request: SetMarketplaceOfferMinQuantityCommandRequestInput;
};


/** Mutation collection of the BillOfMaterialsComponents domain */
export type MutationTriggerMarketplaceOfferSynchronisationArgs = {
  request: TriggerMarketplaceOfferSynchronisationCommandRequestInput;
};


/** Mutation collection of the BillOfMaterialsComponents domain */
export type MutationTriggerMarketplaceStockSynchronisationArgs = {
  request: TriggerMarketplaceStockSynchronisationCommandRequestInput;
};


/** Mutation collection of the BillOfMaterialsComponents domain */
export type MutationUnlockBinLocationForAvailableStockArgs = {
  request: UnlockBinLocationForAvailableStockCommandRequestInput;
};


/** Mutation collection of the BillOfMaterialsComponents domain */
export type MutationUpdateBinLocationMetadataArgs = {
  request: UpdateBinLocationMetadataCommandRequestInput;
};


/** Mutation collection of the BillOfMaterialsComponents domain */
export type MutationUpdateCategoryArgs = {
  request: UpdateCategoryCommandRequestInput;
};


/** Mutation collection of the BillOfMaterialsComponents domain */
export type MutationUpdateCustomerArgs = {
  request: UpdateCustomerCommandRequestInput;
};


/** Mutation collection of the BillOfMaterialsComponents domain */
export type MutationUpdateItemSalesChannelsArgs = {
  request: UpdateItemSalesChannelsCommandRequestInput;
};


/** Mutation collection of the BillOfMaterialsComponents domain */
export type MutationUpdateProductGroupsArgs = {
  request: UpdateProductGroupsCommandRequestInput;
};


/** Mutation collection of the BillOfMaterialsComponents domain */
export type MutationUpdateProductionOrderArgs = {
  request: UpdateProductionOrderCommandRequestInput;
};


/** Mutation collection of the BillOfMaterialsComponents domain */
export type MutationUpdateSalesOrderArgs = {
  request: UpdateSalesOrderCommandRequestInput;
};


/** Mutation collection of the BillOfMaterialsComponents domain */
export type MutationUpdateShippingBoxMetadataArgs = {
  request: UpdateShippingBoxMetadataCommandRequestInput;
};


/** Mutation collection of the BillOfMaterialsComponents domain */
export type MutationUpdateTaxClassArgs = {
  request: UpdateTaxClassCommandRequestInput;
};


/** Mutation collection of the BillOfMaterialsComponents domain */
export type MutationUpdateTaxCodeArgs = {
  request: UpdateTaxCodeCommandRequestInput;
};


/** Mutation collection of the BillOfMaterialsComponents domain */
export type MutationUpdateWarehouseZoneMetadataArgs = {
  request: UpdateWarehouseZoneMetadataCommandRequestInput;
};

/** Defines negative stock settings for a specific platform. This structure enables individual configuration of negative stock handling per platform (e.g., eBay, Amazon), allowing overselling for specific marketplaces when the global AllowNegativeStock is enabled. */
export type NegativeStockPlatform = {
  /** Determines if negative stock is allowed for this platform. When true, orders can be accepted even when the item is out of stock on this specific marketplace. */
  isNegativeStockAllowed: Scalars['Boolean']['output'];
  /** Key of the platform that identifies the specific marketplace or platform (e.g., eBay, Amazon) for which this negative stock setting applies. */
  platformId: Scalars['ID']['output'];
};

/** Defines negative stock settings for a specific sales channel. This structure enables individual configuration of negative stock handling per sales channel, allowing overselling for specific online shops when the global AllowNegativeStock is enabled. */
export type NegativeStockSalesChannel = {
  /** Determines if negative stock is allowed for this sales channel. When true, orders can be accepted even when the item is out of stock in this specific channel. */
  isNegativeStockAllowed: Scalars['Boolean']['output'];
  /** Key of the sales channel that identifies the specific shop or sales channel for which this negative stock setting applies. */
  salesChannelId: Scalars['ID']['output'];
};

/** Single Row of the order data query */
export type OrderDataItem = {
  /** Company address */
  companyAddress: CompanyAddress;
  /** Company ID */
  companyId: Scalars['ID']['output'];
  /** List of package content items */
  content: Array<PackageContent>;
  /** Customer ID */
  customerId: Scalars['ID']['output'];
  /** List of delivery notes */
  deliveryNotes: Array<DeliveryNoteItem>;
  /** The Package ID of the Order */
  id: Scalars['String']['output'];
  /** Order ID */
  orderId: Scalars['ID']['output'];
  /** Shipping address */
  shippingAddress: ShippingAddress;
  /** Total weight in kg (range 0-10000) */
  totalWeight?: Maybe<Scalars['Decimal']['output']>;
  /** Warehouse address */
  warehouseAddress: WarehouseAddress;
  /** Warehouse ID */
  warehouseId: Scalars['ID']['output'];
};

/** Defines requirements for the production input of all components of a bill of materials regarding the shelf life end dates or batch numbers of the stock accounts to be debited. */
export type OverallComponentPostingsInventoryAccountingDataRequirements =
  /** For the production input of all components of a bill of materials, inventory can only be posted from stock accounts with matching shelf life end dates or matching batch numbers. */
  | 'IDENTICAL'
  /** For the production input of all components of a bill of materials, inventory can be posted from all stock accounts of the respective item. */
  | 'NONE';

/** Represents a package content item */
export type PackageContent = {
  /** Amount of the item in the package */
  amount: Scalars['Decimal']['output'];
  /** Content type (e.g. item, carton, openPosition) */
  contentType: Scalars['String']['output'];
  /** Item ID */
  id: Scalars['ID']['output'];
  /** Item number */
  number: Scalars['String']['output'];
  /** Shipping Weight in kg (range: 0-10000) */
  weight?: Maybe<Scalars['Decimal']['output']>;
};

/** Information about pagination in a connection. */
export type PageInfo = {
  /** When paginating forwards, the cursor to continue. */
  endCursor?: Maybe<Scalars['String']['output']>;
  /** Indicates whether more edges exist following the set defined by the clients arguments. */
  hasNextPage: Scalars['Int']['output'];
  /** Indicates whether more edges exist prior the set defined by the clients arguments. */
  hasPreviousPage: Scalars['Int']['output'];
  /** When paginating backwards, the cursor to continue. */
  startCursor?: Maybe<Scalars['String']['output']>;
};

/** Single row of the payment methods overview table */
export type PaymentMethod = {
  /** Indicates whether shipping is allowed before payment is received */
  canShipBeforePayment: Scalars['Boolean']['output'];
  /** Number of days for cash discount */
  cashDiscountDays: Scalars['Int']['output'];
  /** Value of the cash discount */
  cashDiscountValue: Scalars['Decimal']['output'];
  /** G/L account associated with the payment method */
  generalLedgerAccount: Scalars['String']['output'];
  /** Unique identifier of the payment method */
  id: Scalars['ID']['output'];
  /** Indicates whether the payment method is active */
  isActive: Scalars['Boolean']['output'];
  /** Indicates whether the payment method is a debit type */
  isDebit: Scalars['Boolean']['output'];
  /** Indicates whether this is the default payment method */
  isDefault: Scalars['Boolean']['output'];
  /** Indicates whether dunning is active for this payment method */
  isDunningActive: Scalars['Boolean']['output'];
  /** Name of the payment method */
  name: Scalars['String']['output'];
  /** Payment option associated with the payment method */
  paymentOption: Scalars['String']['output'];
};

/** Single row of the payment methods overview table */
export type PaymentMethodFilterInput = {
  and?: InputMaybe<Array<PaymentMethodFilterInput>>;
  /** Indicates whether shipping is allowed before payment is received */
  canShipBeforePayment?: InputMaybe<ComparableBooleanOperationFilterInput>;
  /** Number of days for cash discount */
  cashDiscountDays?: InputMaybe<ComparableNullableOfInt32OperationFilterInput>;
  /** Value of the cash discount */
  cashDiscountValue?: InputMaybe<ComparableNullableOfDecimalOperationFilterInput>;
  /** G/L account associated with the payment method */
  generalLedgerAccount?: InputMaybe<StringOperationFilterInput>;
  /** Unique identifier of the payment method */
  id?: InputMaybe<ComparableZahlungsartKeyOperationFilterInput>;
  /** Indicates whether the payment method is active */
  isActive?: InputMaybe<ComparableBooleanOperationFilterInput>;
  /** Indicates whether the payment method is a debit type */
  isDebit?: InputMaybe<ComparableBooleanOperationFilterInput>;
  /** Indicates whether this is the default payment method */
  isDefault?: InputMaybe<ComparableBooleanOperationFilterInput>;
  /** Indicates whether dunning is active for this payment method */
  isDunningActive?: InputMaybe<ComparableBooleanOperationFilterInput>;
  /** Name of the payment method */
  name?: InputMaybe<StringOperationFilterInput>;
  or?: InputMaybe<Array<PaymentMethodFilterInput>>;
  /** Payment option associated with the payment method */
  paymentOption?: InputMaybe<StringOperationFilterInput>;
};

/** Single row of the payment methods overview table */
export type PaymentMethodSortInput = {
  /** Indicates whether shipping is allowed before payment is received */
  canShipBeforePayment?: InputMaybe<SortEnumType>;
  /** Number of days for cash discount */
  cashDiscountDays?: InputMaybe<SortEnumType>;
  /** Value of the cash discount */
  cashDiscountValue?: InputMaybe<SortEnumType>;
  /** G/L account associated with the payment method */
  generalLedgerAccount?: InputMaybe<SortEnumType>;
  /** Unique identifier of the payment method */
  id?: InputMaybe<ZahlungsartKeySortInput>;
  /** Indicates whether the payment method is active */
  isActive?: InputMaybe<SortEnumType>;
  /** Indicates whether the payment method is a debit type */
  isDebit?: InputMaybe<SortEnumType>;
  /** Indicates whether this is the default payment method */
  isDefault?: InputMaybe<SortEnumType>;
  /** Indicates whether dunning is active for this payment method */
  isDunningActive?: InputMaybe<SortEnumType>;
  /** Name of the payment method */
  name?: InputMaybe<SortEnumType>;
  /** Payment option associated with the payment method */
  paymentOption?: InputMaybe<SortEnumType>;
};

/** A pick list with its positions */
export type PickList = {
  /** Pick list ID */
  id: Scalars['ID']['output'];
  /** Pick list number */
  pickListNumber: Scalars['String']['output'];
  /** All positions sorted in pick order */
  positions: Array<PickListPosition>;
  /** Pick list status value */
  status: Scalars['Int']['output'];
  /** Id of the Warehouse */
  warehouseId: Scalars['ID']['output'];
};

/** A pick list with its positions */
export type PickListFilterInput = {
  and?: InputMaybe<Array<PickListFilterInput>>;
  or?: InputMaybe<Array<PickListFilterInput>>;
  /** Pick list number */
  pickListNumber?: InputMaybe<StringOperationFilterInput>;
  /** Pick list status value */
  status?: InputMaybe<ComparableInt32OperationFilterInput>;
  /** Id of the Warehouse */
  warehouseId?: InputMaybe<ComparableWarenlagerKeyOperationFilterInput>;
};

/** A pick list position */
export type PickListPosition = {
  /** Bin location ID */
  binLocationId: Scalars['ID']['output'];
  /** Bin location name */
  binLocationName: Scalars['String']['output'];
  /** Item ID */
  itemId: Scalars['ID']['output'];
  /** Item number (cArtNr) */
  itemNumber: Scalars['String']['output'];
  /** Position ID */
  positionId: Scalars['ID']['output'];
  /** Position status value */
  positionStatus: Scalars['Int']['output'];
  /** Last status change timestamp */
  processingTimestamp?: Maybe<Scalars['DateTime']['output']>;
  /** Target quantity */
  quantity: Scalars['Decimal']['output'];
};

/** A pick list with its positions */
export type PickListSortInput = {
  /** Pick list number */
  pickListNumber?: InputMaybe<SortEnumType>;
  /** Pick list status value */
  status?: InputMaybe<SortEnumType>;
};

/** Defines a platform-specific description of an item. This enables different descriptions for various output platforms like print or other non-sales platforms. */
export type PlatformDescription = {
  /** Contains the platform-specific description data with all relevant texts and SEO information. */
  descriptionData: DescriptionData;
  /** ISO2 language code that determines the language for this item description (e.g., "DE" for German, "EN" for English). */
  languageIso: Scalars['String']['output'];
  /** Unique key of the platform for which this description is intended (e.g., print, labels). */
  platformId: Scalars['ID']['output'];
};

export type PlatformImages = {
  /** List of images assigned to the platform. */
  images: Array<ItemImage>;
  /** Unique ID to identify a platform. */
  platformId: Scalars['ID']['output'];
};

export type PlattformKeySortInput = {
  kPlattform?: InputMaybe<SortEnumType>;
};

/** Physically print the stored PDF files of marketplace external documents using the configured PDF print template set. - Request */
export type PrintMarketplaceExternalDocumentCommandRequestInput = {
  /** Document file ids of the external documents whose PDF files should be printed. */
  documentFileIds: Array<InputMaybe<Scalars['ID']['input']>>;
};

/** Der Schlüssel eines Produktionsartikels. */
export type ProdItemKeySortInput = {
  /** Der eindeutige Bezeichner eines Produktionsartikels. */
  kArtikel?: InputMaybe<SortEnumType>;
};

/** Single row of product group information. */
export type ProductGroupsListItem = {
  /** Product group id */
  id: Scalars['ID']['output'];
  /** The name of the product group */
  name?: Maybe<Scalars['String']['output']>;
};

/** Single row of product group information. */
export type ProductGroupsListItemFilterInput = {
  and?: InputMaybe<Array<ProductGroupsListItemFilterInput>>;
  /** Product group id */
  id?: InputMaybe<ComparableWarengruppeKeyOperationFilterInput>;
  /** The name of the product group */
  name?: InputMaybe<StringOperationFilterInput>;
  or?: InputMaybe<Array<ProductGroupsListItemFilterInput>>;
};

/** Single row of product group information. */
export type ProductGroupsListItemSortInput = {
  /** Product group id */
  id?: InputMaybe<WarengruppeKeySortInput>;
  /** The name of the product group */
  name?: InputMaybe<SortEnumType>;
};

/** A production item. */
export type ProductionItem = {
  /** The timestamp when this production item was created. */
  createDate: Scalars['DateTime']['output'];
  /** The ID of this production item. */
  id: Scalars['ID']['output'];
  /** The ID of the item underlying this production item. */
  itemId: Scalars['ID']['output'];
  /** The ID of a template to be used for printing an item label when a lot is completed, or NULL if no item label should be printed on completion. */
  lotLabelTemplateKey?: Maybe<Scalars['ID']['output']>;
  /** Defines the type of lot size configuration for this production item. */
  lotType: LotType;
  /** Defines the type of manufacturing of this production item. */
  productionType: ProductionType;
  /** The ID of a template to be used for printing an item label for each produced unit when a lot is completed, or NULL if no item label for each produced unit should be printed on completion. */
  singleItemLabelTemplateKey?: Maybe<Scalars['ID']['output']>;
  /** The timestamp when this production item was last modified. */
  updateDate: Scalars['DateTime']['output'];
  /** The ID of the user who last modified this production item, or NULL if this production item has not been modified yet. */
  updateUserId?: Maybe<Scalars['ID']['output']>;
};

/** A production item. */
export type ProductionItemFilterInput = {
  and?: InputMaybe<Array<ProductionItemFilterInput>>;
  /** The timestamp when this production item was created. */
  createDate?: InputMaybe<ComparableDateTimeOffsetOperationFilterInput>;
  /** The ID of this production item. */
  id?: InputMaybe<ComparableProdItemKeyOperationFilterInput>;
  /** The ID of the item underlying this production item. */
  itemId?: InputMaybe<ComparableArtikelKeyOperationFilterInput>;
  /** The ID of a template to be used for printing an item label when a lot is completed, or NULL if no item label should be printed on completion. */
  lotLabelTemplateKey?: InputMaybe<ComparableVorlagenSetKeyOperationFilterInput>;
  /** Defines the type of lot size configuration for this production item. */
  lotType?: InputMaybe<ComparableLotTypeOperationFilterInput>;
  or?: InputMaybe<Array<ProductionItemFilterInput>>;
  /** Defines the type of manufacturing of this production item. */
  productionType?: InputMaybe<ComparableProductionTypeOperationFilterInput>;
  /** The ID of a template to be used for printing an item label for each produced unit when a lot is completed, or NULL if no item label for each produced unit should be printed on completion. */
  singleItemLabelTemplateKey?: InputMaybe<ComparableVorlagenSetKeyOperationFilterInput>;
  /** The timestamp when this production item was last modified. */
  updateDate?: InputMaybe<ComparableDateTimeOffsetOperationFilterInput>;
  /** The ID of the user who last modified this production item, or NULL if this production item has not been modified yet. */
  updateUserId?: InputMaybe<ComparableBenutzerKeyOperationFilterInput>;
};

/** A production item. */
export type ProductionItemSortInput = {
  /** The timestamp when this production item was created. */
  createDate?: InputMaybe<SortEnumType>;
  /** The ID of this production item. */
  id?: InputMaybe<ProdItemKeySortInput>;
  /** The ID of the item underlying this production item. */
  itemId?: InputMaybe<ArtikelKeySortInput>;
  /** The ID of a template to be used for printing an item label when a lot is completed, or NULL if no item label should be printed on completion. */
  lotLabelTemplateKey?: InputMaybe<VorlagenSetKeySortInput>;
  /** Defines the type of lot size configuration for this production item. */
  lotType?: InputMaybe<SortEnumType>;
  /** Defines the type of manufacturing of this production item. */
  productionType?: InputMaybe<SortEnumType>;
  /** The ID of a template to be used for printing an item label for each produced unit when a lot is completed, or NULL if no item label for each produced unit should be printed on completion. */
  singleItemLabelTemplateKey?: InputMaybe<VorlagenSetKeySortInput>;
  /** The timestamp when this production item was last modified. */
  updateDate?: InputMaybe<SortEnumType>;
  /** The ID of the user who last modified this production item, or NULL if this production item has not been modified yet. */
  updateUserId?: InputMaybe<BenutzerKeySortInput>;
};

/** A production order. */
export type ProductionOrder = {
  /** Actual (reported) completion time of the production order. */
  actualCompletionTimestamp?: Maybe<Scalars['DateTime']['output']>;
  /** Actual total quantity produced. */
  actualQuantity: Scalars['Decimal']['output'];
  /** Actual (reported) start time of the production order. */
  actualStartTimestamp?: Maybe<Scalars['DateTime']['output']>;
  /** The ID of the bill of material used to produce the production item. */
  billOfMaterialId: Scalars['ID']['output'];
  /** The ID of the user who created the production order. */
  creationUserId: Scalars['ID']['output'];
  /** Planned delivery date. */
  deliveryTimestamp?: Maybe<Scalars['DateTime']['output']>;
  /** The ID of the disposition from which the production order originates. */
  dispositionId?: Maybe<Scalars['ID']['output']>;
  /** The ID of the production order. */
  id: Scalars['ID']['output'];
  /** Indicates whether it is allowed for this order to have a total quantity below the lot size (true) or not (false). */
  isTargetTotalQuantityBelowLotSizeAllowed: Scalars['Boolean']['output'];
  /** The date when the production order was issued. */
  issueDate: Scalars['DateTime']['output'];
  /** The issue number of the production order. */
  issueNumber: Scalars['String']['output'];
  /** The timestamp of the last modification of the production order. */
  lastModificationTimestamp: Scalars['DateTime']['output'];
  /** The ID of the user who last modified the production order. */
  lastModificationUserId: Scalars['ID']['output'];
  /** Planned number of lots to be produced. */
  lotCount: Scalars['Int']['output'];
  /** Planned size of the lots to be produced. */
  lotSize: Scalars['Decimal']['output'];
  /** Additional note on the order that will be displayed during production. */
  notice: Scalars['String']['output'];
  /** The ID of the production item to be produced by this production order. */
  productionItemId: Scalars['ID']['output'];
  /** Progress of the production order. */
  progress: Scalars['Decimal']['output'];
  /** The project number associated with the production order. */
  projectNumber: Scalars['String']['output'];
  /** The reference number associated with the underlying order for this production order. */
  referenceNumber: Scalars['String']['output'];
  /** The timestamp when the production order was released. */
  releaseTimestamp?: Maybe<Scalars['DateTime']['output']>;
  /** The ID of the user who released the production order. */
  releaseUserId?: Maybe<Scalars['ID']['output']>;
  /** The ID type of the resource (workbench-types only) which is allowed to produce this production order. */
  resourceTypeId?: Maybe<Scalars['ID']['output']>;
  /** Planned completion time of the production order. */
  targetCompletionTimestamp?: Maybe<Scalars['DateTime']['output']>;
  /** Planned start time of the production order. */
  targetStartTimestamp?: Maybe<Scalars['DateTime']['output']>;
  /** Planned total quantity to be produced. */
  targetTotalQuantity: Scalars['Decimal']['output'];
  /** The ID of the workbench resource onto which the production order was assigned. */
  workbenchResourceId?: Maybe<Scalars['ID']['output']>;
};

/** A production order. */
export type ProductionOrderFilterInput = {
  /** Actual (reported) completion time of the production order. */
  actualCompletionTimestamp?: InputMaybe<ComparableNullableOfDateTimeOffsetOperationFilterInput>;
  /** Actual total quantity produced. */
  actualQuantity?: InputMaybe<ComparableDecimalOperationFilterInput>;
  /** Actual (reported) start time of the production order. */
  actualStartTimestamp?: InputMaybe<ComparableNullableOfDateTimeOffsetOperationFilterInput>;
  and?: InputMaybe<Array<ProductionOrderFilterInput>>;
  /** The ID of the bill of material used to produce the production item. */
  billOfMaterialId?: InputMaybe<ComparableBillOfMaterialKeyOperationFilterInput>;
  /** The ID of the user who created the production order. */
  creationUserId?: InputMaybe<ComparableBenutzerKeyOperationFilterInput>;
  /** Planned delivery date. */
  deliveryTimestamp?: InputMaybe<ComparableNullableOfDateTimeOffsetOperationFilterInput>;
  /** The ID of the disposition from which the production order originates. */
  dispositionId?: InputMaybe<ComparableDispositionKeyOperationFilterInput>;
  /** The ID of the production order. */
  id?: InputMaybe<ComparableProductionOrderKeyOperationFilterInput>;
  /** Indicates whether it is allowed for this order to have a total quantity below the lot size (true) or not (false). */
  isTargetTotalQuantityBelowLotSizeAllowed?: InputMaybe<ComparableBooleanOperationFilterInput>;
  /** The date when the production order was issued. */
  issueDate?: InputMaybe<ComparableDateTimeOffsetOperationFilterInput>;
  /** The issue number of the production order. */
  issueNumber?: InputMaybe<StringOperationFilterInput>;
  /** The timestamp of the last modification of the production order. */
  lastModificationTimestamp?: InputMaybe<ComparableDateTimeOffsetOperationFilterInput>;
  /** The ID of the user who last modified the production order. */
  lastModificationUserId?: InputMaybe<ComparableBenutzerKeyOperationFilterInput>;
  /** Planned number of lots to be produced. */
  lotCount?: InputMaybe<ComparableInt32OperationFilterInput>;
  /** Planned size of the lots to be produced. */
  lotSize?: InputMaybe<ComparableDecimalOperationFilterInput>;
  /** Additional note on the order that will be displayed during production. */
  notice?: InputMaybe<StringOperationFilterInput>;
  or?: InputMaybe<Array<ProductionOrderFilterInput>>;
  /** The ID of the production item to be produced by this production order. */
  productionItemId?: InputMaybe<ComparableProdItemKeyOperationFilterInput>;
  /** Progress of the production order. */
  progress?: InputMaybe<ComparableDecimalOperationFilterInput>;
  /** The project number associated with the production order. */
  projectNumber?: InputMaybe<StringOperationFilterInput>;
  /** The reference number associated with the underlying order for this production order. */
  referenceNumber?: InputMaybe<StringOperationFilterInput>;
  /** The timestamp when the production order was released. */
  releaseTimestamp?: InputMaybe<ComparableNullableOfDateTimeOffsetOperationFilterInput>;
  /** The ID of the user who released the production order. */
  releaseUserId?: InputMaybe<ComparableBenutzerKeyOperationFilterInput>;
  /** The ID type of the resource (workbench-types only) which is allowed to produce this production order. */
  resourceTypeId?: InputMaybe<ComparableResourceTypeKeyOperationFilterInput>;
  /** Planned completion time of the production order. */
  targetCompletionTimestamp?: InputMaybe<ComparableNullableOfDateTimeOffsetOperationFilterInput>;
  /** Planned start time of the production order. */
  targetStartTimestamp?: InputMaybe<ComparableNullableOfDateTimeOffsetOperationFilterInput>;
  /** Planned total quantity to be produced. */
  targetTotalQuantity?: InputMaybe<ComparableDecimalOperationFilterInput>;
  /** The ID of the workbench resource onto which the production order was assigned. */
  workbenchResourceId?: InputMaybe<ComparableWorkbenchResourceKeyOperationFilterInput>;
};

export type ProductionOrderKeySortInput = {
  kProductionOrder?: InputMaybe<SortEnumType>;
};

/** A production order. */
export type ProductionOrderSortInput = {
  /** Actual (reported) completion time of the production order. */
  actualCompletionTimestamp?: InputMaybe<SortEnumType>;
  /** Actual (reported) start time of the production order. */
  actualStartTimestamp?: InputMaybe<SortEnumType>;
  /** The ID of the bill of material used to produce the production item. */
  billOfMaterialId?: InputMaybe<BillOfMaterialKeySortInput>;
  /** The ID of the user who created the production order. */
  creationUserId?: InputMaybe<BenutzerKeySortInput>;
  /** Planned delivery date. */
  deliveryTimestamp?: InputMaybe<SortEnumType>;
  /** The ID of the production order. */
  id?: InputMaybe<ProductionOrderKeySortInput>;
  /** The date when the production order was issued. */
  issueDate?: InputMaybe<SortEnumType>;
  /** The issue number of the production order. */
  issueNumber?: InputMaybe<SortEnumType>;
  /** The timestamp of the last modification of the production order. */
  lastModificationTimestamp?: InputMaybe<SortEnumType>;
  /** The ID of the production item to be produced by this production order. */
  productionItemId?: InputMaybe<ProdItemKeySortInput>;
  /** Progress of the production order. */
  progress?: InputMaybe<SortEnumType>;
  /** The project number associated with the production order. */
  projectNumber?: InputMaybe<SortEnumType>;
  /** The reference number associated with the underlying order for this production order. */
  referenceNumber?: InputMaybe<SortEnumType>;
  /** The timestamp when the production order was released. */
  releaseTimestamp?: InputMaybe<SortEnumType>;
  /** The ID type of the resource (workbench-types only) which is allowed to produce this production order. */
  resourceTypeId?: InputMaybe<ResourceTypeKeySortInput>;
  /** Planned completion time of the production order. */
  targetCompletionTimestamp?: InputMaybe<SortEnumType>;
  /** Planned start time of the production order. */
  targetStartTimestamp?: InputMaybe<SortEnumType>;
  /** The ID of the workbench resource onto which the production order was assigned. */
  workbenchResourceId?: InputMaybe<WorkbenchResourceKeySortInput>;
};

/** Defines the type of manufacturing of a production item. */
export type ProductionType =
  /** The production item and/or its production bill of materials have customizable properties (e.g., process parameters or configuration groups). */
  | 'CUSTOMIZED'
  /** The production item is always manufactured in the same way according to its production bill of materials. */
  | 'REGULAR';

export type Query = {
  /** Retrieves all marketplace sellers including all sub-elements (price types, shipping rules, metadata, supported marketplaces). */
  GetAllMarketplaceSellersWithDetails: MarketplaceSellerDetailsListItem;
  /** Returns a single bin location by its ID. */
  GetBinLocationById: BinLocationListItem;
  /** Returns all available bin location statuses. */
  GetBinLocationStatuses: Array<BinLocationStatusDto>;
  /** Returns all available bin location types. */
  GetBinLocationTypes: Array<BinLocationTypeDto>;
  /** Delivers a single category */
  GetCategoryById: CategoryDetails;
  /** Delivers a single company */
  GetCompanyById: CompanyDetailsItem;
  /** Delivers a single customer by its id */
  GetCustomerById: Customer;
  /** Returns an empty sales order with default values without persisting it. This is equivalent to opening a new sales order dialog in the UI. */
  GetEmptySalesOrder: EmptySalesOrder;
  /** Retrieves a single article by its ID including all sub-elements */
  GetItemById: ItemdetailsItem;
  /** Retrieves item suppliers for a specific item */
  GetItemSuppliersById?: Maybe<GetItemSuppliersByIdConnection>;
  /** Retrieves detail sub-elements for a single marketplace seller by SCX shop ID. */
  GetMarketplaceSellerDetails: MarketplaceSellerDetailsItem;
  /** Delivers a single sales order by its id */
  GetSalesOrderById: SalesOrder;
  /** Returns the shipping eligibility information for a specific sales order. */
  GetSalesOrderShippingEligibilityById: SalesOrderShippingEligibility;
  /** Delivers a single sales quotation by its id */
  GetSalesQuotationById: SalesQuotation;
  /** Returns a list of price details for the requested items. */
  ListItemPriceDetails: Array<ItemPriceDetails>;
  /** Returns a list of all tax classes and their calculated tax rates for the given parameters. */
  ListTaxClassesWithTaxRates: Array<TaxClassWithTaxRate>;
  /** Returns all valid employee tracking activity types excluding inventory types. */
  QueryActivityTypes?: Maybe<QueryActivityTypesConnection>;
  /** Delivers a queryable to lookup batch */
  QueryBatches?: Maybe<QueryBatchesConnection>;
  /** Delivers a queryable to lookup best before dates (MHDs) */
  QueryBestBeforeDates?: Maybe<QueryBestBeforeDatesConnection>;
  /** Retrieves a bill of materials by its ID. */
  QueryBillOfMaterialsById: BillOfMaterials;
  /** Retrieves a bill of materials item by its ID. */
  QueryBillOfMaterialsItemById: BillOfMaterialsItem;
  /** Retrieves all bill of materials items for a given bill of materials. */
  QueryBillOfMaterialsItemsByBillOfMaterialsId: Array<BillOfMaterialsItem>;
  /** Retrieves all bill of materials items for a given bill of materials operation. */
  QueryBillOfMaterialsItemsByBillOfMaterialsOperationId: Array<BillOfMaterialsItem>;
  /** Retrieves a bill of materials operation by its ID. */
  QueryBillOfMaterialsOperationById: BillOfMaterialsOperation;
  /** Retrieves all bill of materials operations for a given bill of materials. */
  QueryBillOfMaterialsOperationsByBillOfMaterialsId: Array<BillOfMaterialsOperation>;
  /** Retrieves all bills of materials for a given production item. */
  QueryBillsOfMaterialsByProductionItemId?: Maybe<QueryBillsOfMaterialsByProductionItemIdConnection>;
  /** Returns occupancy fill factors for all bin locations in a warehouse. */
  QueryBinLocationOccupancy?: Maybe<QueryBinLocationOccupancyConnection>;
  /** Returns pick activity per bin location, filterable by time period. */
  QueryBinLocationPickHeatmap?: Maybe<QueryBinLocationPickHeatmapConnection>;
  /** Returns bin locations for a given warehouse with paging, sorting, and filtering support. */
  QueryBinLocations?: Maybe<QueryBinLocationsConnection>;
  /** Delivers a queryable overview list all categories */
  QueryCategories?: Maybe<QueryCategoriesConnection>;
  /** Delivers a queryable overview list of all company settings */
  QueryCompanies?: Maybe<QueryCompaniesConnection>;
  /** Definition to query countries */
  QueryCountries?: Maybe<QueryCountriesConnection>;
  /** Delivers a querable overview list all currencies */
  QueryCurrencies?: Maybe<QueryCurrenciesConnection>;
  /** Delivers a queryable list of all custom fields metadata for a specific entity type */
  QueryCustomFields?: Maybe<QueryCustomFieldsConnection>;
  /** Delivers a queryable overview list of all customer categories */
  QueryCustomerCategories?: Maybe<QueryCustomerCategoriesConnection>;
  /** Delivers a querable overview list of all customer groups */
  QueryCustomerGroups?: Maybe<QueryCustomerGroupsConnection>;
  /** Delivers a queryable overview list of all customers with optional search */
  QueryCustomers?: Maybe<QueryCustomersConnection>;
  /** Delivers a single sales channel with the available endpoints by its id. */
  QueryDiscoverableSalesChannelById: DiscoverableSalesChannel;
  /** Delivers all sales channels with the available endpoints. */
  QueryDiscoverableSalesChannels: Array<DiscoverableSalesChannel>;
  /** Returns tracking data for a specific employee in a warehouse. */
  QueryEmployeeLocation?: Maybe<QueryEmployeeLocationConnection>;
  /** Returns employee tracking rows for a warehouse, optionally filtered by activity type IDs. */
  QueryEmployeeLocations?: Maybe<QueryEmployeeLocationsConnection>;
  QueryExternalDocumentLineItemsInternal?: Maybe<QueryExternalDocumentLineItemsInternalConnection>;
  /** Delivers a queryable overview list of all external documents */
  QueryExternalDocumentsInternal?: Maybe<QueryExternalDocumentsInternalConnection>;
  /** Delivers a queryable overview list all items with optional search */
  QueryItemTypes?: Maybe<QueryItemTypesConnection>;
  /** Delivers a queryable overview list all items with optional search */
  QueryItems?: Maybe<QueryItemsConnection>;
  /** Query for activated languages */
  QueryLanguages?: Maybe<QueryLanguagesConnection>;
  /** Retrieves a lot size by its ID. */
  QueryLotSizeById: LotSize;
  /** Retrieves all lot sizes for a given production item. */
  QueryLotSizesByProductionItemId?: Maybe<QueryLotSizesByProductionItemIdConnection>;
  /** Delivers a queryable overview list all manufacturers */
  QueryManufacturers?: Maybe<QueryManufacturersConnection>;
  /** Delivers a queryable overview list of all MarketplaceExternalDocumentListItem */
  QueryMarketplaceExternalDocument?: Maybe<QueryMarketplaceExternalDocumentConnection>;
  /** Delivers a queryable overview list of all MarketplaceInvoiceCorrectionPdfUploadListItem */
  QueryMarketplaceInvoiceCorrectionPdfUpload?: Maybe<QueryMarketplaceInvoiceCorrectionPdfUploadConnection>;
  /** Delivers a queryable overview list of all MarketplaceInvoiceCorrectionUploadListItem */
  QueryMarketplaceInvoiceCorrectionUpload?: Maybe<QueryMarketplaceInvoiceCorrectionUploadConnection>;
  /** Delivers a queryable list of invoice correction upload line items for the given order. */
  QueryMarketplaceInvoiceCorrectionUploadLineItem?: Maybe<QueryMarketplaceInvoiceCorrectionUploadLineItemConnection>;
  /** Delivers a queryable overview list of all MarketplaceInvoicePdfUploadListItem */
  QueryMarketplaceInvoicePdfUpload?: Maybe<QueryMarketplaceInvoicePdfUploadConnection>;
  /** Delivers a queryable overview list of all MarketplaceNotificationListItem */
  QueryMarketplaceNotification?: Maybe<QueryMarketplaceNotificationConnection>;
  /** Delivers a queryable list of notification details for the given notification. */
  QueryMarketplaceNotificationDetail?: Maybe<QueryMarketplaceNotificationDetailConnection>;
  /** Delivers a queryable overview list of all MarketplaceOfferListItem */
  QueryMarketplaceOffer?: Maybe<QueryMarketplaceOfferConnection>;
  /** Delivers a queryable list of offer failures for the given offer. */
  QueryMarketplaceOfferFailure?: Maybe<QueryMarketplaceOfferFailureConnection>;
  /** Delivers a queryable overview list of all MarketplaceOrderCancellationRequestUploadListItem */
  QueryMarketplaceOrderCancellationRequestUpload?: Maybe<QueryMarketplaceOrderCancellationRequestUploadConnection>;
  /** Delivers a queryable overview list of all MarketplaceOrderCancellationUploadListItem */
  QueryMarketplaceOrderCancellationUpload?: Maybe<QueryMarketplaceOrderCancellationUploadConnection>;
  /** Delivers a queryable overview list of all MarketplacePaymentUploadListItem */
  QueryMarketplacePaymentUpload?: Maybe<QueryMarketplacePaymentUploadConnection>;
  /** Delivers a queryable overview list of all MarketplaceReturnUploadListItem */
  QueryMarketplaceReturnUpload?: Maybe<QueryMarketplaceReturnUploadConnection>;
  /** Delivers a queryable list of return upload line items for the given order. */
  QueryMarketplaceReturnUploadLineItem?: Maybe<QueryMarketplaceReturnUploadLineItemConnection>;
  /** Lists all marketplace sellers. */
  QueryMarketplaceSeller?: Maybe<QueryMarketplaceSellerConnection>;
  /** Delivers a queryable overview list of all MarketplaceShippingInformationUploadListItem */
  QueryMarketplaceShippingInformationUpload?: Maybe<QueryMarketplaceShippingInformationUploadConnection>;
  /** Delivers order data for a specific package */
  QueryOrderData: OrderDataItem;
  /** Delivers a queryable overview list of all payment methods */
  QueryPaymentMethods?: Maybe<QueryPaymentMethodsConnection>;
  /** Retrieves pick lists with positions for a warehouse */
  QueryPicklists?: Maybe<QueryPicklistsConnection>;
  /** Delivers a queryable list of all product groups */
  QueryProductGroups?: Maybe<QueryProductGroupsConnection>;
  /** Retrieves a production item by its ID. */
  QueryProductionItemById: ProductionItem;
  /** Retrieves a production item by the ID of the underlying item. */
  QueryProductionItemByItemId: ProductionItem;
  /** Retrieves all production items. */
  QueryProductionItems?: Maybe<QueryProductionItemsConnection>;
  /** Retrieves a production order by its ID. */
  QueryProductionOrderById: ProductionOrder;
  /** Retrieves all production orders. */
  QueryProductionOrders?: Maybe<QueryProductionOrdersConnection>;
  /** Queries all resource categories */
  QueryResourceCategories?: Maybe<QueryResourceCategoriesConnection>;
  /** Delivers a queryable overview list of all sales channels. */
  QuerySalesChannels?: Maybe<QuerySalesChannelsConnection>;
  /** Delivers a queryable overview list of all sales invoice cancellation reasons */
  QuerySalesInvoiceCancellationReasons?: Maybe<QuerySalesInvoiceCancellationReasonsConnection>;
  /** Delivers a queryable overview list of all invoice cancellations */
  QuerySalesInvoiceCancellationsInternal?: Maybe<QuerySalesInvoiceCancellationsInternalConnection>;
  /** Delivers a queryable overview list of all invoice correction line items */
  QuerySalesInvoiceCorrectionLineItemsInternal?: Maybe<QuerySalesInvoiceCorrectionLineItemsInternalConnection>;
  /** Delivers a queryable overview list of all invoice corrections. */
  QuerySalesInvoiceCorrections?: Maybe<QuerySalesInvoiceCorrectionsConnection>;
  /** Delivers a queryable overview list of all invoice corrections */
  QuerySalesInvoiceCorrectionsInternal?: Maybe<QuerySalesInvoiceCorrectionsInternalConnection>;
  /** Delivers a queryable overview list of all invoice positions */
  QuerySalesInvoiceLineItemsInternal?: Maybe<QuerySalesInvoiceLineItemsInternalConnection>;
  /** Delivers a queryable overview list of all sales invoices. */
  QuerySalesInvoices?: Maybe<QuerySalesInvoicesConnection>;
  /** Delivers a queryable overview list of all sales invoices */
  QuerySalesInvoicesInternal?: Maybe<QuerySalesInvoicesInternalConnection>;
  /** Delivers a querable overview list all sales orders */
  QuerySalesOrders?: Maybe<QuerySalesOrdersConnection>;
  /** Delivers a querable overview list all sales quotations */
  QuerySalesQuotations?: Maybe<QuerySalesQuotationsConnection>;
  /** Delivers a queryable to lookup serial numbers */
  QuerySerialNumbers?: Maybe<QuerySerialNumbersConnection>;
  /** Returns the list of available shipping box types. */
  QueryShippingBoxTypes?: Maybe<QueryShippingBoxTypesConnection>;
  /** Returns shipping boxes for a given warehouse with paging, sorting, and filtering support. */
  QueryShippingBoxes?: Maybe<QueryShippingBoxesConnection>;
  /** Delivers a queryable list of all shipping classes */
  QueryShippingClasses?: Maybe<QueryShippingClassesConnection>;
  /** Delivers a queryable to lookup shipping methods */
  QueryShippingMethods?: Maybe<QueryShippingMethodsConnection>;
  /** Returns stock entries for a warehouse filtered by bin location/article with optional batch, serial, and MHD filters. */
  QueryStock?: Maybe<QueryStockConnection>;
  /** Delivers a queryable for stock items */
  QueryStockItem?: Maybe<QueryStockItemConnection>;
  /** Returns stock movement history for a warehouse with optional time, article, and bin location filters. */
  QueryStockMovementHistory?: Maybe<QueryStockMovementHistoryConnection>;
  /** Delivers a queryable to lookup stock reservations */
  QueryStockReservations?: Maybe<QueryStockReservationsConnection>;
  /** Delivers a queryable to lookup storage locations */
  QueryStorageLocations?: Maybe<QueryStorageLocationsConnection>;
  /** Delivers a queryable overview list of all suppliers. */
  QuerySuppliers?: Maybe<QuerySuppliersConnection>;
  /** Query for tax classes */
  QueryTaxClasses?: Maybe<QueryTaxClassesConnection>;
  /** Query for tax codes */
  QueryTaxCodes?: Maybe<QueryTaxCodesConnection>;
  /** Query for tax zones with nested country assignments, tax rates, and rate key assignments. */
  QueryTaxZones?: Maybe<QueryTaxZonesConnection>;
  /** Returns warehouse zones for a given warehouse with paging, sorting, and filtering support. */
  QueryWarehouseZones?: Maybe<QueryWarehouseZonesConnection>;
  /** Delivers a queryable to lookup warehouses */
  QueryWarehouses?: Maybe<QueryWarehousesConnection>;
  /** Retrieves a single workbench resource by its ID */
  QueryWorkbenchResourceById: WorkbenchResource;
  /** Queries a single workbench resource type by its ID */
  QueryWorkbenchResourceTypeById: WorkbenchResourceType;
  /** Queries all workbench resource types */
  QueryWorkbenchResourceTypes?: Maybe<QueryWorkbenchResourceTypesConnection>;
  /** Queries all workbench resources. */
  QueryWorkbenchResources?: Maybe<QueryWorkbenchResourcesConnection>;
  /** Returns the status of one or more worker syncs. */
  QueryWorkerStatus: Array<WorkerSyncStatus>;
  /** Returns the available syncs of the worker. */
  QueryWorkerSyncs: Array<WorkerSyncItem>;
  /** Returns bin locations assigned to a specific warehouse zone. */
  QueryZoneBinLocations?: Maybe<QueryZoneBinLocationsConnection>;
  /** Returns the static list of available warehouse zone types. */
  QueryZoneTypes?: Maybe<QueryZoneTypesConnection>;
};


export type QueryGetBinLocationByIdArgs = {
  binLocationId: Scalars['ID']['input'];
};


export type QueryGetCategoryByIdArgs = {
  categoryId: Scalars['ID']['input'];
};


export type QueryGetCompanyByIdArgs = {
  companyId: Scalars['ID']['input'];
};


export type QueryGetCustomerByIdArgs = {
  customerId: Scalars['ID']['input'];
};


export type QueryGetItemByIdArgs = {
  id: Scalars['ID']['input'];
};


export type QueryGetItemSuppliersByIdArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  before?: InputMaybe<Scalars['String']['input']>;
  first?: InputMaybe<Scalars['Int']['input']>;
  id: Scalars['ID']['input'];
  last?: InputMaybe<Scalars['Int']['input']>;
  order?: InputMaybe<Array<ItemSupplierListItemSortInput>>;
  where?: InputMaybe<ItemSupplierListItemFilterInput>;
};


export type QueryGetMarketplaceSellerDetailsArgs = {
  id: Scalars['ID']['input'];
};


export type QueryGetSalesOrderByIdArgs = {
  id: Scalars['ID']['input'];
};


export type QueryGetSalesOrderShippingEligibilityByIdArgs = {
  salesOrderId: Scalars['ID']['input'];
};


export type QueryGetSalesQuotationByIdArgs = {
  id: Scalars['ID']['input'];
};


export type QueryListItemPriceDetailsArgs = {
  currencyFactor: Scalars['Decimal']['input'];
  customerId: Scalars['ID']['input'];
  itemIds: Array<InputMaybe<Scalars['ID']['input']>>;
};


export type QueryListTaxClassesWithTaxRatesArgs = {
  billingAddressCountryIso?: InputMaybe<Scalars['String']['input']>;
  billingAddressState?: InputMaybe<Scalars['String']['input']>;
  billingAddressVatId?: InputMaybe<Scalars['String']['input']>;
  companyId: Scalars['ID']['input'];
  departureCountryIso: Scalars['String']['input'];
  shipmentAddressCountryIso?: InputMaybe<Scalars['String']['input']>;
  shipmentAddressState?: InputMaybe<Scalars['String']['input']>;
  shipmentAddressVatId?: InputMaybe<Scalars['String']['input']>;
  specialTaxTreatment?: InputMaybe<TaxDomainSpecialTaxTreatment>;
  taxClasses?: InputMaybe<Array<InputMaybe<Scalars['ID']['input']>>>;
  taxReference?: InputMaybe<TaxDomainTaxReference>;
};


export type QueryQueryActivityTypesArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  before?: InputMaybe<Scalars['String']['input']>;
  first?: InputMaybe<Scalars['Int']['input']>;
  last?: InputMaybe<Scalars['Int']['input']>;
  order?: InputMaybe<Array<ActivityTypeSortInput>>;
  where?: InputMaybe<ActivityTypeFilterInput>;
};


export type QueryQueryBatchesArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  before?: InputMaybe<Scalars['String']['input']>;
  first?: InputMaybe<Scalars['Int']['input']>;
  last?: InputMaybe<Scalars['Int']['input']>;
  order?: InputMaybe<Array<BatchListItemSortInput>>;
  where?: InputMaybe<BatchListItemFilterInput>;
};


export type QueryQueryBestBeforeDatesArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  before?: InputMaybe<Scalars['String']['input']>;
  first?: InputMaybe<Scalars['Int']['input']>;
  last?: InputMaybe<Scalars['Int']['input']>;
  order?: InputMaybe<Array<BestBeforeListItemSortInput>>;
  where?: InputMaybe<BestBeforeListItemFilterInput>;
};


export type QueryQueryBillOfMaterialsByIdArgs = {
  id: Scalars['ID']['input'];
};


export type QueryQueryBillOfMaterialsItemByIdArgs = {
  id: Scalars['ID']['input'];
};


export type QueryQueryBillOfMaterialsItemsByBillOfMaterialsIdArgs = {
  billOfMaterialsId: Scalars['ID']['input'];
};


export type QueryQueryBillOfMaterialsItemsByBillOfMaterialsOperationIdArgs = {
  billOfMaterialsOperationId: Scalars['ID']['input'];
};


export type QueryQueryBillOfMaterialsOperationByIdArgs = {
  id: Scalars['ID']['input'];
};


export type QueryQueryBillOfMaterialsOperationsByBillOfMaterialsIdArgs = {
  billOfMaterialsId: Scalars['ID']['input'];
};


export type QueryQueryBillsOfMaterialsByProductionItemIdArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  before?: InputMaybe<Scalars['String']['input']>;
  first?: InputMaybe<Scalars['Int']['input']>;
  last?: InputMaybe<Scalars['Int']['input']>;
  order?: InputMaybe<Array<BillOfMaterialsSortInput>>;
  productionItemId: Scalars['ID']['input'];
  where?: InputMaybe<BillOfMaterialsFilterInput>;
};


export type QueryQueryBinLocationOccupancyArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  before?: InputMaybe<Scalars['String']['input']>;
  first?: InputMaybe<Scalars['Int']['input']>;
  last?: InputMaybe<Scalars['Int']['input']>;
  order?: InputMaybe<Array<BinLocationOccupancyItemSortInput>>;
  warehouseId: Scalars['ID']['input'];
  where?: InputMaybe<BinLocationOccupancyItemFilterInput>;
};


export type QueryQueryBinLocationPickHeatmapArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  before?: InputMaybe<Scalars['String']['input']>;
  endDate?: InputMaybe<Scalars['DateTime']['input']>;
  first?: InputMaybe<Scalars['Int']['input']>;
  last?: InputMaybe<Scalars['Int']['input']>;
  order?: InputMaybe<Array<BinLocationPickHeatmapItemSortInput>>;
  startDate?: InputMaybe<Scalars['DateTime']['input']>;
  where?: InputMaybe<BinLocationPickHeatmapItemFilterInput>;
};


export type QueryQueryBinLocationsArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  before?: InputMaybe<Scalars['String']['input']>;
  first?: InputMaybe<Scalars['Int']['input']>;
  last?: InputMaybe<Scalars['Int']['input']>;
  nameFilter?: InputMaybe<Scalars['String']['input']>;
  order?: InputMaybe<Array<BinLocationListItemSortInput>>;
  statusFilter?: InputMaybe<Scalars['Int']['input']>;
  typeFilter?: InputMaybe<Scalars['Int']['input']>;
  warehouseId: Scalars['ID']['input'];
  where?: InputMaybe<BinLocationListItemFilterInput>;
};


export type QueryQueryCategoriesArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  before?: InputMaybe<Scalars['String']['input']>;
  first?: InputMaybe<Scalars['Int']['input']>;
  last?: InputMaybe<Scalars['Int']['input']>;
  order?: InputMaybe<Array<CategoryListItemSortInput>>;
  where?: InputMaybe<CategoryListItemFilterInput>;
};


export type QueryQueryCompaniesArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  before?: InputMaybe<Scalars['String']['input']>;
  first?: InputMaybe<Scalars['Int']['input']>;
  last?: InputMaybe<Scalars['Int']['input']>;
  order?: InputMaybe<Array<CompanyListItemSortInput>>;
  where?: InputMaybe<CompanyListItemFilterInput>;
};


export type QueryQueryCountriesArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  before?: InputMaybe<Scalars['String']['input']>;
  first?: InputMaybe<Scalars['Int']['input']>;
  last?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryQueryCurrenciesArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  before?: InputMaybe<Scalars['String']['input']>;
  first?: InputMaybe<Scalars['Int']['input']>;
  last?: InputMaybe<Scalars['Int']['input']>;
  order?: InputMaybe<Array<CurrencySortInput>>;
  where?: InputMaybe<CurrencyFilterInput>;
};


export type QueryQueryCustomFieldsArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  before?: InputMaybe<Scalars['String']['input']>;
  first?: InputMaybe<Scalars['Int']['input']>;
  last?: InputMaybe<Scalars['Int']['input']>;
  order?: InputMaybe<Array<CustomFieldListItemSortInput>>;
  where?: InputMaybe<CustomFieldListItemFilterInput>;
};


export type QueryQueryCustomerCategoriesArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  before?: InputMaybe<Scalars['String']['input']>;
  first?: InputMaybe<Scalars['Int']['input']>;
  last?: InputMaybe<Scalars['Int']['input']>;
  order?: InputMaybe<Array<CustomerCategorySortInput>>;
  where?: InputMaybe<CustomerCategoryFilterInput>;
};


export type QueryQueryCustomerGroupsArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  before?: InputMaybe<Scalars['String']['input']>;
  first?: InputMaybe<Scalars['Int']['input']>;
  last?: InputMaybe<Scalars['Int']['input']>;
  order?: InputMaybe<Array<CustomerGroupSortInput>>;
  where?: InputMaybe<CustomerGroupFilterInput>;
};


export type QueryQueryCustomersArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  before?: InputMaybe<Scalars['String']['input']>;
  first?: InputMaybe<Scalars['Int']['input']>;
  last?: InputMaybe<Scalars['Int']['input']>;
  order?: InputMaybe<Array<CustomerListItemSortInput>>;
  searchField?: InputMaybe<Array<CustomerSearchField>>;
  searchOperator?: InputMaybe<CustomerSearchOperator>;
  searchTerm?: InputMaybe<Scalars['String']['input']>;
  where?: InputMaybe<CustomerListItemFilterInput>;
};


export type QueryQueryDiscoverableSalesChannelByIdArgs = {
  salesChannelId: Scalars['String']['input'];
};


export type QueryQueryEmployeeLocationArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  before?: InputMaybe<Scalars['String']['input']>;
  first?: InputMaybe<Scalars['Int']['input']>;
  last?: InputMaybe<Scalars['Int']['input']>;
  userId: Scalars['Int']['input'];
  warehouseId: Scalars['ID']['input'];
};


export type QueryQueryEmployeeLocationsArgs = {
  activityTypeIds: Array<Scalars['Int']['input']>;
  after?: InputMaybe<Scalars['String']['input']>;
  before?: InputMaybe<Scalars['String']['input']>;
  first?: InputMaybe<Scalars['Int']['input']>;
  last?: InputMaybe<Scalars['Int']['input']>;
  order?: InputMaybe<Array<EmployeeLocationItemSortInput>>;
  warehouseId: Scalars['ID']['input'];
  where?: InputMaybe<EmployeeLocationItemFilterInput>;
};


export type QueryQueryExternalDocumentLineItemsInternalArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  before?: InputMaybe<Scalars['String']['input']>;
  externalDocumentTransactionId: Scalars['ID']['input'];
  first?: InputMaybe<Scalars['Int']['input']>;
  last?: InputMaybe<Scalars['Int']['input']>;
  order?: InputMaybe<Array<ExternalDocumentLineItemInternalSortInput>>;
  where?: InputMaybe<ExternalDocumentLineItemInternalFilterInput>;
};


export type QueryQueryExternalDocumentsInternalArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  before?: InputMaybe<Scalars['String']['input']>;
  companyId: Scalars['ID']['input'];
  first?: InputMaybe<Scalars['Int']['input']>;
  fromDate: Scalars['DateTime']['input'];
  last?: InputMaybe<Scalars['Int']['input']>;
  order?: InputMaybe<Array<ExternalDocumentInternalSortInput>>;
  toDate: Scalars['DateTime']['input'];
  where?: InputMaybe<ExternalDocumentInternalFilterInput>;
};


export type QueryQueryItemTypesArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  before?: InputMaybe<Scalars['String']['input']>;
  first?: InputMaybe<Scalars['Int']['input']>;
  last?: InputMaybe<Scalars['Int']['input']>;
  order?: InputMaybe<Array<ItemTypeListItemSortInput>>;
  where?: InputMaybe<ItemTypeListItemFilterInput>;
};


export type QueryQueryItemsArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  before?: InputMaybe<Scalars['String']['input']>;
  extendedFilter?: InputMaybe<Scalars['String']['input']>;
  first?: InputMaybe<Scalars['Int']['input']>;
  last?: InputMaybe<Scalars['Int']['input']>;
  order?: InputMaybe<Array<ItemListItemSortInput>>;
  searchField?: InputMaybe<Array<ItemSearchField>>;
  searchOperator?: InputMaybe<SearchOperator>;
  searchTerm?: InputMaybe<Scalars['String']['input']>;
  where?: InputMaybe<ItemListItemFilterInput>;
};


export type QueryQueryLanguagesArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  before?: InputMaybe<Scalars['String']['input']>;
  first?: InputMaybe<Scalars['Int']['input']>;
  last?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryQueryLotSizeByIdArgs = {
  id: Scalars['ID']['input'];
};


export type QueryQueryLotSizesByProductionItemIdArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  before?: InputMaybe<Scalars['String']['input']>;
  first?: InputMaybe<Scalars['Int']['input']>;
  last?: InputMaybe<Scalars['Int']['input']>;
  order?: InputMaybe<Array<LotSizeSortInput>>;
  productionItemId: Scalars['ID']['input'];
  where?: InputMaybe<LotSizeFilterInput>;
};


export type QueryQueryManufacturersArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  before?: InputMaybe<Scalars['String']['input']>;
  first?: InputMaybe<Scalars['Int']['input']>;
  last?: InputMaybe<Scalars['Int']['input']>;
  order?: InputMaybe<Array<ManufacturerListItemSortInput>>;
  where?: InputMaybe<ManufacturerListItemFilterInput>;
};


export type QueryQueryMarketplaceExternalDocumentArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  before?: InputMaybe<Scalars['String']['input']>;
  first?: InputMaybe<Scalars['Int']['input']>;
  last?: InputMaybe<Scalars['Int']['input']>;
  order?: InputMaybe<Array<MarketplaceExternalDocumentListItemSortInput>>;
  where?: InputMaybe<MarketplaceExternalDocumentListItemFilterInput>;
};


export type QueryQueryMarketplaceInvoiceCorrectionPdfUploadArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  before?: InputMaybe<Scalars['String']['input']>;
  first?: InputMaybe<Scalars['Int']['input']>;
  last?: InputMaybe<Scalars['Int']['input']>;
  order?: InputMaybe<Array<MarketplaceInvoiceCorrectionPdfUploadListItemSortInput>>;
  where?: InputMaybe<MarketplaceInvoiceCorrectionPdfUploadListItemFilterInput>;
};


export type QueryQueryMarketplaceInvoiceCorrectionUploadArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  before?: InputMaybe<Scalars['String']['input']>;
  first?: InputMaybe<Scalars['Int']['input']>;
  last?: InputMaybe<Scalars['Int']['input']>;
  order?: InputMaybe<Array<MarketplaceInvoiceCorrectionUploadListItemSortInput>>;
  where?: InputMaybe<MarketplaceInvoiceCorrectionUploadListItemFilterInput>;
};


export type QueryQueryMarketplaceInvoiceCorrectionUploadLineItemArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  before?: InputMaybe<Scalars['String']['input']>;
  first?: InputMaybe<Scalars['Int']['input']>;
  last?: InputMaybe<Scalars['Int']['input']>;
  order?: InputMaybe<Array<MarketplaceInvoiceCorrectionUploadLineItemListItemSortInput>>;
  orderId: Scalars['ID']['input'];
};


export type QueryQueryMarketplaceInvoicePdfUploadArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  before?: InputMaybe<Scalars['String']['input']>;
  first?: InputMaybe<Scalars['Int']['input']>;
  last?: InputMaybe<Scalars['Int']['input']>;
  order?: InputMaybe<Array<MarketplaceInvoicePdfUploadListItemSortInput>>;
  where?: InputMaybe<MarketplaceInvoicePdfUploadListItemFilterInput>;
};


export type QueryQueryMarketplaceNotificationArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  before?: InputMaybe<Scalars['String']['input']>;
  first?: InputMaybe<Scalars['Int']['input']>;
  last?: InputMaybe<Scalars['Int']['input']>;
  order?: InputMaybe<Array<MarketplaceNotificationListItemSortInput>>;
  where?: InputMaybe<MarketplaceNotificationListItemFilterInput>;
};


export type QueryQueryMarketplaceNotificationDetailArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  before?: InputMaybe<Scalars['String']['input']>;
  first?: InputMaybe<Scalars['Int']['input']>;
  last?: InputMaybe<Scalars['Int']['input']>;
  notificationId: Scalars['ID']['input'];
  order?: InputMaybe<Array<MarketplaceNotificationDetailListItemSortInput>>;
};


export type QueryQueryMarketplaceOfferArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  before?: InputMaybe<Scalars['String']['input']>;
  first?: InputMaybe<Scalars['Int']['input']>;
  last?: InputMaybe<Scalars['Int']['input']>;
  order?: InputMaybe<Array<MarketplaceOfferListItemSortInput>>;
  where?: InputMaybe<MarketplaceOfferListItemFilterInput>;
};


export type QueryQueryMarketplaceOfferFailureArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  before?: InputMaybe<Scalars['String']['input']>;
  first?: InputMaybe<Scalars['Int']['input']>;
  last?: InputMaybe<Scalars['Int']['input']>;
  offerId: Scalars['ID']['input'];
  order?: InputMaybe<Array<MarketplaceOfferFailureListItemSortInput>>;
};


export type QueryQueryMarketplaceOrderCancellationRequestUploadArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  before?: InputMaybe<Scalars['String']['input']>;
  first?: InputMaybe<Scalars['Int']['input']>;
  last?: InputMaybe<Scalars['Int']['input']>;
  order?: InputMaybe<Array<MarketplaceOrderCancellationRequestUploadListItemSortInput>>;
  where?: InputMaybe<MarketplaceOrderCancellationRequestUploadListItemFilterInput>;
};


export type QueryQueryMarketplaceOrderCancellationUploadArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  before?: InputMaybe<Scalars['String']['input']>;
  first?: InputMaybe<Scalars['Int']['input']>;
  last?: InputMaybe<Scalars['Int']['input']>;
  order?: InputMaybe<Array<MarketplaceOrderCancellationUploadListItemSortInput>>;
  where?: InputMaybe<MarketplaceOrderCancellationUploadListItemFilterInput>;
};


export type QueryQueryMarketplacePaymentUploadArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  before?: InputMaybe<Scalars['String']['input']>;
  first?: InputMaybe<Scalars['Int']['input']>;
  last?: InputMaybe<Scalars['Int']['input']>;
  order?: InputMaybe<Array<MarketplacePaymentUploadListItemSortInput>>;
  where?: InputMaybe<MarketplacePaymentUploadListItemFilterInput>;
};


export type QueryQueryMarketplaceReturnUploadArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  before?: InputMaybe<Scalars['String']['input']>;
  first?: InputMaybe<Scalars['Int']['input']>;
  last?: InputMaybe<Scalars['Int']['input']>;
  order?: InputMaybe<Array<MarketplaceReturnUploadListItemSortInput>>;
  where?: InputMaybe<MarketplaceReturnUploadListItemFilterInput>;
};


export type QueryQueryMarketplaceReturnUploadLineItemArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  before?: InputMaybe<Scalars['String']['input']>;
  first?: InputMaybe<Scalars['Int']['input']>;
  last?: InputMaybe<Scalars['Int']['input']>;
  order?: InputMaybe<Array<MarketplaceReturnUploadLineItemListItemSortInput>>;
  orderId: Scalars['ID']['input'];
};


export type QueryQueryMarketplaceSellerArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  before?: InputMaybe<Scalars['String']['input']>;
  first?: InputMaybe<Scalars['Int']['input']>;
  last?: InputMaybe<Scalars['Int']['input']>;
  order?: InputMaybe<Array<MarketplaceSellerListItemSortInput>>;
  where?: InputMaybe<MarketplaceSellerListItemFilterInput>;
};


export type QueryQueryMarketplaceShippingInformationUploadArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  before?: InputMaybe<Scalars['String']['input']>;
  first?: InputMaybe<Scalars['Int']['input']>;
  last?: InputMaybe<Scalars['Int']['input']>;
  order?: InputMaybe<Array<MarketplaceShippingInformationUploadListItemSortInput>>;
  where?: InputMaybe<MarketplaceShippingInformationUploadListItemFilterInput>;
};


export type QueryQueryOrderDataArgs = {
  packageId: Scalars['String']['input'];
};


export type QueryQueryPaymentMethodsArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  before?: InputMaybe<Scalars['String']['input']>;
  first?: InputMaybe<Scalars['Int']['input']>;
  last?: InputMaybe<Scalars['Int']['input']>;
  order?: InputMaybe<Array<PaymentMethodSortInput>>;
  where?: InputMaybe<PaymentMethodFilterInput>;
};


export type QueryQueryPicklistsArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  before?: InputMaybe<Scalars['String']['input']>;
  first?: InputMaybe<Scalars['Int']['input']>;
  last?: InputMaybe<Scalars['Int']['input']>;
  order?: InputMaybe<Array<PickListSortInput>>;
  where?: InputMaybe<PickListFilterInput>;
};


export type QueryQueryProductGroupsArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  before?: InputMaybe<Scalars['String']['input']>;
  first?: InputMaybe<Scalars['Int']['input']>;
  last?: InputMaybe<Scalars['Int']['input']>;
  order?: InputMaybe<Array<ProductGroupsListItemSortInput>>;
  where?: InputMaybe<ProductGroupsListItemFilterInput>;
};


export type QueryQueryProductionItemByIdArgs = {
  id: Scalars['ID']['input'];
};


export type QueryQueryProductionItemByItemIdArgs = {
  itemId: Scalars['ID']['input'];
};


export type QueryQueryProductionItemsArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  before?: InputMaybe<Scalars['String']['input']>;
  first?: InputMaybe<Scalars['Int']['input']>;
  last?: InputMaybe<Scalars['Int']['input']>;
  order?: InputMaybe<Array<ProductionItemSortInput>>;
  where?: InputMaybe<ProductionItemFilterInput>;
};


export type QueryQueryProductionOrderByIdArgs = {
  id: Scalars['ID']['input'];
};


export type QueryQueryProductionOrdersArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  before?: InputMaybe<Scalars['String']['input']>;
  first?: InputMaybe<Scalars['Int']['input']>;
  last?: InputMaybe<Scalars['Int']['input']>;
  order?: InputMaybe<Array<ProductionOrderSortInput>>;
  where?: InputMaybe<ProductionOrderFilterInput>;
};


export type QueryQueryResourceCategoriesArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  before?: InputMaybe<Scalars['String']['input']>;
  first?: InputMaybe<Scalars['Int']['input']>;
  last?: InputMaybe<Scalars['Int']['input']>;
  order?: InputMaybe<Array<ResourceCategorySortInput>>;
  where?: InputMaybe<ResourceCategoryFilterInput>;
};


export type QueryQuerySalesChannelsArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  before?: InputMaybe<Scalars['String']['input']>;
  first?: InputMaybe<Scalars['Int']['input']>;
  last?: InputMaybe<Scalars['Int']['input']>;
  order?: InputMaybe<Array<SalesChannelSortInput>>;
  where?: InputMaybe<SalesChannelFilterInput>;
};


export type QueryQuerySalesInvoiceCancellationReasonsArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  before?: InputMaybe<Scalars['String']['input']>;
  first?: InputMaybe<Scalars['Int']['input']>;
  last?: InputMaybe<Scalars['Int']['input']>;
  order?: InputMaybe<Array<SalesInvoiceCancellationReasonSortInput>>;
  where?: InputMaybe<SalesInvoiceCancellationReasonFilterInput>;
};


export type QueryQuerySalesInvoiceCancellationsInternalArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  before?: InputMaybe<Scalars['String']['input']>;
  companyId: Scalars['ID']['input'];
  depositAttributeName: Scalars['String']['input'];
  first?: InputMaybe<Scalars['Int']['input']>;
  fromDate: Scalars['DateTime']['input'];
  last?: InputMaybe<Scalars['Int']['input']>;
  order?: InputMaybe<Array<SalesInvoiceCancellationInternalSortInput>>;
  toDate: Scalars['DateTime']['input'];
  where?: InputMaybe<SalesInvoiceCancellationInternalFilterInput>;
};


export type QueryQuerySalesInvoiceCorrectionLineItemsInternalArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  before?: InputMaybe<Scalars['String']['input']>;
  first?: InputMaybe<Scalars['Int']['input']>;
  last?: InputMaybe<Scalars['Int']['input']>;
  order?: InputMaybe<Array<SalesInvoiceCorrectionLineItemInternalSortInput>>;
  salesInvoiceCorrectionId: Scalars['ID']['input'];
  where?: InputMaybe<SalesInvoiceCorrectionLineItemInternalFilterInput>;
};


export type QueryQuerySalesInvoiceCorrectionsArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  before?: InputMaybe<Scalars['String']['input']>;
  first?: InputMaybe<Scalars['Int']['input']>;
  last?: InputMaybe<Scalars['Int']['input']>;
  order?: InputMaybe<Array<SalesInvoiceCorrectionListItemSortInput>>;
  where?: InputMaybe<SalesInvoiceCorrectionListItemFilterInput>;
};


export type QueryQuerySalesInvoiceCorrectionsInternalArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  before?: InputMaybe<Scalars['String']['input']>;
  companyId: Scalars['ID']['input'];
  depositAttributeName: Scalars['String']['input'];
  first?: InputMaybe<Scalars['Int']['input']>;
  fromDate: Scalars['DateTime']['input'];
  last?: InputMaybe<Scalars['Int']['input']>;
  order?: InputMaybe<Array<SalesInvoiceCorrectionInternalSortInput>>;
  toDate: Scalars['DateTime']['input'];
  where?: InputMaybe<SalesInvoiceCorrectionInternalFilterInput>;
};


export type QueryQuerySalesInvoiceLineItemsInternalArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  before?: InputMaybe<Scalars['String']['input']>;
  first?: InputMaybe<Scalars['Int']['input']>;
  last?: InputMaybe<Scalars['Int']['input']>;
  order?: InputMaybe<Array<SalesInvoiceLineItemInternalSortInput>>;
  salesInvoiceId: Scalars['ID']['input'];
  where?: InputMaybe<SalesInvoiceLineItemInternalFilterInput>;
};


export type QueryQuerySalesInvoicesArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  before?: InputMaybe<Scalars['String']['input']>;
  first?: InputMaybe<Scalars['Int']['input']>;
  last?: InputMaybe<Scalars['Int']['input']>;
  order?: InputMaybe<Array<SalesInvoiceListItemSortInput>>;
  where?: InputMaybe<SalesInvoiceListItemFilterInput>;
};


export type QueryQuerySalesInvoicesInternalArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  before?: InputMaybe<Scalars['String']['input']>;
  companyId: Scalars['ID']['input'];
  depositAttributeName: Scalars['String']['input'];
  first?: InputMaybe<Scalars['Int']['input']>;
  fromDate: Scalars['DateTime']['input'];
  last?: InputMaybe<Scalars['Int']['input']>;
  order?: InputMaybe<Array<SalesInvoiceInternalSortInput>>;
  toDate: Scalars['DateTime']['input'];
  where?: InputMaybe<SalesInvoiceInternalFilterInput>;
};


export type QueryQuerySalesOrdersArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  before?: InputMaybe<Scalars['String']['input']>;
  first?: InputMaybe<Scalars['Int']['input']>;
  last?: InputMaybe<Scalars['Int']['input']>;
  order?: InputMaybe<Array<SalesOrderListItemSortInput>>;
  where?: InputMaybe<SalesOrderListItemFilterInput>;
};


export type QueryQuerySalesQuotationsArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  before?: InputMaybe<Scalars['String']['input']>;
  first?: InputMaybe<Scalars['Int']['input']>;
  last?: InputMaybe<Scalars['Int']['input']>;
  order?: InputMaybe<Array<SalesQuotationListItemSortInput>>;
  where?: InputMaybe<SalesQuotationListItemFilterInput>;
};


export type QueryQuerySerialNumbersArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  before?: InputMaybe<Scalars['String']['input']>;
  first?: InputMaybe<Scalars['Int']['input']>;
  last?: InputMaybe<Scalars['Int']['input']>;
  order?: InputMaybe<Array<SerialNumberListItemSortInput>>;
  where?: InputMaybe<SerialNumberListItemFilterInput>;
};


export type QueryQueryShippingBoxTypesArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  before?: InputMaybe<Scalars['String']['input']>;
  first?: InputMaybe<Scalars['Int']['input']>;
  last?: InputMaybe<Scalars['Int']['input']>;
  order?: InputMaybe<Array<ShippingBoxTypeSortInput>>;
  where?: InputMaybe<ShippingBoxTypeFilterInput>;
};


export type QueryQueryShippingBoxesArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  before?: InputMaybe<Scalars['String']['input']>;
  first?: InputMaybe<Scalars['Int']['input']>;
  last?: InputMaybe<Scalars['Int']['input']>;
  order?: InputMaybe<Array<ShippingBoxListItemSortInput>>;
  warehouseId: Scalars['ID']['input'];
  where?: InputMaybe<ShippingBoxListItemFilterInput>;
};


export type QueryQueryShippingClassesArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  before?: InputMaybe<Scalars['String']['input']>;
  first?: InputMaybe<Scalars['Int']['input']>;
  last?: InputMaybe<Scalars['Int']['input']>;
  order?: InputMaybe<Array<ShippingClassListItemSortInput>>;
  where?: InputMaybe<ShippingClassListItemFilterInput>;
};


export type QueryQueryShippingMethodsArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  before?: InputMaybe<Scalars['String']['input']>;
  first?: InputMaybe<Scalars['Int']['input']>;
  last?: InputMaybe<Scalars['Int']['input']>;
  order?: InputMaybe<Array<ShippingMethodLookupItemSortInput>>;
  where?: InputMaybe<ShippingMethodLookupItemFilterInput>;
};


export type QueryQueryStockArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  articleId?: InputMaybe<Scalars['ID']['input']>;
  batchNumber?: InputMaybe<Scalars['String']['input']>;
  before?: InputMaybe<Scalars['String']['input']>;
  bestBeforeDateFrom?: InputMaybe<Scalars['DateTime']['input']>;
  bestBeforeDateTo?: InputMaybe<Scalars['DateTime']['input']>;
  binLocationId?: InputMaybe<Scalars['ID']['input']>;
  first?: InputMaybe<Scalars['Int']['input']>;
  last?: InputMaybe<Scalars['Int']['input']>;
  order?: InputMaybe<Array<QueryStockSortInput>>;
  serialNumber?: InputMaybe<Scalars['String']['input']>;
  warehouseId: Scalars['ID']['input'];
  where?: InputMaybe<QueryStockFilterInput>;
};


export type QueryQueryStockItemArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  before?: InputMaybe<Scalars['String']['input']>;
  first?: InputMaybe<Scalars['Int']['input']>;
  last?: InputMaybe<Scalars['Int']['input']>;
  order?: InputMaybe<Array<QueryStockItemSortInput>>;
  where?: InputMaybe<QueryStockItemFilterInput>;
};


export type QueryQueryStockMovementHistoryArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  article?: InputMaybe<Scalars['String']['input']>;
  before?: InputMaybe<Scalars['String']['input']>;
  endTime?: InputMaybe<Scalars['DateTime']['input']>;
  first?: InputMaybe<Scalars['Int']['input']>;
  last?: InputMaybe<Scalars['Int']['input']>;
  order?: InputMaybe<Array<StockMovementHistoryItemSortInput>>;
  sourceBinLocation?: InputMaybe<Scalars['String']['input']>;
  startTime?: InputMaybe<Scalars['DateTime']['input']>;
  targetBinLocation?: InputMaybe<Scalars['String']['input']>;
  warehouseId: Scalars['ID']['input'];
  where?: InputMaybe<StockMovementHistoryItemFilterInput>;
};


export type QueryQueryStockReservationsArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  before?: InputMaybe<Scalars['String']['input']>;
  first?: InputMaybe<Scalars['Int']['input']>;
  last?: InputMaybe<Scalars['Int']['input']>;
  order?: InputMaybe<Array<StockReservationListItemSortInput>>;
  where?: InputMaybe<StockReservationListItemFilterInput>;
};


export type QueryQueryStorageLocationsArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  before?: InputMaybe<Scalars['String']['input']>;
  first?: InputMaybe<Scalars['Int']['input']>;
  last?: InputMaybe<Scalars['Int']['input']>;
  order?: InputMaybe<Array<StorageLocationListItemSortInput>>;
  where?: InputMaybe<StorageLocationListItemFilterInput>;
};


export type QueryQuerySuppliersArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  before?: InputMaybe<Scalars['String']['input']>;
  first?: InputMaybe<Scalars['Int']['input']>;
  last?: InputMaybe<Scalars['Int']['input']>;
  order?: InputMaybe<Array<SupplierSortInput>>;
  where?: InputMaybe<SupplierFilterInput>;
};


export type QueryQueryTaxClassesArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  before?: InputMaybe<Scalars['String']['input']>;
  first?: InputMaybe<Scalars['Int']['input']>;
  last?: InputMaybe<Scalars['Int']['input']>;
  order?: InputMaybe<Array<TaxClassSortInput>>;
  where?: InputMaybe<TaxClassFilterInput>;
};


export type QueryQueryTaxCodesArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  before?: InputMaybe<Scalars['String']['input']>;
  first?: InputMaybe<Scalars['Int']['input']>;
  last?: InputMaybe<Scalars['Int']['input']>;
  order?: InputMaybe<Array<TaxCodeSortInput>>;
  where?: InputMaybe<TaxCodeFilterInput>;
};


export type QueryQueryTaxZonesArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  before?: InputMaybe<Scalars['String']['input']>;
  first?: InputMaybe<Scalars['Int']['input']>;
  last?: InputMaybe<Scalars['Int']['input']>;
  order?: InputMaybe<Array<TaxZoneSortInput>>;
  where?: InputMaybe<TaxZoneFilterInput>;
};


export type QueryQueryWarehouseZonesArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  before?: InputMaybe<Scalars['String']['input']>;
  first?: InputMaybe<Scalars['Int']['input']>;
  last?: InputMaybe<Scalars['Int']['input']>;
  order?: InputMaybe<Array<WarehouseZoneListItemSortInput>>;
  warehouseId: Scalars['ID']['input'];
  where?: InputMaybe<WarehouseZoneListItemFilterInput>;
};


export type QueryQueryWarehousesArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  before?: InputMaybe<Scalars['String']['input']>;
  first?: InputMaybe<Scalars['Int']['input']>;
  last?: InputMaybe<Scalars['Int']['input']>;
  order?: InputMaybe<Array<WarehouseListItemSortInput>>;
  where?: InputMaybe<WarehouseListItemFilterInput>;
};


export type QueryQueryWorkbenchResourceByIdArgs = {
  id: Scalars['ID']['input'];
};


export type QueryQueryWorkbenchResourceTypeByIdArgs = {
  id: Scalars['ID']['input'];
};


export type QueryQueryWorkbenchResourceTypesArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  before?: InputMaybe<Scalars['String']['input']>;
  first?: InputMaybe<Scalars['Int']['input']>;
  last?: InputMaybe<Scalars['Int']['input']>;
  order?: InputMaybe<Array<WorkbenchResourceTypeSortInput>>;
  where?: InputMaybe<WorkbenchResourceTypeFilterInput>;
};


export type QueryQueryWorkbenchResourcesArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  before?: InputMaybe<Scalars['String']['input']>;
  first?: InputMaybe<Scalars['Int']['input']>;
  last?: InputMaybe<Scalars['Int']['input']>;
  order?: InputMaybe<Array<WorkbenchResourceSortInput>>;
  where?: InputMaybe<WorkbenchResourceFilterInput>;
};


export type QueryQueryWorkerStatusArgs = {
  syncId?: InputMaybe<Scalars['ID']['input']>;
};


export type QueryQueryZoneBinLocationsArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  before?: InputMaybe<Scalars['String']['input']>;
  first?: InputMaybe<Scalars['Int']['input']>;
  last?: InputMaybe<Scalars['Int']['input']>;
  order?: InputMaybe<Array<ZoneBinLocationItemSortInput>>;
  where?: InputMaybe<ZoneBinLocationItemFilterInput>;
  zoneId: Scalars['ID']['input'];
};


export type QueryQueryZoneTypesArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  before?: InputMaybe<Scalars['String']['input']>;
  first?: InputMaybe<Scalars['Int']['input']>;
  last?: InputMaybe<Scalars['Int']['input']>;
  order?: InputMaybe<Array<ZoneTypeSortInput>>;
  where?: InputMaybe<ZoneTypeFilterInput>;
};

/** A connection to a list of items. */
export type QueryActivityTypesConnection = {
  /** A list of edges. */
  edges?: Maybe<Array<QueryActivityTypesEdge>>;
  /** A flattened list of the nodes. */
  nodes?: Maybe<Array<ActivityType>>;
  /** Information to aid in pagination. */
  pageInfo: PageInfo;
  /** Identifies the total count of items in the connection. */
  totalCount: Scalars['Int']['output'];
};

/** An edge in a connection. */
export type QueryActivityTypesEdge = {
  /** A cursor for use in pagination. */
  cursor: Scalars['String']['output'];
  /** The item at the end of the edge. */
  node: ActivityType;
};

/** A connection to a list of items. */
export type QueryBatchesConnection = {
  /** A list of edges. */
  edges?: Maybe<Array<QueryBatchesEdge>>;
  /** A flattened list of the nodes. */
  nodes?: Maybe<Array<BatchListItem>>;
  /** Information to aid in pagination. */
  pageInfo: PageInfo;
  /** Identifies the total count of items in the connection. */
  totalCount: Scalars['Int']['output'];
};

/** An edge in a connection. */
export type QueryBatchesEdge = {
  /** A cursor for use in pagination. */
  cursor: Scalars['String']['output'];
  /** The item at the end of the edge. */
  node: BatchListItem;
};

/** A connection to a list of items. */
export type QueryBestBeforeDatesConnection = {
  /** A list of edges. */
  edges?: Maybe<Array<QueryBestBeforeDatesEdge>>;
  /** A flattened list of the nodes. */
  nodes?: Maybe<Array<BestBeforeListItem>>;
  /** Information to aid in pagination. */
  pageInfo: PageInfo;
  /** Identifies the total count of items in the connection. */
  totalCount: Scalars['Int']['output'];
};

/** An edge in a connection. */
export type QueryBestBeforeDatesEdge = {
  /** A cursor for use in pagination. */
  cursor: Scalars['String']['output'];
  /** The item at the end of the edge. */
  node: BestBeforeListItem;
};

/** A connection to a list of items. */
export type QueryBillsOfMaterialsByProductionItemIdConnection = {
  /** A list of edges. */
  edges?: Maybe<Array<QueryBillsOfMaterialsByProductionItemIdEdge>>;
  /** A flattened list of the nodes. */
  nodes?: Maybe<Array<BillOfMaterials>>;
  /** Information to aid in pagination. */
  pageInfo: PageInfo;
  /** Identifies the total count of items in the connection. */
  totalCount: Scalars['Int']['output'];
};

/** An edge in a connection. */
export type QueryBillsOfMaterialsByProductionItemIdEdge = {
  /** A cursor for use in pagination. */
  cursor: Scalars['String']['output'];
  /** The item at the end of the edge. */
  node: BillOfMaterials;
};

/** A connection to a list of items. */
export type QueryBinLocationOccupancyConnection = {
  /** A list of edges. */
  edges?: Maybe<Array<QueryBinLocationOccupancyEdge>>;
  /** A flattened list of the nodes. */
  nodes?: Maybe<Array<BinLocationOccupancyItem>>;
  /** Information to aid in pagination. */
  pageInfo: PageInfo;
  /** Identifies the total count of items in the connection. */
  totalCount: Scalars['Int']['output'];
};

/** An edge in a connection. */
export type QueryBinLocationOccupancyEdge = {
  /** A cursor for use in pagination. */
  cursor: Scalars['String']['output'];
  /** The item at the end of the edge. */
  node: BinLocationOccupancyItem;
};

/** A connection to a list of items. */
export type QueryBinLocationPickHeatmapConnection = {
  /** A list of edges. */
  edges?: Maybe<Array<QueryBinLocationPickHeatmapEdge>>;
  /** A flattened list of the nodes. */
  nodes?: Maybe<Array<BinLocationPickHeatmapItem>>;
  /** Information to aid in pagination. */
  pageInfo: PageInfo;
  /** Identifies the total count of items in the connection. */
  totalCount: Scalars['Int']['output'];
};

/** An edge in a connection. */
export type QueryBinLocationPickHeatmapEdge = {
  /** A cursor for use in pagination. */
  cursor: Scalars['String']['output'];
  /** The item at the end of the edge. */
  node: BinLocationPickHeatmapItem;
};

/** A connection to a list of items. */
export type QueryBinLocationsConnection = {
  /** A list of edges. */
  edges?: Maybe<Array<QueryBinLocationsEdge>>;
  /** A flattened list of the nodes. */
  nodes?: Maybe<Array<BinLocationListItem>>;
  /** Information to aid in pagination. */
  pageInfo: PageInfo;
  /** Identifies the total count of items in the connection. */
  totalCount: Scalars['Int']['output'];
};

/** An edge in a connection. */
export type QueryBinLocationsEdge = {
  /** A cursor for use in pagination. */
  cursor: Scalars['String']['output'];
  /** The item at the end of the edge. */
  node: BinLocationListItem;
};

/** A connection to a list of items. */
export type QueryCategoriesConnection = {
  /** A list of edges. */
  edges?: Maybe<Array<QueryCategoriesEdge>>;
  /** A flattened list of the nodes. */
  nodes?: Maybe<Array<CategoryListItem>>;
  /** Information to aid in pagination. */
  pageInfo: PageInfo;
  /** Identifies the total count of items in the connection. */
  totalCount: Scalars['Int']['output'];
};

/** An edge in a connection. */
export type QueryCategoriesEdge = {
  /** A cursor for use in pagination. */
  cursor: Scalars['String']['output'];
  /** The item at the end of the edge. */
  node: CategoryListItem;
};

/** A connection to a list of items. */
export type QueryCompaniesConnection = {
  /** A list of edges. */
  edges?: Maybe<Array<QueryCompaniesEdge>>;
  /** A flattened list of the nodes. */
  nodes?: Maybe<Array<CompanyListItem>>;
  /** Information to aid in pagination. */
  pageInfo: PageInfo;
  /** Identifies the total count of items in the connection. */
  totalCount: Scalars['Int']['output'];
};

/** An edge in a connection. */
export type QueryCompaniesEdge = {
  /** A cursor for use in pagination. */
  cursor: Scalars['String']['output'];
  /** The item at the end of the edge. */
  node: CompanyListItem;
};

/** A connection to a list of items. */
export type QueryCountriesConnection = {
  /** A list of edges. */
  edges?: Maybe<Array<QueryCountriesEdge>>;
  /** A flattened list of the nodes. */
  nodes?: Maybe<Array<CountryItem>>;
  /** Information to aid in pagination. */
  pageInfo: PageInfo;
  /** Identifies the total count of items in the connection. */
  totalCount: Scalars['Int']['output'];
};

/** An edge in a connection. */
export type QueryCountriesEdge = {
  /** A cursor for use in pagination. */
  cursor: Scalars['String']['output'];
  /** The item at the end of the edge. */
  node: CountryItem;
};

/** A connection to a list of items. */
export type QueryCurrenciesConnection = {
  /** A list of edges. */
  edges?: Maybe<Array<QueryCurrenciesEdge>>;
  /** A flattened list of the nodes. */
  nodes?: Maybe<Array<Currency>>;
  /** Information to aid in pagination. */
  pageInfo: PageInfo;
  /** Identifies the total count of items in the connection. */
  totalCount: Scalars['Int']['output'];
};

/** An edge in a connection. */
export type QueryCurrenciesEdge = {
  /** A cursor for use in pagination. */
  cursor: Scalars['String']['output'];
  /** The item at the end of the edge. */
  node: Currency;
};

/** A connection to a list of items. */
export type QueryCustomFieldsConnection = {
  /** A list of edges. */
  edges?: Maybe<Array<QueryCustomFieldsEdge>>;
  /** A flattened list of the nodes. */
  nodes?: Maybe<Array<CustomFieldListItem>>;
  /** Information to aid in pagination. */
  pageInfo: PageInfo;
  /** Identifies the total count of items in the connection. */
  totalCount: Scalars['Int']['output'];
};

/** An edge in a connection. */
export type QueryCustomFieldsEdge = {
  /** A cursor for use in pagination. */
  cursor: Scalars['String']['output'];
  /** The item at the end of the edge. */
  node: CustomFieldListItem;
};

/** A connection to a list of items. */
export type QueryCustomerCategoriesConnection = {
  /** A list of edges. */
  edges?: Maybe<Array<QueryCustomerCategoriesEdge>>;
  /** A flattened list of the nodes. */
  nodes?: Maybe<Array<CustomerCategory>>;
  /** Information to aid in pagination. */
  pageInfo: PageInfo;
  /** Identifies the total count of items in the connection. */
  totalCount: Scalars['Int']['output'];
};

/** An edge in a connection. */
export type QueryCustomerCategoriesEdge = {
  /** A cursor for use in pagination. */
  cursor: Scalars['String']['output'];
  /** The item at the end of the edge. */
  node: CustomerCategory;
};

/** A connection to a list of items. */
export type QueryCustomerGroupsConnection = {
  /** A list of edges. */
  edges?: Maybe<Array<QueryCustomerGroupsEdge>>;
  /** A flattened list of the nodes. */
  nodes?: Maybe<Array<CustomerGroup>>;
  /** Information to aid in pagination. */
  pageInfo: PageInfo;
  /** Identifies the total count of items in the connection. */
  totalCount: Scalars['Int']['output'];
};

/** An edge in a connection. */
export type QueryCustomerGroupsEdge = {
  /** A cursor for use in pagination. */
  cursor: Scalars['String']['output'];
  /** The item at the end of the edge. */
  node: CustomerGroup;
};

/** A connection to a list of items. */
export type QueryCustomersConnection = {
  /** A list of edges. */
  edges?: Maybe<Array<QueryCustomersEdge>>;
  /** A flattened list of the nodes. */
  nodes?: Maybe<Array<CustomerListItem>>;
  /** Information to aid in pagination. */
  pageInfo: PageInfo;
  /** Identifies the total count of items in the connection. */
  totalCount: Scalars['Int']['output'];
};

/** An edge in a connection. */
export type QueryCustomersEdge = {
  /** A cursor for use in pagination. */
  cursor: Scalars['String']['output'];
  /** The item at the end of the edge. */
  node: CustomerListItem;
};

/** A connection to a list of items. */
export type QueryEmployeeLocationConnection = {
  /** A list of edges. */
  edges?: Maybe<Array<QueryEmployeeLocationEdge>>;
  /** A flattened list of the nodes. */
  nodes?: Maybe<Array<EmployeeLocationItem>>;
  /** Information to aid in pagination. */
  pageInfo: PageInfo;
  /** Identifies the total count of items in the connection. */
  totalCount: Scalars['Int']['output'];
};

/** An edge in a connection. */
export type QueryEmployeeLocationEdge = {
  /** A cursor for use in pagination. */
  cursor: Scalars['String']['output'];
  /** The item at the end of the edge. */
  node: EmployeeLocationItem;
};

/** A connection to a list of items. */
export type QueryEmployeeLocationsConnection = {
  /** A list of edges. */
  edges?: Maybe<Array<QueryEmployeeLocationsEdge>>;
  /** A flattened list of the nodes. */
  nodes?: Maybe<Array<EmployeeLocationItem>>;
  /** Information to aid in pagination. */
  pageInfo: PageInfo;
  /** Identifies the total count of items in the connection. */
  totalCount: Scalars['Int']['output'];
};

/** An edge in a connection. */
export type QueryEmployeeLocationsEdge = {
  /** A cursor for use in pagination. */
  cursor: Scalars['String']['output'];
  /** The item at the end of the edge. */
  node: EmployeeLocationItem;
};

/** A connection to a list of items. */
export type QueryExternalDocumentLineItemsInternalConnection = {
  /** A list of edges. */
  edges?: Maybe<Array<QueryExternalDocumentLineItemsInternalEdge>>;
  /** A flattened list of the nodes. */
  nodes?: Maybe<Array<ExternalDocumentLineItemInternal>>;
  /** Information to aid in pagination. */
  pageInfo: PageInfo;
  /** Identifies the total count of items in the connection. */
  totalCount: Scalars['Int']['output'];
};

/** An edge in a connection. */
export type QueryExternalDocumentLineItemsInternalEdge = {
  /** A cursor for use in pagination. */
  cursor: Scalars['String']['output'];
  /** The item at the end of the edge. */
  node: ExternalDocumentLineItemInternal;
};

/** A connection to a list of items. */
export type QueryExternalDocumentsInternalConnection = {
  /** A list of edges. */
  edges?: Maybe<Array<QueryExternalDocumentsInternalEdge>>;
  /** A flattened list of the nodes. */
  nodes?: Maybe<Array<ExternalDocumentInternal>>;
  /** Information to aid in pagination. */
  pageInfo: PageInfo;
  /** Identifies the total count of items in the connection. */
  totalCount: Scalars['Int']['output'];
};

/** An edge in a connection. */
export type QueryExternalDocumentsInternalEdge = {
  /** A cursor for use in pagination. */
  cursor: Scalars['String']['output'];
  /** The item at the end of the edge. */
  node: ExternalDocumentInternal;
};

/** A connection to a list of items. */
export type QueryItemTypesConnection = {
  /** A list of edges. */
  edges?: Maybe<Array<QueryItemTypesEdge>>;
  /** A flattened list of the nodes. */
  nodes?: Maybe<Array<ItemTypeListItem>>;
  /** Information to aid in pagination. */
  pageInfo: PageInfo;
  /** Identifies the total count of items in the connection. */
  totalCount: Scalars['Int']['output'];
};

/** An edge in a connection. */
export type QueryItemTypesEdge = {
  /** A cursor for use in pagination. */
  cursor: Scalars['String']['output'];
  /** The item at the end of the edge. */
  node: ItemTypeListItem;
};

/** A connection to a list of items. */
export type QueryItemsConnection = {
  /** A list of edges. */
  edges?: Maybe<Array<QueryItemsEdge>>;
  /** A flattened list of the nodes. */
  nodes?: Maybe<Array<ItemListItem>>;
  /** Information to aid in pagination. */
  pageInfo: PageInfo;
  /** Identifies the total count of items in the connection. */
  totalCount: Scalars['Int']['output'];
};

/** An edge in a connection. */
export type QueryItemsEdge = {
  /** A cursor for use in pagination. */
  cursor: Scalars['String']['output'];
  /** The item at the end of the edge. */
  node: ItemListItem;
};

/** A connection to a list of items. */
export type QueryLanguagesConnection = {
  /** A list of edges. */
  edges?: Maybe<Array<QueryLanguagesEdge>>;
  /** A flattened list of the nodes. */
  nodes?: Maybe<Array<LanguageItem>>;
  /** Information to aid in pagination. */
  pageInfo: PageInfo;
  /** Identifies the total count of items in the connection. */
  totalCount: Scalars['Int']['output'];
};

/** An edge in a connection. */
export type QueryLanguagesEdge = {
  /** A cursor for use in pagination. */
  cursor: Scalars['String']['output'];
  /** The item at the end of the edge. */
  node: LanguageItem;
};

/** A connection to a list of items. */
export type QueryLotSizesByProductionItemIdConnection = {
  /** A list of edges. */
  edges?: Maybe<Array<QueryLotSizesByProductionItemIdEdge>>;
  /** A flattened list of the nodes. */
  nodes?: Maybe<Array<LotSize>>;
  /** Information to aid in pagination. */
  pageInfo: PageInfo;
  /** Identifies the total count of items in the connection. */
  totalCount: Scalars['Int']['output'];
};

/** An edge in a connection. */
export type QueryLotSizesByProductionItemIdEdge = {
  /** A cursor for use in pagination. */
  cursor: Scalars['String']['output'];
  /** The item at the end of the edge. */
  node: LotSize;
};

/** A connection to a list of items. */
export type QueryManufacturersConnection = {
  /** A list of edges. */
  edges?: Maybe<Array<QueryManufacturersEdge>>;
  /** A flattened list of the nodes. */
  nodes?: Maybe<Array<ManufacturerListItem>>;
  /** Information to aid in pagination. */
  pageInfo: PageInfo;
  /** Identifies the total count of items in the connection. */
  totalCount: Scalars['Int']['output'];
};

/** An edge in a connection. */
export type QueryManufacturersEdge = {
  /** A cursor for use in pagination. */
  cursor: Scalars['String']['output'];
  /** The item at the end of the edge. */
  node: ManufacturerListItem;
};

/** A connection to a list of items. */
export type QueryMarketplaceExternalDocumentConnection = {
  /** A list of edges. */
  edges?: Maybe<Array<QueryMarketplaceExternalDocumentEdge>>;
  /** A flattened list of the nodes. */
  nodes?: Maybe<Array<MarketplaceExternalDocumentListItem>>;
  /** Information to aid in pagination. */
  pageInfo: PageInfo;
  /** Identifies the total count of items in the connection. */
  totalCount: Scalars['Int']['output'];
};

/** An edge in a connection. */
export type QueryMarketplaceExternalDocumentEdge = {
  /** A cursor for use in pagination. */
  cursor: Scalars['String']['output'];
  /** The item at the end of the edge. */
  node: MarketplaceExternalDocumentListItem;
};

/** A connection to a list of items. */
export type QueryMarketplaceInvoiceCorrectionPdfUploadConnection = {
  /** A list of edges. */
  edges?: Maybe<Array<QueryMarketplaceInvoiceCorrectionPdfUploadEdge>>;
  /** A flattened list of the nodes. */
  nodes?: Maybe<Array<MarketplaceInvoiceCorrectionPdfUploadListItem>>;
  /** Information to aid in pagination. */
  pageInfo: PageInfo;
  /** Identifies the total count of items in the connection. */
  totalCount: Scalars['Int']['output'];
};

/** An edge in a connection. */
export type QueryMarketplaceInvoiceCorrectionPdfUploadEdge = {
  /** A cursor for use in pagination. */
  cursor: Scalars['String']['output'];
  /** The item at the end of the edge. */
  node: MarketplaceInvoiceCorrectionPdfUploadListItem;
};

/** A connection to a list of items. */
export type QueryMarketplaceInvoiceCorrectionUploadConnection = {
  /** A list of edges. */
  edges?: Maybe<Array<QueryMarketplaceInvoiceCorrectionUploadEdge>>;
  /** A flattened list of the nodes. */
  nodes?: Maybe<Array<MarketplaceInvoiceCorrectionUploadListItem>>;
  /** Information to aid in pagination. */
  pageInfo: PageInfo;
  /** Identifies the total count of items in the connection. */
  totalCount: Scalars['Int']['output'];
};

/** An edge in a connection. */
export type QueryMarketplaceInvoiceCorrectionUploadEdge = {
  /** A cursor for use in pagination. */
  cursor: Scalars['String']['output'];
  /** The item at the end of the edge. */
  node: MarketplaceInvoiceCorrectionUploadListItem;
};

/** A connection to a list of items. */
export type QueryMarketplaceInvoiceCorrectionUploadLineItemConnection = {
  /** A list of edges. */
  edges?: Maybe<Array<QueryMarketplaceInvoiceCorrectionUploadLineItemEdge>>;
  /** A flattened list of the nodes. */
  nodes?: Maybe<Array<MarketplaceInvoiceCorrectionUploadLineItemListItem>>;
  /** Information to aid in pagination. */
  pageInfo: PageInfo;
  /** Identifies the total count of items in the connection. */
  totalCount: Scalars['Int']['output'];
};

/** An edge in a connection. */
export type QueryMarketplaceInvoiceCorrectionUploadLineItemEdge = {
  /** A cursor for use in pagination. */
  cursor: Scalars['String']['output'];
  /** The item at the end of the edge. */
  node: MarketplaceInvoiceCorrectionUploadLineItemListItem;
};

/** A connection to a list of items. */
export type QueryMarketplaceInvoicePdfUploadConnection = {
  /** A list of edges. */
  edges?: Maybe<Array<QueryMarketplaceInvoicePdfUploadEdge>>;
  /** A flattened list of the nodes. */
  nodes?: Maybe<Array<MarketplaceInvoicePdfUploadListItem>>;
  /** Information to aid in pagination. */
  pageInfo: PageInfo;
  /** Identifies the total count of items in the connection. */
  totalCount: Scalars['Int']['output'];
};

/** An edge in a connection. */
export type QueryMarketplaceInvoicePdfUploadEdge = {
  /** A cursor for use in pagination. */
  cursor: Scalars['String']['output'];
  /** The item at the end of the edge. */
  node: MarketplaceInvoicePdfUploadListItem;
};

/** A connection to a list of items. */
export type QueryMarketplaceNotificationConnection = {
  /** A list of edges. */
  edges?: Maybe<Array<QueryMarketplaceNotificationEdge>>;
  /** A flattened list of the nodes. */
  nodes?: Maybe<Array<MarketplaceNotificationListItem>>;
  /** Information to aid in pagination. */
  pageInfo: PageInfo;
  /** Identifies the total count of items in the connection. */
  totalCount: Scalars['Int']['output'];
};

/** A connection to a list of items. */
export type QueryMarketplaceNotificationDetailConnection = {
  /** A list of edges. */
  edges?: Maybe<Array<QueryMarketplaceNotificationDetailEdge>>;
  /** A flattened list of the nodes. */
  nodes?: Maybe<Array<MarketplaceNotificationDetailListItem>>;
  /** Information to aid in pagination. */
  pageInfo: PageInfo;
  /** Identifies the total count of items in the connection. */
  totalCount: Scalars['Int']['output'];
};

/** An edge in a connection. */
export type QueryMarketplaceNotificationDetailEdge = {
  /** A cursor for use in pagination. */
  cursor: Scalars['String']['output'];
  /** The item at the end of the edge. */
  node: MarketplaceNotificationDetailListItem;
};

/** An edge in a connection. */
export type QueryMarketplaceNotificationEdge = {
  /** A cursor for use in pagination. */
  cursor: Scalars['String']['output'];
  /** The item at the end of the edge. */
  node: MarketplaceNotificationListItem;
};

/** A connection to a list of items. */
export type QueryMarketplaceOfferConnection = {
  /** A list of edges. */
  edges?: Maybe<Array<QueryMarketplaceOfferEdge>>;
  /** A flattened list of the nodes. */
  nodes?: Maybe<Array<MarketplaceOfferListItem>>;
  /** Information to aid in pagination. */
  pageInfo: PageInfo;
  /** Identifies the total count of items in the connection. */
  totalCount: Scalars['Int']['output'];
};

/** An edge in a connection. */
export type QueryMarketplaceOfferEdge = {
  /** A cursor for use in pagination. */
  cursor: Scalars['String']['output'];
  /** The item at the end of the edge. */
  node: MarketplaceOfferListItem;
};

/** A connection to a list of items. */
export type QueryMarketplaceOfferFailureConnection = {
  /** A list of edges. */
  edges?: Maybe<Array<QueryMarketplaceOfferFailureEdge>>;
  /** A flattened list of the nodes. */
  nodes?: Maybe<Array<MarketplaceOfferFailureListItem>>;
  /** Information to aid in pagination. */
  pageInfo: PageInfo;
  /** Identifies the total count of items in the connection. */
  totalCount: Scalars['Int']['output'];
};

/** An edge in a connection. */
export type QueryMarketplaceOfferFailureEdge = {
  /** A cursor for use in pagination. */
  cursor: Scalars['String']['output'];
  /** The item at the end of the edge. */
  node: MarketplaceOfferFailureListItem;
};

/** A connection to a list of items. */
export type QueryMarketplaceOrderCancellationRequestUploadConnection = {
  /** A list of edges. */
  edges?: Maybe<Array<QueryMarketplaceOrderCancellationRequestUploadEdge>>;
  /** A flattened list of the nodes. */
  nodes?: Maybe<Array<MarketplaceOrderCancellationRequestUploadListItem>>;
  /** Information to aid in pagination. */
  pageInfo: PageInfo;
  /** Identifies the total count of items in the connection. */
  totalCount: Scalars['Int']['output'];
};

/** An edge in a connection. */
export type QueryMarketplaceOrderCancellationRequestUploadEdge = {
  /** A cursor for use in pagination. */
  cursor: Scalars['String']['output'];
  /** The item at the end of the edge. */
  node: MarketplaceOrderCancellationRequestUploadListItem;
};

/** A connection to a list of items. */
export type QueryMarketplaceOrderCancellationUploadConnection = {
  /** A list of edges. */
  edges?: Maybe<Array<QueryMarketplaceOrderCancellationUploadEdge>>;
  /** A flattened list of the nodes. */
  nodes?: Maybe<Array<MarketplaceOrderCancellationUploadListItem>>;
  /** Information to aid in pagination. */
  pageInfo: PageInfo;
  /** Identifies the total count of items in the connection. */
  totalCount: Scalars['Int']['output'];
};

/** An edge in a connection. */
export type QueryMarketplaceOrderCancellationUploadEdge = {
  /** A cursor for use in pagination. */
  cursor: Scalars['String']['output'];
  /** The item at the end of the edge. */
  node: MarketplaceOrderCancellationUploadListItem;
};

/** A connection to a list of items. */
export type QueryMarketplacePaymentUploadConnection = {
  /** A list of edges. */
  edges?: Maybe<Array<QueryMarketplacePaymentUploadEdge>>;
  /** A flattened list of the nodes. */
  nodes?: Maybe<Array<MarketplacePaymentUploadListItem>>;
  /** Information to aid in pagination. */
  pageInfo: PageInfo;
  /** Identifies the total count of items in the connection. */
  totalCount: Scalars['Int']['output'];
};

/** An edge in a connection. */
export type QueryMarketplacePaymentUploadEdge = {
  /** A cursor for use in pagination. */
  cursor: Scalars['String']['output'];
  /** The item at the end of the edge. */
  node: MarketplacePaymentUploadListItem;
};

/** A connection to a list of items. */
export type QueryMarketplaceReturnUploadConnection = {
  /** A list of edges. */
  edges?: Maybe<Array<QueryMarketplaceReturnUploadEdge>>;
  /** A flattened list of the nodes. */
  nodes?: Maybe<Array<MarketplaceReturnUploadListItem>>;
  /** Information to aid in pagination. */
  pageInfo: PageInfo;
  /** Identifies the total count of items in the connection. */
  totalCount: Scalars['Int']['output'];
};

/** An edge in a connection. */
export type QueryMarketplaceReturnUploadEdge = {
  /** A cursor for use in pagination. */
  cursor: Scalars['String']['output'];
  /** The item at the end of the edge. */
  node: MarketplaceReturnUploadListItem;
};

/** A connection to a list of items. */
export type QueryMarketplaceReturnUploadLineItemConnection = {
  /** A list of edges. */
  edges?: Maybe<Array<QueryMarketplaceReturnUploadLineItemEdge>>;
  /** A flattened list of the nodes. */
  nodes?: Maybe<Array<MarketplaceReturnUploadLineItemListItem>>;
  /** Information to aid in pagination. */
  pageInfo: PageInfo;
  /** Identifies the total count of items in the connection. */
  totalCount: Scalars['Int']['output'];
};

/** An edge in a connection. */
export type QueryMarketplaceReturnUploadLineItemEdge = {
  /** A cursor for use in pagination. */
  cursor: Scalars['String']['output'];
  /** The item at the end of the edge. */
  node: MarketplaceReturnUploadLineItemListItem;
};

/** A connection to a list of items. */
export type QueryMarketplaceSellerConnection = {
  /** A list of edges. */
  edges?: Maybe<Array<QueryMarketplaceSellerEdge>>;
  /** A flattened list of the nodes. */
  nodes?: Maybe<Array<MarketplaceSellerListItem>>;
  /** Information to aid in pagination. */
  pageInfo: PageInfo;
  /** Identifies the total count of items in the connection. */
  totalCount: Scalars['Int']['output'];
};

/** An edge in a connection. */
export type QueryMarketplaceSellerEdge = {
  /** A cursor for use in pagination. */
  cursor: Scalars['String']['output'];
  /** The item at the end of the edge. */
  node: MarketplaceSellerListItem;
};

/** A connection to a list of items. */
export type QueryMarketplaceShippingInformationUploadConnection = {
  /** A list of edges. */
  edges?: Maybe<Array<QueryMarketplaceShippingInformationUploadEdge>>;
  /** A flattened list of the nodes. */
  nodes?: Maybe<Array<MarketplaceShippingInformationUploadListItem>>;
  /** Information to aid in pagination. */
  pageInfo: PageInfo;
  /** Identifies the total count of items in the connection. */
  totalCount: Scalars['Int']['output'];
};

/** An edge in a connection. */
export type QueryMarketplaceShippingInformationUploadEdge = {
  /** A cursor for use in pagination. */
  cursor: Scalars['String']['output'];
  /** The item at the end of the edge. */
  node: MarketplaceShippingInformationUploadListItem;
};

/** A connection to a list of items. */
export type QueryPaymentMethodsConnection = {
  /** A list of edges. */
  edges?: Maybe<Array<QueryPaymentMethodsEdge>>;
  /** A flattened list of the nodes. */
  nodes?: Maybe<Array<PaymentMethod>>;
  /** Information to aid in pagination. */
  pageInfo: PageInfo;
  /** Identifies the total count of items in the connection. */
  totalCount: Scalars['Int']['output'];
};

/** An edge in a connection. */
export type QueryPaymentMethodsEdge = {
  /** A cursor for use in pagination. */
  cursor: Scalars['String']['output'];
  /** The item at the end of the edge. */
  node: PaymentMethod;
};

/** A connection to a list of items. */
export type QueryPicklistsConnection = {
  /** A list of edges. */
  edges?: Maybe<Array<QueryPicklistsEdge>>;
  /** A flattened list of the nodes. */
  nodes?: Maybe<Array<PickList>>;
  /** Information to aid in pagination. */
  pageInfo: PageInfo;
  /** Identifies the total count of items in the connection. */
  totalCount: Scalars['Int']['output'];
};

/** An edge in a connection. */
export type QueryPicklistsEdge = {
  /** A cursor for use in pagination. */
  cursor: Scalars['String']['output'];
  /** The item at the end of the edge. */
  node: PickList;
};

/** A connection to a list of items. */
export type QueryProductGroupsConnection = {
  /** A list of edges. */
  edges?: Maybe<Array<QueryProductGroupsEdge>>;
  /** A flattened list of the nodes. */
  nodes?: Maybe<Array<ProductGroupsListItem>>;
  /** Information to aid in pagination. */
  pageInfo: PageInfo;
  /** Identifies the total count of items in the connection. */
  totalCount: Scalars['Int']['output'];
};

/** An edge in a connection. */
export type QueryProductGroupsEdge = {
  /** A cursor for use in pagination. */
  cursor: Scalars['String']['output'];
  /** The item at the end of the edge. */
  node: ProductGroupsListItem;
};

/** A connection to a list of items. */
export type QueryProductionItemsConnection = {
  /** A list of edges. */
  edges?: Maybe<Array<QueryProductionItemsEdge>>;
  /** A flattened list of the nodes. */
  nodes?: Maybe<Array<ProductionItem>>;
  /** Information to aid in pagination. */
  pageInfo: PageInfo;
  /** Identifies the total count of items in the connection. */
  totalCount: Scalars['Int']['output'];
};

/** An edge in a connection. */
export type QueryProductionItemsEdge = {
  /** A cursor for use in pagination. */
  cursor: Scalars['String']['output'];
  /** The item at the end of the edge. */
  node: ProductionItem;
};

/** A connection to a list of items. */
export type QueryProductionOrdersConnection = {
  /** A list of edges. */
  edges?: Maybe<Array<QueryProductionOrdersEdge>>;
  /** A flattened list of the nodes. */
  nodes?: Maybe<Array<ProductionOrder>>;
  /** Information to aid in pagination. */
  pageInfo: PageInfo;
  /** Identifies the total count of items in the connection. */
  totalCount: Scalars['Int']['output'];
};

/** An edge in a connection. */
export type QueryProductionOrdersEdge = {
  /** A cursor for use in pagination. */
  cursor: Scalars['String']['output'];
  /** The item at the end of the edge. */
  node: ProductionOrder;
};

/** A connection to a list of items. */
export type QueryResourceCategoriesConnection = {
  /** A list of edges. */
  edges?: Maybe<Array<QueryResourceCategoriesEdge>>;
  /** A flattened list of the nodes. */
  nodes?: Maybe<Array<ResourceCategory>>;
  /** Information to aid in pagination. */
  pageInfo: PageInfo;
  /** Identifies the total count of items in the connection. */
  totalCount: Scalars['Int']['output'];
};

/** An edge in a connection. */
export type QueryResourceCategoriesEdge = {
  /** A cursor for use in pagination. */
  cursor: Scalars['String']['output'];
  /** The item at the end of the edge. */
  node: ResourceCategory;
};

/** A connection to a list of items. */
export type QuerySalesChannelsConnection = {
  /** A list of edges. */
  edges?: Maybe<Array<QuerySalesChannelsEdge>>;
  /** A flattened list of the nodes. */
  nodes?: Maybe<Array<SalesChannel>>;
  /** Information to aid in pagination. */
  pageInfo: PageInfo;
  /** Identifies the total count of items in the connection. */
  totalCount: Scalars['Int']['output'];
};

/** An edge in a connection. */
export type QuerySalesChannelsEdge = {
  /** A cursor for use in pagination. */
  cursor: Scalars['String']['output'];
  /** The item at the end of the edge. */
  node: SalesChannel;
};

/** A connection to a list of items. */
export type QuerySalesInvoiceCancellationReasonsConnection = {
  /** A list of edges. */
  edges?: Maybe<Array<QuerySalesInvoiceCancellationReasonsEdge>>;
  /** A flattened list of the nodes. */
  nodes?: Maybe<Array<SalesInvoiceCancellationReason>>;
  /** Information to aid in pagination. */
  pageInfo: PageInfo;
  /** Identifies the total count of items in the connection. */
  totalCount: Scalars['Int']['output'];
};

/** An edge in a connection. */
export type QuerySalesInvoiceCancellationReasonsEdge = {
  /** A cursor for use in pagination. */
  cursor: Scalars['String']['output'];
  /** The item at the end of the edge. */
  node: SalesInvoiceCancellationReason;
};

/** A connection to a list of items. */
export type QuerySalesInvoiceCancellationsInternalConnection = {
  /** A list of edges. */
  edges?: Maybe<Array<QuerySalesInvoiceCancellationsInternalEdge>>;
  /** A flattened list of the nodes. */
  nodes?: Maybe<Array<SalesInvoiceCancellationInternal>>;
  /** Information to aid in pagination. */
  pageInfo: PageInfo;
  /** Identifies the total count of items in the connection. */
  totalCount: Scalars['Int']['output'];
};

/** An edge in a connection. */
export type QuerySalesInvoiceCancellationsInternalEdge = {
  /** A cursor for use in pagination. */
  cursor: Scalars['String']['output'];
  /** The item at the end of the edge. */
  node: SalesInvoiceCancellationInternal;
};

/** A connection to a list of items. */
export type QuerySalesInvoiceCorrectionLineItemsInternalConnection = {
  /** A list of edges. */
  edges?: Maybe<Array<QuerySalesInvoiceCorrectionLineItemsInternalEdge>>;
  /** A flattened list of the nodes. */
  nodes?: Maybe<Array<SalesInvoiceCorrectionLineItemInternal>>;
  /** Information to aid in pagination. */
  pageInfo: PageInfo;
  /** Identifies the total count of items in the connection. */
  totalCount: Scalars['Int']['output'];
};

/** An edge in a connection. */
export type QuerySalesInvoiceCorrectionLineItemsInternalEdge = {
  /** A cursor for use in pagination. */
  cursor: Scalars['String']['output'];
  /** The item at the end of the edge. */
  node: SalesInvoiceCorrectionLineItemInternal;
};

/** A connection to a list of items. */
export type QuerySalesInvoiceCorrectionsConnection = {
  /** A list of edges. */
  edges?: Maybe<Array<QuerySalesInvoiceCorrectionsEdge>>;
  /** A flattened list of the nodes. */
  nodes?: Maybe<Array<SalesInvoiceCorrectionListItem>>;
  /** Information to aid in pagination. */
  pageInfo: PageInfo;
  /** Identifies the total count of items in the connection. */
  totalCount: Scalars['Int']['output'];
};

/** An edge in a connection. */
export type QuerySalesInvoiceCorrectionsEdge = {
  /** A cursor for use in pagination. */
  cursor: Scalars['String']['output'];
  /** The item at the end of the edge. */
  node: SalesInvoiceCorrectionListItem;
};

/** A connection to a list of items. */
export type QuerySalesInvoiceCorrectionsInternalConnection = {
  /** A list of edges. */
  edges?: Maybe<Array<QuerySalesInvoiceCorrectionsInternalEdge>>;
  /** A flattened list of the nodes. */
  nodes?: Maybe<Array<SalesInvoiceCorrectionInternal>>;
  /** Information to aid in pagination. */
  pageInfo: PageInfo;
  /** Identifies the total count of items in the connection. */
  totalCount: Scalars['Int']['output'];
};

/** An edge in a connection. */
export type QuerySalesInvoiceCorrectionsInternalEdge = {
  /** A cursor for use in pagination. */
  cursor: Scalars['String']['output'];
  /** The item at the end of the edge. */
  node: SalesInvoiceCorrectionInternal;
};

/** A connection to a list of items. */
export type QuerySalesInvoiceLineItemsInternalConnection = {
  /** A list of edges. */
  edges?: Maybe<Array<QuerySalesInvoiceLineItemsInternalEdge>>;
  /** A flattened list of the nodes. */
  nodes?: Maybe<Array<SalesInvoiceLineItemInternal>>;
  /** Information to aid in pagination. */
  pageInfo: PageInfo;
  /** Identifies the total count of items in the connection. */
  totalCount: Scalars['Int']['output'];
};

/** An edge in a connection. */
export type QuerySalesInvoiceLineItemsInternalEdge = {
  /** A cursor for use in pagination. */
  cursor: Scalars['String']['output'];
  /** The item at the end of the edge. */
  node: SalesInvoiceLineItemInternal;
};

/** A connection to a list of items. */
export type QuerySalesInvoicesConnection = {
  /** A list of edges. */
  edges?: Maybe<Array<QuerySalesInvoicesEdge>>;
  /** A flattened list of the nodes. */
  nodes?: Maybe<Array<SalesInvoiceListItem>>;
  /** Information to aid in pagination. */
  pageInfo: PageInfo;
  /** Identifies the total count of items in the connection. */
  totalCount: Scalars['Int']['output'];
};

/** An edge in a connection. */
export type QuerySalesInvoicesEdge = {
  /** A cursor for use in pagination. */
  cursor: Scalars['String']['output'];
  /** The item at the end of the edge. */
  node: SalesInvoiceListItem;
};

/** A connection to a list of items. */
export type QuerySalesInvoicesInternalConnection = {
  /** A list of edges. */
  edges?: Maybe<Array<QuerySalesInvoicesInternalEdge>>;
  /** A flattened list of the nodes. */
  nodes?: Maybe<Array<SalesInvoiceInternal>>;
  /** Information to aid in pagination. */
  pageInfo: PageInfo;
  /** Identifies the total count of items in the connection. */
  totalCount: Scalars['Int']['output'];
};

/** An edge in a connection. */
export type QuerySalesInvoicesInternalEdge = {
  /** A cursor for use in pagination. */
  cursor: Scalars['String']['output'];
  /** The item at the end of the edge. */
  node: SalesInvoiceInternal;
};

/** A connection to a list of items. */
export type QuerySalesOrdersConnection = {
  /** A list of edges. */
  edges?: Maybe<Array<QuerySalesOrdersEdge>>;
  /** A flattened list of the nodes. */
  nodes?: Maybe<Array<SalesOrderListItem>>;
  /** Information to aid in pagination. */
  pageInfo: PageInfo;
  /** Identifies the total count of items in the connection. */
  totalCount: Scalars['Int']['output'];
};

/** An edge in a connection. */
export type QuerySalesOrdersEdge = {
  /** A cursor for use in pagination. */
  cursor: Scalars['String']['output'];
  /** The item at the end of the edge. */
  node: SalesOrderListItem;
};

/** A connection to a list of items. */
export type QuerySalesQuotationsConnection = {
  /** A list of edges. */
  edges?: Maybe<Array<QuerySalesQuotationsEdge>>;
  /** A flattened list of the nodes. */
  nodes?: Maybe<Array<SalesQuotationListItem>>;
  /** Information to aid in pagination. */
  pageInfo: PageInfo;
  /** Identifies the total count of items in the connection. */
  totalCount: Scalars['Int']['output'];
};

/** An edge in a connection. */
export type QuerySalesQuotationsEdge = {
  /** A cursor for use in pagination. */
  cursor: Scalars['String']['output'];
  /** The item at the end of the edge. */
  node: SalesQuotationListItem;
};

/** A connection to a list of items. */
export type QuerySerialNumbersConnection = {
  /** A list of edges. */
  edges?: Maybe<Array<QuerySerialNumbersEdge>>;
  /** A flattened list of the nodes. */
  nodes?: Maybe<Array<SerialNumberListItem>>;
  /** Information to aid in pagination. */
  pageInfo: PageInfo;
  /** Identifies the total count of items in the connection. */
  totalCount: Scalars['Int']['output'];
};

/** An edge in a connection. */
export type QuerySerialNumbersEdge = {
  /** A cursor for use in pagination. */
  cursor: Scalars['String']['output'];
  /** The item at the end of the edge. */
  node: SerialNumberListItem;
};

/** A connection to a list of items. */
export type QueryShippingBoxTypesConnection = {
  /** A list of edges. */
  edges?: Maybe<Array<QueryShippingBoxTypesEdge>>;
  /** A flattened list of the nodes. */
  nodes?: Maybe<Array<ShippingBoxType>>;
  /** Information to aid in pagination. */
  pageInfo: PageInfo;
  /** Identifies the total count of items in the connection. */
  totalCount: Scalars['Int']['output'];
};

/** An edge in a connection. */
export type QueryShippingBoxTypesEdge = {
  /** A cursor for use in pagination. */
  cursor: Scalars['String']['output'];
  /** The item at the end of the edge. */
  node: ShippingBoxType;
};

/** A connection to a list of items. */
export type QueryShippingBoxesConnection = {
  /** A list of edges. */
  edges?: Maybe<Array<QueryShippingBoxesEdge>>;
  /** A flattened list of the nodes. */
  nodes?: Maybe<Array<ShippingBoxListItem>>;
  /** Information to aid in pagination. */
  pageInfo: PageInfo;
  /** Identifies the total count of items in the connection. */
  totalCount: Scalars['Int']['output'];
};

/** An edge in a connection. */
export type QueryShippingBoxesEdge = {
  /** A cursor for use in pagination. */
  cursor: Scalars['String']['output'];
  /** The item at the end of the edge. */
  node: ShippingBoxListItem;
};

/** A connection to a list of items. */
export type QueryShippingClassesConnection = {
  /** A list of edges. */
  edges?: Maybe<Array<QueryShippingClassesEdge>>;
  /** A flattened list of the nodes. */
  nodes?: Maybe<Array<ShippingClassListItem>>;
  /** Information to aid in pagination. */
  pageInfo: PageInfo;
  /** Identifies the total count of items in the connection. */
  totalCount: Scalars['Int']['output'];
};

/** An edge in a connection. */
export type QueryShippingClassesEdge = {
  /** A cursor for use in pagination. */
  cursor: Scalars['String']['output'];
  /** The item at the end of the edge. */
  node: ShippingClassListItem;
};

/** A connection to a list of items. */
export type QueryShippingMethodsConnection = {
  /** A list of edges. */
  edges?: Maybe<Array<QueryShippingMethodsEdge>>;
  /** A flattened list of the nodes. */
  nodes?: Maybe<Array<ShippingMethodLookupItem>>;
  /** Information to aid in pagination. */
  pageInfo: PageInfo;
  /** Identifies the total count of items in the connection. */
  totalCount: Scalars['Int']['output'];
};

/** An edge in a connection. */
export type QueryShippingMethodsEdge = {
  /** A cursor for use in pagination. */
  cursor: Scalars['String']['output'];
  /** The item at the end of the edge. */
  node: ShippingMethodLookupItem;
};

/** Provides paged access to stock entries filtered by warehouse, bin location, or article. */
export type QueryStock = {
  /** Article stored in the stock entry. */
  articleId: Scalars['ID']['output'];
  /** Available quantity (fAnzahlAktuell). */
  availableQuantity: Scalars['Decimal']['output'];
  /** Batch/charge number, empty when not tracked. */
  batchNumber: Scalars['String']['output'];
  /** Best-before date (MHD) if tracked. */
  bestBeforeDate?: Maybe<Scalars['DateTime']['output']>;
  /** Bin location containing the stock entry. */
  binLocationId: Scalars['ID']['output'];
  /** Quantity reserved for pick positions (fAnzahlReserviertPickpos). */
  reservedQuantity: Scalars['Decimal']['output'];
  /** Serial number associated with the stock entry. */
  serialNumber: Scalars['String']['output'];
  /** Unique identifier of the stock entry. */
  stockEntryId: Scalars['ID']['output'];
  /** Warehouse that owns the stock entry. */
  warehouseId: Scalars['ID']['output'];
};

/** A connection to a list of items. */
export type QueryStockConnection = {
  /** A list of edges. */
  edges?: Maybe<Array<QueryStockEdge>>;
  /** A flattened list of the nodes. */
  nodes?: Maybe<Array<QueryStock>>;
  /** Information to aid in pagination. */
  pageInfo: PageInfo;
  /** Identifies the total count of items in the connection. */
  totalCount: Scalars['Int']['output'];
};

/** An edge in a connection. */
export type QueryStockEdge = {
  /** A cursor for use in pagination. */
  cursor: Scalars['String']['output'];
  /** The item at the end of the edge. */
  node: QueryStock;
};

/** Provides paged access to stock entries filtered by warehouse, bin location, or article. */
export type QueryStockFilterInput = {
  and?: InputMaybe<Array<QueryStockFilterInput>>;
  /** Article stored in the stock entry. */
  articleId?: InputMaybe<ComparableArtikelKeyOperationFilterInput>;
  /** Available quantity (fAnzahlAktuell). */
  availableQuantity?: InputMaybe<ComparableDecimalOperationFilterInput>;
  /** Batch/charge number, empty when not tracked. */
  batchNumber?: InputMaybe<StringOperationFilterInput>;
  /** Best-before date (MHD) if tracked. */
  bestBeforeDate?: InputMaybe<ComparableNullableOfDateTimeOffsetOperationFilterInput>;
  /** Bin location containing the stock entry. */
  binLocationId?: InputMaybe<ComparableWarenLagerPlatzKeyOperationFilterInput>;
  or?: InputMaybe<Array<QueryStockFilterInput>>;
  /** Quantity reserved for pick positions (fAnzahlReserviertPickpos). */
  reservedQuantity?: InputMaybe<ComparableDecimalOperationFilterInput>;
  /** Serial number associated with the stock entry. */
  serialNumber?: InputMaybe<StringOperationFilterInput>;
  /** Unique identifier of the stock entry. */
  stockEntryId?: InputMaybe<ComparableWarenLagerEingangKeyOperationFilterInput>;
  /** Warehouse that owns the stock entry. */
  warehouseId?: InputMaybe<ComparableWarenlagerKeyOperationFilterInput>;
};

/** Single Row of the serial number query */
export type QueryStockItem = {
  /** Comment1 */
  comment1: Scalars['String']['output'];
  /** Comment2 */
  comment2: Scalars['String']['output'];
  /** Id of the item. */
  itemId: Scalars['ID']['output'];
  /** Total quantity of this item at this storage location. */
  quantityTotal: Scalars['Decimal']['output'];
  /** Id of the storage location if the warehouse type is JTL-WMS. */
  storageLocationId: Scalars['ID']['output'];
};

/** A connection to a list of items. */
export type QueryStockItemConnection = {
  /** A list of edges. */
  edges?: Maybe<Array<QueryStockItemEdge>>;
  /** A flattened list of the nodes. */
  nodes?: Maybe<Array<QueryStockItem>>;
  /** Information to aid in pagination. */
  pageInfo: PageInfo;
  /** Identifies the total count of items in the connection. */
  totalCount: Scalars['Int']['output'];
};

/** An edge in a connection. */
export type QueryStockItemEdge = {
  /** A cursor for use in pagination. */
  cursor: Scalars['String']['output'];
  /** The item at the end of the edge. */
  node: QueryStockItem;
};

/** Single Row of the serial number query */
export type QueryStockItemFilterInput = {
  and?: InputMaybe<Array<QueryStockItemFilterInput>>;
  /** Id of the item. */
  itemId?: InputMaybe<ComparableArtikelKeyOperationFilterInput>;
  or?: InputMaybe<Array<QueryStockItemFilterInput>>;
  /** Id of the storage location if the warehouse type is JTL-WMS. */
  storageLocationId?: InputMaybe<ComparableWarenLagerPlatzKeyOperationFilterInput>;
};

/** Single Row of the serial number query */
export type QueryStockItemSortInput = {
  /** Comment1 */
  comment1?: InputMaybe<SortEnumType>;
  /** Comment2 */
  comment2?: InputMaybe<SortEnumType>;
  /** Id of the item. */
  itemId?: InputMaybe<ArtikelKeySortInput>;
  /** Total quantity of this item at this storage location. */
  quantityTotal?: InputMaybe<SortEnumType>;
  /** Id of the storage location if the warehouse type is JTL-WMS. */
  storageLocationId?: InputMaybe<WarenLagerPlatzKeySortInput>;
};

/** A connection to a list of items. */
export type QueryStockMovementHistoryConnection = {
  /** A list of edges. */
  edges?: Maybe<Array<QueryStockMovementHistoryEdge>>;
  /** A flattened list of the nodes. */
  nodes?: Maybe<Array<StockMovementHistoryItem>>;
  /** Information to aid in pagination. */
  pageInfo: PageInfo;
  /** Identifies the total count of items in the connection. */
  totalCount: Scalars['Int']['output'];
};

/** An edge in a connection. */
export type QueryStockMovementHistoryEdge = {
  /** A cursor for use in pagination. */
  cursor: Scalars['String']['output'];
  /** The item at the end of the edge. */
  node: StockMovementHistoryItem;
};

/** A connection to a list of items. */
export type QueryStockReservationsConnection = {
  /** A list of edges. */
  edges?: Maybe<Array<QueryStockReservationsEdge>>;
  /** A flattened list of the nodes. */
  nodes?: Maybe<Array<StockReservationListItem>>;
  /** Information to aid in pagination. */
  pageInfo: PageInfo;
  /** Identifies the total count of items in the connection. */
  totalCount: Scalars['Int']['output'];
};

/** An edge in a connection. */
export type QueryStockReservationsEdge = {
  /** A cursor for use in pagination. */
  cursor: Scalars['String']['output'];
  /** The item at the end of the edge. */
  node: StockReservationListItem;
};

/** Provides paged access to stock entries filtered by warehouse, bin location, or article. */
export type QueryStockSortInput = {
  /** Article stored in the stock entry. */
  articleId?: InputMaybe<ArtikelKeySortInput>;
  /** Available quantity (fAnzahlAktuell). */
  availableQuantity?: InputMaybe<SortEnumType>;
  /** Batch/charge number, empty when not tracked. */
  batchNumber?: InputMaybe<SortEnumType>;
  /** Best-before date (MHD) if tracked. */
  bestBeforeDate?: InputMaybe<SortEnumType>;
  /** Bin location containing the stock entry. */
  binLocationId?: InputMaybe<WarenLagerPlatzKeySortInput>;
  /** Quantity reserved for pick positions (fAnzahlReserviertPickpos). */
  reservedQuantity?: InputMaybe<SortEnumType>;
  /** Serial number associated with the stock entry. */
  serialNumber?: InputMaybe<SortEnumType>;
  /** Unique identifier of the stock entry. */
  stockEntryId?: InputMaybe<WarenLagerEingangKeySortInput>;
  /** Warehouse that owns the stock entry. */
  warehouseId?: InputMaybe<WarenlagerKeySortInput>;
};

/** A connection to a list of items. */
export type QueryStorageLocationsConnection = {
  /** A list of edges. */
  edges?: Maybe<Array<QueryStorageLocationsEdge>>;
  /** A flattened list of the nodes. */
  nodes?: Maybe<Array<StorageLocationListItem>>;
  /** Information to aid in pagination. */
  pageInfo: PageInfo;
  /** Identifies the total count of items in the connection. */
  totalCount: Scalars['Int']['output'];
};

/** An edge in a connection. */
export type QueryStorageLocationsEdge = {
  /** A cursor for use in pagination. */
  cursor: Scalars['String']['output'];
  /** The item at the end of the edge. */
  node: StorageLocationListItem;
};

/** A connection to a list of items. */
export type QuerySuppliersConnection = {
  /** A list of edges. */
  edges?: Maybe<Array<QuerySuppliersEdge>>;
  /** A flattened list of the nodes. */
  nodes?: Maybe<Array<Supplier>>;
  /** Information to aid in pagination. */
  pageInfo: PageInfo;
  /** Identifies the total count of items in the connection. */
  totalCount: Scalars['Int']['output'];
};

/** An edge in a connection. */
export type QuerySuppliersEdge = {
  /** A cursor for use in pagination. */
  cursor: Scalars['String']['output'];
  /** The item at the end of the edge. */
  node: Supplier;
};

/** A connection to a list of items. */
export type QueryTaxClassesConnection = {
  /** A list of edges. */
  edges?: Maybe<Array<QueryTaxClassesEdge>>;
  /** A flattened list of the nodes. */
  nodes?: Maybe<Array<TaxClass>>;
  /** Information to aid in pagination. */
  pageInfo: PageInfo;
  /** Identifies the total count of items in the connection. */
  totalCount: Scalars['Int']['output'];
};

/** An edge in a connection. */
export type QueryTaxClassesEdge = {
  /** A cursor for use in pagination. */
  cursor: Scalars['String']['output'];
  /** The item at the end of the edge. */
  node: TaxClass;
};

/** A connection to a list of items. */
export type QueryTaxCodesConnection = {
  /** A list of edges. */
  edges?: Maybe<Array<QueryTaxCodesEdge>>;
  /** A flattened list of the nodes. */
  nodes?: Maybe<Array<TaxCode>>;
  /** Information to aid in pagination. */
  pageInfo: PageInfo;
  /** Identifies the total count of items in the connection. */
  totalCount: Scalars['Int']['output'];
};

/** An edge in a connection. */
export type QueryTaxCodesEdge = {
  /** A cursor for use in pagination. */
  cursor: Scalars['String']['output'];
  /** The item at the end of the edge. */
  node: TaxCode;
};

/** A connection to a list of items. */
export type QueryTaxZonesConnection = {
  /** A list of edges. */
  edges?: Maybe<Array<QueryTaxZonesEdge>>;
  /** A flattened list of the nodes. */
  nodes?: Maybe<Array<TaxZone>>;
  /** Information to aid in pagination. */
  pageInfo: PageInfo;
  /** Identifies the total count of items in the connection. */
  totalCount: Scalars['Int']['output'];
};

/** An edge in a connection. */
export type QueryTaxZonesEdge = {
  /** A cursor for use in pagination. */
  cursor: Scalars['String']['output'];
  /** The item at the end of the edge. */
  node: TaxZone;
};

/** A connection to a list of items. */
export type QueryWarehouseZonesConnection = {
  /** A list of edges. */
  edges?: Maybe<Array<QueryWarehouseZonesEdge>>;
  /** A flattened list of the nodes. */
  nodes?: Maybe<Array<WarehouseZoneListItem>>;
  /** Information to aid in pagination. */
  pageInfo: PageInfo;
  /** Identifies the total count of items in the connection. */
  totalCount: Scalars['Int']['output'];
};

/** An edge in a connection. */
export type QueryWarehouseZonesEdge = {
  /** A cursor for use in pagination. */
  cursor: Scalars['String']['output'];
  /** The item at the end of the edge. */
  node: WarehouseZoneListItem;
};

/** A connection to a list of items. */
export type QueryWarehousesConnection = {
  /** A list of edges. */
  edges?: Maybe<Array<QueryWarehousesEdge>>;
  /** A flattened list of the nodes. */
  nodes?: Maybe<Array<WarehouseListItem>>;
  /** Information to aid in pagination. */
  pageInfo: PageInfo;
  /** Identifies the total count of items in the connection. */
  totalCount: Scalars['Int']['output'];
};

/** An edge in a connection. */
export type QueryWarehousesEdge = {
  /** A cursor for use in pagination. */
  cursor: Scalars['String']['output'];
  /** The item at the end of the edge. */
  node: WarehouseListItem;
};

/** A connection to a list of items. */
export type QueryWorkbenchResourceTypesConnection = {
  /** A list of edges. */
  edges?: Maybe<Array<QueryWorkbenchResourceTypesEdge>>;
  /** A flattened list of the nodes. */
  nodes?: Maybe<Array<WorkbenchResourceType>>;
  /** Information to aid in pagination. */
  pageInfo: PageInfo;
  /** Identifies the total count of items in the connection. */
  totalCount: Scalars['Int']['output'];
};

/** An edge in a connection. */
export type QueryWorkbenchResourceTypesEdge = {
  /** A cursor for use in pagination. */
  cursor: Scalars['String']['output'];
  /** The item at the end of the edge. */
  node: WorkbenchResourceType;
};

/** A connection to a list of items. */
export type QueryWorkbenchResourcesConnection = {
  /** A list of edges. */
  edges?: Maybe<Array<QueryWorkbenchResourcesEdge>>;
  /** A flattened list of the nodes. */
  nodes?: Maybe<Array<WorkbenchResource>>;
  /** Information to aid in pagination. */
  pageInfo: PageInfo;
  /** Identifies the total count of items in the connection. */
  totalCount: Scalars['Int']['output'];
};

/** An edge in a connection. */
export type QueryWorkbenchResourcesEdge = {
  /** A cursor for use in pagination. */
  cursor: Scalars['String']['output'];
  /** The item at the end of the edge. */
  node: WorkbenchResource;
};

/** A connection to a list of items. */
export type QueryZoneBinLocationsConnection = {
  /** A list of edges. */
  edges?: Maybe<Array<QueryZoneBinLocationsEdge>>;
  /** A flattened list of the nodes. */
  nodes?: Maybe<Array<ZoneBinLocationItem>>;
  /** Information to aid in pagination. */
  pageInfo: PageInfo;
  /** Identifies the total count of items in the connection. */
  totalCount: Scalars['Int']['output'];
};

/** An edge in a connection. */
export type QueryZoneBinLocationsEdge = {
  /** A cursor for use in pagination. */
  cursor: Scalars['String']['output'];
  /** The item at the end of the edge. */
  node: ZoneBinLocationItem;
};

/** A connection to a list of items. */
export type QueryZoneTypesConnection = {
  /** A list of edges. */
  edges?: Maybe<Array<QueryZoneTypesEdge>>;
  /** A flattened list of the nodes. */
  nodes?: Maybe<Array<ZoneType>>;
  /** Information to aid in pagination. */
  pageInfo: PageInfo;
  /** Identifies the total count of items in the connection. */
  totalCount: Scalars['Int']['output'];
};

/** An edge in a connection. */
export type QueryZoneTypesEdge = {
  /** A cursor for use in pagination. */
  cursor: Scalars['String']['output'];
  /** The item at the end of the edge. */
  node: ZoneType;
};

/** Access level for modifying the sales order */
export type ReadOnlyType =
  /** ChangesAllowed */
  | 'CHANGES_ALLOWED'
  /** ChangesForbidden */
  | 'CHANGES_FORBIDDEN'
  /** InvoicedExternally */
  | 'INVOICED_EXTERNALLY';

/** Determines how a line item price is recalculated when its quantity changes. */
export type RecalculateLineItemPriceChangeMode =
  /** Use the calculated price (based on the new quantity, including discount and scale prices). */
  | 'USE_CALCULATED_PRICE'
  /** Keep the current price. */
  | 'USE_CURRENT_PRICE';

/** Determines how a line item price is recalculated when its quantity changes. */
export type RecalculateLineItemPriceResult =
  /** DiscountPercent was changed after recalculation. */
  | 'DISCOUNT_PERCENT'
  /** No price change. The line item price remains the same after recalculation. */
  | 'NONE'
  /** SalesPricesNet was changed after recalculation. */
  | 'SALES_PRICE_NET'
  | 'SALES_PRICE_NET_AND_DISCOUNT_PERCENT';

export type RecalculateTaxMode =
  /** Maintain gross prices (changes in VAT rate are borne by the retailer) */
  | 'KEEP_GROSS_PRICES'
  /** Keep net prices (change in VAT rate is borne by the customer) */
  | 'KEEP_NET_PRICES'
  /** No recalculation, even if tax-relevant fields have been changed. */
  | 'NO_RECALCULATION';

export type RechnungKeySortInput = {
  kRechnung?: InputMaybe<SortEnumType>;
};

export type RechnungPositionKeySortInput = {
  kRechnungPosition?: InputMaybe<SortEnumType>;
};

export type RechnungStornogrundKeySortInput = {
  kRechnungStornogrund?: InputMaybe<SortEnumType>;
};

/** Releases an existing production order. - Request */
export type ReleaseProductionOrderCommandRequestInput = {
  /** The ID of the production order to be released. */
  productionOrderId: Scalars['ID']['input'];
};

/** Releases an existing production order. - Response */
export type ReleaseProductionOrderCommandResponse = {
  /** The result of the command, including the exact timestamp and the user who released the production order. */
  result: ReleaseProductionOrderCommandResult;
};

/** Represents the result of releasing a production order. */
export type ReleaseProductionOrderCommandResult = {
  /** The exact timestamp when the production order was released. */
  releaseTimestamp: Scalars['DateTime']['output'];
  /** The ID of the user who released the production order. */
  releaseUserId?: Maybe<Scalars['ID']['output']>;
};

/** Removes bin locations from a warehouse zone. - Request */
export type RemoveBinLocationsFromZoneCommandRequestInput = {
  /** Bin locations to remove from the zone. */
  binLocationIds: Array<InputMaybe<Scalars['ID']['input']>>;
  /** The zone to remove bin locations from. */
  zoneId: Scalars['ID']['input'];
};

/** Removes the item assignment from the specified marketplace offers. - Request */
export type RemoveItemFromMarketplaceOfferCommandRequestInput = {
  /** Marketplace offer keys identifying the offers from which the item assignment should be removed. */
  offerKeys: Array<InputMaybe<Scalars['ID']['input']>>;
  /** If true, related marketplace assignment data is removed from items as well. */
  removeDataFromItem: Scalars['Boolean']['input'];
};

export type ReplenishmentCreationAvailableStockReservationMode =
  /** Available stock is automatically reserved for the production session when a replenishment order is created. */
  | 'AUTO'
  /** Available stock is not reserved for the production session when a replenishment order is created. */
  | 'NONE'
  /** Available stock is reserved for the production session based on a user prompt when a replenishment order is created. */
  | 'USER_PROMPT';

export type ReservationMode =
  /** The reservation is carried out per run (lot) of a production (for all operations at once). */
  | 'ITERATION'
  /** The reservation is carried out for each operation of a production. */
  | 'OPERATION'
  /** The reservation is carried out directly for the entire production session (i.e., all operations of all runs/lots). */
  | 'SESSION';

/** Reset the upload counter for marketplace invoice correction PDFs. - Request */
export type ResetMarketplaceInvoiceCorrectionPdfUploadCounterCommandRequestInput = {
  /** The invoice correction PDF upload queue entries for which the upload counter should be reset. */
  documentUploadQueueKeys: Array<InputMaybe<Scalars['ID']['input']>>;
};

/** Reset the upload counter for marketplace invoice corrections. - Request */
export type ResetMarketplaceInvoiceCorrectionUploadCounterCommandRequestInput = {
  /** The invoice corrections for which the upload counter should be reset. */
  orderKeys: Array<InputMaybe<Scalars['ID']['input']>>;
};

/** Resets PDF generation for marketplace invoices/invoice corrections so they can be reprinted and uploaded again. - Request */
export type ResetMarketplaceInvoicePdfPrintingCommandRequestInput = {
  /** Upload document IDs of the invoices/invoice corrections to reset PDF generation. */
  documentUploadQueueKeys: Array<InputMaybe<Scalars['ID']['input']>>;
};

/** Reset the upload counter for marketplace order cancellation request uploads. - Request */
export type ResetMarketplaceOrderCancellationRequestUploadCounterCommandRequestInput = {
  /** Marketplace order cancellation event keys whose upload counter should be reset. */
  orderCancellationEventKeys: Array<InputMaybe<Scalars['ID']['input']>>;
};

/** Reset the upload counter for marketplace order cancellation uploads. - Request */
export type ResetMarketplaceOrderCancellationUploadCounterCommandRequestInput = {
  /** Marketplace order keys of cancellation uploads whose counter should be reset. */
  orderKeys: Array<InputMaybe<Scalars['ID']['input']>>;
};

/** Reset the upload counter for marketplace payment uploads. - Request */
export type ResetMarketplacePaymentUploadCounterCommandRequestInput = {
  /** Marketplace order keys of payment uploads whose counter should be reset. */
  orderKeys: Array<InputMaybe<Scalars['ID']['input']>>;
};

/** Reset the upload counter for marketplace return uploads. - Request */
export type ResetMarketplaceReturnUploadCounterCommandRequestInput = {
  /** Marketplace order keys of return uploads whose counter should be reset. */
  orderKeys: Array<InputMaybe<Scalars['ID']['input']>>;
};

/** Reset the upload counter for marketplace shipping information uploads. - Request */
export type ResetMarketplaceShippingInformationUploadCounterCommandRequestInput = {
  /** Marketplace order shipping keys of shipping information uploads whose counter should be reset. */
  orderShippingKeys: Array<InputMaybe<Scalars['ID']['input']>>;
};

/** Represents a resource category */
export type ResourceCategory = {
  /** This resource category's unqiue ID. */
  id: Scalars['ID']['output'];
  /** Specifies whether this resource category is enabled for use. */
  isEnabled: Scalars['Boolean']['output'];
  /** Specifies whether this resource category is visible to users. */
  isVisible: Scalars['Boolean']['output'];
  /** The resource category's name. */
  name: Scalars['String']['output'];
};

/** Represents a resource category */
export type ResourceCategoryFilterInput = {
  and?: InputMaybe<Array<ResourceCategoryFilterInput>>;
  /** This resource category's unqiue ID. */
  id?: InputMaybe<ComparableResourceCategoryKeyOperationFilterInput>;
  /** Specifies whether this resource category is enabled for use. */
  isEnabled?: InputMaybe<ComparableBooleanOperationFilterInput>;
  /** Specifies whether this resource category is visible to users. */
  isVisible?: InputMaybe<ComparableBooleanOperationFilterInput>;
  /** The resource category's name. */
  name?: InputMaybe<StringOperationFilterInput>;
  or?: InputMaybe<Array<ResourceCategoryFilterInput>>;
};

/** Ein Schlüssel für eine Ressourcenkategorie. */
export type ResourceCategoryKeySortInput = {
  /** Der durch diesen Schlüssel beschriebene global eindeutige Bezeichner. */
  value?: InputMaybe<SortEnumType>;
};

/** Represents a resource category */
export type ResourceCategorySortInput = {
  /** This resource category's unqiue ID. */
  id?: InputMaybe<ResourceCategoryKeySortInput>;
  /** Specifies whether this resource category is enabled for use. */
  isEnabled?: InputMaybe<SortEnumType>;
  /** Specifies whether this resource category is visible to users. */
  isVisible?: InputMaybe<SortEnumType>;
  /** The resource category's name. */
  name?: InputMaybe<SortEnumType>;
};

export type ResourceTypeKeySortInput = {
  kResourceType?: InputMaybe<SortEnumType>;
};

export type RueckhaltegrundKeySortInput = {
  kRueckhalteGrund?: InputMaybe<SortEnumType>;
};

/** Single row of the sales channels overview table */
export type SalesChannel = {
  /** Unique identifier of the sales channel */
  id: Scalars['ID']['output'];
  /** Name of the sales channel */
  name: Scalars['String']['output'];
};

/** Defines a sales channel-specific description of an item. This enables individual customization of item descriptions for specific sales channels or shops. */
export type SalesChannelDescription = {
  /** Contains the sales channel-specific description data with all relevant texts and SEO information. */
  descriptionData: DescriptionData;
  /** ISO2 language code that determines the language for this sales channel-specific description. */
  languageIso: Scalars['String']['output'];
  /** Unique key of the sales channel or shop for which this description is intended. */
  salesChannelId: Scalars['ID']['output'];
};

/** Single row of the sales channels overview table */
export type SalesChannelFilterInput = {
  and?: InputMaybe<Array<SalesChannelFilterInput>>;
  /** Unique identifier of the sales channel */
  id?: InputMaybe<ComparableShopKeyOperationFilterInput>;
  /** Name of the sales channel */
  name?: InputMaybe<StringOperationFilterInput>;
  or?: InputMaybe<Array<SalesChannelFilterInput>>;
};

/** Single row of the sales channels overview table */
export type SalesChannelSortInput = {
  /** Unique identifier of the sales channel */
  id?: InputMaybe<ShopKeySortInput>;
  /** Name of the sales channel */
  name?: InputMaybe<SortEnumType>;
};

export type SalesChannelSurcharge = {
  /** Id of the saleschannel */
  salesChannelId: Scalars['ID']['output'];
  /** Contains the surcharges for that saleschannel and customergroup */
  surcharges: Array<CustomerGroupSurcharge>;
};

/** Type of a sales channel. */
export type SalesChannelType =
  /** TODO */
  | 'AMAZON'
  /** text */
  | 'EBAY'
  /** TODO */
  | 'JTL_BI'
  /** TODO */
  | 'JTL_FULFILLMENT_NETWORK'
  /** decimal */
  | 'JTL_POS'
  /** no type */
  | 'JTL_WAWI'
  /** integer */
  | 'ONLINE_SHOP'
  /** TODO */
  | 'REST_API'
  /** list */
  | 'SCX'
  /** check box */
  | 'UNICORN'
  /** TODO */
  | 'XML_IMPORT';

/** Invoice cancellation for M&A system */
export type SalesInvoiceCancellationInternal = {
  /** Accounts receivable number */
  accountsReceivableNumber?: Maybe<Scalars['Int']['output']>;
  /** Sales invoice additional address line */
  billingAddressAdditionalAddressLine?: Maybe<Scalars['String']['output']>;
  /** Sales invoice city */
  billingAddressCity?: Maybe<Scalars['String']['output']>;
  /** Sales invoice company name */
  billingAddressCompany?: Maybe<Scalars['String']['output']>;
  /** Sales invoice country */
  billingAddressCountry?: Maybe<Scalars['String']['output']>;
  /** Sales invoice country ISO code */
  billingAddressCountryIso?: Maybe<Scalars['String']['output']>;
  /** Sales invoice fax number */
  billingAddressFaxNumber?: Maybe<Scalars['String']['output']>;
  /** Sales invoice first name */
  billingAddressFirstName?: Maybe<Scalars['String']['output']>;
  /** Sales invoice last name */
  billingAddressLastName?: Maybe<Scalars['String']['output']>;
  /** Sales invoice phone number */
  billingAddressPhoneNumber?: Maybe<Scalars['String']['output']>;
  /** Sales invoice postal code */
  billingAddressPostalCode?: Maybe<Scalars['String']['output']>;
  /** Sales invoice salutation */
  billingAddressSalutation?: Maybe<Scalars['String']['output']>;
  /** Sales invoice street address */
  billingAddressStreet?: Maybe<Scalars['String']['output']>;
  /** Sales invoice title */
  billingAddressTitle?: Maybe<Scalars['String']['output']>;
  /** Company identifier */
  companyId?: Maybe<Scalars['ID']['output']>;
  /** Date when the order was created in the ERP system */
  createdInErpDate?: Maybe<Scalars['DateTime']['output']>;
  /** Currency conversion factor */
  currencyFactor: Scalars['Decimal']['output'];
  /** Currency ISO code */
  currencyIso?: Maybe<Scalars['String']['output']>;
  /** Customer city */
  customerDefaultBillingAddressCity?: Maybe<Scalars['String']['output']>;
  /** Customer company name */
  customerDefaultBillingAddressCompany?: Maybe<Scalars['String']['output']>;
  /** Customer country */
  customerDefaultBillingAddressCountry?: Maybe<Scalars['String']['output']>;
  /** Customer address country ISO code */
  customerDefaultBillingAddressCountryIso?: Maybe<Scalars['String']['output']>;
  /** Customer email address */
  customerDefaultBillingAddressEmailAddress?: Maybe<Scalars['String']['output']>;
  /** Customer fax number */
  customerDefaultBillingAddressFaxNumber?: Maybe<Scalars['String']['output']>;
  /** Customer first name */
  customerDefaultBillingAddressFirstName?: Maybe<Scalars['String']['output']>;
  /** Customer last name */
  customerDefaultBillingAddressLastName?: Maybe<Scalars['String']['output']>;
  /** Customer phone number */
  customerDefaultBillingAddressPhoneNumber?: Maybe<Scalars['String']['output']>;
  /** Customer postal code */
  customerDefaultBillingAddressPostalCode?: Maybe<Scalars['String']['output']>;
  /** Customer salutation */
  customerDefaultBillingAddressSalutation?: Maybe<Scalars['String']['output']>;
  /** Customer street address */
  customerDefaultBillingAddressStreet?: Maybe<Scalars['String']['output']>;
  /** Customer title */
  customerDefaultBillingAddressTitle?: Maybe<Scalars['String']['output']>;
  /** Customer address VAT identifier */
  customerDefaultBillingAddressVatIdNumber?: Maybe<Scalars['String']['output']>;
  /** Customer group identifier */
  customerGroupId?: Maybe<Scalars['ID']['output']>;
  /** Customer identifier */
  customerId: Scalars['ID']['output'];
  /** Customer number */
  customerNumber?: Maybe<Scalars['String']['output']>;
  /** Customer payment due date in days */
  customerPaymentDueDateInDays?: Maybe<Scalars['Int']['output']>;
  /** Customer VAT identifier */
  customerVatIdNumber?: Maybe<Scalars['String']['output']>;
  /** Departure country currency conversion factor */
  departureCountryCurrencyFactor: Scalars['Decimal']['output'];
  /** Departure country currency ISO code */
  departureCountryCurrencyIso?: Maybe<Scalars['String']['output']>;
  /** Departure country ISO code */
  departureCountryIso?: Maybe<Scalars['String']['output']>;
  /** Deposit information */
  deposit?: Maybe<Scalars['String']['output']>;
  /** Delivery note count for drop shipping */
  dropShippingDeliveryNoteCount: Scalars['Int']['output'];
  /** External order number */
  externalOrderNumber?: Maybe<Scalars['String']['output']>;
  /** Invoice payment method identifier */
  invoicePaymentMethodId?: Maybe<Scalars['ID']['output']>;
  /** Last shipping date */
  lastShippingDate?: Maybe<Scalars['DateTime']['output']>;
  /** Payment due date in days */
  paymentDueDateInDays: Scalars['Int']['output'];
  /** Payment method identifier */
  paymentMethodId?: Maybe<Scalars['ID']['output']>;
  /** Payment method */
  paymentMethodName?: Maybe<Scalars['String']['output']>;
  /** Payment status */
  paymentStatus?: Maybe<Scalars['Int']['output']>;
  /** Platform identifier */
  platformId?: Maybe<Scalars['ID']['output']>;
  /** Platform identifier */
  platformName?: Maybe<Scalars['String']['output']>;
  /** Sales invoice cancellation date */
  salesInvoiceCancellationDate?: Maybe<Scalars['DateTime']['output']>;
  /** Customer number */
  salesInvoiceCustomerNumber?: Maybe<Scalars['String']['output']>;
  /** Sales invoice identifier */
  salesInvoiceId: Scalars['ID']['output'];
  /** Sales invoice number */
  salesInvoiceNumber?: Maybe<Scalars['String']['output']>;
  /** Sales invoice VAT identifier */
  salesInvoiceVatIdNumber?: Maybe<Scalars['String']['output']>;
  /** Sales order departure country currency conversion factor */
  salesOrderDepartureCountryCurrencyFactor?: Maybe<Scalars['Decimal']['output']>;
  /** Sales order departure country currency ISO code */
  salesOrderDepartureCountryCurrencyIso?: Maybe<Scalars['String']['output']>;
  /** Sales order identifier */
  salesOrderId?: Maybe<Scalars['ID']['output']>;
  /** Sales order number */
  salesOrderNumber?: Maybe<Scalars['String']['output']>;
  /** Service date */
  serviceDate?: Maybe<Scalars['DateTime']['output']>;
  /** Shipment additional address line */
  shipmentAddressAdditionalAddressLine?: Maybe<Scalars['String']['output']>;
  /** Shipment city */
  shipmentAddressCity?: Maybe<Scalars['String']['output']>;
  /** Shipment company name */
  shipmentAddressCompany?: Maybe<Scalars['String']['output']>;
  /** Shipment country */
  shipmentAddressCountry?: Maybe<Scalars['String']['output']>;
  /** Shipment country ISO code */
  shipmentAddressCountryIso?: Maybe<Scalars['String']['output']>;
  /** Shipment fax number */
  shipmentAddressFaxNumber?: Maybe<Scalars['String']['output']>;
  /** Shipment first name */
  shipmentAddressFirstName?: Maybe<Scalars['String']['output']>;
  /** Shipment last name */
  shipmentAddressLastName?: Maybe<Scalars['String']['output']>;
  /** Shipment phone number */
  shipmentAddressPhoneNumber?: Maybe<Scalars['String']['output']>;
  /** Shipment postal code */
  shipmentAddressPostalCode?: Maybe<Scalars['String']['output']>;
  /** Shipment salutation */
  shipmentAddressSalutation?: Maybe<Scalars['String']['output']>;
  /** Shipment street address */
  shipmentAddressStreet?: Maybe<Scalars['String']['output']>;
  /** Shipment title */
  shipmentAddressTitle?: Maybe<Scalars['String']['output']>;
  /** Shipment VAT identifier */
  shipmentAddressVatIdNumber?: Maybe<Scalars['String']['output']>;
  /** Shipment method identifier */
  shippingMethodId?: Maybe<Scalars['ID']['output']>;
  /** Tax setting */
  taxSetting: Scalars['Int']['output'];
  /** Total gross amount */
  totalGrossAmount?: Maybe<Scalars['Decimal']['output']>;
  /** Total net amount */
  totalNetAmount?: Maybe<Scalars['Decimal']['output']>;
  /** Value date */
  valueDate?: Maybe<Scalars['DateTime']['output']>;
};

export type SalesInvoiceCancellationInternalFilterInput = {
  /** Accounts receivable number */
  accountsReceivableNumber?: InputMaybe<ComparableNullableOfInt32OperationFilterInput>;
  and?: InputMaybe<Array<SalesInvoiceCancellationInternalFilterInput>>;
  /** Sales invoice additional address line */
  billingAddressAdditionalAddressLine?: InputMaybe<StringOperationFilterInput>;
  /** Sales invoice city */
  billingAddressCity?: InputMaybe<StringOperationFilterInput>;
  /** Sales invoice company name */
  billingAddressCompany?: InputMaybe<StringOperationFilterInput>;
  /** Sales invoice country */
  billingAddressCountry?: InputMaybe<StringOperationFilterInput>;
  /** Sales invoice country ISO code */
  billingAddressCountryIso?: InputMaybe<StringOperationFilterInput>;
  /** Sales invoice fax number */
  billingAddressFaxNumber?: InputMaybe<StringOperationFilterInput>;
  /** Sales invoice first name */
  billingAddressFirstName?: InputMaybe<StringOperationFilterInput>;
  /** Sales invoice last name */
  billingAddressLastName?: InputMaybe<StringOperationFilterInput>;
  /** Sales invoice phone number */
  billingAddressPhoneNumber?: InputMaybe<StringOperationFilterInput>;
  /** Sales invoice postal code */
  billingAddressPostalCode?: InputMaybe<StringOperationFilterInput>;
  /** Sales invoice salutation */
  billingAddressSalutation?: InputMaybe<StringOperationFilterInput>;
  /** Sales invoice street address */
  billingAddressStreet?: InputMaybe<StringOperationFilterInput>;
  /** Sales invoice title */
  billingAddressTitle?: InputMaybe<StringOperationFilterInput>;
  /** Company identifier */
  companyId?: InputMaybe<ComparableFirmaKeyOperationFilterInput>;
  /** Date when the order was created in the ERP system */
  createdInErpDate?: InputMaybe<ComparableNullableOfDateTimeOffsetOperationFilterInput>;
  /** Currency conversion factor */
  currencyFactor?: InputMaybe<ComparableDecimalOperationFilterInput>;
  /** Currency ISO code */
  currencyIso?: InputMaybe<StringOperationFilterInput>;
  /** Customer city */
  customerDefaultBillingAddressCity?: InputMaybe<StringOperationFilterInput>;
  /** Customer company name */
  customerDefaultBillingAddressCompany?: InputMaybe<StringOperationFilterInput>;
  /** Customer country */
  customerDefaultBillingAddressCountry?: InputMaybe<StringOperationFilterInput>;
  /** Customer address country ISO code */
  customerDefaultBillingAddressCountryIso?: InputMaybe<StringOperationFilterInput>;
  /** Customer email address */
  customerDefaultBillingAddressEmailAddress?: InputMaybe<StringOperationFilterInput>;
  /** Customer fax number */
  customerDefaultBillingAddressFaxNumber?: InputMaybe<StringOperationFilterInput>;
  /** Customer first name */
  customerDefaultBillingAddressFirstName?: InputMaybe<StringOperationFilterInput>;
  /** Customer last name */
  customerDefaultBillingAddressLastName?: InputMaybe<StringOperationFilterInput>;
  /** Customer phone number */
  customerDefaultBillingAddressPhoneNumber?: InputMaybe<StringOperationFilterInput>;
  /** Customer postal code */
  customerDefaultBillingAddressPostalCode?: InputMaybe<StringOperationFilterInput>;
  /** Customer salutation */
  customerDefaultBillingAddressSalutation?: InputMaybe<StringOperationFilterInput>;
  /** Customer street address */
  customerDefaultBillingAddressStreet?: InputMaybe<StringOperationFilterInput>;
  /** Customer title */
  customerDefaultBillingAddressTitle?: InputMaybe<StringOperationFilterInput>;
  /** Customer address VAT identifier */
  customerDefaultBillingAddressVatIdNumber?: InputMaybe<StringOperationFilterInput>;
  /** Customer group identifier */
  customerGroupId?: InputMaybe<ComparableKundenGruppeKeyOperationFilterInput>;
  /** Customer identifier */
  customerId?: InputMaybe<ComparableKundeKeyOperationFilterInput>;
  /** Customer number */
  customerNumber?: InputMaybe<StringOperationFilterInput>;
  /** Customer payment due date in days */
  customerPaymentDueDateInDays?: InputMaybe<ComparableNullableOfInt32OperationFilterInput>;
  /** Customer VAT identifier */
  customerVatIdNumber?: InputMaybe<StringOperationFilterInput>;
  /** Departure country currency conversion factor */
  departureCountryCurrencyFactor?: InputMaybe<ComparableDecimalOperationFilterInput>;
  /** Departure country currency ISO code */
  departureCountryCurrencyIso?: InputMaybe<StringOperationFilterInput>;
  /** Departure country ISO code */
  departureCountryIso?: InputMaybe<StringOperationFilterInput>;
  /** Deposit information */
  deposit?: InputMaybe<StringOperationFilterInput>;
  /** Delivery note count for drop shipping */
  dropShippingDeliveryNoteCount?: InputMaybe<ComparableInt32OperationFilterInput>;
  /** External order number */
  externalOrderNumber?: InputMaybe<StringOperationFilterInput>;
  /** Invoice payment method identifier */
  invoicePaymentMethodId?: InputMaybe<ComparableZahlungsartKeyOperationFilterInput>;
  /** Last shipping date */
  lastShippingDate?: InputMaybe<ComparableNullableOfDateTimeOffsetOperationFilterInput>;
  or?: InputMaybe<Array<SalesInvoiceCancellationInternalFilterInput>>;
  /** Payment due date in days */
  paymentDueDateInDays?: InputMaybe<ComparableInt32OperationFilterInput>;
  /** Payment method identifier */
  paymentMethodId?: InputMaybe<ComparableZahlungsartKeyOperationFilterInput>;
  /** Payment method */
  paymentMethodName?: InputMaybe<StringOperationFilterInput>;
  /** Payment status */
  paymentStatus?: InputMaybe<ComparableNullableOfInt32OperationFilterInput>;
  /** Platform identifier */
  platformId?: InputMaybe<ComparablePlattformKeyOperationFilterInput>;
  /** Platform identifier */
  platformName?: InputMaybe<StringOperationFilterInput>;
  /** Sales invoice cancellation date */
  salesInvoiceCancellationDate?: InputMaybe<ComparableNullableOfDateTimeOffsetOperationFilterInput>;
  /** Customer number */
  salesInvoiceCustomerNumber?: InputMaybe<StringOperationFilterInput>;
  /** Sales invoice identifier */
  salesInvoiceId?: InputMaybe<ComparableRechnungKeyOperationFilterInput>;
  /** Sales invoice number */
  salesInvoiceNumber?: InputMaybe<StringOperationFilterInput>;
  /** Sales invoice VAT identifier */
  salesInvoiceVatIdNumber?: InputMaybe<StringOperationFilterInput>;
  /** Sales order departure country currency conversion factor */
  salesOrderDepartureCountryCurrencyFactor?: InputMaybe<ComparableNullableOfDecimalOperationFilterInput>;
  /** Sales order departure country currency ISO code */
  salesOrderDepartureCountryCurrencyIso?: InputMaybe<StringOperationFilterInput>;
  /** Sales order identifier */
  salesOrderId?: InputMaybe<ComparableVerkaufAuftragKeyOperationFilterInput>;
  /** Sales order number */
  salesOrderNumber?: InputMaybe<StringOperationFilterInput>;
  /** Service date */
  serviceDate?: InputMaybe<ComparableNullableOfDateTimeOffsetOperationFilterInput>;
  /** Shipment additional address line */
  shipmentAddressAdditionalAddressLine?: InputMaybe<StringOperationFilterInput>;
  /** Shipment city */
  shipmentAddressCity?: InputMaybe<StringOperationFilterInput>;
  /** Shipment company name */
  shipmentAddressCompany?: InputMaybe<StringOperationFilterInput>;
  /** Shipment country */
  shipmentAddressCountry?: InputMaybe<StringOperationFilterInput>;
  /** Shipment country ISO code */
  shipmentAddressCountryIso?: InputMaybe<StringOperationFilterInput>;
  /** Shipment fax number */
  shipmentAddressFaxNumber?: InputMaybe<StringOperationFilterInput>;
  /** Shipment first name */
  shipmentAddressFirstName?: InputMaybe<StringOperationFilterInput>;
  /** Shipment last name */
  shipmentAddressLastName?: InputMaybe<StringOperationFilterInput>;
  /** Shipment phone number */
  shipmentAddressPhoneNumber?: InputMaybe<StringOperationFilterInput>;
  /** Shipment postal code */
  shipmentAddressPostalCode?: InputMaybe<StringOperationFilterInput>;
  /** Shipment salutation */
  shipmentAddressSalutation?: InputMaybe<StringOperationFilterInput>;
  /** Shipment street address */
  shipmentAddressStreet?: InputMaybe<StringOperationFilterInput>;
  /** Shipment title */
  shipmentAddressTitle?: InputMaybe<StringOperationFilterInput>;
  /** Shipment VAT identifier */
  shipmentAddressVatIdNumber?: InputMaybe<StringOperationFilterInput>;
  /** Shipment method identifier */
  shippingMethodId?: InputMaybe<ComparableVersandartKeyOperationFilterInput>;
  /** Tax setting */
  taxSetting?: InputMaybe<ComparableInt32OperationFilterInput>;
  /** Total gross amount */
  totalGrossAmount?: InputMaybe<ComparableNullableOfDecimalOperationFilterInput>;
  /** Total net amount */
  totalNetAmount?: InputMaybe<ComparableNullableOfDecimalOperationFilterInput>;
  /** Value date */
  valueDate?: InputMaybe<ComparableNullableOfDateTimeOffsetOperationFilterInput>;
};

export type SalesInvoiceCancellationInternalSortInput = {
  /** Accounts receivable number */
  accountsReceivableNumber?: InputMaybe<SortEnumType>;
  /** Sales invoice additional address line */
  billingAddressAdditionalAddressLine?: InputMaybe<SortEnumType>;
  /** Sales invoice city */
  billingAddressCity?: InputMaybe<SortEnumType>;
  /** Sales invoice company name */
  billingAddressCompany?: InputMaybe<SortEnumType>;
  /** Sales invoice country */
  billingAddressCountry?: InputMaybe<SortEnumType>;
  /** Sales invoice country ISO code */
  billingAddressCountryIso?: InputMaybe<SortEnumType>;
  /** Sales invoice fax number */
  billingAddressFaxNumber?: InputMaybe<SortEnumType>;
  /** Sales invoice first name */
  billingAddressFirstName?: InputMaybe<SortEnumType>;
  /** Sales invoice last name */
  billingAddressLastName?: InputMaybe<SortEnumType>;
  /** Sales invoice phone number */
  billingAddressPhoneNumber?: InputMaybe<SortEnumType>;
  /** Sales invoice postal code */
  billingAddressPostalCode?: InputMaybe<SortEnumType>;
  /** Sales invoice salutation */
  billingAddressSalutation?: InputMaybe<SortEnumType>;
  /** Sales invoice street address */
  billingAddressStreet?: InputMaybe<SortEnumType>;
  /** Sales invoice title */
  billingAddressTitle?: InputMaybe<SortEnumType>;
  /** Company identifier */
  companyId?: InputMaybe<FirmaKeySortInput>;
  /** Date when the order was created in the ERP system */
  createdInErpDate?: InputMaybe<SortEnumType>;
  /** Currency conversion factor */
  currencyFactor?: InputMaybe<SortEnumType>;
  /** Currency ISO code */
  currencyIso?: InputMaybe<SortEnumType>;
  /** Customer city */
  customerDefaultBillingAddressCity?: InputMaybe<SortEnumType>;
  /** Customer company name */
  customerDefaultBillingAddressCompany?: InputMaybe<SortEnumType>;
  /** Customer country */
  customerDefaultBillingAddressCountry?: InputMaybe<SortEnumType>;
  /** Customer address country ISO code */
  customerDefaultBillingAddressCountryIso?: InputMaybe<SortEnumType>;
  /** Customer email address */
  customerDefaultBillingAddressEmailAddress?: InputMaybe<SortEnumType>;
  /** Customer fax number */
  customerDefaultBillingAddressFaxNumber?: InputMaybe<SortEnumType>;
  /** Customer first name */
  customerDefaultBillingAddressFirstName?: InputMaybe<SortEnumType>;
  /** Customer last name */
  customerDefaultBillingAddressLastName?: InputMaybe<SortEnumType>;
  /** Customer phone number */
  customerDefaultBillingAddressPhoneNumber?: InputMaybe<SortEnumType>;
  /** Customer postal code */
  customerDefaultBillingAddressPostalCode?: InputMaybe<SortEnumType>;
  /** Customer salutation */
  customerDefaultBillingAddressSalutation?: InputMaybe<SortEnumType>;
  /** Customer street address */
  customerDefaultBillingAddressStreet?: InputMaybe<SortEnumType>;
  /** Customer title */
  customerDefaultBillingAddressTitle?: InputMaybe<SortEnumType>;
  /** Customer address VAT identifier */
  customerDefaultBillingAddressVatIdNumber?: InputMaybe<SortEnumType>;
  /** Customer group identifier */
  customerGroupId?: InputMaybe<KundenGruppeKeySortInput>;
  /** Customer identifier */
  customerId?: InputMaybe<KundeKeySortInput>;
  /** Customer number */
  customerNumber?: InputMaybe<SortEnumType>;
  /** Customer payment due date in days */
  customerPaymentDueDateInDays?: InputMaybe<SortEnumType>;
  /** Customer VAT identifier */
  customerVatIdNumber?: InputMaybe<SortEnumType>;
  /** Departure country currency conversion factor */
  departureCountryCurrencyFactor?: InputMaybe<SortEnumType>;
  /** Departure country currency ISO code */
  departureCountryCurrencyIso?: InputMaybe<SortEnumType>;
  /** Departure country ISO code */
  departureCountryIso?: InputMaybe<SortEnumType>;
  /** Deposit information */
  deposit?: InputMaybe<SortEnumType>;
  /** Delivery note count for drop shipping */
  dropShippingDeliveryNoteCount?: InputMaybe<SortEnumType>;
  /** External order number */
  externalOrderNumber?: InputMaybe<SortEnumType>;
  /** Invoice payment method identifier */
  invoicePaymentMethodId?: InputMaybe<ZahlungsartKeySortInput>;
  /** Last shipping date */
  lastShippingDate?: InputMaybe<SortEnumType>;
  /** Payment due date in days */
  paymentDueDateInDays?: InputMaybe<SortEnumType>;
  /** Payment method identifier */
  paymentMethodId?: InputMaybe<ZahlungsartKeySortInput>;
  /** Payment method */
  paymentMethodName?: InputMaybe<SortEnumType>;
  /** Payment status */
  paymentStatus?: InputMaybe<SortEnumType>;
  /** Platform identifier */
  platformId?: InputMaybe<PlattformKeySortInput>;
  /** Platform identifier */
  platformName?: InputMaybe<SortEnumType>;
  /** Sales invoice cancellation date */
  salesInvoiceCancellationDate?: InputMaybe<SortEnumType>;
  /** Customer number */
  salesInvoiceCustomerNumber?: InputMaybe<SortEnumType>;
  /** Sales invoice identifier */
  salesInvoiceId?: InputMaybe<RechnungKeySortInput>;
  /** Sales invoice number */
  salesInvoiceNumber?: InputMaybe<SortEnumType>;
  /** Sales invoice VAT identifier */
  salesInvoiceVatIdNumber?: InputMaybe<SortEnumType>;
  /** Sales order departure country currency conversion factor */
  salesOrderDepartureCountryCurrencyFactor?: InputMaybe<SortEnumType>;
  /** Sales order departure country currency ISO code */
  salesOrderDepartureCountryCurrencyIso?: InputMaybe<SortEnumType>;
  /** Sales order identifier */
  salesOrderId?: InputMaybe<VerkaufAuftragKeySortInput>;
  /** Sales order number */
  salesOrderNumber?: InputMaybe<SortEnumType>;
  /** Service date */
  serviceDate?: InputMaybe<SortEnumType>;
  /** Shipment additional address line */
  shipmentAddressAdditionalAddressLine?: InputMaybe<SortEnumType>;
  /** Shipment city */
  shipmentAddressCity?: InputMaybe<SortEnumType>;
  /** Shipment company name */
  shipmentAddressCompany?: InputMaybe<SortEnumType>;
  /** Shipment country */
  shipmentAddressCountry?: InputMaybe<SortEnumType>;
  /** Shipment country ISO code */
  shipmentAddressCountryIso?: InputMaybe<SortEnumType>;
  /** Shipment fax number */
  shipmentAddressFaxNumber?: InputMaybe<SortEnumType>;
  /** Shipment first name */
  shipmentAddressFirstName?: InputMaybe<SortEnumType>;
  /** Shipment last name */
  shipmentAddressLastName?: InputMaybe<SortEnumType>;
  /** Shipment phone number */
  shipmentAddressPhoneNumber?: InputMaybe<SortEnumType>;
  /** Shipment postal code */
  shipmentAddressPostalCode?: InputMaybe<SortEnumType>;
  /** Shipment salutation */
  shipmentAddressSalutation?: InputMaybe<SortEnumType>;
  /** Shipment street address */
  shipmentAddressStreet?: InputMaybe<SortEnumType>;
  /** Shipment title */
  shipmentAddressTitle?: InputMaybe<SortEnumType>;
  /** Shipment VAT identifier */
  shipmentAddressVatIdNumber?: InputMaybe<SortEnumType>;
  /** Shipment method identifier */
  shippingMethodId?: InputMaybe<VersandartKeySortInput>;
  /** Tax setting */
  taxSetting?: InputMaybe<SortEnumType>;
  /** Total gross amount */
  totalGrossAmount?: InputMaybe<SortEnumType>;
  /** Total net amount */
  totalNetAmount?: InputMaybe<SortEnumType>;
  /** Value date */
  valueDate?: InputMaybe<SortEnumType>;
};

/** Single sales invoice cancellation reason */
export type SalesInvoiceCancellationReason = {
  /** Unique identifier of the sales invoice cancellation reason */
  id: Scalars['ID']['output'];
  /** Indicates whether a comment is required when using this cancellation reason */
  isCommentRequired: Scalars['Boolean']['output'];
  /** Name of the cancellation reason */
  name: Scalars['String']['output'];
};

/** Single sales invoice cancellation reason */
export type SalesInvoiceCancellationReasonFilterInput = {
  and?: InputMaybe<Array<SalesInvoiceCancellationReasonFilterInput>>;
  /** Unique identifier of the sales invoice cancellation reason */
  id?: InputMaybe<ComparableRechnungStornogrundKeyOperationFilterInput>;
  /** Indicates whether a comment is required when using this cancellation reason */
  isCommentRequired?: InputMaybe<ComparableBooleanOperationFilterInput>;
  /** Name of the cancellation reason */
  name?: InputMaybe<StringOperationFilterInput>;
  or?: InputMaybe<Array<SalesInvoiceCancellationReasonFilterInput>>;
};

/** Single sales invoice cancellation reason */
export type SalesInvoiceCancellationReasonSortInput = {
  /** Unique identifier of the sales invoice cancellation reason */
  id?: InputMaybe<RechnungStornogrundKeySortInput>;
  /** Indicates whether a comment is required when using this cancellation reason */
  isCommentRequired?: InputMaybe<SortEnumType>;
  /** Name of the cancellation reason */
  name?: InputMaybe<SortEnumType>;
};

/** Credit note for M&A system */
export type SalesInvoiceCorrectionInternal = {
  /** Accounts receivable number */
  accountsReceivableNumber?: Maybe<Scalars['Int']['output']>;
  /** Cancelled sales invoice identifier */
  cancelledSalesInvoiceId?: Maybe<Scalars['ID']['output']>;
  /** Company identifier */
  companyId: Scalars['ID']['output'];
  /** Date when the order was created in the ERP system */
  createdInErpDate?: Maybe<Scalars['DateTime']['output']>;
  /** Currency conversion factor */
  currencyFactor: Scalars['Decimal']['output'];
  /** Currency ISO code */
  currencyIso?: Maybe<Scalars['String']['output']>;
  /** Customer email address */
  customerAddressEmailAddress?: Maybe<Scalars['String']['output']>;
  /** Customer address country ISO code */
  customerAddressIso?: Maybe<Scalars['String']['output']>;
  /** Customer address VAT identifier */
  customerAddressVatIdNumber?: Maybe<Scalars['String']['output']>;
  /** Customer city */
  customerCity?: Maybe<Scalars['String']['output']>;
  /** Customer company name */
  customerCompany?: Maybe<Scalars['String']['output']>;
  /** Customer country */
  customerCountry?: Maybe<Scalars['String']['output']>;
  /** Customer fax number */
  customerFaxNumber?: Maybe<Scalars['String']['output']>;
  /** Customer first name */
  customerFirstName?: Maybe<Scalars['String']['output']>;
  /** Customer group identifier */
  customerGroupId?: Maybe<Scalars['ID']['output']>;
  /** Customer identifier */
  customerId: Scalars['ID']['output'];
  /** Customer last name */
  customerLastName?: Maybe<Scalars['String']['output']>;
  /** Customer number */
  customerNumber?: Maybe<Scalars['String']['output']>;
  /** Customer payment due date in days */
  customerPaymentDueDateInDays?: Maybe<Scalars['Int']['output']>;
  /** Customer phone number */
  customerPhoneNumber?: Maybe<Scalars['String']['output']>;
  /** Customer postal code */
  customerPostalCode?: Maybe<Scalars['String']['output']>;
  /** Customer salutation */
  customerSalutation?: Maybe<Scalars['String']['output']>;
  /** Customer street address */
  customerStreet?: Maybe<Scalars['String']['output']>;
  /** Customer title */
  customerTitle?: Maybe<Scalars['String']['output']>;
  /** Customer VAT identifier */
  customerVatIdNumber?: Maybe<Scalars['String']['output']>;
  /** Delivery date */
  deliveryDate?: Maybe<Scalars['DateTime']['output']>;
  /** Departure country currency conversion factor */
  departureCountryCurrencyFactor?: Maybe<Scalars['Decimal']['output']>;
  /** Departure country currency ISO code */
  departureCountryCurrencyIso?: Maybe<Scalars['String']['output']>;
  /** Departure country ISO code */
  departureCountryIso?: Maybe<Scalars['String']['output']>;
  /** Deposit information */
  deposit?: Maybe<Scalars['String']['output']>;
  /** Delivery note count */
  dropShippingDeliveryNoteCount: Scalars['Int']['output'];
  /** External order number */
  externalOrderNumber?: Maybe<Scalars['String']['output']>;
  /** Indicates if this is a storno (cancellation) */
  isCancelled?: Maybe<Scalars['String']['output']>;
  /** Last shipping date */
  lastShippingDate?: Maybe<Scalars['DateTime']['output']>;
  /** Payment method */
  paymentMethod?: Maybe<Scalars['String']['output']>;
  /** Payment method */
  paymentMethodId?: Maybe<Scalars['ID']['output']>;
  /** Payment method name */
  paymentMethodName?: Maybe<Scalars['String']['output']>;
  /** Platform identifier */
  platformId?: Maybe<Scalars['ID']['output']>;
  /** Platform identifier */
  platformIdentifier?: Maybe<Scalars['String']['output']>;
  /** Sales invoice additional address line */
  salesInvoiceAdditionalAddressLine?: Maybe<Scalars['String']['output']>;
  /** Sales invoice city */
  salesInvoiceCity?: Maybe<Scalars['String']['output']>;
  /** Sales invoice company name */
  salesInvoiceCompany?: Maybe<Scalars['String']['output']>;
  /** Sales invoice correction date */
  salesInvoiceCorrectionDate: Scalars['DateTime']['output'];
  /** Sales invoice correction identifier */
  salesInvoiceCorrectionId: Scalars['ID']['output'];
  /** Sales invoice correction number */
  salesInvoiceCorrectionNumber?: Maybe<Scalars['String']['output']>;
  /** Sales invoice correction payment method identifier */
  salesInvoiceCorrectionPaymentMethodId?: Maybe<Scalars['ID']['output']>;
  /** Sales invoice country */
  salesInvoiceCountry?: Maybe<Scalars['String']['output']>;
  /** Customer number */
  salesInvoiceCustomerNumber?: Maybe<Scalars['String']['output']>;
  /** Sales invoice date */
  salesInvoiceDate?: Maybe<Scalars['DateTime']['output']>;
  /** Sales invoice fax number */
  salesInvoiceFaxNumber?: Maybe<Scalars['String']['output']>;
  /** Sales invoice first name */
  salesInvoiceFirstName?: Maybe<Scalars['String']['output']>;
  /** Sales invoice identifier */
  salesInvoiceId?: Maybe<Scalars['ID']['output']>;
  /** Sales invoice identifier */
  salesInvoiceId2?: Maybe<Scalars['ID']['output']>;
  /** Sales invoice country ISO code */
  salesInvoiceIso?: Maybe<Scalars['String']['output']>;
  /** Sales invoice last name */
  salesInvoiceLastName?: Maybe<Scalars['String']['output']>;
  /** Sales invoice number */
  salesInvoiceNumber?: Maybe<Scalars['String']['output']>;
  /** Sales invoice payment method identifier */
  salesInvoicePaymentMethodId?: Maybe<Scalars['ID']['output']>;
  /** Sales invoice phone number */
  salesInvoicePhoneNumber?: Maybe<Scalars['String']['output']>;
  /** Sales invoice postal code */
  salesInvoicePostalCode?: Maybe<Scalars['String']['output']>;
  /** Sales invoice salutation */
  salesInvoiceSalutation?: Maybe<Scalars['String']['output']>;
  /** Shipment type */
  salesInvoiceShippingMethodId?: Maybe<Scalars['ID']['output']>;
  /** Sales invoice street address */
  salesInvoiceStreet?: Maybe<Scalars['String']['output']>;
  /** Sales invoice title */
  salesInvoiceTitle?: Maybe<Scalars['String']['output']>;
  /** VAT identifier */
  salesInvoiceVatIdNumber?: Maybe<Scalars['String']['output']>;
  /** Sales order customer VAT identifier */
  salesOrderCustomerVatIdNumber?: Maybe<Scalars['String']['output']>;
  /** Sales order departure country currency conversion factor */
  salesOrderDepartureCountryCurrencyFactor?: Maybe<Scalars['Decimal']['output']>;
  /** Sales order departure country currency ISO code */
  salesOrderDepartureCountryCurrencyIso?: Maybe<Scalars['String']['output']>;
  /** Sales order identifier */
  salesOrderId?: Maybe<Scalars['ID']['output']>;
  /** Sales order number */
  salesOrderNumber?: Maybe<Scalars['String']['output']>;
  /** Shipment type */
  salesOrderShippingMethodId?: Maybe<Scalars['ID']['output']>;
  /** Sales order total gross amount */
  salesOrderTotalGrossAmount?: Maybe<Scalars['Decimal']['output']>;
  /** Sales order total net amount */
  salesOrderTotalNetAmount?: Maybe<Scalars['Decimal']['output']>;
  /** VAT identifier */
  salesOrderVatIdNumber?: Maybe<Scalars['String']['output']>;
  /** Service date */
  serviceDate?: Maybe<Scalars['DateTime']['output']>;
  /** Shipment additional address line */
  shipmentAdditionalAddressLine?: Maybe<Scalars['String']['output']>;
  /** Shipment city */
  shipmentCity?: Maybe<Scalars['String']['output']>;
  /** Shipment company name */
  shipmentCompany?: Maybe<Scalars['String']['output']>;
  /** Shipment country */
  shipmentCountry?: Maybe<Scalars['String']['output']>;
  /** Shipment country ISO code */
  shipmentCountryIso?: Maybe<Scalars['String']['output']>;
  /** Shipment fax number */
  shipmentFaxNumber?: Maybe<Scalars['String']['output']>;
  /** Shipment first name */
  shipmentFirstName?: Maybe<Scalars['String']['output']>;
  /** Shipment last name */
  shipmentLastName?: Maybe<Scalars['String']['output']>;
  /** Shipment phone number */
  shipmentPhoneNumber?: Maybe<Scalars['String']['output']>;
  /** Shipment postal code */
  shipmentPostalCode?: Maybe<Scalars['String']['output']>;
  /** Shipment salutation */
  shipmentSalutation?: Maybe<Scalars['String']['output']>;
  /** Shipment street address */
  shipmentStreet?: Maybe<Scalars['String']['output']>;
  /** Shipment title */
  shipmentTitle?: Maybe<Scalars['String']['output']>;
  /** Shipment VAT identifier */
  shipmentVatIdNumber?: Maybe<Scalars['String']['output']>;
  /** Tax setting */
  taxSetting?: Maybe<Scalars['Int']['output']>;
  /** Total gross amount */
  totalGrossAmount: Scalars['Decimal']['output'];
};

export type SalesInvoiceCorrectionInternalFilterInput = {
  /** Accounts receivable number */
  accountsReceivableNumber?: InputMaybe<ComparableNullableOfInt32OperationFilterInput>;
  and?: InputMaybe<Array<SalesInvoiceCorrectionInternalFilterInput>>;
  /** Cancelled sales invoice identifier */
  cancelledSalesInvoiceId?: InputMaybe<ComparableRechnungKeyOperationFilterInput>;
  /** Company identifier */
  companyId?: InputMaybe<ComparableFirmaKeyOperationFilterInput>;
  /** Date when the order was created in the ERP system */
  createdInErpDate?: InputMaybe<ComparableNullableOfDateTimeOffsetOperationFilterInput>;
  /** Currency conversion factor */
  currencyFactor?: InputMaybe<ComparableDecimalOperationFilterInput>;
  /** Currency ISO code */
  currencyIso?: InputMaybe<StringOperationFilterInput>;
  /** Customer email address */
  customerAddressEmailAddress?: InputMaybe<StringOperationFilterInput>;
  /** Customer address country ISO code */
  customerAddressIso?: InputMaybe<StringOperationFilterInput>;
  /** Customer address VAT identifier */
  customerAddressVatIdNumber?: InputMaybe<StringOperationFilterInput>;
  /** Customer city */
  customerCity?: InputMaybe<StringOperationFilterInput>;
  /** Customer company name */
  customerCompany?: InputMaybe<StringOperationFilterInput>;
  /** Customer country */
  customerCountry?: InputMaybe<StringOperationFilterInput>;
  /** Customer fax number */
  customerFaxNumber?: InputMaybe<StringOperationFilterInput>;
  /** Customer first name */
  customerFirstName?: InputMaybe<StringOperationFilterInput>;
  /** Customer group identifier */
  customerGroupId?: InputMaybe<ComparableKundenGruppeKeyOperationFilterInput>;
  /** Customer identifier */
  customerId?: InputMaybe<ComparableKundeKeyOperationFilterInput>;
  /** Customer last name */
  customerLastName?: InputMaybe<StringOperationFilterInput>;
  /** Customer number */
  customerNumber?: InputMaybe<StringOperationFilterInput>;
  /** Customer payment due date in days */
  customerPaymentDueDateInDays?: InputMaybe<ComparableNullableOfInt32OperationFilterInput>;
  /** Customer phone number */
  customerPhoneNumber?: InputMaybe<StringOperationFilterInput>;
  /** Customer postal code */
  customerPostalCode?: InputMaybe<StringOperationFilterInput>;
  /** Customer salutation */
  customerSalutation?: InputMaybe<StringOperationFilterInput>;
  /** Customer street address */
  customerStreet?: InputMaybe<StringOperationFilterInput>;
  /** Customer title */
  customerTitle?: InputMaybe<StringOperationFilterInput>;
  /** Customer VAT identifier */
  customerVatIdNumber?: InputMaybe<StringOperationFilterInput>;
  /** Delivery date */
  deliveryDate?: InputMaybe<ComparableNullableOfDateTimeOffsetOperationFilterInput>;
  /** Departure country currency conversion factor */
  departureCountryCurrencyFactor?: InputMaybe<ComparableNullableOfDecimalOperationFilterInput>;
  /** Departure country currency ISO code */
  departureCountryCurrencyIso?: InputMaybe<StringOperationFilterInput>;
  /** Departure country ISO code */
  departureCountryIso?: InputMaybe<StringOperationFilterInput>;
  /** Deposit information */
  deposit?: InputMaybe<StringOperationFilterInput>;
  /** Delivery note count */
  dropShippingDeliveryNoteCount?: InputMaybe<ComparableInt32OperationFilterInput>;
  /** External order number */
  externalOrderNumber?: InputMaybe<StringOperationFilterInput>;
  /** Indicates if this is a storno (cancellation) */
  isCancelled?: InputMaybe<StringOperationFilterInput>;
  /** Last shipping date */
  lastShippingDate?: InputMaybe<ComparableNullableOfDateTimeOffsetOperationFilterInput>;
  or?: InputMaybe<Array<SalesInvoiceCorrectionInternalFilterInput>>;
  /** Payment method */
  paymentMethod?: InputMaybe<StringOperationFilterInput>;
  /** Payment method */
  paymentMethodId?: InputMaybe<ComparableZahlungsartKeyOperationFilterInput>;
  /** Payment method name */
  paymentMethodName?: InputMaybe<StringOperationFilterInput>;
  /** Platform identifier */
  platformId?: InputMaybe<ComparablePlattformKeyOperationFilterInput>;
  /** Platform identifier */
  platformIdentifier?: InputMaybe<StringOperationFilterInput>;
  /** Sales invoice additional address line */
  salesInvoiceAdditionalAddressLine?: InputMaybe<StringOperationFilterInput>;
  /** Sales invoice city */
  salesInvoiceCity?: InputMaybe<StringOperationFilterInput>;
  /** Sales invoice company name */
  salesInvoiceCompany?: InputMaybe<StringOperationFilterInput>;
  /** Sales invoice correction date */
  salesInvoiceCorrectionDate?: InputMaybe<ComparableDateTimeOffsetOperationFilterInput>;
  /** Sales invoice correction identifier */
  salesInvoiceCorrectionId?: InputMaybe<ComparableGutschriftKeyOperationFilterInput>;
  /** Sales invoice correction number */
  salesInvoiceCorrectionNumber?: InputMaybe<StringOperationFilterInput>;
  /** Sales invoice correction payment method identifier */
  salesInvoiceCorrectionPaymentMethodId?: InputMaybe<ComparableZahlungsartKeyOperationFilterInput>;
  /** Sales invoice country */
  salesInvoiceCountry?: InputMaybe<StringOperationFilterInput>;
  /** Customer number */
  salesInvoiceCustomerNumber?: InputMaybe<StringOperationFilterInput>;
  /** Sales invoice date */
  salesInvoiceDate?: InputMaybe<ComparableNullableOfDateTimeOffsetOperationFilterInput>;
  /** Sales invoice fax number */
  salesInvoiceFaxNumber?: InputMaybe<StringOperationFilterInput>;
  /** Sales invoice first name */
  salesInvoiceFirstName?: InputMaybe<StringOperationFilterInput>;
  /** Sales invoice identifier */
  salesInvoiceId?: InputMaybe<ComparableRechnungKeyOperationFilterInput>;
  /** Sales invoice identifier */
  salesInvoiceId2?: InputMaybe<ComparableRechnungKeyOperationFilterInput>;
  /** Sales invoice country ISO code */
  salesInvoiceIso?: InputMaybe<StringOperationFilterInput>;
  /** Sales invoice last name */
  salesInvoiceLastName?: InputMaybe<StringOperationFilterInput>;
  /** Sales invoice number */
  salesInvoiceNumber?: InputMaybe<StringOperationFilterInput>;
  /** Sales invoice payment method identifier */
  salesInvoicePaymentMethodId?: InputMaybe<ComparableZahlungsartKeyOperationFilterInput>;
  /** Sales invoice phone number */
  salesInvoicePhoneNumber?: InputMaybe<StringOperationFilterInput>;
  /** Sales invoice postal code */
  salesInvoicePostalCode?: InputMaybe<StringOperationFilterInput>;
  /** Sales invoice salutation */
  salesInvoiceSalutation?: InputMaybe<StringOperationFilterInput>;
  /** Shipment type */
  salesInvoiceShippingMethodId?: InputMaybe<ComparableVersandartKeyOperationFilterInput>;
  /** Sales invoice street address */
  salesInvoiceStreet?: InputMaybe<StringOperationFilterInput>;
  /** Sales invoice title */
  salesInvoiceTitle?: InputMaybe<StringOperationFilterInput>;
  /** VAT identifier */
  salesInvoiceVatIdNumber?: InputMaybe<StringOperationFilterInput>;
  /** Sales order customer VAT identifier */
  salesOrderCustomerVatIdNumber?: InputMaybe<StringOperationFilterInput>;
  /** Sales order departure country currency conversion factor */
  salesOrderDepartureCountryCurrencyFactor?: InputMaybe<ComparableNullableOfDecimalOperationFilterInput>;
  /** Sales order departure country currency ISO code */
  salesOrderDepartureCountryCurrencyIso?: InputMaybe<StringOperationFilterInput>;
  /** Sales order identifier */
  salesOrderId?: InputMaybe<ComparableVerkaufAuftragKeyOperationFilterInput>;
  /** Sales order number */
  salesOrderNumber?: InputMaybe<StringOperationFilterInput>;
  /** Shipment type */
  salesOrderShippingMethodId?: InputMaybe<ComparableVersandartKeyOperationFilterInput>;
  /** Sales order total gross amount */
  salesOrderTotalGrossAmount?: InputMaybe<ComparableNullableOfDecimalOperationFilterInput>;
  /** Sales order total net amount */
  salesOrderTotalNetAmount?: InputMaybe<ComparableNullableOfDecimalOperationFilterInput>;
  /** VAT identifier */
  salesOrderVatIdNumber?: InputMaybe<StringOperationFilterInput>;
  /** Service date */
  serviceDate?: InputMaybe<ComparableNullableOfDateTimeOffsetOperationFilterInput>;
  /** Shipment additional address line */
  shipmentAdditionalAddressLine?: InputMaybe<StringOperationFilterInput>;
  /** Shipment city */
  shipmentCity?: InputMaybe<StringOperationFilterInput>;
  /** Shipment company name */
  shipmentCompany?: InputMaybe<StringOperationFilterInput>;
  /** Shipment country */
  shipmentCountry?: InputMaybe<StringOperationFilterInput>;
  /** Shipment country ISO code */
  shipmentCountryIso?: InputMaybe<StringOperationFilterInput>;
  /** Shipment fax number */
  shipmentFaxNumber?: InputMaybe<StringOperationFilterInput>;
  /** Shipment first name */
  shipmentFirstName?: InputMaybe<StringOperationFilterInput>;
  /** Shipment last name */
  shipmentLastName?: InputMaybe<StringOperationFilterInput>;
  /** Shipment phone number */
  shipmentPhoneNumber?: InputMaybe<StringOperationFilterInput>;
  /** Shipment postal code */
  shipmentPostalCode?: InputMaybe<StringOperationFilterInput>;
  /** Shipment salutation */
  shipmentSalutation?: InputMaybe<StringOperationFilterInput>;
  /** Shipment street address */
  shipmentStreet?: InputMaybe<StringOperationFilterInput>;
  /** Shipment title */
  shipmentTitle?: InputMaybe<StringOperationFilterInput>;
  /** Shipment VAT identifier */
  shipmentVatIdNumber?: InputMaybe<StringOperationFilterInput>;
  /** Tax setting */
  taxSetting?: InputMaybe<ComparableNullableOfInt32OperationFilterInput>;
  /** Total gross amount */
  totalGrossAmount?: InputMaybe<ComparableDecimalOperationFilterInput>;
};

export type SalesInvoiceCorrectionInternalSortInput = {
  /** Accounts receivable number */
  accountsReceivableNumber?: InputMaybe<SortEnumType>;
  /** Cancelled sales invoice identifier */
  cancelledSalesInvoiceId?: InputMaybe<RechnungKeySortInput>;
  /** Company identifier */
  companyId?: InputMaybe<FirmaKeySortInput>;
  /** Date when the order was created in the ERP system */
  createdInErpDate?: InputMaybe<SortEnumType>;
  /** Currency conversion factor */
  currencyFactor?: InputMaybe<SortEnumType>;
  /** Currency ISO code */
  currencyIso?: InputMaybe<SortEnumType>;
  /** Customer email address */
  customerAddressEmailAddress?: InputMaybe<SortEnumType>;
  /** Customer address country ISO code */
  customerAddressIso?: InputMaybe<SortEnumType>;
  /** Customer address VAT identifier */
  customerAddressVatIdNumber?: InputMaybe<SortEnumType>;
  /** Customer city */
  customerCity?: InputMaybe<SortEnumType>;
  /** Customer company name */
  customerCompany?: InputMaybe<SortEnumType>;
  /** Customer country */
  customerCountry?: InputMaybe<SortEnumType>;
  /** Customer fax number */
  customerFaxNumber?: InputMaybe<SortEnumType>;
  /** Customer first name */
  customerFirstName?: InputMaybe<SortEnumType>;
  /** Customer group identifier */
  customerGroupId?: InputMaybe<KundenGruppeKeySortInput>;
  /** Customer identifier */
  customerId?: InputMaybe<KundeKeySortInput>;
  /** Customer last name */
  customerLastName?: InputMaybe<SortEnumType>;
  /** Customer number */
  customerNumber?: InputMaybe<SortEnumType>;
  /** Customer payment due date in days */
  customerPaymentDueDateInDays?: InputMaybe<SortEnumType>;
  /** Customer phone number */
  customerPhoneNumber?: InputMaybe<SortEnumType>;
  /** Customer postal code */
  customerPostalCode?: InputMaybe<SortEnumType>;
  /** Customer salutation */
  customerSalutation?: InputMaybe<SortEnumType>;
  /** Customer street address */
  customerStreet?: InputMaybe<SortEnumType>;
  /** Customer title */
  customerTitle?: InputMaybe<SortEnumType>;
  /** Customer VAT identifier */
  customerVatIdNumber?: InputMaybe<SortEnumType>;
  /** Delivery date */
  deliveryDate?: InputMaybe<SortEnumType>;
  /** Departure country currency conversion factor */
  departureCountryCurrencyFactor?: InputMaybe<SortEnumType>;
  /** Departure country currency ISO code */
  departureCountryCurrencyIso?: InputMaybe<SortEnumType>;
  /** Departure country ISO code */
  departureCountryIso?: InputMaybe<SortEnumType>;
  /** Deposit information */
  deposit?: InputMaybe<SortEnumType>;
  /** Delivery note count */
  dropShippingDeliveryNoteCount?: InputMaybe<SortEnumType>;
  /** External order number */
  externalOrderNumber?: InputMaybe<SortEnumType>;
  /** Indicates if this is a storno (cancellation) */
  isCancelled?: InputMaybe<SortEnumType>;
  /** Last shipping date */
  lastShippingDate?: InputMaybe<SortEnumType>;
  /** Payment method */
  paymentMethod?: InputMaybe<SortEnumType>;
  /** Payment method */
  paymentMethodId?: InputMaybe<ZahlungsartKeySortInput>;
  /** Payment method name */
  paymentMethodName?: InputMaybe<SortEnumType>;
  /** Platform identifier */
  platformId?: InputMaybe<PlattformKeySortInput>;
  /** Platform identifier */
  platformIdentifier?: InputMaybe<SortEnumType>;
  /** Sales invoice additional address line */
  salesInvoiceAdditionalAddressLine?: InputMaybe<SortEnumType>;
  /** Sales invoice city */
  salesInvoiceCity?: InputMaybe<SortEnumType>;
  /** Sales invoice company name */
  salesInvoiceCompany?: InputMaybe<SortEnumType>;
  /** Sales invoice correction date */
  salesInvoiceCorrectionDate?: InputMaybe<SortEnumType>;
  /** Sales invoice correction identifier */
  salesInvoiceCorrectionId?: InputMaybe<GutschriftKeySortInput>;
  /** Sales invoice correction number */
  salesInvoiceCorrectionNumber?: InputMaybe<SortEnumType>;
  /** Sales invoice correction payment method identifier */
  salesInvoiceCorrectionPaymentMethodId?: InputMaybe<ZahlungsartKeySortInput>;
  /** Sales invoice country */
  salesInvoiceCountry?: InputMaybe<SortEnumType>;
  /** Customer number */
  salesInvoiceCustomerNumber?: InputMaybe<SortEnumType>;
  /** Sales invoice date */
  salesInvoiceDate?: InputMaybe<SortEnumType>;
  /** Sales invoice fax number */
  salesInvoiceFaxNumber?: InputMaybe<SortEnumType>;
  /** Sales invoice first name */
  salesInvoiceFirstName?: InputMaybe<SortEnumType>;
  /** Sales invoice identifier */
  salesInvoiceId?: InputMaybe<RechnungKeySortInput>;
  /** Sales invoice identifier */
  salesInvoiceId2?: InputMaybe<RechnungKeySortInput>;
  /** Sales invoice country ISO code */
  salesInvoiceIso?: InputMaybe<SortEnumType>;
  /** Sales invoice last name */
  salesInvoiceLastName?: InputMaybe<SortEnumType>;
  /** Sales invoice number */
  salesInvoiceNumber?: InputMaybe<SortEnumType>;
  /** Sales invoice payment method identifier */
  salesInvoicePaymentMethodId?: InputMaybe<ZahlungsartKeySortInput>;
  /** Sales invoice phone number */
  salesInvoicePhoneNumber?: InputMaybe<SortEnumType>;
  /** Sales invoice postal code */
  salesInvoicePostalCode?: InputMaybe<SortEnumType>;
  /** Sales invoice salutation */
  salesInvoiceSalutation?: InputMaybe<SortEnumType>;
  /** Shipment type */
  salesInvoiceShippingMethodId?: InputMaybe<VersandartKeySortInput>;
  /** Sales invoice street address */
  salesInvoiceStreet?: InputMaybe<SortEnumType>;
  /** Sales invoice title */
  salesInvoiceTitle?: InputMaybe<SortEnumType>;
  /** VAT identifier */
  salesInvoiceVatIdNumber?: InputMaybe<SortEnumType>;
  /** Sales order customer VAT identifier */
  salesOrderCustomerVatIdNumber?: InputMaybe<SortEnumType>;
  /** Sales order departure country currency conversion factor */
  salesOrderDepartureCountryCurrencyFactor?: InputMaybe<SortEnumType>;
  /** Sales order departure country currency ISO code */
  salesOrderDepartureCountryCurrencyIso?: InputMaybe<SortEnumType>;
  /** Sales order identifier */
  salesOrderId?: InputMaybe<VerkaufAuftragKeySortInput>;
  /** Sales order number */
  salesOrderNumber?: InputMaybe<SortEnumType>;
  /** Shipment type */
  salesOrderShippingMethodId?: InputMaybe<VersandartKeySortInput>;
  /** Sales order total gross amount */
  salesOrderTotalGrossAmount?: InputMaybe<SortEnumType>;
  /** Sales order total net amount */
  salesOrderTotalNetAmount?: InputMaybe<SortEnumType>;
  /** VAT identifier */
  salesOrderVatIdNumber?: InputMaybe<SortEnumType>;
  /** Service date */
  serviceDate?: InputMaybe<SortEnumType>;
  /** Shipment additional address line */
  shipmentAdditionalAddressLine?: InputMaybe<SortEnumType>;
  /** Shipment city */
  shipmentCity?: InputMaybe<SortEnumType>;
  /** Shipment company name */
  shipmentCompany?: InputMaybe<SortEnumType>;
  /** Shipment country */
  shipmentCountry?: InputMaybe<SortEnumType>;
  /** Shipment country ISO code */
  shipmentCountryIso?: InputMaybe<SortEnumType>;
  /** Shipment fax number */
  shipmentFaxNumber?: InputMaybe<SortEnumType>;
  /** Shipment first name */
  shipmentFirstName?: InputMaybe<SortEnumType>;
  /** Shipment last name */
  shipmentLastName?: InputMaybe<SortEnumType>;
  /** Shipment phone number */
  shipmentPhoneNumber?: InputMaybe<SortEnumType>;
  /** Shipment postal code */
  shipmentPostalCode?: InputMaybe<SortEnumType>;
  /** Shipment salutation */
  shipmentSalutation?: InputMaybe<SortEnumType>;
  /** Shipment street address */
  shipmentStreet?: InputMaybe<SortEnumType>;
  /** Shipment title */
  shipmentTitle?: InputMaybe<SortEnumType>;
  /** Shipment VAT identifier */
  shipmentVatIdNumber?: InputMaybe<SortEnumType>;
  /** Tax setting */
  taxSetting?: InputMaybe<SortEnumType>;
  /** Total gross amount */
  totalGrossAmount?: InputMaybe<SortEnumType>;
};

/** Invoice correction line item for M&A system */
export type SalesInvoiceCorrectionLineItemInternal = {
  /** Sales order parts list identifier */
  billOfMaterialsSalesOrderLineItemId?: Maybe<Scalars['ID']['output']>;
  /** Discount amount */
  discount: Scalars['Decimal']['output'];
  /** Item identifier */
  itemId?: Maybe<Scalars['ID']['output']>;
  /** Item purchase price net */
  itemPurchasePriceNet?: Maybe<Scalars['Decimal']['output']>;
  /** Item volume */
  itemVolume?: Maybe<Scalars['Decimal']['output']>;
  /** Item weight */
  itemWeight?: Maybe<Scalars['Decimal']['output']>;
  /** Sales invoice correction line item name */
  lineItemName?: Maybe<Scalars['String']['output']>;
  /** Line item type */
  lineItemType?: Maybe<Scalars['Byte']['output']>;
  /** Parent item identifier */
  parentItemId?: Maybe<Scalars['ID']['output']>;
  /** Product group identifier */
  productGroupId?: Maybe<Scalars['ID']['output']>;
  /** Product group name */
  productGroupName?: Maybe<Scalars['String']['output']>;
  /** Quantity */
  quantity: Scalars['Decimal']['output'];
  /** Sales invoice correction line item identifier */
  salesInvoiceCorrectionLineItemId: Scalars['ID']['output'];
  /** Sales invoice line item identifier */
  salesInvoiceLineItemId?: Maybe<Scalars['ID']['output']>;
  /** Sales order line item identifier */
  salesOrderLineItemId?: Maybe<Scalars['ID']['output']>;
  /** Sales order item purchase price net */
  salesOrderLineItemPurchasePriceNet?: Maybe<Scalars['Decimal']['output']>;
  /** Sales price gross */
  salesPriceGross: Scalars['Decimal']['output'];
  /** Sales price net */
  salesPriceNet: Scalars['Decimal']['output'];
  /** Stock keeping unit */
  sku?: Maybe<Scalars['String']['output']>;
  /** Taric code */
  taric?: Maybe<Scalars['String']['output']>;
  /** Tax class identifier */
  taxClassId?: Maybe<Scalars['ID']['output']>;
  /** Value added tax rate */
  taxRate: Scalars['Decimal']['output'];
  /** Warehouse identifier */
  warehouseId?: Maybe<Scalars['ID']['output']>;
};

export type SalesInvoiceCorrectionLineItemInternalFilterInput = {
  and?: InputMaybe<Array<SalesInvoiceCorrectionLineItemInternalFilterInput>>;
  /** Sales order parts list identifier */
  billOfMaterialsSalesOrderLineItemId?: InputMaybe<ComparableVerkaufAuftragPositionKeyOperationFilterInput>;
  /** Discount amount */
  discount?: InputMaybe<ComparableDecimalOperationFilterInput>;
  /** Item identifier */
  itemId?: InputMaybe<ComparableArtikelKeyOperationFilterInput>;
  /** Item purchase price net */
  itemPurchasePriceNet?: InputMaybe<ComparableNullableOfDecimalOperationFilterInput>;
  /** Item volume */
  itemVolume?: InputMaybe<ComparableNullableOfDecimalOperationFilterInput>;
  /** Item weight */
  itemWeight?: InputMaybe<ComparableNullableOfDecimalOperationFilterInput>;
  /** Sales invoice correction line item name */
  lineItemName?: InputMaybe<StringOperationFilterInput>;
  /** Line item type */
  lineItemType?: InputMaybe<ComparableNullableOfByteOperationFilterInput>;
  or?: InputMaybe<Array<SalesInvoiceCorrectionLineItemInternalFilterInput>>;
  /** Parent item identifier */
  parentItemId?: InputMaybe<ComparableArtikelKeyOperationFilterInput>;
  /** Product group identifier */
  productGroupId?: InputMaybe<ComparableWarengruppeKeyOperationFilterInput>;
  /** Product group name */
  productGroupName?: InputMaybe<StringOperationFilterInput>;
  /** Quantity */
  quantity?: InputMaybe<ComparableDecimalOperationFilterInput>;
  /** Sales invoice correction line item identifier */
  salesInvoiceCorrectionLineItemId?: InputMaybe<ComparableGutschriftPosKeyOperationFilterInput>;
  /** Sales invoice line item identifier */
  salesInvoiceLineItemId?: InputMaybe<ComparableRechnungPositionKeyOperationFilterInput>;
  /** Sales order line item identifier */
  salesOrderLineItemId?: InputMaybe<ComparableVerkaufAuftragKeyOperationFilterInput>;
  /** Sales order item purchase price net */
  salesOrderLineItemPurchasePriceNet?: InputMaybe<ComparableNullableOfDecimalOperationFilterInput>;
  /** Sales price gross */
  salesPriceGross?: InputMaybe<ComparableDecimalOperationFilterInput>;
  /** Sales price net */
  salesPriceNet?: InputMaybe<ComparableDecimalOperationFilterInput>;
  /** Stock keeping unit */
  sku?: InputMaybe<StringOperationFilterInput>;
  /** Taric code */
  taric?: InputMaybe<StringOperationFilterInput>;
  /** Tax class identifier */
  taxClassId?: InputMaybe<ComparableSteuerklasseKeyOperationFilterInput>;
  /** Value added tax rate */
  taxRate?: InputMaybe<ComparableDecimalOperationFilterInput>;
  /** Warehouse identifier */
  warehouseId?: InputMaybe<ComparableWarenlagerKeyOperationFilterInput>;
};

export type SalesInvoiceCorrectionLineItemInternalSortInput = {
  /** Sales order parts list identifier */
  billOfMaterialsSalesOrderLineItemId?: InputMaybe<VerkaufAuftragPositionKeySortInput>;
  /** Discount amount */
  discount?: InputMaybe<SortEnumType>;
  /** Item identifier */
  itemId?: InputMaybe<ArtikelKeySortInput>;
  /** Item purchase price net */
  itemPurchasePriceNet?: InputMaybe<SortEnumType>;
  /** Item volume */
  itemVolume?: InputMaybe<SortEnumType>;
  /** Item weight */
  itemWeight?: InputMaybe<SortEnumType>;
  /** Sales invoice correction line item name */
  lineItemName?: InputMaybe<SortEnumType>;
  /** Line item type */
  lineItemType?: InputMaybe<SortEnumType>;
  /** Parent item identifier */
  parentItemId?: InputMaybe<ArtikelKeySortInput>;
  /** Product group identifier */
  productGroupId?: InputMaybe<WarengruppeKeySortInput>;
  /** Product group name */
  productGroupName?: InputMaybe<SortEnumType>;
  /** Quantity */
  quantity?: InputMaybe<SortEnumType>;
  /** Sales invoice correction line item identifier */
  salesInvoiceCorrectionLineItemId?: InputMaybe<GutschriftPosKeySortInput>;
  /** Sales invoice line item identifier */
  salesInvoiceLineItemId?: InputMaybe<RechnungPositionKeySortInput>;
  /** Sales order line item identifier */
  salesOrderLineItemId?: InputMaybe<VerkaufAuftragKeySortInput>;
  /** Sales order item purchase price net */
  salesOrderLineItemPurchasePriceNet?: InputMaybe<SortEnumType>;
  /** Sales price gross */
  salesPriceGross?: InputMaybe<SortEnumType>;
  /** Sales price net */
  salesPriceNet?: InputMaybe<SortEnumType>;
  /** Stock keeping unit */
  sku?: InputMaybe<SortEnumType>;
  /** Taric code */
  taric?: InputMaybe<SortEnumType>;
  /** Tax class identifier */
  taxClassId?: InputMaybe<SteuerklasseKeySortInput>;
  /** Value added tax rate */
  taxRate?: InputMaybe<SortEnumType>;
  /** Warehouse identifier */
  warehouseId?: InputMaybe<WarenlagerKeySortInput>;
};

/** Single row of the invoice corrections overview table */
export type SalesInvoiceCorrectionListItem = {
  /** Billing address additional address line */
  billingAddressAdditionalAddressLine?: Maybe<Scalars['String']['output']>;
  /** Billing address additional company line */
  billingAddressAdditionalCompanyLine?: Maybe<Scalars['String']['output']>;
  /** Billing address city */
  billingAddressCity?: Maybe<Scalars['String']['output']>;
  /** Billing address company */
  billingAddressCompany?: Maybe<Scalars['String']['output']>;
  /** Billing address country name */
  billingAddressCountryName?: Maybe<Scalars['String']['output']>;
  /** Billing address email address */
  billingAddressEmailAddress?: Maybe<Scalars['String']['output']>;
  /** Billing address fax number */
  billingAddressFax?: Maybe<Scalars['String']['output']>;
  /** Billing address first name */
  billingAddressFirstName?: Maybe<Scalars['String']['output']>;
  /** Billing address last name */
  billingAddressLastName?: Maybe<Scalars['String']['output']>;
  /** Billing address phone number */
  billingAddressPhoneNumber?: Maybe<Scalars['String']['output']>;
  /** Billing address postal code */
  billingAddressPostalCode?: Maybe<Scalars['String']['output']>;
  /** Billing address state */
  billingAddressState?: Maybe<Scalars['String']['output']>;
  /** Billing address street */
  billingAddressStreet?: Maybe<Scalars['String']['output']>;
  /** Cancellation comment */
  cancellationComment?: Maybe<Scalars['String']['output']>;
  /** Cancellation reason */
  cancellationReason?: Maybe<Scalars['String']['output']>;
  /** Name of the user who cancelled the invoice correction */
  cancellationUserName?: Maybe<Scalars['String']['output']>;
  /** Date when the invoice correction was cancelled */
  cancelledDate?: Maybe<Scalars['DateTime']['output']>;
  /** Comment of the sales invoice correction */
  comment?: Maybe<Scalars['String']['output']>;
  /** CompanyId */
  companyId?: Maybe<Scalars['ID']['output']>;
  /** Created by user ID */
  createdByUserId?: Maybe<Scalars['ID']['output']>;
  /** Currency ISO code */
  currencyIso?: Maybe<Scalars['String']['output']>;
  /** Name of the customer group */
  customerGroupName?: Maybe<Scalars['String']['output']>;
  /** Number of the related customer */
  customerNumber?: Maybe<Scalars['String']['output']>;
  /** eBay user name */
  ebayUsername?: Maybe<Scalars['String']['output']>;
  /** Unique identifier of the invoice correction */
  id: Scalars['ID']['output'];
  /** Date when the invoice correction was first sent via e-mail */
  mailDate?: Maybe<Scalars['DateTime']['output']>;
  /**
   * DEPRECATED: do not use; use salesChannelId instead. Raw platform key (kPlattform); kept only as the source for salesChannelId.
   * @deprecated Do not use; use salesChannelId instead.
   */
  platformId?: Maybe<Scalars['ID']['output']>;
  /** Date when the invoice correction was first printed */
  printDate?: Maybe<Scalars['DateTime']['output']>;
  /** The revenue account of the invoice correction */
  revenueAccount?: Maybe<Scalars['String']['output']>;
  /** Sales channel of the invoice correction */
  salesChannelId?: Maybe<Scalars['ID']['output']>;
  /** Comment of the related invoice */
  salesInvoiceComment?: Maybe<Scalars['String']['output']>;
  /** Date when the invoice correction was created */
  salesInvoiceCorrectionDate?: Maybe<Scalars['DateTime']['output']>;
  /** Entry number of the invoice correction */
  salesInvoiceCorrectionNumber?: Maybe<Scalars['String']['output']>;
  /** Entry number of the related invoice */
  salesInvoiceNumber: Scalars['String']['output'];
  /** Shipment address additional address line */
  shipmentAddressAdditionalAddressLine?: Maybe<Scalars['String']['output']>;
  /** Shipment address additional company line */
  shipmentAddressAdditionalCompanyLine?: Maybe<Scalars['String']['output']>;
  /** Shipment address city */
  shipmentAddressCity?: Maybe<Scalars['String']['output']>;
  /** Shipment address company */
  shipmentAddressCompany?: Maybe<Scalars['String']['output']>;
  /** Shipment address country name */
  shipmentAddressCountryName?: Maybe<Scalars['String']['output']>;
  /** Shipment address email address */
  shipmentAddressEmailAddress?: Maybe<Scalars['String']['output']>;
  /** Shipment address fax number */
  shipmentAddressFax?: Maybe<Scalars['String']['output']>;
  /** Shipment address first name */
  shipmentAddressFirstName?: Maybe<Scalars['String']['output']>;
  /** Shipment address last name */
  shipmentAddressLastName?: Maybe<Scalars['String']['output']>;
  /** Shipment address phone number */
  shipmentAddressPhoneNumber?: Maybe<Scalars['String']['output']>;
  /** Shipment address postal code */
  shipmentAddressPostalCode?: Maybe<Scalars['String']['output']>;
  /** Shipment address state */
  shipmentAddressState?: Maybe<Scalars['String']['output']>;
  /** Shipment address street */
  shipmentAddressStreet?: Maybe<Scalars['String']['output']>;
  /**
   * DEPRECATED: do not use; use salesChannelId instead. Raw shop key (kShop); kept only as the source for salesChannelId.
   * @deprecated Do not use; use salesChannelId instead.
   */
  shopId?: Maybe<Scalars['ID']['output']>;
  /** Short text of the invoice collection */
  shortText?: Maybe<Scalars['String']['output']>;
  /** Status text of the invoice correction */
  status?: Maybe<Scalars['String']['output']>;
  /** Total gross amount of the invoice correction */
  totalGrossAmount: Scalars['Decimal']['output'];
  /** Total net amount of the invoice correction */
  totalNetAmount: Scalars['Decimal']['output'];
};

/** Single row of the invoice corrections overview table */
export type SalesInvoiceCorrectionListItemFilterInput = {
  and?: InputMaybe<Array<SalesInvoiceCorrectionListItemFilterInput>>;
  /** Billing address additional address line */
  billingAddressAdditionalAddressLine?: InputMaybe<StringOperationFilterInput>;
  /** Billing address additional company line */
  billingAddressAdditionalCompanyLine?: InputMaybe<StringOperationFilterInput>;
  /** Billing address city */
  billingAddressCity?: InputMaybe<StringOperationFilterInput>;
  /** Billing address company */
  billingAddressCompany?: InputMaybe<StringOperationFilterInput>;
  /** Billing address country name */
  billingAddressCountryName?: InputMaybe<StringOperationFilterInput>;
  /** Billing address email address */
  billingAddressEmailAddress?: InputMaybe<StringOperationFilterInput>;
  /** Billing address fax number */
  billingAddressFax?: InputMaybe<StringOperationFilterInput>;
  /** Billing address first name */
  billingAddressFirstName?: InputMaybe<StringOperationFilterInput>;
  /** Billing address last name */
  billingAddressLastName?: InputMaybe<StringOperationFilterInput>;
  /** Billing address phone number */
  billingAddressPhoneNumber?: InputMaybe<StringOperationFilterInput>;
  /** Billing address postal code */
  billingAddressPostalCode?: InputMaybe<StringOperationFilterInput>;
  /** Billing address state */
  billingAddressState?: InputMaybe<StringOperationFilterInput>;
  /** Billing address street */
  billingAddressStreet?: InputMaybe<StringOperationFilterInput>;
  /** Cancellation comment */
  cancellationComment?: InputMaybe<StringOperationFilterInput>;
  /** Cancellation reason */
  cancellationReason?: InputMaybe<StringOperationFilterInput>;
  /** Name of the user who cancelled the invoice correction */
  cancellationUserName?: InputMaybe<StringOperationFilterInput>;
  /** Date when the invoice correction was cancelled */
  cancelledDate?: InputMaybe<ComparableNullableOfDateTimeOffsetOperationFilterInput>;
  /** Comment of the sales invoice correction */
  comment?: InputMaybe<StringOperationFilterInput>;
  /** CompanyId */
  companyId?: InputMaybe<ComparableFirmaKeyOperationFilterInput>;
  /** Created by user ID */
  createdByUserId?: InputMaybe<ComparableBenutzerKeyOperationFilterInput>;
  /** Currency ISO code */
  currencyIso?: InputMaybe<StringOperationFilterInput>;
  /** Name of the customer group */
  customerGroupName?: InputMaybe<StringOperationFilterInput>;
  /** Number of the related customer */
  customerNumber?: InputMaybe<StringOperationFilterInput>;
  /** eBay user name */
  ebayUsername?: InputMaybe<StringOperationFilterInput>;
  /** Unique identifier of the invoice correction */
  id?: InputMaybe<ComparableGutschriftKeyOperationFilterInput>;
  /** Date when the invoice correction was first sent via e-mail */
  mailDate?: InputMaybe<ComparableNullableOfDateTimeOffsetOperationFilterInput>;
  or?: InputMaybe<Array<SalesInvoiceCorrectionListItemFilterInput>>;
  /** Date when the invoice correction was first printed */
  printDate?: InputMaybe<ComparableNullableOfDateTimeOffsetOperationFilterInput>;
  /** The revenue account of the invoice correction */
  revenueAccount?: InputMaybe<StringOperationFilterInput>;
  /** Comment of the related invoice */
  salesInvoiceComment?: InputMaybe<StringOperationFilterInput>;
  /** Date when the invoice correction was created */
  salesInvoiceCorrectionDate?: InputMaybe<ComparableNullableOfDateTimeOffsetOperationFilterInput>;
  /** Entry number of the invoice correction */
  salesInvoiceCorrectionNumber?: InputMaybe<StringOperationFilterInput>;
  /** Entry number of the related invoice */
  salesInvoiceNumber?: InputMaybe<StringOperationFilterInput>;
  /** Shipment address additional address line */
  shipmentAddressAdditionalAddressLine?: InputMaybe<StringOperationFilterInput>;
  /** Shipment address additional company line */
  shipmentAddressAdditionalCompanyLine?: InputMaybe<StringOperationFilterInput>;
  /** Shipment address city */
  shipmentAddressCity?: InputMaybe<StringOperationFilterInput>;
  /** Shipment address company */
  shipmentAddressCompany?: InputMaybe<StringOperationFilterInput>;
  /** Shipment address country name */
  shipmentAddressCountryName?: InputMaybe<StringOperationFilterInput>;
  /** Shipment address email address */
  shipmentAddressEmailAddress?: InputMaybe<StringOperationFilterInput>;
  /** Shipment address fax number */
  shipmentAddressFax?: InputMaybe<StringOperationFilterInput>;
  /** Shipment address first name */
  shipmentAddressFirstName?: InputMaybe<StringOperationFilterInput>;
  /** Shipment address last name */
  shipmentAddressLastName?: InputMaybe<StringOperationFilterInput>;
  /** Shipment address phone number */
  shipmentAddressPhoneNumber?: InputMaybe<StringOperationFilterInput>;
  /** Shipment address postal code */
  shipmentAddressPostalCode?: InputMaybe<StringOperationFilterInput>;
  /** Shipment address state */
  shipmentAddressState?: InputMaybe<StringOperationFilterInput>;
  /** Shipment address street */
  shipmentAddressStreet?: InputMaybe<StringOperationFilterInput>;
  /** Short text of the invoice collection */
  shortText?: InputMaybe<StringOperationFilterInput>;
  /** Status text of the invoice correction */
  status?: InputMaybe<StringOperationFilterInput>;
  /** Total gross amount of the invoice correction */
  totalGrossAmount?: InputMaybe<ComparableDecimalOperationFilterInput>;
  /** Total net amount of the invoice correction */
  totalNetAmount?: InputMaybe<ComparableDecimalOperationFilterInput>;
};

/** Single row of the invoice corrections overview table */
export type SalesInvoiceCorrectionListItemSortInput = {
  /** Billing address additional address line */
  billingAddressAdditionalAddressLine?: InputMaybe<SortEnumType>;
  /** Billing address additional company line */
  billingAddressAdditionalCompanyLine?: InputMaybe<SortEnumType>;
  /** Billing address city */
  billingAddressCity?: InputMaybe<SortEnumType>;
  /** Billing address company */
  billingAddressCompany?: InputMaybe<SortEnumType>;
  /** Billing address country name */
  billingAddressCountryName?: InputMaybe<SortEnumType>;
  /** Billing address email address */
  billingAddressEmailAddress?: InputMaybe<SortEnumType>;
  /** Billing address fax number */
  billingAddressFax?: InputMaybe<SortEnumType>;
  /** Billing address first name */
  billingAddressFirstName?: InputMaybe<SortEnumType>;
  /** Billing address last name */
  billingAddressLastName?: InputMaybe<SortEnumType>;
  /** Billing address phone number */
  billingAddressPhoneNumber?: InputMaybe<SortEnumType>;
  /** Billing address postal code */
  billingAddressPostalCode?: InputMaybe<SortEnumType>;
  /** Billing address state */
  billingAddressState?: InputMaybe<SortEnumType>;
  /** Billing address street */
  billingAddressStreet?: InputMaybe<SortEnumType>;
  /** Cancellation comment */
  cancellationComment?: InputMaybe<SortEnumType>;
  /** Cancellation reason */
  cancellationReason?: InputMaybe<SortEnumType>;
  /** Name of the user who cancelled the invoice correction */
  cancellationUserName?: InputMaybe<SortEnumType>;
  /** Date when the invoice correction was cancelled */
  cancelledDate?: InputMaybe<SortEnumType>;
  /** Comment of the sales invoice correction */
  comment?: InputMaybe<SortEnumType>;
  /** CompanyId */
  companyId?: InputMaybe<FirmaKeySortInput>;
  /** Created by user ID */
  createdByUserId?: InputMaybe<BenutzerKeySortInput>;
  /** Currency ISO code */
  currencyIso?: InputMaybe<SortEnumType>;
  /** Name of the customer group */
  customerGroupName?: InputMaybe<SortEnumType>;
  /** Number of the related customer */
  customerNumber?: InputMaybe<SortEnumType>;
  /** eBay user name */
  ebayUsername?: InputMaybe<SortEnumType>;
  /** Unique identifier of the invoice correction */
  id?: InputMaybe<GutschriftKeySortInput>;
  /** Date when the invoice correction was first sent via e-mail */
  mailDate?: InputMaybe<SortEnumType>;
  /** Date when the invoice correction was first printed */
  printDate?: InputMaybe<SortEnumType>;
  /** The revenue account of the invoice correction */
  revenueAccount?: InputMaybe<SortEnumType>;
  /** Comment of the related invoice */
  salesInvoiceComment?: InputMaybe<SortEnumType>;
  /** Date when the invoice correction was created */
  salesInvoiceCorrectionDate?: InputMaybe<SortEnumType>;
  /** Entry number of the invoice correction */
  salesInvoiceCorrectionNumber?: InputMaybe<SortEnumType>;
  /** Entry number of the related invoice */
  salesInvoiceNumber?: InputMaybe<SortEnumType>;
  /** Shipment address additional address line */
  shipmentAddressAdditionalAddressLine?: InputMaybe<SortEnumType>;
  /** Shipment address additional company line */
  shipmentAddressAdditionalCompanyLine?: InputMaybe<SortEnumType>;
  /** Shipment address city */
  shipmentAddressCity?: InputMaybe<SortEnumType>;
  /** Shipment address company */
  shipmentAddressCompany?: InputMaybe<SortEnumType>;
  /** Shipment address country name */
  shipmentAddressCountryName?: InputMaybe<SortEnumType>;
  /** Shipment address email address */
  shipmentAddressEmailAddress?: InputMaybe<SortEnumType>;
  /** Shipment address fax number */
  shipmentAddressFax?: InputMaybe<SortEnumType>;
  /** Shipment address first name */
  shipmentAddressFirstName?: InputMaybe<SortEnumType>;
  /** Shipment address last name */
  shipmentAddressLastName?: InputMaybe<SortEnumType>;
  /** Shipment address phone number */
  shipmentAddressPhoneNumber?: InputMaybe<SortEnumType>;
  /** Shipment address postal code */
  shipmentAddressPostalCode?: InputMaybe<SortEnumType>;
  /** Shipment address state */
  shipmentAddressState?: InputMaybe<SortEnumType>;
  /** Shipment address street */
  shipmentAddressStreet?: InputMaybe<SortEnumType>;
  /** Short text of the invoice collection */
  shortText?: InputMaybe<SortEnumType>;
  /** Status text of the invoice correction */
  status?: InputMaybe<SortEnumType>;
  /** Total gross amount of the invoice correction */
  totalGrossAmount?: InputMaybe<SortEnumType>;
  /** Total net amount of the invoice correction */
  totalNetAmount?: InputMaybe<SortEnumType>;
};

/** Invoice for M&A system */
export type SalesInvoiceInternal = {
  /** Accounts receivable number */
  accountsReceivableNumber?: Maybe<Scalars['Int']['output']>;
  /** Sales invoice additional address line */
  billingAddressAdditionalAddressLine?: Maybe<Scalars['String']['output']>;
  /** Sales invoice city */
  billingAddressCity?: Maybe<Scalars['String']['output']>;
  /** Sales invoice company */
  billingAddressCompany?: Maybe<Scalars['String']['output']>;
  /** Sales invoice country */
  billingAddressCountry?: Maybe<Scalars['String']['output']>;
  /** Sales invoice ISO */
  billingAddressCountryIso?: Maybe<Scalars['String']['output']>;
  /** Sales invoice fax number */
  billingAddressFaxNumber?: Maybe<Scalars['String']['output']>;
  /** Sales invoice first name */
  billingAddressFirstName?: Maybe<Scalars['String']['output']>;
  /** Sales invoice last name */
  billingAddressLastName?: Maybe<Scalars['String']['output']>;
  /** Sales invoice phone number */
  billingAddressPhoneNumber?: Maybe<Scalars['String']['output']>;
  /** Sales invoice postal code */
  billingAddressPostalCode?: Maybe<Scalars['String']['output']>;
  /** Sales invoice salutation */
  billingAddressSalutation?: Maybe<Scalars['String']['output']>;
  /** Sales invoice street */
  billingAddressStreet?: Maybe<Scalars['String']['output']>;
  /** Sales invoice title */
  billingAddressTitle?: Maybe<Scalars['String']['output']>;
  /** Cancelled sales invoice ID */
  cancelledSalesInvoiceId?: Maybe<Scalars['ID']['output']>;
  /** Company ID */
  companyId?: Maybe<Scalars['ID']['output']>;
  /** Created in ERP date */
  createdInErpDate?: Maybe<Scalars['DateTime']['output']>;
  /** Currency factor */
  currencyFactor: Scalars['Decimal']['output'];
  /** Currency ISO */
  currencyIso?: Maybe<Scalars['String']['output']>;
  /** Customer city */
  customerDefaultBillingAddressCity?: Maybe<Scalars['String']['output']>;
  /** Customer company */
  customerDefaultBillingAddressCompany?: Maybe<Scalars['String']['output']>;
  /** Customer country */
  customerDefaultBillingAddressCountry?: Maybe<Scalars['String']['output']>;
  /** Customer address ISO */
  customerDefaultBillingAddressCountryIso?: Maybe<Scalars['String']['output']>;
  /** Customer address email address */
  customerDefaultBillingAddressEmailAddress?: Maybe<Scalars['String']['output']>;
  /** Customer fax number */
  customerDefaultBillingAddressFaxNumber?: Maybe<Scalars['String']['output']>;
  /** Customer first name */
  customerDefaultBillingAddressFirstName?: Maybe<Scalars['String']['output']>;
  /** Customer last name */
  customerDefaultBillingAddressLastName?: Maybe<Scalars['String']['output']>;
  /** Customer phone number */
  customerDefaultBillingAddressPhoneNumber?: Maybe<Scalars['String']['output']>;
  /** Customer postal code */
  customerDefaultBillingAddressPostalCode?: Maybe<Scalars['String']['output']>;
  /** Customer salutation */
  customerDefaultBillingAddressSalutation?: Maybe<Scalars['String']['output']>;
  /** Customer street */
  customerDefaultBillingAddressStreet?: Maybe<Scalars['String']['output']>;
  /** Customer title */
  customerDefaultBillingAddressTitle?: Maybe<Scalars['String']['output']>;
  /** Customer address VAT ID */
  customerDefaultBillingAddressVatIdNumber?: Maybe<Scalars['String']['output']>;
  /** Customer group ID */
  customerGroupId?: Maybe<Scalars['ID']['output']>;
  /** Customer ID */
  customerId: Scalars['ID']['output'];
  /** Customer number */
  customerNumber?: Maybe<Scalars['String']['output']>;
  /** Customer payment due date in days */
  customerPaymentDueDateInDays?: Maybe<Scalars['Int']['output']>;
  /** Customer VAT ID */
  customerVatIdNumber?: Maybe<Scalars['String']['output']>;
  /** Departure country currency factor */
  departureCountryCurrencyFactor: Scalars['Decimal']['output'];
  /** Departure country currency ISO */
  departureCountryCurrencyIso?: Maybe<Scalars['String']['output']>;
  /** Departure country ISO */
  departureCountryIso?: Maybe<Scalars['String']['output']>;
  /** Deposit */
  deposit?: Maybe<Scalars['String']['output']>;
  /** Delivery note count */
  dropShippingDeliveryNoteCount: Scalars['Int']['output'];
  /** External order number */
  externalOrderNumber?: Maybe<Scalars['String']['output']>;
  /** Last shipping */
  lastShippingDate?: Maybe<Scalars['DateTime']['output']>;
  /** Payment due date in days */
  paymentDueDateInDays: Scalars['Int']['output'];
  /** Payment method */
  paymentMethod?: Maybe<Scalars['String']['output']>;
  /** Payment method ID */
  paymentMethodId?: Maybe<Scalars['ID']['output']>;
  /** Payment method name */
  paymentMethodName?: Maybe<Scalars['String']['output']>;
  /** Payment status */
  paymentStatus?: Maybe<Scalars['Byte']['output']>;
  /** Platform ID */
  platformId?: Maybe<Scalars['ID']['output']>;
  /** Platform identifier */
  platformIdentifier?: Maybe<Scalars['String']['output']>;
  /** Customer number */
  salesInvoiceCustomerNumber?: Maybe<Scalars['String']['output']>;
  /** Sales invoice date */
  salesInvoiceDate?: Maybe<Scalars['DateTime']['output']>;
  /** Sales invoice ID */
  salesInvoiceId: Scalars['ID']['output'];
  /** Sales invoice number */
  salesInvoiceNumber?: Maybe<Scalars['String']['output']>;
  /** Payment method ID */
  salesInvoicePaymentMethodId?: Maybe<Scalars['ID']['output']>;
  /** Sales invoice VAT ID */
  salesInvoiceVatIdNumber?: Maybe<Scalars['String']['output']>;
  /** Sales order ID */
  salesOrderId?: Maybe<Scalars['ID']['output']>;
  /** Sales order number */
  salesOrderNumber?: Maybe<Scalars['String']['output']>;
  /** Sales order shipment country ISO */
  salesOrderShipmentCountryIso?: Maybe<Scalars['String']['output']>;
  /** Service date */
  serviceDate?: Maybe<Scalars['DateTime']['output']>;
  /** Shipment additional address line */
  shipmentAddressAdditionalAddressLine?: Maybe<Scalars['String']['output']>;
  /** Shipment city */
  shipmentAddressCity?: Maybe<Scalars['String']['output']>;
  /** Shipment company */
  shipmentAddressCompany?: Maybe<Scalars['String']['output']>;
  /** Shipment country */
  shipmentAddressCountry?: Maybe<Scalars['String']['output']>;
  /** Shipment country ISO */
  shipmentAddressCountryIso?: Maybe<Scalars['String']['output']>;
  /** Shipment fax number */
  shipmentAddressFaxNumber?: Maybe<Scalars['String']['output']>;
  /** Shipment first name */
  shipmentAddressFirstName?: Maybe<Scalars['String']['output']>;
  /** Shipment last name */
  shipmentAddressLastName?: Maybe<Scalars['String']['output']>;
  /** Shipment phone number */
  shipmentAddressPhoneNumber?: Maybe<Scalars['String']['output']>;
  /** Shipment postal code */
  shipmentAddressPostalCode?: Maybe<Scalars['String']['output']>;
  /** Shipment salutation */
  shipmentAddressSalutation?: Maybe<Scalars['String']['output']>;
  /** Shipment street */
  shipmentAddressStreet?: Maybe<Scalars['String']['output']>;
  /** Shipment title */
  shipmentAddressTitle?: Maybe<Scalars['String']['output']>;
  /** Shipment VAT ID */
  shipmentAddressVatIdNumber?: Maybe<Scalars['String']['output']>;
  /** Shipment type */
  shipmentType?: Maybe<Scalars['Int']['output']>;
  /** Tax setting */
  taxSetting: Scalars['Int']['output'];
  /** Total gross amount */
  totalGrossAmount?: Maybe<Scalars['Decimal']['output']>;
  /** Total net amount */
  totalNetAmount?: Maybe<Scalars['Decimal']['output']>;
  /** Value date */
  valueDate?: Maybe<Scalars['DateTime']['output']>;
};

export type SalesInvoiceInternalFilterInput = {
  /** Accounts receivable number */
  accountsReceivableNumber?: InputMaybe<ComparableNullableOfInt32OperationFilterInput>;
  and?: InputMaybe<Array<SalesInvoiceInternalFilterInput>>;
  /** Sales invoice additional address line */
  billingAddressAdditionalAddressLine?: InputMaybe<StringOperationFilterInput>;
  /** Sales invoice city */
  billingAddressCity?: InputMaybe<StringOperationFilterInput>;
  /** Sales invoice company */
  billingAddressCompany?: InputMaybe<StringOperationFilterInput>;
  /** Sales invoice country */
  billingAddressCountry?: InputMaybe<StringOperationFilterInput>;
  /** Sales invoice ISO */
  billingAddressCountryIso?: InputMaybe<StringOperationFilterInput>;
  /** Sales invoice fax number */
  billingAddressFaxNumber?: InputMaybe<StringOperationFilterInput>;
  /** Sales invoice first name */
  billingAddressFirstName?: InputMaybe<StringOperationFilterInput>;
  /** Sales invoice last name */
  billingAddressLastName?: InputMaybe<StringOperationFilterInput>;
  /** Sales invoice phone number */
  billingAddressPhoneNumber?: InputMaybe<StringOperationFilterInput>;
  /** Sales invoice postal code */
  billingAddressPostalCode?: InputMaybe<StringOperationFilterInput>;
  /** Sales invoice salutation */
  billingAddressSalutation?: InputMaybe<StringOperationFilterInput>;
  /** Sales invoice street */
  billingAddressStreet?: InputMaybe<StringOperationFilterInput>;
  /** Sales invoice title */
  billingAddressTitle?: InputMaybe<StringOperationFilterInput>;
  /** Cancelled sales invoice ID */
  cancelledSalesInvoiceId?: InputMaybe<ComparableRechnungKeyOperationFilterInput>;
  /** Company ID */
  companyId?: InputMaybe<ComparableFirmaKeyOperationFilterInput>;
  /** Created in ERP date */
  createdInErpDate?: InputMaybe<ComparableNullableOfDateTimeOffsetOperationFilterInput>;
  /** Currency factor */
  currencyFactor?: InputMaybe<ComparableDecimalOperationFilterInput>;
  /** Currency ISO */
  currencyIso?: InputMaybe<StringOperationFilterInput>;
  /** Customer city */
  customerDefaultBillingAddressCity?: InputMaybe<StringOperationFilterInput>;
  /** Customer company */
  customerDefaultBillingAddressCompany?: InputMaybe<StringOperationFilterInput>;
  /** Customer country */
  customerDefaultBillingAddressCountry?: InputMaybe<StringOperationFilterInput>;
  /** Customer address ISO */
  customerDefaultBillingAddressCountryIso?: InputMaybe<StringOperationFilterInput>;
  /** Customer address email address */
  customerDefaultBillingAddressEmailAddress?: InputMaybe<StringOperationFilterInput>;
  /** Customer fax number */
  customerDefaultBillingAddressFaxNumber?: InputMaybe<StringOperationFilterInput>;
  /** Customer first name */
  customerDefaultBillingAddressFirstName?: InputMaybe<StringOperationFilterInput>;
  /** Customer last name */
  customerDefaultBillingAddressLastName?: InputMaybe<StringOperationFilterInput>;
  /** Customer phone number */
  customerDefaultBillingAddressPhoneNumber?: InputMaybe<StringOperationFilterInput>;
  /** Customer postal code */
  customerDefaultBillingAddressPostalCode?: InputMaybe<StringOperationFilterInput>;
  /** Customer salutation */
  customerDefaultBillingAddressSalutation?: InputMaybe<StringOperationFilterInput>;
  /** Customer street */
  customerDefaultBillingAddressStreet?: InputMaybe<StringOperationFilterInput>;
  /** Customer title */
  customerDefaultBillingAddressTitle?: InputMaybe<StringOperationFilterInput>;
  /** Customer address VAT ID */
  customerDefaultBillingAddressVatIdNumber?: InputMaybe<StringOperationFilterInput>;
  /** Customer group ID */
  customerGroupId?: InputMaybe<ComparableKundenGruppeKeyOperationFilterInput>;
  /** Customer ID */
  customerId?: InputMaybe<ComparableKundeKeyOperationFilterInput>;
  /** Customer number */
  customerNumber?: InputMaybe<StringOperationFilterInput>;
  /** Customer payment due date in days */
  customerPaymentDueDateInDays?: InputMaybe<ComparableNullableOfInt32OperationFilterInput>;
  /** Customer VAT ID */
  customerVatIdNumber?: InputMaybe<StringOperationFilterInput>;
  /** Departure country currency factor */
  departureCountryCurrencyFactor?: InputMaybe<ComparableDecimalOperationFilterInput>;
  /** Departure country currency ISO */
  departureCountryCurrencyIso?: InputMaybe<StringOperationFilterInput>;
  /** Departure country ISO */
  departureCountryIso?: InputMaybe<StringOperationFilterInput>;
  /** Deposit */
  deposit?: InputMaybe<StringOperationFilterInput>;
  /** Delivery note count */
  dropShippingDeliveryNoteCount?: InputMaybe<ComparableInt32OperationFilterInput>;
  /** External order number */
  externalOrderNumber?: InputMaybe<StringOperationFilterInput>;
  /** Last shipping */
  lastShippingDate?: InputMaybe<ComparableNullableOfDateTimeOffsetOperationFilterInput>;
  or?: InputMaybe<Array<SalesInvoiceInternalFilterInput>>;
  /** Payment due date in days */
  paymentDueDateInDays?: InputMaybe<ComparableInt32OperationFilterInput>;
  /** Payment method */
  paymentMethod?: InputMaybe<StringOperationFilterInput>;
  /** Payment method ID */
  paymentMethodId?: InputMaybe<ComparableZahlungsartKeyOperationFilterInput>;
  /** Payment method name */
  paymentMethodName?: InputMaybe<StringOperationFilterInput>;
  /** Payment status */
  paymentStatus?: InputMaybe<ComparableNullableOfByteOperationFilterInput>;
  /** Platform ID */
  platformId?: InputMaybe<ComparablePlattformKeyOperationFilterInput>;
  /** Platform identifier */
  platformIdentifier?: InputMaybe<StringOperationFilterInput>;
  /** Customer number */
  salesInvoiceCustomerNumber?: InputMaybe<StringOperationFilterInput>;
  /** Sales invoice date */
  salesInvoiceDate?: InputMaybe<ComparableNullableOfDateTimeOffsetOperationFilterInput>;
  /** Sales invoice ID */
  salesInvoiceId?: InputMaybe<ComparableRechnungKeyOperationFilterInput>;
  /** Sales invoice number */
  salesInvoiceNumber?: InputMaybe<StringOperationFilterInput>;
  /** Payment method ID */
  salesInvoicePaymentMethodId?: InputMaybe<ComparableZahlungsartKeyOperationFilterInput>;
  /** Sales invoice VAT ID */
  salesInvoiceVatIdNumber?: InputMaybe<StringOperationFilterInput>;
  /** Sales order ID */
  salesOrderId?: InputMaybe<ComparableVerkaufAuftragKeyOperationFilterInput>;
  /** Sales order number */
  salesOrderNumber?: InputMaybe<StringOperationFilterInput>;
  /** Sales order shipment country ISO */
  salesOrderShipmentCountryIso?: InputMaybe<StringOperationFilterInput>;
  /** Service date */
  serviceDate?: InputMaybe<ComparableNullableOfDateTimeOffsetOperationFilterInput>;
  /** Shipment additional address line */
  shipmentAddressAdditionalAddressLine?: InputMaybe<StringOperationFilterInput>;
  /** Shipment city */
  shipmentAddressCity?: InputMaybe<StringOperationFilterInput>;
  /** Shipment company */
  shipmentAddressCompany?: InputMaybe<StringOperationFilterInput>;
  /** Shipment country */
  shipmentAddressCountry?: InputMaybe<StringOperationFilterInput>;
  /** Shipment country ISO */
  shipmentAddressCountryIso?: InputMaybe<StringOperationFilterInput>;
  /** Shipment fax number */
  shipmentAddressFaxNumber?: InputMaybe<StringOperationFilterInput>;
  /** Shipment first name */
  shipmentAddressFirstName?: InputMaybe<StringOperationFilterInput>;
  /** Shipment last name */
  shipmentAddressLastName?: InputMaybe<StringOperationFilterInput>;
  /** Shipment phone number */
  shipmentAddressPhoneNumber?: InputMaybe<StringOperationFilterInput>;
  /** Shipment postal code */
  shipmentAddressPostalCode?: InputMaybe<StringOperationFilterInput>;
  /** Shipment salutation */
  shipmentAddressSalutation?: InputMaybe<StringOperationFilterInput>;
  /** Shipment street */
  shipmentAddressStreet?: InputMaybe<StringOperationFilterInput>;
  /** Shipment title */
  shipmentAddressTitle?: InputMaybe<StringOperationFilterInput>;
  /** Shipment VAT ID */
  shipmentAddressVatIdNumber?: InputMaybe<StringOperationFilterInput>;
  /** Shipment type */
  shipmentType?: InputMaybe<ComparableNullableOfInt32OperationFilterInput>;
  /** Tax setting */
  taxSetting?: InputMaybe<ComparableInt32OperationFilterInput>;
  /** Total gross amount */
  totalGrossAmount?: InputMaybe<ComparableNullableOfDecimalOperationFilterInput>;
  /** Total net amount */
  totalNetAmount?: InputMaybe<ComparableNullableOfDecimalOperationFilterInput>;
  /** Value date */
  valueDate?: InputMaybe<ComparableNullableOfDateTimeOffsetOperationFilterInput>;
};

export type SalesInvoiceInternalSortInput = {
  /** Accounts receivable number */
  accountsReceivableNumber?: InputMaybe<SortEnumType>;
  /** Sales invoice additional address line */
  billingAddressAdditionalAddressLine?: InputMaybe<SortEnumType>;
  /** Sales invoice city */
  billingAddressCity?: InputMaybe<SortEnumType>;
  /** Sales invoice company */
  billingAddressCompany?: InputMaybe<SortEnumType>;
  /** Sales invoice country */
  billingAddressCountry?: InputMaybe<SortEnumType>;
  /** Sales invoice ISO */
  billingAddressCountryIso?: InputMaybe<SortEnumType>;
  /** Sales invoice fax number */
  billingAddressFaxNumber?: InputMaybe<SortEnumType>;
  /** Sales invoice first name */
  billingAddressFirstName?: InputMaybe<SortEnumType>;
  /** Sales invoice last name */
  billingAddressLastName?: InputMaybe<SortEnumType>;
  /** Sales invoice phone number */
  billingAddressPhoneNumber?: InputMaybe<SortEnumType>;
  /** Sales invoice postal code */
  billingAddressPostalCode?: InputMaybe<SortEnumType>;
  /** Sales invoice salutation */
  billingAddressSalutation?: InputMaybe<SortEnumType>;
  /** Sales invoice street */
  billingAddressStreet?: InputMaybe<SortEnumType>;
  /** Sales invoice title */
  billingAddressTitle?: InputMaybe<SortEnumType>;
  /** Cancelled sales invoice ID */
  cancelledSalesInvoiceId?: InputMaybe<RechnungKeySortInput>;
  /** Company ID */
  companyId?: InputMaybe<FirmaKeySortInput>;
  /** Created in ERP date */
  createdInErpDate?: InputMaybe<SortEnumType>;
  /** Currency factor */
  currencyFactor?: InputMaybe<SortEnumType>;
  /** Currency ISO */
  currencyIso?: InputMaybe<SortEnumType>;
  /** Customer city */
  customerDefaultBillingAddressCity?: InputMaybe<SortEnumType>;
  /** Customer company */
  customerDefaultBillingAddressCompany?: InputMaybe<SortEnumType>;
  /** Customer country */
  customerDefaultBillingAddressCountry?: InputMaybe<SortEnumType>;
  /** Customer address ISO */
  customerDefaultBillingAddressCountryIso?: InputMaybe<SortEnumType>;
  /** Customer address email address */
  customerDefaultBillingAddressEmailAddress?: InputMaybe<SortEnumType>;
  /** Customer fax number */
  customerDefaultBillingAddressFaxNumber?: InputMaybe<SortEnumType>;
  /** Customer first name */
  customerDefaultBillingAddressFirstName?: InputMaybe<SortEnumType>;
  /** Customer last name */
  customerDefaultBillingAddressLastName?: InputMaybe<SortEnumType>;
  /** Customer phone number */
  customerDefaultBillingAddressPhoneNumber?: InputMaybe<SortEnumType>;
  /** Customer postal code */
  customerDefaultBillingAddressPostalCode?: InputMaybe<SortEnumType>;
  /** Customer salutation */
  customerDefaultBillingAddressSalutation?: InputMaybe<SortEnumType>;
  /** Customer street */
  customerDefaultBillingAddressStreet?: InputMaybe<SortEnumType>;
  /** Customer title */
  customerDefaultBillingAddressTitle?: InputMaybe<SortEnumType>;
  /** Customer address VAT ID */
  customerDefaultBillingAddressVatIdNumber?: InputMaybe<SortEnumType>;
  /** Customer group ID */
  customerGroupId?: InputMaybe<KundenGruppeKeySortInput>;
  /** Customer ID */
  customerId?: InputMaybe<KundeKeySortInput>;
  /** Customer number */
  customerNumber?: InputMaybe<SortEnumType>;
  /** Customer payment due date in days */
  customerPaymentDueDateInDays?: InputMaybe<SortEnumType>;
  /** Customer VAT ID */
  customerVatIdNumber?: InputMaybe<SortEnumType>;
  /** Departure country currency factor */
  departureCountryCurrencyFactor?: InputMaybe<SortEnumType>;
  /** Departure country currency ISO */
  departureCountryCurrencyIso?: InputMaybe<SortEnumType>;
  /** Departure country ISO */
  departureCountryIso?: InputMaybe<SortEnumType>;
  /** Deposit */
  deposit?: InputMaybe<SortEnumType>;
  /** Delivery note count */
  dropShippingDeliveryNoteCount?: InputMaybe<SortEnumType>;
  /** External order number */
  externalOrderNumber?: InputMaybe<SortEnumType>;
  /** Last shipping */
  lastShippingDate?: InputMaybe<SortEnumType>;
  /** Payment due date in days */
  paymentDueDateInDays?: InputMaybe<SortEnumType>;
  /** Payment method */
  paymentMethod?: InputMaybe<SortEnumType>;
  /** Payment method ID */
  paymentMethodId?: InputMaybe<ZahlungsartKeySortInput>;
  /** Payment method name */
  paymentMethodName?: InputMaybe<SortEnumType>;
  /** Payment status */
  paymentStatus?: InputMaybe<SortEnumType>;
  /** Platform ID */
  platformId?: InputMaybe<PlattformKeySortInput>;
  /** Platform identifier */
  platformIdentifier?: InputMaybe<SortEnumType>;
  /** Customer number */
  salesInvoiceCustomerNumber?: InputMaybe<SortEnumType>;
  /** Sales invoice date */
  salesInvoiceDate?: InputMaybe<SortEnumType>;
  /** Sales invoice ID */
  salesInvoiceId?: InputMaybe<RechnungKeySortInput>;
  /** Sales invoice number */
  salesInvoiceNumber?: InputMaybe<SortEnumType>;
  /** Payment method ID */
  salesInvoicePaymentMethodId?: InputMaybe<ZahlungsartKeySortInput>;
  /** Sales invoice VAT ID */
  salesInvoiceVatIdNumber?: InputMaybe<SortEnumType>;
  /** Sales order ID */
  salesOrderId?: InputMaybe<VerkaufAuftragKeySortInput>;
  /** Sales order number */
  salesOrderNumber?: InputMaybe<SortEnumType>;
  /** Sales order shipment country ISO */
  salesOrderShipmentCountryIso?: InputMaybe<SortEnumType>;
  /** Service date */
  serviceDate?: InputMaybe<SortEnumType>;
  /** Shipment additional address line */
  shipmentAddressAdditionalAddressLine?: InputMaybe<SortEnumType>;
  /** Shipment city */
  shipmentAddressCity?: InputMaybe<SortEnumType>;
  /** Shipment company */
  shipmentAddressCompany?: InputMaybe<SortEnumType>;
  /** Shipment country */
  shipmentAddressCountry?: InputMaybe<SortEnumType>;
  /** Shipment country ISO */
  shipmentAddressCountryIso?: InputMaybe<SortEnumType>;
  /** Shipment fax number */
  shipmentAddressFaxNumber?: InputMaybe<SortEnumType>;
  /** Shipment first name */
  shipmentAddressFirstName?: InputMaybe<SortEnumType>;
  /** Shipment last name */
  shipmentAddressLastName?: InputMaybe<SortEnumType>;
  /** Shipment phone number */
  shipmentAddressPhoneNumber?: InputMaybe<SortEnumType>;
  /** Shipment postal code */
  shipmentAddressPostalCode?: InputMaybe<SortEnumType>;
  /** Shipment salutation */
  shipmentAddressSalutation?: InputMaybe<SortEnumType>;
  /** Shipment street */
  shipmentAddressStreet?: InputMaybe<SortEnumType>;
  /** Shipment title */
  shipmentAddressTitle?: InputMaybe<SortEnumType>;
  /** Shipment VAT ID */
  shipmentAddressVatIdNumber?: InputMaybe<SortEnumType>;
  /** Shipment type */
  shipmentType?: InputMaybe<SortEnumType>;
  /** Tax setting */
  taxSetting?: InputMaybe<SortEnumType>;
  /** Total gross amount */
  totalGrossAmount?: InputMaybe<SortEnumType>;
  /** Total net amount */
  totalNetAmount?: InputMaybe<SortEnumType>;
  /** Value date */
  valueDate?: InputMaybe<SortEnumType>;
};

/** Invoice line items for M&A system */
export type SalesInvoiceLineItemInternal = {
  /** Parts list line item identifier */
  billOfMaterialsSalesInvoiceLineItemId?: Maybe<Scalars['ID']['output']>;
  /** Invoice line item type */
  invoiceLineItemType: Scalars['Byte']['output'];
  /** Item identifier */
  itemId?: Maybe<Scalars['ID']['output']>;
  /** Item purchase price net */
  itemPurchasePriceNet?: Maybe<Scalars['Decimal']['output']>;
  /** Item volume */
  itemVolume?: Maybe<Scalars['Decimal']['output']>;
  /** Item weight */
  itemWeight?: Maybe<Scalars['Decimal']['output']>;
  /** Invoice line item name */
  name?: Maybe<Scalars['String']['output']>;
  /** Parent item identifier */
  parentItemId?: Maybe<Scalars['ID']['output']>;
  /** Product group identifier */
  productGroupId?: Maybe<Scalars['ID']['output']>;
  /** Product group name */
  productGroupName?: Maybe<Scalars['String']['output']>;
  /** Invoice line item purchase price net */
  purchasePriceNet: Scalars['Decimal']['output'];
  /** Invoice line item quantity */
  quantity: Scalars['Decimal']['output'];
  /** Sales invoice identifier */
  salesInvoiceId: Scalars['ID']['output'];
  /** Sales invoice line item identifier */
  salesInvoiceLineItemId: Scalars['ID']['output'];
  /** Sales invoice position identifier */
  salesInvoicePositionId: Scalars['ID']['output'];
  /** Sales order identifier */
  salesOrderId?: Maybe<Scalars['ID']['output']>;
  /** Sales price gross */
  salesPriceGross: Scalars['Decimal']['output'];
  /** Sales price net */
  salesPriceNet: Scalars['Decimal']['output'];
  /** Stock keeping unit */
  sku?: Maybe<Scalars['String']['output']>;
  /** Taric code */
  taric?: Maybe<Scalars['String']['output']>;
  /** Tax class identifier */
  taxClassId?: Maybe<Scalars['ID']['output']>;
  /** Invoice line item Tax rate */
  taxRate: Scalars['Decimal']['output'];
  /** Warehouse identifier */
  warehouseId?: Maybe<Scalars['ID']['output']>;
};

export type SalesInvoiceLineItemInternalFilterInput = {
  and?: InputMaybe<Array<SalesInvoiceLineItemInternalFilterInput>>;
  /** Parts list line item identifier */
  billOfMaterialsSalesInvoiceLineItemId?: InputMaybe<ComparableRechnungPositionKeyOperationFilterInput>;
  /** Invoice line item type */
  invoiceLineItemType?: InputMaybe<ComparableByteOperationFilterInput>;
  /** Item identifier */
  itemId?: InputMaybe<ComparableArtikelKeyOperationFilterInput>;
  /** Item purchase price net */
  itemPurchasePriceNet?: InputMaybe<ComparableNullableOfDecimalOperationFilterInput>;
  /** Item volume */
  itemVolume?: InputMaybe<ComparableNullableOfDecimalOperationFilterInput>;
  /** Item weight */
  itemWeight?: InputMaybe<ComparableNullableOfDecimalOperationFilterInput>;
  /** Invoice line item name */
  name?: InputMaybe<StringOperationFilterInput>;
  or?: InputMaybe<Array<SalesInvoiceLineItemInternalFilterInput>>;
  /** Parent item identifier */
  parentItemId?: InputMaybe<ComparableArtikelKeyOperationFilterInput>;
  /** Product group identifier */
  productGroupId?: InputMaybe<ComparableWarengruppeKeyOperationFilterInput>;
  /** Product group name */
  productGroupName?: InputMaybe<StringOperationFilterInput>;
  /** Invoice line item purchase price net */
  purchasePriceNet?: InputMaybe<ComparableDecimalOperationFilterInput>;
  /** Invoice line item quantity */
  quantity?: InputMaybe<ComparableDecimalOperationFilterInput>;
  /** Sales invoice identifier */
  salesInvoiceId?: InputMaybe<ComparableRechnungKeyOperationFilterInput>;
  /** Sales invoice line item identifier */
  salesInvoiceLineItemId?: InputMaybe<ComparableRechnungPositionKeyOperationFilterInput>;
  /** Sales invoice position identifier */
  salesInvoicePositionId?: InputMaybe<ComparableRechnungPositionKeyOperationFilterInput>;
  /** Sales order identifier */
  salesOrderId?: InputMaybe<ComparableVerkaufAuftragKeyOperationFilterInput>;
  /** Sales price gross */
  salesPriceGross?: InputMaybe<ComparableDecimalOperationFilterInput>;
  /** Sales price net */
  salesPriceNet?: InputMaybe<ComparableDecimalOperationFilterInput>;
  /** Stock keeping unit */
  sku?: InputMaybe<StringOperationFilterInput>;
  /** Taric code */
  taric?: InputMaybe<StringOperationFilterInput>;
  /** Tax class identifier */
  taxClassId?: InputMaybe<ComparableSteuerklasseKeyOperationFilterInput>;
  /** Invoice line item Tax rate */
  taxRate?: InputMaybe<ComparableDecimalOperationFilterInput>;
  /** Warehouse identifier */
  warehouseId?: InputMaybe<ComparableWarenlagerKeyOperationFilterInput>;
};

export type SalesInvoiceLineItemInternalSortInput = {
  /** Parts list line item identifier */
  billOfMaterialsSalesInvoiceLineItemId?: InputMaybe<RechnungPositionKeySortInput>;
  /** Invoice line item type */
  invoiceLineItemType?: InputMaybe<SortEnumType>;
  /** Item identifier */
  itemId?: InputMaybe<ArtikelKeySortInput>;
  /** Item purchase price net */
  itemPurchasePriceNet?: InputMaybe<SortEnumType>;
  /** Item volume */
  itemVolume?: InputMaybe<SortEnumType>;
  /** Item weight */
  itemWeight?: InputMaybe<SortEnumType>;
  /** Invoice line item name */
  name?: InputMaybe<SortEnumType>;
  /** Parent item identifier */
  parentItemId?: InputMaybe<ArtikelKeySortInput>;
  /** Product group identifier */
  productGroupId?: InputMaybe<WarengruppeKeySortInput>;
  /** Product group name */
  productGroupName?: InputMaybe<SortEnumType>;
  /** Invoice line item purchase price net */
  purchasePriceNet?: InputMaybe<SortEnumType>;
  /** Invoice line item quantity */
  quantity?: InputMaybe<SortEnumType>;
  /** Sales invoice identifier */
  salesInvoiceId?: InputMaybe<RechnungKeySortInput>;
  /** Sales invoice line item identifier */
  salesInvoiceLineItemId?: InputMaybe<RechnungPositionKeySortInput>;
  /** Sales invoice position identifier */
  salesInvoicePositionId?: InputMaybe<RechnungPositionKeySortInput>;
  /** Sales order identifier */
  salesOrderId?: InputMaybe<VerkaufAuftragKeySortInput>;
  /** Sales price gross */
  salesPriceGross?: InputMaybe<SortEnumType>;
  /** Sales price net */
  salesPriceNet?: InputMaybe<SortEnumType>;
  /** Stock keeping unit */
  sku?: InputMaybe<SortEnumType>;
  /** Taric code */
  taric?: InputMaybe<SortEnumType>;
  /** Tax class identifier */
  taxClassId?: InputMaybe<SteuerklasseKeySortInput>;
  /** Invoice line item Tax rate */
  taxRate?: InputMaybe<SortEnumType>;
  /** Warehouse identifier */
  warehouseId?: InputMaybe<WarenlagerKeySortInput>;
};

/** Single row of the sales invoices overview table */
export type SalesInvoiceListItem = {
  /** Accounts receivable number */
  accountsReceivableNumber?: Maybe<Scalars['Int']['output']>;
  /** Amount already paid */
  alreadyPaidAmount: Scalars['Decimal']['output'];
  /** The additional address line of the billing address */
  billingAddressAdditionalAddressLine?: Maybe<Scalars['String']['output']>;
  /** The additional company line of the billing address */
  billingAddressAdditionalCompanyLine?: Maybe<Scalars['String']['output']>;
  /** Billing address city */
  billingAddressCity?: Maybe<Scalars['String']['output']>;
  /** Billing address company name */
  billingAddressCompanyName?: Maybe<Scalars['String']['output']>;
  /** Billing address country ISO code */
  billingAddressCountryIso?: Maybe<Scalars['String']['output']>;
  /** Billing address country name */
  billingAddressCountryName?: Maybe<Scalars['String']['output']>;
  /** Billing address email address */
  billingAddressEmailAddress?: Maybe<Scalars['String']['output']>;
  /** Billing address fax number */
  billingAddressFaxNumber?: Maybe<Scalars['String']['output']>;
  /** Billing address first name */
  billingAddressFirstName?: Maybe<Scalars['String']['output']>;
  /** Billing address last name */
  billingAddressLastName?: Maybe<Scalars['String']['output']>;
  /** Billing address mobile phone number */
  billingAddressMobilePhoneNumber?: Maybe<Scalars['String']['output']>;
  /** Billing address phone number */
  billingAddressPhoneNumber?: Maybe<Scalars['String']['output']>;
  /** Billing address post ID */
  billingAddressPostId?: Maybe<Scalars['String']['output']>;
  /** Billing address postal code */
  billingAddressPostalCode?: Maybe<Scalars['String']['output']>;
  /** The salutation of the billing address */
  billingAddressSalutation?: Maybe<Scalars['String']['output']>;
  /** Billing address state */
  billingAddressState?: Maybe<Scalars['String']['output']>;
  /** Billing address street */
  billingAddressStreet?: Maybe<Scalars['String']['output']>;
  /** Billing address title */
  billingAddressTitle?: Maybe<Scalars['String']['output']>;
  /** Cancellation comment */
  cancellationComment?: Maybe<Scalars['String']['output']>;
  /** Cancellation reason */
  cancellationReason?: Maybe<Scalars['String']['output']>;
  /** Name of the user who cancelled the invoice */
  cancellationUserName?: Maybe<Scalars['String']['output']>;
  /** Date when the invoice was cancelled */
  cancelledDate?: Maybe<Scalars['DateTime']['output']>;
  /** Internal comment */
  comment?: Maybe<Scalars['String']['output']>;
  /** Company ID */
  companyId?: Maybe<Scalars['ID']['output']>;
  /** Company name */
  companyName?: Maybe<Scalars['String']['output']>;
  /** Created by user ID */
  createdByUserId?: Maybe<Scalars['ID']['output']>;
  /** Name of the user who created the invoice */
  createdByUserName?: Maybe<Scalars['String']['output']>;
  /** Currency factor */
  currencyFactor: Scalars['Decimal']['output'];
  /** Currency ISO code */
  currencyIso?: Maybe<Scalars['String']['output']>;
  /** Additional comment */
  customerComment?: Maybe<Scalars['String']['output']>;
  /** Customer group name */
  customerGroupName?: Maybe<Scalars['String']['output']>;
  /** Customer ID */
  customerId?: Maybe<Scalars['ID']['output']>;
  /** Customer number */
  customerNumber?: Maybe<Scalars['String']['output']>;
  /** Date of last dunning */
  dunningDate?: Maybe<Scalars['DateTime']['output']>;
  /** Dunning level */
  dunningLevel?: Maybe<Scalars['Int']['output']>;
  /** Ebay username */
  ebayUsername?: Maybe<Scalars['String']['output']>;
  /** External sales order number */
  externalSalesOrderNumber?: Maybe<Scalars['String']['output']>;
  /** Indicates if a sales invoice correction exists */
  hasSalesInvoiceCorrection: Scalars['Boolean']['output'];
  /** Indicates if the invoice is archived */
  isArchived: Scalars['Boolean']['output'];
  /** Indicates if the invoice is cancelled */
  isCancelled: Scalars['Boolean']['output'];
  /** Indicates if the invoice is completely paid */
  isCompletelyPaid: Scalars['Boolean']['output'];
  /** Indicates if the invoice has been corrected */
  isCorrected: Scalars['Boolean']['output'];
  /** Indicates if the invoice is a draft */
  isDraft: Scalars['Boolean']['output'];
  /** Indicates if the invoice has been dunned */
  isDunned: Scalars['Boolean']['output'];
  /** Indicates if dunning is blocked */
  isDunningBlocked: Scalars['Boolean']['output'];
  /** Indicates VAT exemption */
  isExemptFromVat: Scalars['Boolean']['output'];
  /** Indicates if invoice is external */
  isExternalSalesInvoice: Scalars['Boolean']['output'];
  /** Indicates intra-community delivery */
  isIntraCommunityDelivery: Scalars['Boolean']['output'];
  /** Language ID */
  languageId?: Maybe<Scalars['ID']['output']>;
  /** Date of last shipping related to the invoice */
  lastShippingDate?: Maybe<Scalars['DateTime']['output']>;
  /** Date when the invoice was sent via e-mail */
  mailDate?: Maybe<Scalars['DateTime']['output']>;
  /** Date when the invoice was paid */
  paymentDate?: Maybe<Scalars['DateTime']['output']>;
  /** Payment due date */
  paymentDueDate?: Maybe<Scalars['DateTime']['output']>;
  /** Payment due date in days */
  paymentDueDateInDays?: Maybe<Scalars['Int']['output']>;
  /** Payment method ID */
  paymentMethodId?: Maybe<Scalars['ID']['output']>;
  /** Payment method name */
  paymentMethodName?: Maybe<Scalars['String']['output']>;
  /** Payment status of the invoice */
  paymentStatus: InvoicePaymentStatus;
  /**
   * DEPRECATED: do not use; use salesChannelId instead. Raw platform key (kPlattform); kept only as the source for salesChannelId.
   * @deprecated Do not use; use salesChannelId instead.
   */
  platformId?: Maybe<Scalars['ID']['output']>;
  /** Platform type */
  platformType: Scalars['Int']['output'];
  /** Date when the invoice was printed */
  printDate?: Maybe<Scalars['DateTime']['output']>;
  /** Indicates whether to print an existing invoice again */
  printExistingSalesInvoice: Scalars['Boolean']['output'];
  /** Process colour code */
  processColourCode: Scalars['Int']['output'];
  /** Process colour name */
  processColourName?: Maybe<Scalars['String']['output']>;
  /** Sales channel ID */
  salesChannelId?: Maybe<Scalars['ID']['output']>;
  /** Sales channel name */
  salesChannelName: Scalars['String']['output'];
  /** Total gross amount of credits related to this invoice */
  salesInvoiceCorrectionTotalGrossAmount: Scalars['Decimal']['output'];
  /** Date when the invoice was created */
  salesInvoiceDate: Scalars['DateTime']['output'];
  /** Unique identifier of the sales invoice */
  salesInvoiceId: Scalars['ID']['output'];
  /** Sales invoice number */
  salesInvoiceNumber?: Maybe<Scalars['String']['output']>;
  /** Related sales order ID */
  salesOrderId?: Maybe<Scalars['ID']['output']>;
  /** Sales order number */
  salesOrderNumber?: Maybe<Scalars['String']['output']>;
  /** Service date from (Leistungsdatum von) of the invoice */
  serviceDateFrom?: Maybe<Scalars['DateTime']['output']>;
  /** Service date to (Leistungsdatum bis) of the invoice */
  serviceDateTo?: Maybe<Scalars['DateTime']['output']>;
  /** The additional address line of the shipment address */
  shipmentAddressAdditionalAddressLine?: Maybe<Scalars['String']['output']>;
  /** The additional company line of the shipment address */
  shipmentAddressAdditionalCompanyLine?: Maybe<Scalars['String']['output']>;
  /** Shipment address city */
  shipmentAddressCity?: Maybe<Scalars['String']['output']>;
  /** Shipment address company */
  shipmentAddressCompanyName?: Maybe<Scalars['String']['output']>;
  /** Shipment address country ISO code */
  shipmentAddressCountryIso?: Maybe<Scalars['String']['output']>;
  /** Shipment address country name */
  shipmentAddressCountryName?: Maybe<Scalars['String']['output']>;
  /** Shipment address email address */
  shipmentAddressEmailAddress?: Maybe<Scalars['String']['output']>;
  /** Shipment address fax */
  shipmentAddressFaxNumber?: Maybe<Scalars['String']['output']>;
  /** Shipment address first name */
  shipmentAddressFirstName?: Maybe<Scalars['String']['output']>;
  /** Shipment address last name */
  shipmentAddressLastName?: Maybe<Scalars['String']['output']>;
  /** Shipment address mobile phone number */
  shipmentAddressMobilePhoneNumber?: Maybe<Scalars['String']['output']>;
  /** Shipment address phone number */
  shipmentAddressPhoneNumber?: Maybe<Scalars['String']['output']>;
  /** Shipment address post ID */
  shipmentAddressPostId?: Maybe<Scalars['String']['output']>;
  /** Shipment address postal code */
  shipmentAddressPostalCode?: Maybe<Scalars['String']['output']>;
  /** Shipment address form of address */
  shipmentAddressSalutation?: Maybe<Scalars['String']['output']>;
  /** Shipment address state */
  shipmentAddressState?: Maybe<Scalars['String']['output']>;
  /** Shipment address street */
  shipmentAddressStreet?: Maybe<Scalars['String']['output']>;
  /** Shipment address title */
  shipmentAddressTitle?: Maybe<Scalars['String']['output']>;
  /** Total gross amount in shipping country currency */
  shippingCountryTotalGrossAmount: Scalars['Decimal']['output'];
  /** Total net amount in shipping country currency */
  shippingCountryTotalNetAmount: Scalars['Decimal']['output'];
  /** Shipping method ID */
  shippingMethodId?: Maybe<Scalars['ID']['output']>;
  /** Shipping method name */
  shippingMethodName?: Maybe<Scalars['String']['output']>;
  /**
   * DEPRECATED: do not use; use salesChannelId instead. Raw shop key (kShop); kept only as the source for salesChannelId.
   * @deprecated Do not use; use salesChannelId instead.
   */
  shopId?: Maybe<Scalars['ID']['output']>;
  /** Open amount still to pay */
  stillToPay: Scalars['Decimal']['output'];
  /** Tax setting value */
  taxSetting: SalesInvoiceTaxSetting;
  /** Total gross amount of the invoice */
  totalGrossAmount: Scalars['Decimal']['output'];
  /** Total net amount of the invoice */
  totalNetAmount: Scalars['Decimal']['output'];
  /** Value date of the invoice */
  valueDate: Scalars['DateTime']['output'];
  /** The VAT ID of the merchant’s company that is shown on the invoice */
  vatIdNumber?: Maybe<Scalars['String']['output']>;
};

/** Single row of the sales invoices overview table */
export type SalesInvoiceListItemFilterInput = {
  /** Accounts receivable number */
  accountsReceivableNumber?: InputMaybe<ComparableNullableOfInt32OperationFilterInput>;
  /** Amount already paid */
  alreadyPaidAmount?: InputMaybe<ComparableDecimalOperationFilterInput>;
  and?: InputMaybe<Array<SalesInvoiceListItemFilterInput>>;
  /** The additional address line of the billing address */
  billingAddressAdditionalAddressLine?: InputMaybe<StringOperationFilterInput>;
  /** The additional company line of the billing address */
  billingAddressAdditionalCompanyLine?: InputMaybe<StringOperationFilterInput>;
  /** Billing address city */
  billingAddressCity?: InputMaybe<StringOperationFilterInput>;
  /** Billing address company name */
  billingAddressCompanyName?: InputMaybe<StringOperationFilterInput>;
  /** Billing address country ISO code */
  billingAddressCountryIso?: InputMaybe<StringOperationFilterInput>;
  /** Billing address country name */
  billingAddressCountryName?: InputMaybe<StringOperationFilterInput>;
  /** Billing address email address */
  billingAddressEmailAddress?: InputMaybe<StringOperationFilterInput>;
  /** Billing address fax number */
  billingAddressFaxNumber?: InputMaybe<StringOperationFilterInput>;
  /** Billing address first name */
  billingAddressFirstName?: InputMaybe<StringOperationFilterInput>;
  /** Billing address last name */
  billingAddressLastName?: InputMaybe<StringOperationFilterInput>;
  /** Billing address mobile phone number */
  billingAddressMobilePhoneNumber?: InputMaybe<StringOperationFilterInput>;
  /** Billing address phone number */
  billingAddressPhoneNumber?: InputMaybe<StringOperationFilterInput>;
  /** Billing address post ID */
  billingAddressPostId?: InputMaybe<StringOperationFilterInput>;
  /** Billing address postal code */
  billingAddressPostalCode?: InputMaybe<StringOperationFilterInput>;
  /** The salutation of the billing address */
  billingAddressSalutation?: InputMaybe<StringOperationFilterInput>;
  /** Billing address state */
  billingAddressState?: InputMaybe<StringOperationFilterInput>;
  /** Billing address street */
  billingAddressStreet?: InputMaybe<StringOperationFilterInput>;
  /** Billing address title */
  billingAddressTitle?: InputMaybe<StringOperationFilterInput>;
  /** Cancellation comment */
  cancellationComment?: InputMaybe<StringOperationFilterInput>;
  /** Cancellation reason */
  cancellationReason?: InputMaybe<StringOperationFilterInput>;
  /** Name of the user who cancelled the invoice */
  cancellationUserName?: InputMaybe<StringOperationFilterInput>;
  /** Date when the invoice was cancelled */
  cancelledDate?: InputMaybe<ComparableNullableOfDateTimeOffsetOperationFilterInput>;
  /** Internal comment */
  comment?: InputMaybe<StringOperationFilterInput>;
  /** Company ID */
  companyId?: InputMaybe<ComparableFirmaKeyOperationFilterInput>;
  /** Company name */
  companyName?: InputMaybe<StringOperationFilterInput>;
  /** Created by user ID */
  createdByUserId?: InputMaybe<ComparableBenutzerKeyOperationFilterInput>;
  /** Name of the user who created the invoice */
  createdByUserName?: InputMaybe<StringOperationFilterInput>;
  /** Currency factor */
  currencyFactor?: InputMaybe<ComparableDecimalOperationFilterInput>;
  /** Currency ISO code */
  currencyIso?: InputMaybe<StringOperationFilterInput>;
  /** Additional comment */
  customerComment?: InputMaybe<StringOperationFilterInput>;
  /** Customer group name */
  customerGroupName?: InputMaybe<StringOperationFilterInput>;
  /** Customer ID */
  customerId?: InputMaybe<ComparableKundeKeyOperationFilterInput>;
  /** Customer number */
  customerNumber?: InputMaybe<StringOperationFilterInput>;
  /** Date of last dunning */
  dunningDate?: InputMaybe<ComparableNullableOfDateTimeOffsetOperationFilterInput>;
  /** Dunning level */
  dunningLevel?: InputMaybe<ComparableNullableOfInt32OperationFilterInput>;
  /** Ebay username */
  ebayUsername?: InputMaybe<StringOperationFilterInput>;
  /** External sales order number */
  externalSalesOrderNumber?: InputMaybe<StringOperationFilterInput>;
  /** Indicates if a sales invoice correction exists */
  hasSalesInvoiceCorrection?: InputMaybe<ComparableBooleanOperationFilterInput>;
  /** Indicates if the invoice is archived */
  isArchived?: InputMaybe<ComparableBooleanOperationFilterInput>;
  /** Indicates if the invoice is cancelled */
  isCancelled?: InputMaybe<ComparableBooleanOperationFilterInput>;
  /** Indicates if the invoice is completely paid */
  isCompletelyPaid?: InputMaybe<ComparableBooleanOperationFilterInput>;
  /** Indicates if the invoice has been corrected */
  isCorrected?: InputMaybe<ComparableBooleanOperationFilterInput>;
  /** Indicates if the invoice is a draft */
  isDraft?: InputMaybe<ComparableBooleanOperationFilterInput>;
  /** Indicates if the invoice has been dunned */
  isDunned?: InputMaybe<ComparableBooleanOperationFilterInput>;
  /** Indicates if dunning is blocked */
  isDunningBlocked?: InputMaybe<ComparableBooleanOperationFilterInput>;
  /** Indicates VAT exemption */
  isExemptFromVat?: InputMaybe<ComparableBooleanOperationFilterInput>;
  /** Indicates if invoice is external */
  isExternalSalesInvoice?: InputMaybe<ComparableBooleanOperationFilterInput>;
  /** Indicates intra-community delivery */
  isIntraCommunityDelivery?: InputMaybe<ComparableBooleanOperationFilterInput>;
  /** Language ID */
  languageId?: InputMaybe<ComparableSpracheKeyOperationFilterInput>;
  /** Date of last shipping related to the invoice */
  lastShippingDate?: InputMaybe<ComparableNullableOfDateTimeOffsetOperationFilterInput>;
  /** Date when the invoice was sent via e-mail */
  mailDate?: InputMaybe<ComparableNullableOfDateTimeOffsetOperationFilterInput>;
  or?: InputMaybe<Array<SalesInvoiceListItemFilterInput>>;
  /** Date when the invoice was paid */
  paymentDate?: InputMaybe<ComparableNullableOfDateTimeOffsetOperationFilterInput>;
  /** Payment due date */
  paymentDueDate?: InputMaybe<ComparableNullableOfDateTimeOffsetOperationFilterInput>;
  /** Payment due date in days */
  paymentDueDateInDays?: InputMaybe<ComparableNullableOfInt32OperationFilterInput>;
  /** Payment method ID */
  paymentMethodId?: InputMaybe<ComparableZahlungsartKeyOperationFilterInput>;
  /** Payment method name */
  paymentMethodName?: InputMaybe<StringOperationFilterInput>;
  /** Payment status of the invoice */
  paymentStatus?: InputMaybe<ComparableInvoicePaymentStatusOperationFilterInput>;
  /** Platform type */
  platformType?: InputMaybe<ComparableInt32OperationFilterInput>;
  /** Date when the invoice was printed */
  printDate?: InputMaybe<ComparableNullableOfDateTimeOffsetOperationFilterInput>;
  /** Indicates whether to print an existing invoice again */
  printExistingSalesInvoice?: InputMaybe<ComparableBooleanOperationFilterInput>;
  /** Process colour code */
  processColourCode?: InputMaybe<ComparableInt32OperationFilterInput>;
  /** Process colour name */
  processColourName?: InputMaybe<StringOperationFilterInput>;
  /** Sales channel name */
  salesChannelName?: InputMaybe<StringOperationFilterInput>;
  /** Total gross amount of credits related to this invoice */
  salesInvoiceCorrectionTotalGrossAmount?: InputMaybe<ComparableDecimalOperationFilterInput>;
  /** Date when the invoice was created */
  salesInvoiceDate?: InputMaybe<ComparableDateTimeOffsetOperationFilterInput>;
  /** Unique identifier of the sales invoice */
  salesInvoiceId?: InputMaybe<ComparableRechnungKeyOperationFilterInput>;
  /** Sales invoice number */
  salesInvoiceNumber?: InputMaybe<StringOperationFilterInput>;
  /** Related sales order ID */
  salesOrderId?: InputMaybe<ComparableVerkaufAuftragKeyOperationFilterInput>;
  /** Sales order number */
  salesOrderNumber?: InputMaybe<StringOperationFilterInput>;
  /** Service date from (Leistungsdatum von) of the invoice */
  serviceDateFrom?: InputMaybe<ComparableNullableOfDateTimeOffsetOperationFilterInput>;
  /** Service date to (Leistungsdatum bis) of the invoice */
  serviceDateTo?: InputMaybe<ComparableNullableOfDateTimeOffsetOperationFilterInput>;
  /** The additional address line of the shipment address */
  shipmentAddressAdditionalAddressLine?: InputMaybe<StringOperationFilterInput>;
  /** The additional company line of the shipment address */
  shipmentAddressAdditionalCompanyLine?: InputMaybe<StringOperationFilterInput>;
  /** Shipment address city */
  shipmentAddressCity?: InputMaybe<StringOperationFilterInput>;
  /** Shipment address company */
  shipmentAddressCompanyName?: InputMaybe<StringOperationFilterInput>;
  /** Shipment address country ISO code */
  shipmentAddressCountryIso?: InputMaybe<StringOperationFilterInput>;
  /** Shipment address country name */
  shipmentAddressCountryName?: InputMaybe<StringOperationFilterInput>;
  /** Shipment address email address */
  shipmentAddressEmailAddress?: InputMaybe<StringOperationFilterInput>;
  /** Shipment address fax */
  shipmentAddressFaxNumber?: InputMaybe<StringOperationFilterInput>;
  /** Shipment address first name */
  shipmentAddressFirstName?: InputMaybe<StringOperationFilterInput>;
  /** Shipment address last name */
  shipmentAddressLastName?: InputMaybe<StringOperationFilterInput>;
  /** Shipment address mobile phone number */
  shipmentAddressMobilePhoneNumber?: InputMaybe<StringOperationFilterInput>;
  /** Shipment address phone number */
  shipmentAddressPhoneNumber?: InputMaybe<StringOperationFilterInput>;
  /** Shipment address post ID */
  shipmentAddressPostId?: InputMaybe<StringOperationFilterInput>;
  /** Shipment address postal code */
  shipmentAddressPostalCode?: InputMaybe<StringOperationFilterInput>;
  /** Shipment address form of address */
  shipmentAddressSalutation?: InputMaybe<StringOperationFilterInput>;
  /** Shipment address state */
  shipmentAddressState?: InputMaybe<StringOperationFilterInput>;
  /** Shipment address street */
  shipmentAddressStreet?: InputMaybe<StringOperationFilterInput>;
  /** Shipment address title */
  shipmentAddressTitle?: InputMaybe<StringOperationFilterInput>;
  /** Total gross amount in shipping country currency */
  shippingCountryTotalGrossAmount?: InputMaybe<ComparableDecimalOperationFilterInput>;
  /** Total net amount in shipping country currency */
  shippingCountryTotalNetAmount?: InputMaybe<ComparableDecimalOperationFilterInput>;
  /** Shipping method ID */
  shippingMethodId?: InputMaybe<ComparableVersandartKeyOperationFilterInput>;
  /** Shipping method name */
  shippingMethodName?: InputMaybe<StringOperationFilterInput>;
  /** Open amount still to pay */
  stillToPay?: InputMaybe<ComparableDecimalOperationFilterInput>;
  /** Tax setting value */
  taxSetting?: InputMaybe<ComparableSalesInvoiceTaxSettingOperationFilterInput>;
  /** Total gross amount of the invoice */
  totalGrossAmount?: InputMaybe<ComparableDecimalOperationFilterInput>;
  /** Total net amount of the invoice */
  totalNetAmount?: InputMaybe<ComparableDecimalOperationFilterInput>;
  /** Value date of the invoice */
  valueDate?: InputMaybe<ComparableDateTimeOffsetOperationFilterInput>;
  /** The VAT ID of the merchant’s company that is shown on the invoice */
  vatIdNumber?: InputMaybe<StringOperationFilterInput>;
};

/** Single row of the sales invoices overview table */
export type SalesInvoiceListItemSortInput = {
  /** Accounts receivable number */
  accountsReceivableNumber?: InputMaybe<SortEnumType>;
  /** Amount already paid */
  alreadyPaidAmount?: InputMaybe<SortEnumType>;
  /** The additional address line of the billing address */
  billingAddressAdditionalAddressLine?: InputMaybe<SortEnumType>;
  /** The additional company line of the billing address */
  billingAddressAdditionalCompanyLine?: InputMaybe<SortEnumType>;
  /** Billing address city */
  billingAddressCity?: InputMaybe<SortEnumType>;
  /** Billing address company name */
  billingAddressCompanyName?: InputMaybe<SortEnumType>;
  /** Billing address country ISO code */
  billingAddressCountryIso?: InputMaybe<SortEnumType>;
  /** Billing address country name */
  billingAddressCountryName?: InputMaybe<SortEnumType>;
  /** Billing address email address */
  billingAddressEmailAddress?: InputMaybe<SortEnumType>;
  /** Billing address fax number */
  billingAddressFaxNumber?: InputMaybe<SortEnumType>;
  /** Billing address first name */
  billingAddressFirstName?: InputMaybe<SortEnumType>;
  /** Billing address last name */
  billingAddressLastName?: InputMaybe<SortEnumType>;
  /** Billing address mobile phone number */
  billingAddressMobilePhoneNumber?: InputMaybe<SortEnumType>;
  /** Billing address phone number */
  billingAddressPhoneNumber?: InputMaybe<SortEnumType>;
  /** Billing address post ID */
  billingAddressPostId?: InputMaybe<SortEnumType>;
  /** Billing address postal code */
  billingAddressPostalCode?: InputMaybe<SortEnumType>;
  /** The salutation of the billing address */
  billingAddressSalutation?: InputMaybe<SortEnumType>;
  /** Billing address state */
  billingAddressState?: InputMaybe<SortEnumType>;
  /** Billing address street */
  billingAddressStreet?: InputMaybe<SortEnumType>;
  /** Billing address title */
  billingAddressTitle?: InputMaybe<SortEnumType>;
  /** Cancellation comment */
  cancellationComment?: InputMaybe<SortEnumType>;
  /** Cancellation reason */
  cancellationReason?: InputMaybe<SortEnumType>;
  /** Name of the user who cancelled the invoice */
  cancellationUserName?: InputMaybe<SortEnumType>;
  /** Date when the invoice was cancelled */
  cancelledDate?: InputMaybe<SortEnumType>;
  /** Internal comment */
  comment?: InputMaybe<SortEnumType>;
  /** Company ID */
  companyId?: InputMaybe<FirmaKeySortInput>;
  /** Company name */
  companyName?: InputMaybe<SortEnumType>;
  /** Created by user ID */
  createdByUserId?: InputMaybe<BenutzerKeySortInput>;
  /** Name of the user who created the invoice */
  createdByUserName?: InputMaybe<SortEnumType>;
  /** Currency factor */
  currencyFactor?: InputMaybe<SortEnumType>;
  /** Currency ISO code */
  currencyIso?: InputMaybe<SortEnumType>;
  /** Additional comment */
  customerComment?: InputMaybe<SortEnumType>;
  /** Customer group name */
  customerGroupName?: InputMaybe<SortEnumType>;
  /** Customer ID */
  customerId?: InputMaybe<KundeKeySortInput>;
  /** Customer number */
  customerNumber?: InputMaybe<SortEnumType>;
  /** Date of last dunning */
  dunningDate?: InputMaybe<SortEnumType>;
  /** Dunning level */
  dunningLevel?: InputMaybe<SortEnumType>;
  /** Ebay username */
  ebayUsername?: InputMaybe<SortEnumType>;
  /** External sales order number */
  externalSalesOrderNumber?: InputMaybe<SortEnumType>;
  /** Indicates if a sales invoice correction exists */
  hasSalesInvoiceCorrection?: InputMaybe<SortEnumType>;
  /** Indicates if the invoice is archived */
  isArchived?: InputMaybe<SortEnumType>;
  /** Indicates if the invoice is cancelled */
  isCancelled?: InputMaybe<SortEnumType>;
  /** Indicates if the invoice is completely paid */
  isCompletelyPaid?: InputMaybe<SortEnumType>;
  /** Indicates if the invoice has been corrected */
  isCorrected?: InputMaybe<SortEnumType>;
  /** Indicates if the invoice is a draft */
  isDraft?: InputMaybe<SortEnumType>;
  /** Indicates if the invoice has been dunned */
  isDunned?: InputMaybe<SortEnumType>;
  /** Indicates if dunning is blocked */
  isDunningBlocked?: InputMaybe<SortEnumType>;
  /** Indicates VAT exemption */
  isExemptFromVat?: InputMaybe<SortEnumType>;
  /** Indicates if invoice is external */
  isExternalSalesInvoice?: InputMaybe<SortEnumType>;
  /** Indicates intra-community delivery */
  isIntraCommunityDelivery?: InputMaybe<SortEnumType>;
  /** Language ID */
  languageId?: InputMaybe<SpracheKeySortInput>;
  /** Date of last shipping related to the invoice */
  lastShippingDate?: InputMaybe<SortEnumType>;
  /** Date when the invoice was sent via e-mail */
  mailDate?: InputMaybe<SortEnumType>;
  /** Date when the invoice was paid */
  paymentDate?: InputMaybe<SortEnumType>;
  /** Payment due date */
  paymentDueDate?: InputMaybe<SortEnumType>;
  /** Payment due date in days */
  paymentDueDateInDays?: InputMaybe<SortEnumType>;
  /** Payment method ID */
  paymentMethodId?: InputMaybe<ZahlungsartKeySortInput>;
  /** Payment method name */
  paymentMethodName?: InputMaybe<SortEnumType>;
  /** Payment status of the invoice */
  paymentStatus?: InputMaybe<SortEnumType>;
  /** Platform type */
  platformType?: InputMaybe<SortEnumType>;
  /** Date when the invoice was printed */
  printDate?: InputMaybe<SortEnumType>;
  /** Indicates whether to print an existing invoice again */
  printExistingSalesInvoice?: InputMaybe<SortEnumType>;
  /** Process colour code */
  processColourCode?: InputMaybe<SortEnumType>;
  /** Process colour name */
  processColourName?: InputMaybe<SortEnumType>;
  /** Sales channel name */
  salesChannelName?: InputMaybe<SortEnumType>;
  /** Total gross amount of credits related to this invoice */
  salesInvoiceCorrectionTotalGrossAmount?: InputMaybe<SortEnumType>;
  /** Date when the invoice was created */
  salesInvoiceDate?: InputMaybe<SortEnumType>;
  /** Unique identifier of the sales invoice */
  salesInvoiceId?: InputMaybe<RechnungKeySortInput>;
  /** Sales invoice number */
  salesInvoiceNumber?: InputMaybe<SortEnumType>;
  /** Related sales order ID */
  salesOrderId?: InputMaybe<VerkaufAuftragKeySortInput>;
  /** Sales order number */
  salesOrderNumber?: InputMaybe<SortEnumType>;
  /** Service date from (Leistungsdatum von) of the invoice */
  serviceDateFrom?: InputMaybe<SortEnumType>;
  /** Service date to (Leistungsdatum bis) of the invoice */
  serviceDateTo?: InputMaybe<SortEnumType>;
  /** The additional address line of the shipment address */
  shipmentAddressAdditionalAddressLine?: InputMaybe<SortEnumType>;
  /** The additional company line of the shipment address */
  shipmentAddressAdditionalCompanyLine?: InputMaybe<SortEnumType>;
  /** Shipment address city */
  shipmentAddressCity?: InputMaybe<SortEnumType>;
  /** Shipment address company */
  shipmentAddressCompanyName?: InputMaybe<SortEnumType>;
  /** Shipment address country ISO code */
  shipmentAddressCountryIso?: InputMaybe<SortEnumType>;
  /** Shipment address country name */
  shipmentAddressCountryName?: InputMaybe<SortEnumType>;
  /** Shipment address email address */
  shipmentAddressEmailAddress?: InputMaybe<SortEnumType>;
  /** Shipment address fax */
  shipmentAddressFaxNumber?: InputMaybe<SortEnumType>;
  /** Shipment address first name */
  shipmentAddressFirstName?: InputMaybe<SortEnumType>;
  /** Shipment address last name */
  shipmentAddressLastName?: InputMaybe<SortEnumType>;
  /** Shipment address mobile phone number */
  shipmentAddressMobilePhoneNumber?: InputMaybe<SortEnumType>;
  /** Shipment address phone number */
  shipmentAddressPhoneNumber?: InputMaybe<SortEnumType>;
  /** Shipment address post ID */
  shipmentAddressPostId?: InputMaybe<SortEnumType>;
  /** Shipment address postal code */
  shipmentAddressPostalCode?: InputMaybe<SortEnumType>;
  /** Shipment address form of address */
  shipmentAddressSalutation?: InputMaybe<SortEnumType>;
  /** Shipment address state */
  shipmentAddressState?: InputMaybe<SortEnumType>;
  /** Shipment address street */
  shipmentAddressStreet?: InputMaybe<SortEnumType>;
  /** Shipment address title */
  shipmentAddressTitle?: InputMaybe<SortEnumType>;
  /** Total gross amount in shipping country currency */
  shippingCountryTotalGrossAmount?: InputMaybe<SortEnumType>;
  /** Total net amount in shipping country currency */
  shippingCountryTotalNetAmount?: InputMaybe<SortEnumType>;
  /** Shipping method ID */
  shippingMethodId?: InputMaybe<VersandartKeySortInput>;
  /** Shipping method name */
  shippingMethodName?: InputMaybe<SortEnumType>;
  /** Open amount still to pay */
  stillToPay?: InputMaybe<SortEnumType>;
  /** Tax setting value */
  taxSetting?: InputMaybe<SortEnumType>;
  /** Total gross amount of the invoice */
  totalGrossAmount?: InputMaybe<SortEnumType>;
  /** Total net amount of the invoice */
  totalNetAmount?: InputMaybe<SortEnumType>;
  /** Value date of the invoice */
  valueDate?: InputMaybe<SortEnumType>;
  /** The VAT ID of the merchant’s company that is shown on the invoice */
  vatIdNumber?: InputMaybe<SortEnumType>;
};

/** Tax setting for the sales invoice */
export type SalesInvoiceTaxSetting =
  /** Delivery with VAT */
  | 'DELIVERY_WITH_VAT'
  /** Exempt from VAT */
  | 'EXEMPT_FROM_VAT'
  /** Exempt from VAT – reverse charge */
  | 'EXEMPT_FROM_VAT_REVERSE_CHARGE'
  /** Intra-community delivery */
  | 'INTRA_COMMUNITY_DELIVERY';

/** A single salesorder by its id */
export type SalesOrder = {
  /** SalesOrderBillingAddress */
  billingAddress?: Maybe<SalesOrderAddress>;
  /** The SalesOrder Carton item id */
  cartonItemId?: Maybe<Scalars['ID']['output']>;
  /** The SalesOrder Company Id */
  companyId: Scalars['ID']['output'];
  /** Customer this SalesOrder belongs to. */
  customerId?: Maybe<Scalars['ID']['output']>;
  /** The SalesOrder Customer sales order number */
  customerSalesOrderNumber?: Maybe<Scalars['String']['output']>;
  /** DepartureCountry */
  departureCountry: SalesOrderDepartureCountry;
  /** ExternalDetails */
  externalDetails: SalesOrderExternalDetails;
  /** Unique ID to identify a sales order. */
  id: Scalars['ID']['output'];
  /** List of invoices associated with this sales order */
  invoices: Array<SalesOrderInvoice>;
  /** Indicates if the order has been cancelled. */
  isCancelled: Scalars['Boolean']['output'];
  /** The SalesOrder IsPending */
  isPending: Scalars['Boolean']['output'];
  /** The SalesOrder ItemDescriptionType */
  itemDescriptionType: ItemDescriptionType;
  /** Key figures of the sales order. */
  keyFigures?: Maybe<SalesOrderKeyFigures>;
  /** The SalesOrder Language iso code */
  languageIso?: Maybe<Scalars['String']['output']>;
  /** List of SalesOrderLineItem */
  lineItems: Array<SalesOrderLineItem>;
  /** The SalesOrder OnHold reason id */
  onHoldReasonId?: Maybe<Scalars['ID']['output']>;
  /** PaymentDetails */
  paymentDetails: SalesOrderPaymentDetails;
  /** SalesOrderPaymentInfo */
  paymentInfo?: Maybe<SalesOrderPaymentInfo>;
  /** The SalesOrder Payment method id */
  paymentMethodId?: Maybe<Scalars['ID']['output']>;
  /** The SalesOrder Process colour id */
  processColourId?: Maybe<Scalars['ID']['output']>;
  /** The SalesOrder Process status id */
  processStatusId?: Maybe<Scalars['ID']['output']>;
  /** The SalesOrder ReadOnlyType */
  readOnlyType: ReadOnlyType;
  /** The SalesOrder Date */
  salesOrderDate?: Maybe<Scalars['DateTime']['output']>;
  /** The SalesOrder SalesOrderNumber */
  salesOrderNumber: Scalars['String']['output'];
  /** The SalesOrder SalesOrderStatus */
  salesOrderStatus: Scalars['Byte']['output'];
  /** SalesOrderShipmentAddress */
  shipmentAddress?: Maybe<SalesOrderAddress>;
  /** ShippingDetails */
  shippingDetails: SalesOrderShippingDetails;
  /** The SalesOrder Shipping method id */
  shippingMethodId?: Maybe<Scalars['ID']['output']>;
  /** TaxDetails */
  taxDetails: SalesOrderTaxDetails;
  /** SalesOrderText */
  text?: Maybe<SalesOrderText>;
  /** The SalesOrder Vat Id */
  vatId?: Maybe<Scalars['String']['output']>;
};

/** Address information for a sales order */
export type SalesOrderAddress = {
  /** The SalesOrderAddress AdditionalAddressLine */
  additionalAddressLine?: Maybe<Scalars['String']['output']>;
  /** The SalesOrderAddress AdditionalCompanyLine */
  additionalCompanyLine?: Maybe<Scalars['String']['output']>;
  /** The SalesOrderAddress City */
  city?: Maybe<Scalars['String']['output']>;
  /** The SalesOrderAddress Company */
  company?: Maybe<Scalars['String']['output']>;
  /** The SalesOrderAddress Countryname */
  country?: Maybe<Scalars['String']['output']>;
  /** The SalesOrderAddress CountryISO */
  countryIso?: Maybe<Scalars['String']['output']>;
  /** The customer this address belongs to */
  customerId?: Maybe<Scalars['ID']['output']>;
  /** Information about the need for additional documents */
  customsDocumentsRequired?: Maybe<Scalars['Boolean']['output']>;
  /** The SalesOrderAddress EmailAddress */
  emailAddress?: Maybe<Scalars['String']['output']>;
  /** The SalesOrderAddress Fax */
  fax?: Maybe<Scalars['String']['output']>;
  /** The SalesOrderAddress FirstName */
  firstName?: Maybe<Scalars['String']['output']>;
  /** The SalesOrderAddress LastName */
  lastName?: Maybe<Scalars['String']['output']>;
  /** The SalesOrderAddress MobilePhoneNumber */
  mobilePhoneNumber?: Maybe<Scalars['String']['output']>;
  /** The SalesOrderAddress PhoneNumber */
  phoneNumber?: Maybe<Scalars['String']['output']>;
  /** The SalesOrderAddress PostId */
  postId?: Maybe<Scalars['String']['output']>;
  /** The SalesOrderAddress PostalCode */
  postalCode?: Maybe<Scalars['String']['output']>;
  /** The SalesOrder this address belongs to */
  salesOrderId: Scalars['ID']['output'];
  /** The SalesOrderAddress Salutation */
  salutation?: Maybe<Scalars['String']['output']>;
  /** The SalesOrderAddress State */
  state?: Maybe<Scalars['String']['output']>;
  /** The SalesOrderAddress Street */
  street?: Maybe<Scalars['String']['output']>;
  /** The SalesOrderAddress Title */
  title?: Maybe<Scalars['String']['output']>;
  /** The purpose of this address */
  type: AddressType;
  /** The SalesOrderAddress VAT ID */
  vatId?: Maybe<Scalars['String']['output']>;
};

/** Departure country information for a sales order */
export type SalesOrderDepartureCountry = {
  /** The SalesOrder CountryISO */
  countryIso?: Maybe<Scalars['String']['output']>;
  /** The SalesOrder DepartureCountry CurrencyFactor */
  currencyFactor: Scalars['Decimal']['output'];
  /** The SalesOrder DepartureCountry CurrencyISO */
  currencyIso?: Maybe<Scalars['String']['output']>;
  /** The SalesOrder State */
  state?: Maybe<Scalars['String']['output']>;
};

/** External details for a sales order */
export type SalesOrderExternalDetails = {
  /** The SalesOrder ExternalCreatedDate */
  externalCreatedDate?: Maybe<Scalars['DateTime']['output']>;
  /** The SalesOrder ExternalInvoiceType */
  externalInvoiceType: ExternalSalesInvoiceType;
  /** The SalesOrder ExternalSalesOrderNumber */
  externalSalesOrderNumber?: Maybe<Scalars['String']['output']>;
};

/** Invoice information associated with a sales order, including status details */
export type SalesOrderInvoice = {
  /** The date the invoice was created */
  createdDate: Scalars['DateTime']['output'];
  /** Unique ID of the invoice */
  id: Scalars['ID']['output'];
  /** Whether the invoice has been cancelled */
  isCancelled: Scalars['Boolean']['output'];
  /** Whether the invoice is a draft */
  isDraft: Scalars['Boolean']['output'];
  /** The invoice number */
  salesInvoiceNumber: Scalars['String']['output'];
};

/** Provides key figures and status information for a sales order. */
export type SalesOrderKeyFigures = {
  /** The total amount already paid by the customer. */
  alreadyPaidAmount: Scalars['Decimal']['output'];
  /** The total gross amount of all related credit notes. */
  creditsTotalGrossAmount: Scalars['Decimal']['output'];
  /** The date and time when the payment was received. */
  dateOfPayment?: Maybe<Scalars['DateTime']['output']>;
  /** The current delivery status of the sales order. */
  deliveryStatus: DeliveryStatus;
  /** The date and time when the order was sent via email. */
  emailedDate?: Maybe<Scalars['DateTime']['output']>;
  /** A comma-separated string of associated invoice numbers. */
  invoiceNumbers?: Maybe<Scalars['String']['output']>;
  /** The overall status of the associated invoices. */
  invoiceStatus: InvoiceStatus;
  /** The total gross amount of all associated invoices. */
  invoicesTotalGrossAmount: Scalars['Decimal']['output'];
  /** The total net amount of all associated invoices. */
  invoicesTotalNetAmount: Scalars['Decimal']['output'];
  /** Whether the order is handled via cash on delivery. */
  isCashOnDelivery: Scalars['Boolean']['output'];
  /** Whether all items in the order have been returned. */
  isFullyReturned: Scalars['Boolean']['output'];
  /** Whether the order is currently blocked for shipping. */
  isLockedForDelivery: Scalars['Boolean']['output'];
  /** The date and time of the last shipping activity. */
  lastShippingDate?: Maybe<Scalars['DateTime']['output']>;
  /** The total number of packages associated with this order. */
  packageCount: Scalars['Int']['output'];
  /** The date and time when the payment confirmation email was sent. */
  paymentMailDate?: Maybe<Scalars['DateTime']['output']>;
  /** The current payment status of the sales order. */
  paymentStatus: InvoicePaymentStatus;
  /** The date and time when the order documents were printed. */
  printedDate?: Maybe<Scalars['DateTime']['output']>;
  /** The unique identifier for the sales order. */
  salesOrderId: Scalars['ID']['output'];
  /** The number of packages that have already been shipped. */
  shippedPackageCount: Scalars['Int']['output'];
  /** The gross shipping cost. */
  shippingCostGross: Scalars['Decimal']['output'];
  /** The net shipping cost. */
  shippingCostNet: Scalars['Decimal']['output'];
  /** The date and time when the shipping notification email was sent. */
  shippingMailDate?: Maybe<Scalars['DateTime']['output']>;
  /** The remaining amount to be paid for this order. */
  stillToPay: Scalars['Decimal']['output'];
  /** The remaining amount to be paid, excluding any cancelled items. */
  stillToPayWithoutCancellation: Scalars['Decimal']['output'];
  /** The total gross amount of the sales order including shipping costs. */
  totalGrossAmount: Scalars['Decimal']['output'];
  /** The total gross amount of the sales order's articles only, excluding shipping costs. */
  totalGrossAmountExcludingShipping: Scalars['Decimal']['output'];
  /** The total net amount of the sales order including shipping costs. */
  totalNetAmount: Scalars['Decimal']['output'];
  /** The total net amount of the sales order's articles only, excluding shipping costs. */
  totalNetAmountExcludingShipping: Scalars['Decimal']['output'];
  /** The VAT amounts grouped by tax rate. */
  vatAmounts: Array<SalesOrderVatAmountPerRate>;
};

/** A single line item of a sales order */
export type SalesOrderLineItem = {
  /** Bill of materials type. */
  billOfMaterialsType: BillOfMaterialsType;
  /** Configuration item type. */
  configurationItemType: ConfigurationItemType;
  /** The discount of the line item. */
  discountPercent: Scalars['Decimal']['output'];
  /** The SalesOrderLineItem FNSKU */
  fnSku?: Maybe<Scalars['String']['output']>;
  /** Information about an uploaded file. */
  hasUpload: Scalars['Boolean']['output'];
  /** Id of this position */
  id: Scalars['ID']['output'];
  /** Reserved status of that position */
  isReserved: Scalars['Boolean']['output'];
  /** Unique ID to identify an item. */
  itemId?: Maybe<Scalars['ID']['output']>;
  /**
   * Returns the first Wawi image of the article referenced by this line item, or null
   * when the line item has no article or the article has no Wawi image. The image is resolved
   * lazily and batched across all line items of the response.
   */
  itemImage?: Maybe<LineItemImage>;
  /** Name of the position. */
  name?: Maybe<Scalars['String']['output']>;
  /** The SalesOrderLineItem Note */
  note?: Maybe<Scalars['String']['output']>;
  /** Id of the parent line item if this is a child line item. */
  parentSalesOrderLineItemId?: Maybe<Scalars['ID']['output']>;
  /** The purchase price of the item. */
  purchasePriceNet: Scalars['Decimal']['output'];
  /** The quantity of the line item. */
  quantity: Scalars['Decimal']['output'];
  /** Id of the SalesOrder this position belongs to */
  salesOrderId: Scalars['ID']['output'];
  /** The gross sales price per unit (excl. quantity and discount). */
  salesPriceGross: Scalars['Decimal']['output'];
  /** The net sales price of the item. */
  salesPriceNet: Scalars['Decimal']['output'];
  /** The sales unit of the line item. */
  salesUnit?: Maybe<Scalars['String']['output']>;
  /** Sku */
  sku?: Maybe<Scalars['String']['output']>;
  /** Sort order. */
  sortOrder: Scalars['Int']['output'];
  /** The default name. */
  standardName?: Maybe<Scalars['String']['output']>;
  /** The SalesOrderLineItem TaxClassId */
  taxClassId?: Maybe<Scalars['ID']['output']>;
  /** The SalesOrderLineItem TaxCodeId */
  taxCodeId?: Maybe<Scalars['ID']['output']>;
  /** The tax rate of the line item. */
  taxRate: Scalars['Decimal']['output'];
  /** Total price gross. */
  totalSalesPriceGross: Scalars['Decimal']['output'];
  /** Total price net. */
  totalSalesPriceNet: Scalars['Decimal']['output'];
  /** Type of the sales order line item. */
  type: LineItemType;
};

/** Single row of the salesorder overview table */
export type SalesOrderListItem = {
  /** The SalesOrder AccountsReceivableNumber */
  accountsReceivableNumber?: Maybe<Scalars['Int']['output']>;
  /** Already paid amount */
  alreadyPaidAmount: Scalars['Decimal']['output'];
  /** Amazon user ID */
  amazonUserId?: Maybe<Scalars['Int']['output']>;
  /** Assigned user ID */
  assignedUserId: Scalars['ID']['output'];
  /** Assigned user name */
  assignedUserName?: Maybe<Scalars['String']['output']>;
  /** Billing address additional address line */
  billingAddressAdditionalAddressLine?: Maybe<Scalars['String']['output']>;
  /** Billing address additional company line */
  billingAddressAdditionalCompanyLine?: Maybe<Scalars['String']['output']>;
  /** Billing address city */
  billingAddressCity?: Maybe<Scalars['String']['output']>;
  /** Billing address company */
  billingAddressCompany?: Maybe<Scalars['String']['output']>;
  /** Billing address country ISO */
  billingAddressCountryIso?: Maybe<Scalars['String']['output']>;
  /** Billing address country name */
  billingAddressCountryName?: Maybe<Scalars['String']['output']>;
  /** Billing address email address */
  billingAddressEmailAddress?: Maybe<Scalars['String']['output']>;
  /** Billing address fax */
  billingAddressFax?: Maybe<Scalars['String']['output']>;
  /** Billing address first name */
  billingAddressFirstName?: Maybe<Scalars['String']['output']>;
  /** Billing address last name */
  billingAddressLastName?: Maybe<Scalars['String']['output']>;
  /** Billing address mobile phone number */
  billingAddressMobilePhoneNumber?: Maybe<Scalars['String']['output']>;
  /** Billing address phone number */
  billingAddressPhoneNumber?: Maybe<Scalars['String']['output']>;
  /** Billing address post ID */
  billingAddressPostId?: Maybe<Scalars['String']['output']>;
  /** Billing address postal code */
  billingAddressPostalCode?: Maybe<Scalars['String']['output']>;
  /** Billing address salutation */
  billingAddressSalutation?: Maybe<Scalars['String']['output']>;
  /** Billing address state */
  billingAddressState?: Maybe<Scalars['String']['output']>;
  /** Billing address street */
  billingAddressStreet?: Maybe<Scalars['String']['output']>;
  /** Billing address title */
  billingAddressTitle?: Maybe<Scalars['String']['output']>;
  /** Cancellation comment */
  cancellationComment?: Maybe<Scalars['String']['output']>;
  /** Cancellation reason */
  cancellationReason?: Maybe<Scalars['String']['output']>;
  /** Cancellation user name */
  cancellationUserName?: Maybe<Scalars['String']['output']>;
  /** Cancelled date */
  cancelledDate?: Maybe<Scalars['DateTime']['output']>;
  /** Comment/Annotation */
  comment?: Maybe<Scalars['String']['output']>;
  /** The company ID */
  companyId: Scalars['ID']['output'];
  /** Company name */
  companyName?: Maybe<Scalars['String']['output']>;
  /** Created by user ID */
  createdByUserId: Scalars['ID']['output'];
  /** Created by user name */
  createdByUserName?: Maybe<Scalars['String']['output']>;
  /** Currency factor */
  currencyFactor: Scalars['Decimal']['output'];
  /** Currency ISO code */
  currencyIso?: Maybe<Scalars['String']['output']>;
  /** Customer comment */
  customerComment?: Maybe<Scalars['String']['output']>;
  /** Customer group name */
  customerGroupName: Scalars['String']['output'];
  /** Customer ID */
  customerId?: Maybe<Scalars['ID']['output']>;
  /** The SalesOrder CustomerNumber */
  customerNumber?: Maybe<Scalars['String']['output']>;
  /** Date of payment */
  dateOfPayment?: Maybe<Scalars['DateTime']['output']>;
  /** The SalesOrder DeliveryCompleteStatus */
  deliveryCompleteStatus: DeliveryCompleteStatus;
  /** Delivery status */
  deliveryStatus: DeliveryStatus;
  /** The SalesOrder CurrencyFactor */
  departureCountryCurrencyFactor: Scalars['Decimal']['output'];
  /** The SalesOrder CurrencyISO */
  departureCountryCurrencyIso: Scalars['String']['output'];
  /** The SalesOrder CountryISO */
  departureCountryIso?: Maybe<Scalars['String']['output']>;
  /** The SalesOrder EbayUsername */
  ebayUsername?: Maybe<Scalars['String']['output']>;
  /** The SalesOrder */
  estimatedDeliveryDate?: Maybe<Scalars['DateTime']['output']>;
  /** The SalesOrder ExternalInvoiceType */
  externalSalesInvoiceType: ExternalSalesInvoiceType;
  /** The SalesOrder */
  externalSalesOrderNumber?: Maybe<Scalars['String']['output']>;
  /** The SalesOrder ExtraWeight */
  extraWeight: Scalars['Decimal']['output'];
  /** Sales order id */
  id: Scalars['ID']['output'];
  /** Indicates if the order is cancelled */
  isCancelled: Scalars['Boolean']['output'];
  /** SpacialTaxTreatment VATFree */
  isExemptFromVat: Scalars['Boolean']['output'];
  /** SpacialTaxTreatment IntraCommunityDelivery */
  isIntraCommunityDelivery: Scalars['Boolean']['output'];
  /** Indicates if the order is pending */
  isPending: Scalars['Boolean']['output'];
  /** Item description type */
  itemDescriptionType: ItemDescriptionType;
  /** Language ISO code */
  languageIso: Scalars['String']['output'];
  /** The latest SalesOrder ShippingDate */
  lastShippingDate?: Maybe<Scalars['DateTime']['output']>;
  /** Mail date */
  mailDate?: Maybe<Scalars['DateTime']['output']>;
  /** The SalesOrder NeedsOnlineSynchronization */
  needsOnlineSynchronisation: Scalars['Boolean']['output'];
  /** On hold reason ID */
  onHoldReasonId?: Maybe<Scalars['ID']['output']>;
  /** On hold reason name */
  onHoldReasonName?: Maybe<Scalars['String']['output']>;
  /** The internet order ID */
  onlineSalesOrderId?: Maybe<Scalars['Int']['output']>;
  /** Payment date */
  paymentDate?: Maybe<Scalars['DateTime']['output']>;
  /** The SalesOrder PaymentDueDateInDays */
  paymentDueDateInDays?: Maybe<Scalars['Int']['output']>;
  /** Payment mail date */
  paymentMailDate?: Maybe<Scalars['DateTime']['output']>;
  /** Payment method ID */
  paymentMethodId?: Maybe<Scalars['ID']['output']>;
  /** Payment method name */
  paymentMethodName?: Maybe<Scalars['String']['output']>;
  /** Payment reference */
  paymentReference?: Maybe<Scalars['String']['output']>;
  /** Payment status */
  paymentStatus: InvoicePaymentStatus;
  /**
   * DEPRECATED: do not use; use salesChannelId instead. Raw platform key (kPlattform); kept only as the source for salesChannelId.
   * @deprecated Do not use; use salesChannelId instead.
   */
  platformId?: Maybe<Scalars['ID']['output']>;
  /** Platform type */
  platformType: Scalars['Int']['output'];
  /** Print date */
  printDate?: Maybe<Scalars['DateTime']['output']>;
  /** Process colour code */
  processColourCode?: Maybe<Scalars['Int']['output']>;
  /** Process colour name */
  processColourName?: Maybe<Scalars['String']['output']>;
  /** Process status name */
  processStatusName?: Maybe<Scalars['String']['output']>;
  /** Read only type indicator */
  readOnlyType: ReadOnlyType;
  /** Sales channel ID */
  salesChannelId?: Maybe<Scalars['ID']['output']>;
  /** Sales channel name */
  salesChannelName?: Maybe<Scalars['String']['output']>;
  /** Credits total gross amount */
  salesInvoiceCorrectionTotalGrossAmount: Scalars['Decimal']['output'];
  /** Sales invoice numbers */
  salesInvoiceNumbers?: Maybe<Scalars['String']['output']>;
  /** Sales invoice status */
  salesInvoiceStatus: InvoiceStatus;
  /** Returns the sales invoices associated with this sales order. */
  salesInvoices?: Maybe<Array<Maybe<SalesInvoiceListItem>>>;
  /** The date when the order was created */
  salesOrderDate: Scalars['DateTime']['output'];
  /** The SalesOrder SalesOrderNumber */
  salesOrderNumber: Scalars['String']['output'];
  /** Sales order status */
  salesOrderStatus: Scalars['Byte']['output'];
  /** Shipment address additional address line */
  shipmentAddressAdditionalAddressLine?: Maybe<Scalars['String']['output']>;
  /** Shipment address additional company line */
  shipmentAddressAdditionalCompanyLine?: Maybe<Scalars['String']['output']>;
  /** Shipment address city */
  shipmentAddressCity?: Maybe<Scalars['String']['output']>;
  /** Shipment address company */
  shipmentAddressCompany?: Maybe<Scalars['String']['output']>;
  /** Shipment address country ISO */
  shipmentAddressCountryIso?: Maybe<Scalars['String']['output']>;
  /** Shipment address country name */
  shipmentAddressCountryName?: Maybe<Scalars['String']['output']>;
  /** Shipment address email address */
  shipmentAddressEmailAddress?: Maybe<Scalars['String']['output']>;
  /** Shipment address fax */
  shipmentAddressFax?: Maybe<Scalars['String']['output']>;
  /** Shipment address first name */
  shipmentAddressFirstName?: Maybe<Scalars['String']['output']>;
  /** Shipment address last name */
  shipmentAddressLastName?: Maybe<Scalars['String']['output']>;
  /** Shipment address mobile phone number */
  shipmentAddressMobilePhoneNumber?: Maybe<Scalars['String']['output']>;
  /** Shipment address phone number */
  shipmentAddressPhoneNumber?: Maybe<Scalars['String']['output']>;
  /** Shipment address post ID */
  shipmentAddressPostId?: Maybe<Scalars['String']['output']>;
  /** Shipment address postal code */
  shipmentAddressPostalCode?: Maybe<Scalars['String']['output']>;
  /** Shipment address salutation */
  shipmentAddressSalutation?: Maybe<Scalars['String']['output']>;
  /** Shipment address state */
  shipmentAddressState?: Maybe<Scalars['String']['output']>;
  /** Shipment address street */
  shipmentAddressStreet?: Maybe<Scalars['String']['output']>;
  /** Shipment address title */
  shipmentAddressTitle?: Maybe<Scalars['String']['output']>;
  /** Shipping country total gross amount */
  shippingCountryTotalGrossAmount?: Maybe<Scalars['Decimal']['output']>;
  /** Shipping method ID */
  shippingMethodId?: Maybe<Scalars['ID']['output']>;
  /** Shipping method name */
  shippingMethodName?: Maybe<Scalars['String']['output']>;
  /** The SalesOrder ShippingPriority */
  shippingPriority: Scalars['Int']['output'];
  /**
   * DEPRECATED: do not use; use salesChannelId instead. Raw shop key (kShop); kept only as the source for salesChannelId.
   * @deprecated Do not use; use salesChannelId instead.
   */
  shopId?: Maybe<Scalars['ID']['output']>;
  /** The SalesOrder ShopPaymentModule */
  shopPaymentModule?: Maybe<Scalars['String']['output']>;
  /** Still to pay amount */
  stillToPay?: Maybe<Scalars['Decimal']['output']>;
  /** The SalesOrder TaxSetting */
  taxSetting?: Maybe<TaxSetting>;
  /** The total gross amount of the order */
  totalGrossAmount?: Maybe<Scalars['Decimal']['output']>;
  /** Total net amount */
  totalNetAmount?: Maybe<Scalars['Decimal']['output']>;
  /** WMS locked */
  wmsLocked?: Maybe<Scalars['Byte']['output']>;
  /** WMS partial shipment */
  wmsPartialShipment?: Maybe<Scalars['Int']['output']>;
  /** WMS pre picking */
  wmsPrePicking?: Maybe<Scalars['Int']['output']>;
};

/** Single row of the salesorder overview table */
export type SalesOrderListItemFilterInput = {
  /** The SalesOrder AccountsReceivableNumber */
  accountsReceivableNumber?: InputMaybe<ComparableNullableOfInt32OperationFilterInput>;
  /** Already paid amount */
  alreadyPaidAmount?: InputMaybe<ComparableDecimalOperationFilterInput>;
  /** Amazon user ID */
  amazonUserId?: InputMaybe<ComparableNullableOfInt32OperationFilterInput>;
  and?: InputMaybe<Array<SalesOrderListItemFilterInput>>;
  /** Assigned user ID */
  assignedUserId?: InputMaybe<ComparableBenutzerKeyOperationFilterInput>;
  /** Assigned user name */
  assignedUserName?: InputMaybe<StringOperationFilterInput>;
  /** Billing address additional address line */
  billingAddressAdditionalAddressLine?: InputMaybe<StringOperationFilterInput>;
  /** Billing address additional company line */
  billingAddressAdditionalCompanyLine?: InputMaybe<StringOperationFilterInput>;
  /** Billing address city */
  billingAddressCity?: InputMaybe<StringOperationFilterInput>;
  /** Billing address company */
  billingAddressCompany?: InputMaybe<StringOperationFilterInput>;
  /** Billing address country ISO */
  billingAddressCountryIso?: InputMaybe<StringOperationFilterInput>;
  /** Billing address country name */
  billingAddressCountryName?: InputMaybe<StringOperationFilterInput>;
  /** Billing address email address */
  billingAddressEmailAddress?: InputMaybe<StringOperationFilterInput>;
  /** Billing address fax */
  billingAddressFax?: InputMaybe<StringOperationFilterInput>;
  /** Billing address first name */
  billingAddressFirstName?: InputMaybe<StringOperationFilterInput>;
  /** Billing address last name */
  billingAddressLastName?: InputMaybe<StringOperationFilterInput>;
  /** Billing address mobile phone number */
  billingAddressMobilePhoneNumber?: InputMaybe<StringOperationFilterInput>;
  /** Billing address phone number */
  billingAddressPhoneNumber?: InputMaybe<StringOperationFilterInput>;
  /** Billing address post ID */
  billingAddressPostId?: InputMaybe<StringOperationFilterInput>;
  /** Billing address postal code */
  billingAddressPostalCode?: InputMaybe<StringOperationFilterInput>;
  /** Billing address salutation */
  billingAddressSalutation?: InputMaybe<StringOperationFilterInput>;
  /** Billing address state */
  billingAddressState?: InputMaybe<StringOperationFilterInput>;
  /** Billing address street */
  billingAddressStreet?: InputMaybe<StringOperationFilterInput>;
  /** Billing address title */
  billingAddressTitle?: InputMaybe<StringOperationFilterInput>;
  /** Cancellation comment */
  cancellationComment?: InputMaybe<StringOperationFilterInput>;
  /** Cancellation reason */
  cancellationReason?: InputMaybe<StringOperationFilterInput>;
  /** Cancellation user name */
  cancellationUserName?: InputMaybe<StringOperationFilterInput>;
  /** Cancelled date */
  cancelledDate?: InputMaybe<ComparableNullableOfDateTimeOffsetOperationFilterInput>;
  /** Comment/Annotation */
  comment?: InputMaybe<StringOperationFilterInput>;
  /** The company ID */
  companyId?: InputMaybe<ComparableFirmaKeyOperationFilterInput>;
  /** Company name */
  companyName?: InputMaybe<StringOperationFilterInput>;
  /** Created by user ID */
  createdByUserId?: InputMaybe<ComparableBenutzerKeyOperationFilterInput>;
  /** Created by user name */
  createdByUserName?: InputMaybe<StringOperationFilterInput>;
  /** Currency factor */
  currencyFactor?: InputMaybe<ComparableDecimalOperationFilterInput>;
  /** Currency ISO code */
  currencyIso?: InputMaybe<StringOperationFilterInput>;
  /** Customer comment */
  customerComment?: InputMaybe<StringOperationFilterInput>;
  /** Customer group name */
  customerGroupName?: InputMaybe<StringOperationFilterInput>;
  /** Customer ID */
  customerId?: InputMaybe<ComparableKundeKeyOperationFilterInput>;
  /** The SalesOrder CustomerNumber */
  customerNumber?: InputMaybe<StringOperationFilterInput>;
  /** Date of payment */
  dateOfPayment?: InputMaybe<ComparableNullableOfDateTimeOffsetOperationFilterInput>;
  /** The SalesOrder DeliveryCompleteStatus */
  deliveryCompleteStatus?: InputMaybe<ComparableDeliveryCompleteStatusOperationFilterInput>;
  /** Delivery status */
  deliveryStatus?: InputMaybe<ComparableDeliveryStatusOperationFilterInput>;
  /** The SalesOrder CurrencyFactor */
  departureCountryCurrencyFactor?: InputMaybe<ComparableDecimalOperationFilterInput>;
  /** The SalesOrder CurrencyISO */
  departureCountryCurrencyIso?: InputMaybe<StringOperationFilterInput>;
  /** The SalesOrder CountryISO */
  departureCountryIso?: InputMaybe<StringOperationFilterInput>;
  /** The SalesOrder EbayUsername */
  ebayUsername?: InputMaybe<StringOperationFilterInput>;
  /** The SalesOrder */
  estimatedDeliveryDate?: InputMaybe<ComparableNullableOfDateTimeOffsetOperationFilterInput>;
  /** The SalesOrder ExternalInvoiceType */
  externalSalesInvoiceType?: InputMaybe<ComparableExternalSalesInvoiceTypeOperationFilterInput>;
  /** The SalesOrder */
  externalSalesOrderNumber?: InputMaybe<StringOperationFilterInput>;
  /** The SalesOrder ExtraWeight */
  extraWeight?: InputMaybe<ComparableDecimalOperationFilterInput>;
  /** Sales order id */
  id?: InputMaybe<ComparableVerkaufAuftragKeyOperationFilterInput>;
  /** Indicates if the order is cancelled */
  isCancelled?: InputMaybe<ComparableBooleanOperationFilterInput>;
  /** SpacialTaxTreatment VATFree */
  isExemptFromVat?: InputMaybe<ComparableBooleanOperationFilterInput>;
  /** SpacialTaxTreatment IntraCommunityDelivery */
  isIntraCommunityDelivery?: InputMaybe<ComparableBooleanOperationFilterInput>;
  /** Indicates if the order is pending */
  isPending?: InputMaybe<ComparableBooleanOperationFilterInput>;
  /** Item description type */
  itemDescriptionType?: InputMaybe<ComparableItemDescriptionTypeOperationFilterInput>;
  /** Language ISO code */
  languageIso?: InputMaybe<StringOperationFilterInput>;
  /** The latest SalesOrder ShippingDate */
  lastShippingDate?: InputMaybe<ComparableNullableOfDateTimeOffsetOperationFilterInput>;
  /** Mail date */
  mailDate?: InputMaybe<ComparableNullableOfDateTimeOffsetOperationFilterInput>;
  /** The SalesOrder NeedsOnlineSynchronization */
  needsOnlineSynchronisation?: InputMaybe<ComparableBooleanOperationFilterInput>;
  /** On hold reason ID */
  onHoldReasonId?: InputMaybe<ComparableRueckhaltegrundKeyOperationFilterInput>;
  /** On hold reason name */
  onHoldReasonName?: InputMaybe<StringOperationFilterInput>;
  /** The internet order ID */
  onlineSalesOrderId?: InputMaybe<ComparableNullableOfInt32OperationFilterInput>;
  or?: InputMaybe<Array<SalesOrderListItemFilterInput>>;
  /** Payment date */
  paymentDate?: InputMaybe<ComparableNullableOfDateTimeOffsetOperationFilterInput>;
  /** The SalesOrder PaymentDueDateInDays */
  paymentDueDateInDays?: InputMaybe<ComparableNullableOfInt32OperationFilterInput>;
  /** Payment mail date */
  paymentMailDate?: InputMaybe<ComparableNullableOfDateTimeOffsetOperationFilterInput>;
  /** Payment method ID */
  paymentMethodId?: InputMaybe<ComparableZahlungsartKeyOperationFilterInput>;
  /** Payment method name */
  paymentMethodName?: InputMaybe<StringOperationFilterInput>;
  /** Payment reference */
  paymentReference?: InputMaybe<StringOperationFilterInput>;
  /** Payment status */
  paymentStatus?: InputMaybe<ComparableInvoicePaymentStatusOperationFilterInput>;
  /** Platform type */
  platformType?: InputMaybe<ComparableInt32OperationFilterInput>;
  /** Print date */
  printDate?: InputMaybe<ComparableNullableOfDateTimeOffsetOperationFilterInput>;
  /** Process colour code */
  processColourCode?: InputMaybe<ComparableNullableOfInt32OperationFilterInput>;
  /** Process colour name */
  processColourName?: InputMaybe<StringOperationFilterInput>;
  /** Process status name */
  processStatusName?: InputMaybe<StringOperationFilterInput>;
  /** Read only type indicator */
  readOnlyType?: InputMaybe<ComparableReadOnlyTypeOperationFilterInput>;
  /** Sales channel name */
  salesChannelName?: InputMaybe<StringOperationFilterInput>;
  /** Credits total gross amount */
  salesInvoiceCorrectionTotalGrossAmount?: InputMaybe<ComparableDecimalOperationFilterInput>;
  /** Sales invoice numbers */
  salesInvoiceNumbers?: InputMaybe<StringOperationFilterInput>;
  /** Sales invoice status */
  salesInvoiceStatus?: InputMaybe<ComparableInvoiceStatusOperationFilterInput>;
  /** The date when the order was created */
  salesOrderDate?: InputMaybe<ComparableDateTimeOffsetOperationFilterInput>;
  /** The SalesOrder SalesOrderNumber */
  salesOrderNumber?: InputMaybe<StringOperationFilterInput>;
  /** Sales order status */
  salesOrderStatus?: InputMaybe<ComparableByteOperationFilterInput>;
  /** Shipment address additional address line */
  shipmentAddressAdditionalAddressLine?: InputMaybe<StringOperationFilterInput>;
  /** Shipment address additional company line */
  shipmentAddressAdditionalCompanyLine?: InputMaybe<StringOperationFilterInput>;
  /** Shipment address city */
  shipmentAddressCity?: InputMaybe<StringOperationFilterInput>;
  /** Shipment address company */
  shipmentAddressCompany?: InputMaybe<StringOperationFilterInput>;
  /** Shipment address country ISO */
  shipmentAddressCountryIso?: InputMaybe<StringOperationFilterInput>;
  /** Shipment address country name */
  shipmentAddressCountryName?: InputMaybe<StringOperationFilterInput>;
  /** Shipment address email address */
  shipmentAddressEmailAddress?: InputMaybe<StringOperationFilterInput>;
  /** Shipment address fax */
  shipmentAddressFax?: InputMaybe<StringOperationFilterInput>;
  /** Shipment address first name */
  shipmentAddressFirstName?: InputMaybe<StringOperationFilterInput>;
  /** Shipment address last name */
  shipmentAddressLastName?: InputMaybe<StringOperationFilterInput>;
  /** Shipment address mobile phone number */
  shipmentAddressMobilePhoneNumber?: InputMaybe<StringOperationFilterInput>;
  /** Shipment address phone number */
  shipmentAddressPhoneNumber?: InputMaybe<StringOperationFilterInput>;
  /** Shipment address post ID */
  shipmentAddressPostId?: InputMaybe<StringOperationFilterInput>;
  /** Shipment address postal code */
  shipmentAddressPostalCode?: InputMaybe<StringOperationFilterInput>;
  /** Shipment address salutation */
  shipmentAddressSalutation?: InputMaybe<StringOperationFilterInput>;
  /** Shipment address state */
  shipmentAddressState?: InputMaybe<StringOperationFilterInput>;
  /** Shipment address street */
  shipmentAddressStreet?: InputMaybe<StringOperationFilterInput>;
  /** Shipment address title */
  shipmentAddressTitle?: InputMaybe<StringOperationFilterInput>;
  /** Shipping country total gross amount */
  shippingCountryTotalGrossAmount?: InputMaybe<ComparableNullableOfDecimalOperationFilterInput>;
  /** Shipping method ID */
  shippingMethodId?: InputMaybe<ComparableVersandartKeyOperationFilterInput>;
  /** Shipping method name */
  shippingMethodName?: InputMaybe<StringOperationFilterInput>;
  /** The SalesOrder ShippingPriority */
  shippingPriority?: InputMaybe<ComparableInt32OperationFilterInput>;
  /** The SalesOrder ShopPaymentModule */
  shopPaymentModule?: InputMaybe<StringOperationFilterInput>;
  /** Still to pay amount */
  stillToPay?: InputMaybe<ComparableNullableOfDecimalOperationFilterInput>;
  /** The SalesOrder TaxSetting */
  taxSetting?: InputMaybe<ComparableNullableOfTaxSettingOperationFilterInput>;
  /** The total gross amount of the order */
  totalGrossAmount?: InputMaybe<ComparableNullableOfDecimalOperationFilterInput>;
  /** Total net amount */
  totalNetAmount?: InputMaybe<ComparableNullableOfDecimalOperationFilterInput>;
  /** WMS locked */
  wmsLocked?: InputMaybe<ComparableNullableOfByteOperationFilterInput>;
  /** WMS partial shipment */
  wmsPartialShipment?: InputMaybe<ComparableNullableOfInt32OperationFilterInput>;
  /** WMS pre picking */
  wmsPrePicking?: InputMaybe<ComparableNullableOfInt32OperationFilterInput>;
};

/** Single row of the salesorder overview table */
export type SalesOrderListItemSortInput = {
  /** The SalesOrder AccountsReceivableNumber */
  accountsReceivableNumber?: InputMaybe<SortEnumType>;
  /** Already paid amount */
  alreadyPaidAmount?: InputMaybe<SortEnumType>;
  /** Amazon user ID */
  amazonUserId?: InputMaybe<SortEnumType>;
  /** Assigned user ID */
  assignedUserId?: InputMaybe<BenutzerKeySortInput>;
  /** Assigned user name */
  assignedUserName?: InputMaybe<SortEnumType>;
  /** Billing address additional address line */
  billingAddressAdditionalAddressLine?: InputMaybe<SortEnumType>;
  /** Billing address additional company line */
  billingAddressAdditionalCompanyLine?: InputMaybe<SortEnumType>;
  /** Billing address city */
  billingAddressCity?: InputMaybe<SortEnumType>;
  /** Billing address company */
  billingAddressCompany?: InputMaybe<SortEnumType>;
  /** Billing address country ISO */
  billingAddressCountryIso?: InputMaybe<SortEnumType>;
  /** Billing address country name */
  billingAddressCountryName?: InputMaybe<SortEnumType>;
  /** Billing address email address */
  billingAddressEmailAddress?: InputMaybe<SortEnumType>;
  /** Billing address fax */
  billingAddressFax?: InputMaybe<SortEnumType>;
  /** Billing address first name */
  billingAddressFirstName?: InputMaybe<SortEnumType>;
  /** Billing address last name */
  billingAddressLastName?: InputMaybe<SortEnumType>;
  /** Billing address mobile phone number */
  billingAddressMobilePhoneNumber?: InputMaybe<SortEnumType>;
  /** Billing address phone number */
  billingAddressPhoneNumber?: InputMaybe<SortEnumType>;
  /** Billing address post ID */
  billingAddressPostId?: InputMaybe<SortEnumType>;
  /** Billing address postal code */
  billingAddressPostalCode?: InputMaybe<SortEnumType>;
  /** Billing address salutation */
  billingAddressSalutation?: InputMaybe<SortEnumType>;
  /** Billing address state */
  billingAddressState?: InputMaybe<SortEnumType>;
  /** Billing address street */
  billingAddressStreet?: InputMaybe<SortEnumType>;
  /** Billing address title */
  billingAddressTitle?: InputMaybe<SortEnumType>;
  /** Cancellation comment */
  cancellationComment?: InputMaybe<SortEnumType>;
  /** Cancellation reason */
  cancellationReason?: InputMaybe<SortEnumType>;
  /** Cancellation user name */
  cancellationUserName?: InputMaybe<SortEnumType>;
  /** Cancelled date */
  cancelledDate?: InputMaybe<SortEnumType>;
  /** Comment/Annotation */
  comment?: InputMaybe<SortEnumType>;
  /** The company ID */
  companyId?: InputMaybe<FirmaKeySortInput>;
  /** Company name */
  companyName?: InputMaybe<SortEnumType>;
  /** Created by user ID */
  createdByUserId?: InputMaybe<BenutzerKeySortInput>;
  /** Created by user name */
  createdByUserName?: InputMaybe<SortEnumType>;
  /** Currency factor */
  currencyFactor?: InputMaybe<SortEnumType>;
  /** Currency ISO code */
  currencyIso?: InputMaybe<SortEnumType>;
  /** Customer comment */
  customerComment?: InputMaybe<SortEnumType>;
  /** Customer group name */
  customerGroupName?: InputMaybe<SortEnumType>;
  /** Customer ID */
  customerId?: InputMaybe<KundeKeySortInput>;
  /** The SalesOrder CustomerNumber */
  customerNumber?: InputMaybe<SortEnumType>;
  /** Date of payment */
  dateOfPayment?: InputMaybe<SortEnumType>;
  /** The SalesOrder DeliveryCompleteStatus */
  deliveryCompleteStatus?: InputMaybe<SortEnumType>;
  /** Delivery status */
  deliveryStatus?: InputMaybe<SortEnumType>;
  /** The SalesOrder CurrencyFactor */
  departureCountryCurrencyFactor?: InputMaybe<SortEnumType>;
  /** The SalesOrder CurrencyISO */
  departureCountryCurrencyIso?: InputMaybe<SortEnumType>;
  /** The SalesOrder CountryISO */
  departureCountryIso?: InputMaybe<SortEnumType>;
  /** The SalesOrder EbayUsername */
  ebayUsername?: InputMaybe<SortEnumType>;
  /** The SalesOrder */
  estimatedDeliveryDate?: InputMaybe<SortEnumType>;
  /** The SalesOrder ExternalInvoiceType */
  externalSalesInvoiceType?: InputMaybe<SortEnumType>;
  /** The SalesOrder */
  externalSalesOrderNumber?: InputMaybe<SortEnumType>;
  /** The SalesOrder ExtraWeight */
  extraWeight?: InputMaybe<SortEnumType>;
  /** Sales order id */
  id?: InputMaybe<VerkaufAuftragKeySortInput>;
  /** Indicates if the order is cancelled */
  isCancelled?: InputMaybe<SortEnumType>;
  /** SpacialTaxTreatment VATFree */
  isExemptFromVat?: InputMaybe<SortEnumType>;
  /** SpacialTaxTreatment IntraCommunityDelivery */
  isIntraCommunityDelivery?: InputMaybe<SortEnumType>;
  /** Indicates if the order is pending */
  isPending?: InputMaybe<SortEnumType>;
  /** Item description type */
  itemDescriptionType?: InputMaybe<SortEnumType>;
  /** Language ISO code */
  languageIso?: InputMaybe<SortEnumType>;
  /** The latest SalesOrder ShippingDate */
  lastShippingDate?: InputMaybe<SortEnumType>;
  /** Mail date */
  mailDate?: InputMaybe<SortEnumType>;
  /** The SalesOrder NeedsOnlineSynchronization */
  needsOnlineSynchronisation?: InputMaybe<SortEnumType>;
  /** On hold reason ID */
  onHoldReasonId?: InputMaybe<RueckhaltegrundKeySortInput>;
  /** On hold reason name */
  onHoldReasonName?: InputMaybe<SortEnumType>;
  /** The internet order ID */
  onlineSalesOrderId?: InputMaybe<SortEnumType>;
  /** Payment date */
  paymentDate?: InputMaybe<SortEnumType>;
  /** The SalesOrder PaymentDueDateInDays */
  paymentDueDateInDays?: InputMaybe<SortEnumType>;
  /** Payment mail date */
  paymentMailDate?: InputMaybe<SortEnumType>;
  /** Payment method ID */
  paymentMethodId?: InputMaybe<ZahlungsartKeySortInput>;
  /** Payment method name */
  paymentMethodName?: InputMaybe<SortEnumType>;
  /** Payment reference */
  paymentReference?: InputMaybe<SortEnumType>;
  /** Payment status */
  paymentStatus?: InputMaybe<SortEnumType>;
  /** Platform type */
  platformType?: InputMaybe<SortEnumType>;
  /** Print date */
  printDate?: InputMaybe<SortEnumType>;
  /** Process colour code */
  processColourCode?: InputMaybe<SortEnumType>;
  /** Process colour name */
  processColourName?: InputMaybe<SortEnumType>;
  /** Process status name */
  processStatusName?: InputMaybe<SortEnumType>;
  /** Read only type indicator */
  readOnlyType?: InputMaybe<SortEnumType>;
  /** Sales channel name */
  salesChannelName?: InputMaybe<SortEnumType>;
  /** Credits total gross amount */
  salesInvoiceCorrectionTotalGrossAmount?: InputMaybe<SortEnumType>;
  /** Sales invoice numbers */
  salesInvoiceNumbers?: InputMaybe<SortEnumType>;
  /** Sales invoice status */
  salesInvoiceStatus?: InputMaybe<SortEnumType>;
  /** The date when the order was created */
  salesOrderDate?: InputMaybe<SortEnumType>;
  /** The SalesOrder SalesOrderNumber */
  salesOrderNumber?: InputMaybe<SortEnumType>;
  /** Sales order status */
  salesOrderStatus?: InputMaybe<SortEnumType>;
  /** Shipment address additional address line */
  shipmentAddressAdditionalAddressLine?: InputMaybe<SortEnumType>;
  /** Shipment address additional company line */
  shipmentAddressAdditionalCompanyLine?: InputMaybe<SortEnumType>;
  /** Shipment address city */
  shipmentAddressCity?: InputMaybe<SortEnumType>;
  /** Shipment address company */
  shipmentAddressCompany?: InputMaybe<SortEnumType>;
  /** Shipment address country ISO */
  shipmentAddressCountryIso?: InputMaybe<SortEnumType>;
  /** Shipment address country name */
  shipmentAddressCountryName?: InputMaybe<SortEnumType>;
  /** Shipment address email address */
  shipmentAddressEmailAddress?: InputMaybe<SortEnumType>;
  /** Shipment address fax */
  shipmentAddressFax?: InputMaybe<SortEnumType>;
  /** Shipment address first name */
  shipmentAddressFirstName?: InputMaybe<SortEnumType>;
  /** Shipment address last name */
  shipmentAddressLastName?: InputMaybe<SortEnumType>;
  /** Shipment address mobile phone number */
  shipmentAddressMobilePhoneNumber?: InputMaybe<SortEnumType>;
  /** Shipment address phone number */
  shipmentAddressPhoneNumber?: InputMaybe<SortEnumType>;
  /** Shipment address post ID */
  shipmentAddressPostId?: InputMaybe<SortEnumType>;
  /** Shipment address postal code */
  shipmentAddressPostalCode?: InputMaybe<SortEnumType>;
  /** Shipment address salutation */
  shipmentAddressSalutation?: InputMaybe<SortEnumType>;
  /** Shipment address state */
  shipmentAddressState?: InputMaybe<SortEnumType>;
  /** Shipment address street */
  shipmentAddressStreet?: InputMaybe<SortEnumType>;
  /** Shipment address title */
  shipmentAddressTitle?: InputMaybe<SortEnumType>;
  /** Shipping country total gross amount */
  shippingCountryTotalGrossAmount?: InputMaybe<SortEnumType>;
  /** Shipping method ID */
  shippingMethodId?: InputMaybe<VersandartKeySortInput>;
  /** Shipping method name */
  shippingMethodName?: InputMaybe<SortEnumType>;
  /** The SalesOrder ShippingPriority */
  shippingPriority?: InputMaybe<SortEnumType>;
  /** The SalesOrder ShopPaymentModule */
  shopPaymentModule?: InputMaybe<SortEnumType>;
  /** Still to pay amount */
  stillToPay?: InputMaybe<SortEnumType>;
  /** The SalesOrder TaxSetting */
  taxSetting?: InputMaybe<SortEnumType>;
  /** The total gross amount of the order */
  totalGrossAmount?: InputMaybe<SortEnumType>;
  /** Total net amount */
  totalNetAmount?: InputMaybe<SortEnumType>;
  /** WMS locked */
  wmsLocked?: InputMaybe<SortEnumType>;
  /** WMS partial shipment */
  wmsPartialShipment?: InputMaybe<SortEnumType>;
  /** WMS pre picking */
  wmsPrePicking?: InputMaybe<SortEnumType>;
};

/** Payment details for a sales order */
export type SalesOrderPaymentDetails = {
  /** The SalesOrder CashDiscount */
  cashDiscount: Scalars['Decimal']['output'];
  /** The SalesOrder CashDiscountDays */
  cashDiscountDays: Scalars['Int']['output'];
  /** The currency factor */
  currencyFactor: Scalars['Decimal']['output'];
  /** The currency ISO code */
  currencyIso?: Maybe<Scalars['String']['output']>;
  /** The SalesOrder FinancingCosts */
  financingCosts: Scalars['Decimal']['output'];
  /** The SalesOrder PaymentDueDateInDays */
  paymentDueDateInDays: Scalars['Int']['output'];
};

/** Payment information and bank details for a sales order */
export type SalesOrderPaymentInfo = {
  /** The SalesOrderPaymentInfo AccountHolder */
  accountHolder?: Maybe<Scalars['String']['output']>;
  /** The SalesOrderPaymentInfo BankName */
  bankName?: Maybe<Scalars['String']['output']>;
  /** The SalesOrderPaymentInfo BIC */
  bic?: Maybe<Scalars['String']['output']>;
  /** The SalesOrderPaymentInfo CreditorId */
  creditorId?: Maybe<Scalars['String']['output']>;
  /** The SalesOrderPaymentInfo DueDate */
  dueDate?: Maybe<Scalars['DateTime']['output']>;
  /** The SalesOrderPaymentInfo EndToEndId */
  endToEndId?: Maybe<Scalars['String']['output']>;
  /** The SalesOrderPaymentInfo IBAN */
  iban?: Maybe<Scalars['String']['output']>;
  /** The SalesOrderPaymentInfo MandateReference */
  mandateReference?: Maybe<Scalars['String']['output']>;
  /** The SalesOrderPaymentInfo PaymentInfo */
  paymentInfo?: Maybe<Scalars['String']['output']>;
  /** The SalesOrderPaymentInfo PaymentInfoType */
  paymentInfoType: Scalars['Byte']['output'];
  /** The SalesOrderPaymentInfo PaymentReference */
  paymentReference?: Maybe<Scalars['String']['output']>;
  /** The SalesOrderPaymentInfo ReferenceEmail */
  referenceEmail?: Maybe<Scalars['String']['output']>;
};

/** Shipping details for a sales order */
export type SalesOrderShippingDetails = {
  /** The SalesOrder DeliveryFromDate */
  deliveryFromDate?: Maybe<Scalars['DateTime']['output']>;
  /** The SalesOrder EstimatedDeliveryDate */
  estimatedDeliveryDate?: Maybe<Scalars['DateTime']['output']>;
  /** The SalesOrder ExtraWeight */
  extraWeight: Scalars['Decimal']['output'];
  /** The SalesOrder MaxDeliveryDays */
  maxDeliveryDays: Scalars['Int']['output'];
  /** The SalesOrder ShippingDate */
  shippingDate?: Maybe<Scalars['DateTime']['output']>;
  /** The SalesOrder ShippingPriority */
  shippingPriority: Scalars['Int']['output'];
};

/** Shipping eligibility information for a single sales order including stock-based status and blocking reasons. */
export type SalesOrderShippingEligibility = {
  /** A list of blocking reasons that prevent delivery. Empty if no blocking reasons exist. */
  blockingReasons: Array<SalesOrderShippingEligibilityBlockingReason>;
  /** The sales order Id. */
  salesOrderId: Scalars['ID']['output'];
  /** The stock-based shipping eligibility status including supplier stock. */
  shippingEligibilityStatus: ShippingEligibilityStatus;
  /** The stock-based shipping eligibility status based on own stock only (excluding supplier stock). */
  shippingEligibilityStatusOwnStock: ShippingEligibilityStatus;
};

/** A single blocking reason that prevents delivery of a sales order. */
export type SalesOrderShippingEligibilityBlockingReason = {
  /** A human-readable message describing the blocking reason. */
  message: Scalars['String']['output'];
  /** The type of blocking reason. */
  reasonType: ShippingEligibilityBlockingReasonType;
};

/** Tax details for a sales order */
export type SalesOrderTaxDetails = {
  /** The SalesOrder SpecialTaxTreatment */
  specialTaxTreatment: SpecialTaxTreatment;
  /** The SalesOrder TaxReference. This setting controls which data is used during tax calculation. */
  taxReference: TaxReference;
  /** The SalesOrder TaxSetting */
  taxSetting: TaxSetting;
};

/** Text and comment information for a sales order */
export type SalesOrderText = {
  /** The SalesOrderText Comment */
  comment?: Maybe<Scalars['String']['output']>;
  /** The SalesOrderText CustomerComment */
  customerComment?: Maybe<Scalars['String']['output']>;
  /** The SalesOrderText PrintText */
  printText?: Maybe<Scalars['String']['output']>;
  /** The SalesOrderText ProcessStatus */
  processStatus?: Maybe<Scalars['String']['output']>;
};

/** VAT amount for a specific tax rate. */
export type SalesOrderVatAmountPerRate = {
  /** The tax rate in percent (e.g. 19.0 for 19% VAT). */
  taxRate: Scalars['Decimal']['output'];
  /** The VAT amount for this tax rate. */
  vatAmount: Scalars['Decimal']['output'];
};

/** A single SalesQuotation by its id */
export type SalesQuotation = {
  /** SalesQuotationBillingAddress */
  billingAddress?: Maybe<SalesQuotationAddress>;
  /** The SalesQuotation Carton item id */
  cartonItemId?: Maybe<Scalars['ID']['output']>;
  /** The SalesQuotation Company Id */
  companyId: Scalars['ID']['output'];
  /** Customer this SalesQuotation belongs to. */
  customerId?: Maybe<Scalars['ID']['output']>;
  /** The SalesQuotation Customer sales quotation number */
  customerSalesQuotationNumber?: Maybe<Scalars['String']['output']>;
  /** DepartureCountry */
  departureCountry: SalesQuotationDepartureCountry;
  /** ExternalDetails */
  externalDetails: SalesQuotationExternalDetails;
  /** Unique ID to identify a sales quoation. */
  id: Scalars['ID']['output'];
  /** Indicates if the quotation has been cancelled. */
  isCancelled: Scalars['Boolean']['output'];
  /** The SalesQuotation IsPending */
  isPending: Scalars['Boolean']['output'];
  /** The SalesQuotation ItemDescriptionType */
  itemDescriptionType: ItemDescriptionType;
  /** Key figures of the sales quotation. */
  keyFigures?: Maybe<SalesQuotationKeyFigures>;
  /** The SalesQuotation Language iso code */
  languageIso?: Maybe<Scalars['String']['output']>;
  /** List of SalesQuotationLineItem */
  lineItems: Array<SalesQuotationLineItem>;
  /** The SalesQuotation OnHold reason id */
  onHoldReasonId?: Maybe<Scalars['ID']['output']>;
  /** PaymentDetails */
  paymentDetails: SalesQuotationPaymentDetails;
  /** SalesQuotationPaymentInfo */
  paymentInfo?: Maybe<SalesQuotationPaymentInfo>;
  /** The SalesQuotation Payment method id */
  paymentMethodId?: Maybe<Scalars['ID']['output']>;
  /** The SalesQuotation Process colour id */
  processColourId?: Maybe<Scalars['ID']['output']>;
  /** The SalesQuotation Process status id */
  processStatusId?: Maybe<Scalars['ID']['output']>;
  /** The SalesQuotation ReadOnlyType */
  readOnlyType: ReadOnlyType;
  /** The SalesQuotation Date */
  salesQuotationDate?: Maybe<Scalars['DateTime']['output']>;
  /** The SalesQuotation SalesQuotationNumber */
  salesQuotationNumber: Scalars['String']['output'];
  /** The SalesQuotation Status */
  salesQuotationStatus: Scalars['Byte']['output'];
  /** SalesQuotationShippingAddress */
  shipmentAddress?: Maybe<SalesQuotationAddress>;
  /** ShippingDetails */
  shippingDetails: SalesQuotationShippingDetails;
  /** The SalesQuotation Shipping method id */
  shippingMethodId?: Maybe<Scalars['ID']['output']>;
  /** TaxDetails */
  taxDetails: SalesQuotationTaxDetails;
  /** SalesQuotationText */
  text?: Maybe<SalesQuotationText>;
  /** The SalesQuotation Vat Id */
  vatId?: Maybe<Scalars['String']['output']>;
};

/** Address information for a sales quotation */
export type SalesQuotationAddress = {
  /** The SalesQuotationAddress AdditionalAddressLine */
  additionalAddressLine?: Maybe<Scalars['String']['output']>;
  /** The SalesQuotationAddress AdditionalCompanyLine */
  additionalCompanyLine?: Maybe<Scalars['String']['output']>;
  /** The SalesQuotationAddress City */
  city?: Maybe<Scalars['String']['output']>;
  /** The SalesQuotationAddress Company */
  company?: Maybe<Scalars['String']['output']>;
  /** The SalesQuotationAddress Countryname */
  country?: Maybe<Scalars['String']['output']>;
  /** The SalesQuotationAddress CountryISO */
  countryIso?: Maybe<Scalars['String']['output']>;
  /** The customer this address belongs to */
  customerId?: Maybe<Scalars['ID']['output']>;
  /** Information about the need for additional documents */
  customsDocumentsRequired?: Maybe<Scalars['Boolean']['output']>;
  /** The SalesQuotationAddress EmailAddress */
  emailAddress?: Maybe<Scalars['String']['output']>;
  /** The SalesQuotationAddress Fax */
  fax?: Maybe<Scalars['String']['output']>;
  /** The SalesQuotationAddress FirstName */
  firstName?: Maybe<Scalars['String']['output']>;
  /** The SalesQuotationAddress LastName */
  lastName?: Maybe<Scalars['String']['output']>;
  /** The SalesQuotationAddress MobilePhoneNumber */
  mobilePhoneNumber?: Maybe<Scalars['String']['output']>;
  /** The SalesQuotationAddress PhoneNumber */
  phoneNumber?: Maybe<Scalars['String']['output']>;
  /** The SalesQuotationAddress PostId */
  postId?: Maybe<Scalars['String']['output']>;
  /** The SalesQuotationAddress PostalCode */
  postalCode?: Maybe<Scalars['String']['output']>;
  /** The SalesQuotation this address belongs to */
  salesQuotationId: Scalars['ID']['output'];
  /** The SalesQuotationAddress Salutation */
  salutation?: Maybe<Scalars['String']['output']>;
  /** The SalesQuotationAddress State */
  state?: Maybe<Scalars['String']['output']>;
  /** The SalesQuotationAddress Street */
  street?: Maybe<Scalars['String']['output']>;
  /** The SalesQuotationAddress Title */
  title?: Maybe<Scalars['String']['output']>;
  /** The purpose of this address */
  type: AddressType;
  /** The SalesQuotationAddress VAT ID */
  vatId?: Maybe<Scalars['String']['output']>;
};

/** Departure country information for a sales quotation */
export type SalesQuotationDepartureCountry = {
  /** The SalesQuotation CountryISO */
  countryIso?: Maybe<Scalars['String']['output']>;
  /** The SalesQuotation DepartureCountry CurrencyFactor */
  currencyFactor: Scalars['Decimal']['output'];
  /** The SalesQuotation DepartureCountry CurrencyISO */
  currencyIso?: Maybe<Scalars['String']['output']>;
  /** The SalesQuotation StateCode */
  stateCode?: Maybe<Scalars['String']['output']>;
};

/** External details for a sales quotation */
export type SalesQuotationExternalDetails = {
  /** The SalesQuotation ExternalCreatedDate */
  externalCreatedDate?: Maybe<Scalars['DateTime']['output']>;
  /** The SalesQuotation ExternalInvoiceType */
  externalInvoiceType: ExternalSalesInvoiceType;
  /** The SalesQuotation ExternalSalesQuotationNumber */
  externalSalesQuotationNumber?: Maybe<Scalars['String']['output']>;
};

/** Provides key figures for a sales quotation. */
export type SalesQuotationKeyFigures = {
  /** The unique identifier for the sales quotation. */
  salesQuotationId: Scalars['ID']['output'];
  /** The gross shipping cost. */
  shippingCostGross: Scalars['Decimal']['output'];
  /** The net shipping cost. */
  shippingCostNet: Scalars['Decimal']['output'];
  /** The total gross amount of the sales quotation including shipping costs, in the quotation's transaction currency. */
  totalGrossAmount: Scalars['Decimal']['output'];
  /** The total gross amount of the sales quotation's articles only, excluding shipping costs, in the quotation's transaction currency. */
  totalGrossAmountExcludingShipping: Scalars['Decimal']['output'];
  /** The total net amount of the sales quotation including shipping costs, in the quotation's transaction currency. */
  totalNetAmount: Scalars['Decimal']['output'];
  /** The total net amount of the sales quotation's articles only, excluding shipping costs, in the quotation's transaction currency. */
  totalNetAmountExcludingShipping: Scalars['Decimal']['output'];
  /** The VAT amounts grouped by tax rate. */
  vatAmounts: Array<SalesQuotationVatAmountPerRate>;
};

/** A single line item of a sales quotation */
export type SalesQuotationLineItem = {
  /** Bill of materials type. */
  billOfMaterialsType: BillOfMaterialsType;
  /** Configuration item type. */
  configurationItemType: ConfigurationItemType;
  /** The discount of the line item. */
  discountPercent: Scalars['Decimal']['output'];
  /** The SalesQuotationLineItem FNSKU */
  fnSku?: Maybe<Scalars['String']['output']>;
  /** Information about an uploaded file. */
  hasUpload: Scalars['Boolean']['output'];
  /** Id of this position */
  id: Scalars['ID']['output'];
  /** Reserved status of that position */
  isReserved: Scalars['Boolean']['output'];
  /** Unique ID to identify an item. */
  itemId?: Maybe<Scalars['ID']['output']>;
  /**
   * Returns the first Wawi image of the article referenced by this line item, or null
   * when the line item has no article or the article has no Wawi image. The image is resolved
   * lazily and batched across all line items of the response.
   */
  itemImage?: Maybe<LineItemImage>;
  /** Name of the position. */
  name?: Maybe<Scalars['String']['output']>;
  /** The SalesQuotationLineItem Note */
  note?: Maybe<Scalars['String']['output']>;
  /** Id of the parent line item if this is a child line item. */
  parentSalesQuotationLineItemId?: Maybe<Scalars['ID']['output']>;
  /** The purchase price of the item. */
  purchasePriceNet: Scalars['Decimal']['output'];
  /** The quantity of the line item. */
  quantity: Scalars['Decimal']['output'];
  /** The gross sales price per unit (excl. quantity and discount). */
  salesPriceGross: Scalars['Decimal']['output'];
  /** The net sales price of the item. */
  salesPriceNet: Scalars['Decimal']['output'];
  /** Id of the SalesQuotation this position belongs to */
  salesQuotationId: Scalars['ID']['output'];
  /** The sales unit of the line item. */
  salesUnit?: Maybe<Scalars['String']['output']>;
  /** Sku */
  sku?: Maybe<Scalars['String']['output']>;
  /** Sort order. */
  sortOrder: Scalars['Int']['output'];
  /** The default name. */
  standardName?: Maybe<Scalars['String']['output']>;
  /** The SalesQuotationLineItem TaxClassId */
  taxClassId?: Maybe<Scalars['ID']['output']>;
  /** The SalesQuotationLineItem TaxCodeId */
  taxCodeId?: Maybe<Scalars['ID']['output']>;
  /** The tax rate of the line item. */
  taxRate: Scalars['Decimal']['output'];
  /** Total price gross. */
  totalSalesPriceGross: Scalars['Decimal']['output'];
  /** Total price net. */
  totalSalesPriceNet: Scalars['Decimal']['output'];
  /** Type of the sales quotation line item. */
  type: LineItemType;
};

/** Single row of the sales quotation overview table */
export type SalesQuotationListItem = {
  /** Assigned user ID */
  assignedUserId: Scalars['ID']['output'];
  /** Name of the user currently assigned to this quotation */
  assignedUserName?: Maybe<Scalars['String']['output']>;
  /** Billing address additional address line (e.g., apartment, suite) */
  billingAddressAdditionalAddressLine?: Maybe<Scalars['String']['output']>;
  /** Billing address additional company information line */
  billingAddressAdditionalCompanyLine?: Maybe<Scalars['String']['output']>;
  /** Billing address city */
  billingAddressCity?: Maybe<Scalars['String']['output']>;
  /** Billing address company */
  billingAddressCompany?: Maybe<Scalars['String']['output']>;
  /** Billing address country name */
  billingAddressCountryName?: Maybe<Scalars['String']['output']>;
  /** Billing address email address */
  billingAddressEmailAddress?: Maybe<Scalars['String']['output']>;
  /** Billing address fax number */
  billingAddressFax?: Maybe<Scalars['String']['output']>;
  /** Billing address first name */
  billingAddressFirstName?: Maybe<Scalars['String']['output']>;
  /** Billing address last name */
  billingAddressLastName?: Maybe<Scalars['String']['output']>;
  /** Billing address phone number */
  billingAddressPhoneNumber?: Maybe<Scalars['String']['output']>;
  /** Billing address postal code */
  billingAddressPostalCode?: Maybe<Scalars['String']['output']>;
  /** Billing address state or province */
  billingAddressState?: Maybe<Scalars['String']['output']>;
  /** Billing address street and house number */
  billingAddressStreet?: Maybe<Scalars['String']['output']>;
  /** Internal comments or remarks */
  comment?: Maybe<Scalars['String']['output']>;
  /** Company (firm) ID */
  companyId?: Maybe<Scalars['ID']['output']>;
  /** Display name of the company */
  companyName?: Maybe<Scalars['String']['output']>;
  /** Name of the user who originally created the quotation */
  createdByUserName?: Maybe<Scalars['String']['output']>;
  /** Exchange rate factor for the currency */
  currencyFactor: Scalars['Decimal']['output'];
  /** ISO currency code used for the quotation */
  currencyIso?: Maybe<Scalars['String']['output']>;
  /** Additional customer-related notes or miscellaneous instructions */
  customerComment?: Maybe<Scalars['String']['output']>;
  /** Name of the assigned customer group */
  customerGroupName?: Maybe<Scalars['String']['output']>;
  /** Customer ID */
  customerId?: Maybe<Scalars['ID']['output']>;
  /** Unique customer business number */
  customerNumber?: Maybe<Scalars['String']['output']>;
  /** Currency exchange factor of the departure country */
  departureCountryCurrencyFactor: Scalars['Decimal']['output'];
  /** Currency ISO code of the departure country */
  departureCountryCurrencyIso: Scalars['String']['output'];
  /** ISO code of the departure/shipping country */
  departureCountryIso?: Maybe<Scalars['String']['output']>;
  /** Name of the departure/shipping country */
  departureCountryName?: Maybe<Scalars['String']['output']>;
  /** External reference number for the quotation */
  externalSalesQuotationNumber?: Maybe<Scalars['String']['output']>;
  /** Additional weight calculated for the quotation */
  extraWeight: Scalars['Decimal']['output'];
  /** Sales quotation unique identifier */
  id: Scalars['ID']['output'];
  /** Date when the quotation was sent via email */
  mailDate?: Maybe<Scalars['DateTime']['output']>;
  /** Payment method ID */
  paymentMethodId?: Maybe<Scalars['ID']['output']>;
  /** Display name of the selected payment method */
  paymentMethodName?: Maybe<Scalars['String']['output']>;
  /** Name of the platform where the quotation originated */
  platformName?: Maybe<Scalars['String']['output']>;
  /** Date when the quotation was printed */
  printDate?: Maybe<Scalars['DateTime']['output']>;
  /** ARGB or numeric color code for process highlighting */
  processColourCode?: Maybe<Scalars['Int']['output']>;
  /** Descriptive name of the assigned process color */
  processColourName?: Maybe<Scalars['String']['output']>;
  /** Display text for the current process status */
  processStatusName?: Maybe<Scalars['String']['output']>;
  /** Name of the sales channel or shop */
  salesChannelName?: Maybe<Scalars['String']['output']>;
  /** Date and time when the quotation was created */
  salesQuotationDate: Scalars['DateTime']['output'];
  /** Official sales quotation number */
  salesQuotationNumber: Scalars['String']['output'];
  /** Shipment address additional address line (e.g., apartment, suite) */
  shipmentAddressAdditionalAddressLine?: Maybe<Scalars['String']['output']>;
  /** Shipment address additional company information line */
  shipmentAddressAdditionalCompanyLine?: Maybe<Scalars['String']['output']>;
  /** Shipment address city */
  shipmentAddressCity?: Maybe<Scalars['String']['output']>;
  /** Shipment address company name */
  shipmentAddressCompany?: Maybe<Scalars['String']['output']>;
  /** Shipment address country name */
  shipmentAddressCountryName?: Maybe<Scalars['String']['output']>;
  /** Shipment address email address */
  shipmentAddressEmailAddress?: Maybe<Scalars['String']['output']>;
  /** Shipment address fax number */
  shipmentAddressFax?: Maybe<Scalars['String']['output']>;
  /** Shipment address contact first name */
  shipmentAddressFirstName?: Maybe<Scalars['String']['output']>;
  /** Shipment address contact last name */
  shipmentAddressLastName?: Maybe<Scalars['String']['output']>;
  /** Shipment address phone number */
  shipmentAddressPhoneNumber?: Maybe<Scalars['String']['output']>;
  /** Shipment address postal code */
  shipmentAddressPostalCode?: Maybe<Scalars['String']['output']>;
  /** Shipment address state or province */
  shipmentAddressState?: Maybe<Scalars['String']['output']>;
  /** Shipment address street and house number */
  shipmentAddressStreet?: Maybe<Scalars['String']['output']>;
  /** Total gross amount converted to the shipping country's currency */
  shippingCountryTotalGrossAmount?: Maybe<Scalars['Decimal']['output']>;
  /** Total net amount converted to the shipping country's currency */
  shippingCountryTotalNetAmount?: Maybe<Scalars['Decimal']['output']>;
  /** Shipping method ID */
  shippingMethodId?: Maybe<Scalars['ID']['output']>;
  /** Display name of the selected shipping method */
  shippingMethodName?: Maybe<Scalars['String']['output']>;
  /** Total shipping weight */
  shippingWeight: Scalars['Decimal']['output'];
  /** Total gross amount in the system's base currency */
  totalGrossAmount?: Maybe<Scalars['Decimal']['output']>;
  /** Total net amount in the system's base currency */
  totalNetAmount?: Maybe<Scalars['Decimal']['output']>;
};

/** Single row of the sales quotation overview table */
export type SalesQuotationListItemFilterInput = {
  and?: InputMaybe<Array<SalesQuotationListItemFilterInput>>;
  /** Assigned user ID */
  assignedUserId?: InputMaybe<ComparableBenutzerKeyOperationFilterInput>;
  /** Name of the user currently assigned to this quotation */
  assignedUserName?: InputMaybe<StringOperationFilterInput>;
  /** Billing address additional address line (e.g., apartment, suite) */
  billingAddressAdditionalAddressLine?: InputMaybe<StringOperationFilterInput>;
  /** Billing address additional company information line */
  billingAddressAdditionalCompanyLine?: InputMaybe<StringOperationFilterInput>;
  /** Billing address city */
  billingAddressCity?: InputMaybe<StringOperationFilterInput>;
  /** Billing address company */
  billingAddressCompany?: InputMaybe<StringOperationFilterInput>;
  /** Billing address country name */
  billingAddressCountryName?: InputMaybe<StringOperationFilterInput>;
  /** Billing address email address */
  billingAddressEmailAddress?: InputMaybe<StringOperationFilterInput>;
  /** Billing address fax number */
  billingAddressFax?: InputMaybe<StringOperationFilterInput>;
  /** Billing address first name */
  billingAddressFirstName?: InputMaybe<StringOperationFilterInput>;
  /** Billing address last name */
  billingAddressLastName?: InputMaybe<StringOperationFilterInput>;
  /** Billing address phone number */
  billingAddressPhoneNumber?: InputMaybe<StringOperationFilterInput>;
  /** Billing address postal code */
  billingAddressPostalCode?: InputMaybe<StringOperationFilterInput>;
  /** Billing address state or province */
  billingAddressState?: InputMaybe<StringOperationFilterInput>;
  /** Billing address street and house number */
  billingAddressStreet?: InputMaybe<StringOperationFilterInput>;
  /** Internal comments or remarks */
  comment?: InputMaybe<StringOperationFilterInput>;
  /** Company (firm) ID */
  companyId?: InputMaybe<ComparableFirmaKeyOperationFilterInput>;
  /** Display name of the company */
  companyName?: InputMaybe<StringOperationFilterInput>;
  /** Name of the user who originally created the quotation */
  createdByUserName?: InputMaybe<StringOperationFilterInput>;
  /** Exchange rate factor for the currency */
  currencyFactor?: InputMaybe<ComparableDecimalOperationFilterInput>;
  /** ISO currency code used for the quotation */
  currencyIso?: InputMaybe<StringOperationFilterInput>;
  /** Additional customer-related notes or miscellaneous instructions */
  customerComment?: InputMaybe<StringOperationFilterInput>;
  /** Name of the assigned customer group */
  customerGroupName?: InputMaybe<StringOperationFilterInput>;
  /** Customer ID */
  customerId?: InputMaybe<ComparableKundeKeyOperationFilterInput>;
  /** Unique customer business number */
  customerNumber?: InputMaybe<StringOperationFilterInput>;
  /** Currency exchange factor of the departure country */
  departureCountryCurrencyFactor?: InputMaybe<ComparableDecimalOperationFilterInput>;
  /** Currency ISO code of the departure country */
  departureCountryCurrencyIso?: InputMaybe<StringOperationFilterInput>;
  /** ISO code of the departure/shipping country */
  departureCountryIso?: InputMaybe<StringOperationFilterInput>;
  /** Name of the departure/shipping country */
  departureCountryName?: InputMaybe<StringOperationFilterInput>;
  /** External reference number for the quotation */
  externalSalesQuotationNumber?: InputMaybe<StringOperationFilterInput>;
  /** Additional weight calculated for the quotation */
  extraWeight?: InputMaybe<ComparableDecimalOperationFilterInput>;
  /** Sales quotation unique identifier */
  id?: InputMaybe<ComparableVerkaufAuftragKeyOperationFilterInput>;
  /** Date when the quotation was sent via email */
  mailDate?: InputMaybe<ComparableNullableOfDateTimeOffsetOperationFilterInput>;
  or?: InputMaybe<Array<SalesQuotationListItemFilterInput>>;
  /** Payment method ID */
  paymentMethodId?: InputMaybe<ComparableZahlungsartKeyOperationFilterInput>;
  /** Display name of the selected payment method */
  paymentMethodName?: InputMaybe<StringOperationFilterInput>;
  /** Name of the platform where the quotation originated */
  platformName?: InputMaybe<StringOperationFilterInput>;
  /** Date when the quotation was printed */
  printDate?: InputMaybe<ComparableNullableOfDateTimeOffsetOperationFilterInput>;
  /** ARGB or numeric color code for process highlighting */
  processColourCode?: InputMaybe<ComparableNullableOfInt32OperationFilterInput>;
  /** Descriptive name of the assigned process color */
  processColourName?: InputMaybe<StringOperationFilterInput>;
  /** Display text for the current process status */
  processStatusName?: InputMaybe<StringOperationFilterInput>;
  /** Name of the sales channel or shop */
  salesChannelName?: InputMaybe<StringOperationFilterInput>;
  /** Date and time when the quotation was created */
  salesQuotationDate?: InputMaybe<ComparableDateTimeOffsetOperationFilterInput>;
  /** Official sales quotation number */
  salesQuotationNumber?: InputMaybe<StringOperationFilterInput>;
  /** Shipment address additional address line (e.g., apartment, suite) */
  shipmentAddressAdditionalAddressLine?: InputMaybe<StringOperationFilterInput>;
  /** Shipment address additional company information line */
  shipmentAddressAdditionalCompanyLine?: InputMaybe<StringOperationFilterInput>;
  /** Shipment address city */
  shipmentAddressCity?: InputMaybe<StringOperationFilterInput>;
  /** Shipment address company name */
  shipmentAddressCompany?: InputMaybe<StringOperationFilterInput>;
  /** Shipment address country name */
  shipmentAddressCountryName?: InputMaybe<StringOperationFilterInput>;
  /** Shipment address email address */
  shipmentAddressEmailAddress?: InputMaybe<StringOperationFilterInput>;
  /** Shipment address fax number */
  shipmentAddressFax?: InputMaybe<StringOperationFilterInput>;
  /** Shipment address contact first name */
  shipmentAddressFirstName?: InputMaybe<StringOperationFilterInput>;
  /** Shipment address contact last name */
  shipmentAddressLastName?: InputMaybe<StringOperationFilterInput>;
  /** Shipment address phone number */
  shipmentAddressPhoneNumber?: InputMaybe<StringOperationFilterInput>;
  /** Shipment address postal code */
  shipmentAddressPostalCode?: InputMaybe<StringOperationFilterInput>;
  /** Shipment address state or province */
  shipmentAddressState?: InputMaybe<StringOperationFilterInput>;
  /** Shipment address street and house number */
  shipmentAddressStreet?: InputMaybe<StringOperationFilterInput>;
  /** Total gross amount converted to the shipping country's currency */
  shippingCountryTotalGrossAmount?: InputMaybe<ComparableNullableOfDecimalOperationFilterInput>;
  /** Total net amount converted to the shipping country's currency */
  shippingCountryTotalNetAmount?: InputMaybe<ComparableNullableOfDecimalOperationFilterInput>;
  /** Shipping method ID */
  shippingMethodId?: InputMaybe<ComparableVersandartKeyOperationFilterInput>;
  /** Display name of the selected shipping method */
  shippingMethodName?: InputMaybe<StringOperationFilterInput>;
  /** Total shipping weight */
  shippingWeight?: InputMaybe<ComparableDecimalOperationFilterInput>;
  /** Total gross amount in the system's base currency */
  totalGrossAmount?: InputMaybe<ComparableNullableOfDecimalOperationFilterInput>;
  /** Total net amount in the system's base currency */
  totalNetAmount?: InputMaybe<ComparableNullableOfDecimalOperationFilterInput>;
};

/** Single row of the sales quotation overview table */
export type SalesQuotationListItemSortInput = {
  /** Assigned user ID */
  assignedUserId?: InputMaybe<BenutzerKeySortInput>;
  /** Name of the user currently assigned to this quotation */
  assignedUserName?: InputMaybe<SortEnumType>;
  /** Billing address additional address line (e.g., apartment, suite) */
  billingAddressAdditionalAddressLine?: InputMaybe<SortEnumType>;
  /** Billing address additional company information line */
  billingAddressAdditionalCompanyLine?: InputMaybe<SortEnumType>;
  /** Billing address city */
  billingAddressCity?: InputMaybe<SortEnumType>;
  /** Billing address company */
  billingAddressCompany?: InputMaybe<SortEnumType>;
  /** Billing address country name */
  billingAddressCountryName?: InputMaybe<SortEnumType>;
  /** Billing address email address */
  billingAddressEmailAddress?: InputMaybe<SortEnumType>;
  /** Billing address fax number */
  billingAddressFax?: InputMaybe<SortEnumType>;
  /** Billing address first name */
  billingAddressFirstName?: InputMaybe<SortEnumType>;
  /** Billing address last name */
  billingAddressLastName?: InputMaybe<SortEnumType>;
  /** Billing address phone number */
  billingAddressPhoneNumber?: InputMaybe<SortEnumType>;
  /** Billing address postal code */
  billingAddressPostalCode?: InputMaybe<SortEnumType>;
  /** Billing address state or province */
  billingAddressState?: InputMaybe<SortEnumType>;
  /** Billing address street and house number */
  billingAddressStreet?: InputMaybe<SortEnumType>;
  /** Internal comments or remarks */
  comment?: InputMaybe<SortEnumType>;
  /** Company (firm) ID */
  companyId?: InputMaybe<FirmaKeySortInput>;
  /** Display name of the company */
  companyName?: InputMaybe<SortEnumType>;
  /** Name of the user who originally created the quotation */
  createdByUserName?: InputMaybe<SortEnumType>;
  /** Exchange rate factor for the currency */
  currencyFactor?: InputMaybe<SortEnumType>;
  /** ISO currency code used for the quotation */
  currencyIso?: InputMaybe<SortEnumType>;
  /** Additional customer-related notes or miscellaneous instructions */
  customerComment?: InputMaybe<SortEnumType>;
  /** Name of the assigned customer group */
  customerGroupName?: InputMaybe<SortEnumType>;
  /** Customer ID */
  customerId?: InputMaybe<KundeKeySortInput>;
  /** Unique customer business number */
  customerNumber?: InputMaybe<SortEnumType>;
  /** Currency exchange factor of the departure country */
  departureCountryCurrencyFactor?: InputMaybe<SortEnumType>;
  /** Currency ISO code of the departure country */
  departureCountryCurrencyIso?: InputMaybe<SortEnumType>;
  /** ISO code of the departure/shipping country */
  departureCountryIso?: InputMaybe<SortEnumType>;
  /** Name of the departure/shipping country */
  departureCountryName?: InputMaybe<SortEnumType>;
  /** External reference number for the quotation */
  externalSalesQuotationNumber?: InputMaybe<SortEnumType>;
  /** Additional weight calculated for the quotation */
  extraWeight?: InputMaybe<SortEnumType>;
  /** Sales quotation unique identifier */
  id?: InputMaybe<VerkaufAuftragKeySortInput>;
  /** Date when the quotation was sent via email */
  mailDate?: InputMaybe<SortEnumType>;
  /** Payment method ID */
  paymentMethodId?: InputMaybe<ZahlungsartKeySortInput>;
  /** Display name of the selected payment method */
  paymentMethodName?: InputMaybe<SortEnumType>;
  /** Name of the platform where the quotation originated */
  platformName?: InputMaybe<SortEnumType>;
  /** Date when the quotation was printed */
  printDate?: InputMaybe<SortEnumType>;
  /** ARGB or numeric color code for process highlighting */
  processColourCode?: InputMaybe<SortEnumType>;
  /** Descriptive name of the assigned process color */
  processColourName?: InputMaybe<SortEnumType>;
  /** Display text for the current process status */
  processStatusName?: InputMaybe<SortEnumType>;
  /** Name of the sales channel or shop */
  salesChannelName?: InputMaybe<SortEnumType>;
  /** Date and time when the quotation was created */
  salesQuotationDate?: InputMaybe<SortEnumType>;
  /** Official sales quotation number */
  salesQuotationNumber?: InputMaybe<SortEnumType>;
  /** Shipment address additional address line (e.g., apartment, suite) */
  shipmentAddressAdditionalAddressLine?: InputMaybe<SortEnumType>;
  /** Shipment address additional company information line */
  shipmentAddressAdditionalCompanyLine?: InputMaybe<SortEnumType>;
  /** Shipment address city */
  shipmentAddressCity?: InputMaybe<SortEnumType>;
  /** Shipment address company name */
  shipmentAddressCompany?: InputMaybe<SortEnumType>;
  /** Shipment address country name */
  shipmentAddressCountryName?: InputMaybe<SortEnumType>;
  /** Shipment address email address */
  shipmentAddressEmailAddress?: InputMaybe<SortEnumType>;
  /** Shipment address fax number */
  shipmentAddressFax?: InputMaybe<SortEnumType>;
  /** Shipment address contact first name */
  shipmentAddressFirstName?: InputMaybe<SortEnumType>;
  /** Shipment address contact last name */
  shipmentAddressLastName?: InputMaybe<SortEnumType>;
  /** Shipment address phone number */
  shipmentAddressPhoneNumber?: InputMaybe<SortEnumType>;
  /** Shipment address postal code */
  shipmentAddressPostalCode?: InputMaybe<SortEnumType>;
  /** Shipment address state or province */
  shipmentAddressState?: InputMaybe<SortEnumType>;
  /** Shipment address street and house number */
  shipmentAddressStreet?: InputMaybe<SortEnumType>;
  /** Total gross amount converted to the shipping country's currency */
  shippingCountryTotalGrossAmount?: InputMaybe<SortEnumType>;
  /** Total net amount converted to the shipping country's currency */
  shippingCountryTotalNetAmount?: InputMaybe<SortEnumType>;
  /** Shipping method ID */
  shippingMethodId?: InputMaybe<VersandartKeySortInput>;
  /** Display name of the selected shipping method */
  shippingMethodName?: InputMaybe<SortEnumType>;
  /** Total shipping weight */
  shippingWeight?: InputMaybe<SortEnumType>;
  /** Total gross amount in the system's base currency */
  totalGrossAmount?: InputMaybe<SortEnumType>;
  /** Total net amount in the system's base currency */
  totalNetAmount?: InputMaybe<SortEnumType>;
};

/** Payment details for a sales quotation */
export type SalesQuotationPaymentDetails = {
  /** The SalesQuotation CashDiscount */
  cashDiscount: Scalars['Decimal']['output'];
  /** The SalesQuotation CashDiscountDays */
  cashDiscountDays: Scalars['Int']['output'];
  /** The currency factor */
  currencyFactor: Scalars['Decimal']['output'];
  /** The currency ISO code */
  currencyIso?: Maybe<Scalars['String']['output']>;
  /** The SalesQuotation FinancingCosts */
  financingCosts: Scalars['Decimal']['output'];
  /** The SalesQuotation PaymentDueDateInDays */
  paymentDueDateInDays: Scalars['Int']['output'];
};

/** Payment information and bank details for a sales quotation */
export type SalesQuotationPaymentInfo = {
  /** The SalesQuotationPaymentInfo AccountHolder */
  accountHolder?: Maybe<Scalars['String']['output']>;
  /** The SalesQuotationPaymentInfo BankName */
  bankName?: Maybe<Scalars['String']['output']>;
  /** The SalesQuotationPaymentInfo BIC */
  bic?: Maybe<Scalars['String']['output']>;
  /** The SalesQuotationPaymentInfo CreditorId */
  creditorId?: Maybe<Scalars['String']['output']>;
  /** The SalesQuotationPaymentInfo DueDate */
  dueDate?: Maybe<Scalars['DateTime']['output']>;
  /** The SalesQuotationPaymentInfo EndToEndId */
  endToEndId?: Maybe<Scalars['String']['output']>;
  /** The SalesQuotationPaymentInfo IBAN */
  iban?: Maybe<Scalars['String']['output']>;
  /** The SalesQuotationPaymentInfo MandateReference */
  mandateReference?: Maybe<Scalars['String']['output']>;
  /** The SalesQuotationPaymentInfo PaymentInfo */
  paymentInfo?: Maybe<Scalars['String']['output']>;
  /** The SalesQuotationPaymentInfo PaymentInfoType */
  paymentInfoType: Scalars['Byte']['output'];
  /** The SalesQuotationPaymentInfo PaymentReference */
  paymentReference?: Maybe<Scalars['String']['output']>;
  /** The SalesQuotationPaymentInfo ReferenceEmail */
  referenceEmail?: Maybe<Scalars['String']['output']>;
};

/** Shipping details for a sales quotation */
export type SalesQuotationShippingDetails = {
  /** The SalesQuotation DeliveryFromDate */
  deliveryFromDate?: Maybe<Scalars['DateTime']['output']>;
  /** The SalesQuotation EstimatedDeliveryDate */
  estimatedDeliveryDate?: Maybe<Scalars['DateTime']['output']>;
  /** The SalesQuotation ExtraWeight */
  extraWeight: Scalars['Decimal']['output'];
  /** The SalesQuotation MaxDeliveryDays */
  maxDeliveryDays: Scalars['Int']['output'];
  /** The SalesQuotation ShippingDate */
  shippingDate?: Maybe<Scalars['DateTime']['output']>;
  /** The SalesQuotation ShippingPriority */
  shippingPriority: Scalars['Int']['output'];
};

/** Tax details for a sales quotation */
export type SalesQuotationTaxDetails = {
  /** The SalesQuotation SpecialTaxTreatment */
  specialTaxTreatment: SpecialTaxTreatment;
  /** The SalesQuotation TaxReference. This setting controls which data is used during tax calculation. */
  taxReference: TaxReference;
  /** The SalesQuotation TaxSetting */
  taxSetting: TaxSetting;
};

/** Text and comment information for a sales quotation */
export type SalesQuotationText = {
  /** The SalesQuotationText Comment */
  comment?: Maybe<Scalars['String']['output']>;
  /** The SalesQuotationText CustomerComment */
  customerComment?: Maybe<Scalars['String']['output']>;
  /** The SalesQuotationText PrintText */
  printText?: Maybe<Scalars['String']['output']>;
  /** The SalesQuotationText ProcessStatus */
  processStatus?: Maybe<Scalars['String']['output']>;
};

/** VAT amount for a specific tax rate. */
export type SalesQuotationVatAmountPerRate = {
  /** The tax rate in percent (e.g. 19.0 for 19% VAT). */
  taxRate: Scalars['Decimal']['output'];
  /** The VAT amount for this tax rate. */
  vatAmount: Scalars['Decimal']['output'];
};

export type SaleschannelImages = {
  /** List of images assigned to the saleschannel. */
  images: Array<ItemImage>;
  /** Unique ID to identify a saleschannel. */
  saleschannelId: Scalars['ID']['output'];
};

/** Batch saves the entire tax configuration in a single transaction. Zones with an Id are updated, zones without an Id are created, and zones in the database but not in the list are deleted. - Request */
export type SaveTaxConfigurationCommandRequestInput = {
  /** The complete list of tax zones representing the desired state. The system will diff this against the current database state and derive create, update, and delete operations. */
  taxZones: Array<SaveTaxConfigurationTaxZoneInput>;
};

/** Represents a tax rate key assignment in the batch save. Identified by composite key (ProductGroupId, ShippingMethodId, LineItemType). */
export type SaveTaxConfigurationTaxRateAssignmentInput = {
  /** The tax code for shipments from EU to non-EU countries (exempt from VAT, not EU). */
  exemptFromVatNotEuTaxCodeId?: InputMaybe<Scalars['ID']['input']>;
  /** The intra-community delivery tax code. */
  intraCommunityDeliveryTaxCodeId?: InputMaybe<Scalars['ID']['input']>;
  /** The line item type. */
  lineItemType: TaxLineItemType;
  /** The product group ID. */
  productGroupId?: InputMaybe<Scalars['ID']['input']>;
  /** The reverse charge tax code. */
  reverseChargeTaxCodeId?: InputMaybe<Scalars['ID']['input']>;
  /** The shipping method ID. */
  shippingMethodId?: InputMaybe<Scalars['ID']['input']>;
  /** The main tax code (Steuerschlüssel). */
  taxCodeId?: InputMaybe<Scalars['ID']['input']>;
};

/** Represents a tax rate in the batch save. If Id is set the rate is updated; if null a new rate is created. Rates in the database but not in the list are deleted. */
export type SaveTaxConfigurationTaxRateInput = {
  /** The tax code for shipments from EU to non-EU countries (exempt from VAT, not EU). */
  exemptFromVatNotEuTaxCodeId?: InputMaybe<Scalars['ID']['input']>;
  /** The ID of an existing tax rate to update. Null to create a new rate. */
  id?: InputMaybe<Scalars['ID']['input']>;
  /** The intra-community delivery tax code. */
  intraCommunityDeliveryTaxCodeId?: InputMaybe<Scalars['ID']['input']>;
  /** The reverse charge tax code. */
  reverseChargeTaxCodeId?: InputMaybe<Scalars['ID']['input']>;
  /** The tax class this rate applies to. */
  taxClassId?: InputMaybe<Scalars['ID']['input']>;
  /** The main tax code (Steuerschlüssel). */
  taxCodeId?: InputMaybe<Scalars['ID']['input']>;
  /** The complete list of tax rate key assignments for this rate. Keys in the database but not in this list are deleted. */
  taxRateAssignments: Array<SaveTaxConfigurationTaxRateAssignmentInput>;
  /** The VAT rate as a decimal value (e.g. 19.0 for 19%). Required on create. */
  vatRate?: InputMaybe<Scalars['Decimal']['input']>;
};

/** Represents a country assignment for a tax zone in the batch save. */
export type SaveTaxConfigurationTaxZoneCountryInput = {
  /** The ISO country code. */
  countryIso: Scalars['String']['input'];
  /** The state or province code within the country. */
  stateCode?: InputMaybe<Scalars['String']['input']>;
};

/** Represents a tax zone in the batch save. If Id is set the zone is updated; if null a new zone is created. Zones in the database but not in the list are deleted. */
export type SaveTaxConfigurationTaxZoneInput = {
  /** The company this tax zone belongs to. Required on create. */
  companyId?: InputMaybe<Scalars['ID']['input']>;
  /** The complete list of country assignments for this zone. Countries in the database but not in this list are removed. */
  countries: Array<SaveTaxConfigurationTaxZoneCountryInput>;
  /** The ISO code of the departure country this zone is associated with. Required. */
  departureCountryIso?: InputMaybe<Scalars['String']['input']>;
  /** The ID of an existing tax zone to update. Null to create a new zone. */
  id?: InputMaybe<Scalars['ID']['input']>;
  /** The name of the tax zone. */
  name?: InputMaybe<Scalars['String']['input']>;
  /** The complete list of tax rates for this zone. Rates with an Id are updated, rates without an Id are created, and rates in the database but not in this list are deleted. */
  taxRates: Array<SaveTaxConfigurationTaxRateInput>;
  /** The source for VAT ID resolution in B2B transactions. */
  vatIdB2B?: InputMaybe<VatIdSource>;
  /** The source for VAT ID resolution in B2C transactions. */
  vatIdB2C?: InputMaybe<VatIdSource>;
};

/** Represents a key for a SCX channel. */
export type ScxChannelKeySortInput = {
  /** Gets the database identifier for the SCX channel. */
  channelId?: InputMaybe<SortEnumType>;
};

/** Represents a key for a ScxShop entity. */
export type ScxShopKeySortInput = {
  /** Gets the database identifier for the ScxShop. */
  scxShopId?: InputMaybe<SortEnumType>;
};

/** EnumValuekeys beziehen sich auf FunctionOperatorType */
export type SearchOperator =
  | 'CONTAINS'
  | 'STARTS_WITH'
  | 'WILDCARD';

/** Single Row of the serial number query */
export type SerialNumberListItem = {
  /** Indicates if the serial number is active. */
  isActive: Scalars['Boolean']['output'];
  /** Id of the item. */
  itemId: Scalars['ID']['output'];
  /** Serial numbers of the item. */
  serialNumber: Scalars['String']['output'];
  /** Id of the storage location if the warehouse type is JTL-WMS. */
  storageLocationId: Scalars['ID']['output'];
  /** Id of the Warehouse. */
  warehouseId: Scalars['ID']['output'];
};

/** Single Row of the serial number query */
export type SerialNumberListItemFilterInput = {
  and?: InputMaybe<Array<SerialNumberListItemFilterInput>>;
  /** Indicates if the serial number is active. */
  isActive?: InputMaybe<ComparableBooleanOperationFilterInput>;
  /** Id of the item. */
  itemId?: InputMaybe<ComparableArtikelKeyOperationFilterInput>;
  or?: InputMaybe<Array<SerialNumberListItemFilterInput>>;
  /** Serial numbers of the item. */
  serialNumber?: InputMaybe<StringOperationFilterInput>;
  /** Id of the storage location if the warehouse type is JTL-WMS. */
  storageLocationId?: InputMaybe<ComparableWarenLagerPlatzKeyOperationFilterInput>;
  /** Id of the Warehouse. */
  warehouseId?: InputMaybe<ComparableWarenlagerKeyOperationFilterInput>;
};

/** Single Row of the serial number query */
export type SerialNumberListItemSortInput = {
  /** Indicates if the serial number is active. */
  isActive?: InputMaybe<SortEnumType>;
  /** Id of the item. */
  itemId?: InputMaybe<ArtikelKeySortInput>;
  /** Serial numbers of the item. */
  serialNumber?: InputMaybe<SortEnumType>;
  /** Id of the storage location if the warehouse type is JTL-WMS. */
  storageLocationId?: InputMaybe<WarenLagerPlatzKeySortInput>;
  /** Id of the Warehouse. */
  warehouseId?: InputMaybe<WarenlagerKeySortInput>;
};

/** Type of bill of materials item. */
export type SerialNumberTrackingMode =
  /** Serial number tracking for all movements of goods. */
  | 'ALL'
  /** No serial number tracking. */
  | 'NONE'
  /** Serial number tracking for outgoing goods. */
  | 'OUTGOING'
  /** Serial number tracking for outgoing and incoming goods. */
  | 'OUTGOING_INCOMING';

/** Enumeration that defines the type of serial number management for an item. Determines whether and how serial numbers are processed for stock movements and sales. */
export type SerialNumberType =
  /** Serial numbers are inactive. The item does not require or use serial numbers for tracking. */
  | 'NO_SERIAL_NUMBERS'
  /** Serial numbers are active. The item requires a serial number to be assigned during stock movements. */
  | 'SERIAL_NUMBERS_ACTIVE'
  /** Serial numbers are being tracked. The item requires serial numbers and maintains a full tracking history of all movements. */
  | 'SERIAL_NUMBERS_TRACKING';

/** Sets the maximum stock quantity for the specified marketplace offers. - Request */
export type SetMarketplaceOfferMaxQuantityCommandRequestInput = {
  /** Maximum stock quantity to set for each specified marketplace offer. */
  maxQuantity: Scalars['Decimal']['input'];
  /** Marketplace offer keys to update. */
  offerKeys: Array<InputMaybe<Scalars['ID']['input']>>;
};

/** Sets the minimum stock quantity for the specified marketplace offers. - Request */
export type SetMarketplaceOfferMinQuantityCommandRequestInput = {
  /** Minimum stock quantity to set for each specified marketplace offer. */
  minQuantity: Scalars['Decimal']['input'];
  /** Marketplace offer keys to update. */
  offerKeys: Array<InputMaybe<Scalars['ID']['input']>>;
};

/** Indicates how a product’s shelf life end date is calculated after completing a lot. */
export type ShelfLifeEndDateGenerationMode =
  /** The product’s shelf life end date is based on the earliest shelf life end date of the components used. */
  | 'EARLIEST'
  /** The product’s shelf life end date is based on the latest shelf life end date of the components used. */
  | 'LATEST'
  /** The product’s shelf life end date is based on the production date plus a separately configurable time span. */
  | 'PRODUCTION_DATE';

/** Represents a shipping address */
export type ShippingAddress = {
  /** Address supplement */
  addressSupplement: Scalars['String']['output'];
  /** Address supplement 2 */
  addressSupplement2: Scalars['String']['output'];
  /** City */
  city: Scalars['String']['output'];
  /** Company name */
  company: Scalars['String']['output'];
  /** Country */
  country: Scalars['String']['output'];
  /** Customs documents required */
  customsDocumentsRequired: Scalars['Boolean']['output'];
  /** Fax */
  fax: Scalars['String']['output'];
  /** First name */
  firstName: Scalars['String']['output'];
  /** ISO code */
  iso: Scalars['String']['output'];
  /** Last name */
  lastName: Scalars['String']['output'];
  /** Mail */
  mail: Scalars['String']['output'];
  /** Mobile */
  mobile: Scalars['String']['output'];
  /** Phone */
  phone: Scalars['String']['output'];
  /** Post ID */
  postId: Scalars['String']['output'];
  /** Salutation */
  salutation: Scalars['String']['output'];
  /** State */
  state: Scalars['String']['output'];
  /** Street */
  street: Scalars['String']['output'];
  /** Title */
  title: Scalars['String']['output'];
  /** Zip code */
  zipCode: Scalars['String']['output'];
};

/** Single row of the shipping boxes overview list. */
export type ShippingBoxListItem = {
  /** Assigned bin location (can be 0 or null in DB). */
  binLocationId?: Maybe<Scalars['ID']['output']>;
  /** Display name of the shipping box. */
  displayId: Scalars['String']['output'];
  /** Shipping box identifier. */
  id: Scalars['ID']['output'];
  /** Lock status (false=unlocked, true=locked). Nullable in database. */
  locked?: Maybe<Scalars['Boolean']['output']>;
  /** Box type identifier (nullable in DB). */
  typeId?: Maybe<Scalars['ID']['output']>;
  /** Parent warehouse. */
  warehouseId: Scalars['ID']['output'];
};

/** Single row of the shipping boxes overview list. */
export type ShippingBoxListItemFilterInput = {
  and?: InputMaybe<Array<ShippingBoxListItemFilterInput>>;
  /** Assigned bin location (can be 0 or null in DB). */
  binLocationId?: InputMaybe<ComparableWarenLagerPlatzKeyOperationFilterInput>;
  /** Display name of the shipping box. */
  displayId?: InputMaybe<StringOperationFilterInput>;
  /** Shipping box identifier. */
  id?: InputMaybe<ComparableLhmKeyOperationFilterInput>;
  /** Lock status (false=unlocked, true=locked). Nullable in database. */
  locked?: InputMaybe<ComparableBooleanOperationFilterInput>;
  or?: InputMaybe<Array<ShippingBoxListItemFilterInput>>;
  /** Box type identifier (nullable in DB). */
  typeId?: InputMaybe<ComparableLhmTypeKeyOperationFilterInput>;
  /** Parent warehouse. */
  warehouseId?: InputMaybe<ComparableWarenlagerKeyOperationFilterInput>;
};

/** Single row of the shipping boxes overview list. */
export type ShippingBoxListItemSortInput = {
  /** Display name of the shipping box. */
  displayId?: InputMaybe<SortEnumType>;
  /** Shipping box identifier. */
  id?: InputMaybe<LhmKeySortInput>;
  /** Lock status (false=unlocked, true=locked). Nullable in database. */
  locked?: InputMaybe<SortEnumType>;
  /** Box type identifier (nullable in DB). */
  typeId?: InputMaybe<LhmTypeKeySortInput>;
};

/** Reference data describing an available shipping box type. */
export type ShippingBoxType = {
  /** Display name for the box type. */
  name: Scalars['String']['output'];
  /** Box type identifier. */
  value: Scalars['ID']['output'];
};

/** Reference data describing an available shipping box type. */
export type ShippingBoxTypeFilterInput = {
  and?: InputMaybe<Array<ShippingBoxTypeFilterInput>>;
  /** Display name for the box type. */
  name?: InputMaybe<StringOperationFilterInput>;
  or?: InputMaybe<Array<ShippingBoxTypeFilterInput>>;
  /** Box type identifier. */
  value?: InputMaybe<ComparableLhmTypeKeyOperationFilterInput>;
};

/** Reference data describing an available shipping box type. */
export type ShippingBoxTypeSortInput = {
  /** Display name for the box type. */
  name?: InputMaybe<SortEnumType>;
  /** Box type identifier. */
  value?: InputMaybe<LhmTypeKeySortInput>;
};

/** Single row of the shipping class overview */
export type ShippingClassListItem = {
  /** ShippingClass id */
  id: Scalars['ID']['output'];
  /** The name of the shipping class */
  name: Scalars['String']['output'];
};

/** Single row of the shipping class overview */
export type ShippingClassListItemFilterInput = {
  and?: InputMaybe<Array<ShippingClassListItemFilterInput>>;
  /** ShippingClass id */
  id?: InputMaybe<ComparableVersandklasseKeyOperationFilterInput>;
  or?: InputMaybe<Array<ShippingClassListItemFilterInput>>;
};

/** Single row of the shipping class overview */
export type ShippingClassListItemSortInput = {
  /** ShippingClass id */
  id?: InputMaybe<VersandklasseKeySortInput>;
};

/** Enumeration of blocking reason types that prevent a sales order from being shipped. */
export type ShippingEligibilityBlockingReasonType =
  /** The order has already been fully delivered. */
  | 'ALREADY_DELIVERED'
  /** The customer is blocked. */
  | 'CUSTOMER_BLOCKED'
  /** The document is not an order (e.g. a quotation). */
  | 'NOT_AN_ORDER'
  /** No shipping method has been assigned to the order. */
  | 'NO_SHIPPING_METHOD'
  /** The order is on hold (a hold reason is assigned). */
  | 'ORDER_ON_HOLD'
  /** The article is a variant parent and cannot be delivered directly. */
  | 'PARENT_ITEM'
  /** A shipping lock is active on the position. */
  | 'SHIPPING_LOCK'
  /** Unknown or unrecognized blocking reason. */
  | 'UNKNOWN'
  /** The order has not been paid yet. */
  | 'UNPAID';

/** Indicates the shipping eligibility status of a sales order based on stock availability. */
export type ShippingEligibilityStatus =
  /** The order is fully eligible for shipping (all items have sufficient stock). */
  | 'FULLY_ELIGIBLE'
  /** The order is not eligible for shipping due to insufficient stock. */
  | 'NOT_ELIGIBLE'
  /** The order is partially eligible for shipping (some items have stock). */
  | 'PARTIALLY_ELIGIBLE';

/** Single Row of the shipping method lookup */
export type ShippingMethodLookupItem = {
  /** Id of the shipping method. */
  id: Scalars['ID']['output'];
  /** Is the shipping method active */
  isActive: Scalars['Boolean']['output'];
  /** Default Category Name */
  name: Scalars['String']['output'];
};

/** Single Row of the shipping method lookup */
export type ShippingMethodLookupItemFilterInput = {
  and?: InputMaybe<Array<ShippingMethodLookupItemFilterInput>>;
  /** Id of the shipping method. */
  id?: InputMaybe<ComparableVersandartKeyOperationFilterInput>;
  /** Is the shipping method active */
  isActive?: InputMaybe<ComparableBooleanOperationFilterInput>;
  /** Default Category Name */
  name?: InputMaybe<StringOperationFilterInput>;
  or?: InputMaybe<Array<ShippingMethodLookupItemFilterInput>>;
};

/** Single Row of the shipping method lookup */
export type ShippingMethodLookupItemSortInput = {
  /** Id of the shipping method. */
  id?: InputMaybe<VersandartKeySortInput>;
  /** Is the shipping method active */
  isActive?: InputMaybe<SortEnumType>;
  /** Default Category Name */
  name?: InputMaybe<SortEnumType>;
};

export type ShopKeySortInput = {
  kShop?: InputMaybe<SortEnumType>;
};

export type SortEnumType =
  | 'ASC'
  | 'DESC';

/** Special tax treatment options for sales invoices */
export type SpecialTaxTreatment =
  /** ExemptFromVat */
  | 'EXEMPT_FROM_VAT'
  /** None */
  | 'NONE'
  /** ReverseCharge */
  | 'REVERSE_CHARGE'
  /** SubjectToVat */
  | 'SUBJECT_TO_VAT';

export type SpracheKeySortInput = {
  kSprache?: InputMaybe<SortEnumType>;
};

export type SteuerklasseKeySortInput = {
  kSteuerklasse?: InputMaybe<SortEnumType>;
};

export type SteuerschluesselKeySortInput = {
  kSteuerschluessel?: InputMaybe<SortEnumType>;
};

export type SteuerzoneKeySortInput = {
  kSteuerzone?: InputMaybe<SortEnumType>;
};

/** Provides paged access to stock movement history entries filtered by warehouse and optional criteria. */
export type StockMovementHistoryItem = {
  /** Article display name. */
  articleName: Scalars['String']['output'];
  /** Article number (cArtNr). */
  articleNumber: Scalars['String']['output'];
  /** Batch/charge number. */
  batchNumber?: Maybe<Scalars['String']['output']>;
  /** Best-before date (MHD), if tracked. */
  bestBeforeDate?: Maybe<Scalars['DateTime']['output']>;
  /** Movement comment. */
  comment?: Maybe<Scalars['String']['output']>;
  /** Movement quantity. */
  quantity: Scalars['Decimal']['output'];
  /** First serial number linked to the movement. */
  serialNumber?: Maybe<Scalars['String']['output']>;
  /** Count of serial numbers linked to the movement. */
  serialNumberCount: Scalars['Int']['output'];
  /** Source bin location name. */
  sourceBinLocation?: Maybe<Scalars['String']['output']>;
  /** Source shipping box display ID. */
  sourceBoxDisplayId?: Maybe<Scalars['String']['output']>;
  /** Target bin location name. */
  targetBinLocation?: Maybe<Scalars['String']['output']>;
  /** Target shipping box display ID. */
  targetBoxDisplayId?: Maybe<Scalars['String']['output']>;
  /** Movement timestamp. */
  timestamp: Scalars['DateTime']['output'];
  /** Transfer type key (kBuchungsArt). */
  transferTypeId?: Maybe<Scalars['Int']['output']>;
  /** Transfer type name. */
  transferTypeName?: Maybe<Scalars['String']['output']>;
  /** User name. */
  userName?: Maybe<Scalars['String']['output']>;
};

/** Provides paged access to stock movement history entries filtered by warehouse and optional criteria. */
export type StockMovementHistoryItemFilterInput = {
  and?: InputMaybe<Array<StockMovementHistoryItemFilterInput>>;
  /** Article display name. */
  articleName?: InputMaybe<StringOperationFilterInput>;
  /** Article number (cArtNr). */
  articleNumber?: InputMaybe<StringOperationFilterInput>;
  /** Batch/charge number. */
  batchNumber?: InputMaybe<StringOperationFilterInput>;
  /** Best-before date (MHD), if tracked. */
  bestBeforeDate?: InputMaybe<ComparableNullableOfDateTimeOperationFilterInput>;
  /** Movement comment. */
  comment?: InputMaybe<StringOperationFilterInput>;
  or?: InputMaybe<Array<StockMovementHistoryItemFilterInput>>;
  /** Movement quantity. */
  quantity?: InputMaybe<ComparableDecimalOperationFilterInput>;
  /** First serial number linked to the movement. */
  serialNumber?: InputMaybe<StringOperationFilterInput>;
  /** Count of serial numbers linked to the movement. */
  serialNumberCount?: InputMaybe<ComparableInt32OperationFilterInput>;
  /** Source bin location name. */
  sourceBinLocation?: InputMaybe<StringOperationFilterInput>;
  /** Source shipping box display ID. */
  sourceBoxDisplayId?: InputMaybe<StringOperationFilterInput>;
  /** Target bin location name. */
  targetBinLocation?: InputMaybe<StringOperationFilterInput>;
  /** Target shipping box display ID. */
  targetBoxDisplayId?: InputMaybe<StringOperationFilterInput>;
  /** Movement timestamp. */
  timestamp?: InputMaybe<ComparableDateTimeOperationFilterInput>;
  /** Transfer type key (kBuchungsArt). */
  transferTypeId?: InputMaybe<ComparableNullableOfInt32OperationFilterInput>;
  /** Transfer type name. */
  transferTypeName?: InputMaybe<StringOperationFilterInput>;
  /** User name. */
  userName?: InputMaybe<StringOperationFilterInput>;
};

/** Provides paged access to stock movement history entries filtered by warehouse and optional criteria. */
export type StockMovementHistoryItemSortInput = {
  /** Article display name. */
  articleName?: InputMaybe<SortEnumType>;
  /** Article number (cArtNr). */
  articleNumber?: InputMaybe<SortEnumType>;
  /** Batch/charge number. */
  batchNumber?: InputMaybe<SortEnumType>;
  /** Best-before date (MHD), if tracked. */
  bestBeforeDate?: InputMaybe<SortEnumType>;
  /** Movement comment. */
  comment?: InputMaybe<SortEnumType>;
  /** Movement quantity. */
  quantity?: InputMaybe<SortEnumType>;
  /** First serial number linked to the movement. */
  serialNumber?: InputMaybe<SortEnumType>;
  /** Count of serial numbers linked to the movement. */
  serialNumberCount?: InputMaybe<SortEnumType>;
  /** Source bin location name. */
  sourceBinLocation?: InputMaybe<SortEnumType>;
  /** Source shipping box display ID. */
  sourceBoxDisplayId?: InputMaybe<SortEnumType>;
  /** Target bin location name. */
  targetBinLocation?: InputMaybe<SortEnumType>;
  /** Target shipping box display ID. */
  targetBoxDisplayId?: InputMaybe<SortEnumType>;
  /** Movement timestamp. */
  timestamp?: InputMaybe<SortEnumType>;
  /** Transfer type key (kBuchungsArt). */
  transferTypeId?: InputMaybe<SortEnumType>;
  /** Transfer type name. */
  transferTypeName?: InputMaybe<SortEnumType>;
  /** User name. */
  userName?: InputMaybe<SortEnumType>;
};

/** Single Row of the stock reservations query */
export type StockReservationListItem = {
  /** Reserved amount */
  amount: Scalars['Decimal']['output'];
  /** Creation date of the reservation */
  createdAt: Scalars['DateTime']['output'];
  /** Id of the customer */
  customerId: Scalars['ID']['output'];
  /** eBay item identifier */
  ebayItemId: Scalars['String']['output'];
  /** Id of the item */
  itemId: Scalars['ID']['output'];
  /** Sales platform */
  platform: Scalars['String']['output'];
  /** Id of the sales order */
  salesOrderId: Scalars['ID']['output'];
};

/** Single Row of the stock reservations query */
export type StockReservationListItemFilterInput = {
  /** Reserved amount */
  amount?: InputMaybe<ComparableDecimalOperationFilterInput>;
  and?: InputMaybe<Array<StockReservationListItemFilterInput>>;
  /** Creation date of the reservation */
  createdAt?: InputMaybe<ComparableDateTimeOffsetOperationFilterInput>;
  /** Id of the customer */
  customerId?: InputMaybe<ComparableKundeKeyOperationFilterInput>;
  /** Id of the item */
  itemId?: InputMaybe<ComparableArtikelKeyOperationFilterInput>;
  or?: InputMaybe<Array<StockReservationListItemFilterInput>>;
  /** Id of the sales order */
  salesOrderId?: InputMaybe<ComparableVerkaufAuftragKeyOperationFilterInput>;
};

/** Single Row of the stock reservations query */
export type StockReservationListItemSortInput = {
  /** Reserved amount */
  amount?: InputMaybe<SortEnumType>;
  /** Creation date of the reservation */
  createdAt?: InputMaybe<SortEnumType>;
  /** Id of the customer */
  customerId?: InputMaybe<KundeKeySortInput>;
  /** eBay item identifier */
  ebayItemId?: InputMaybe<SortEnumType>;
  /** Id of the item */
  itemId?: InputMaybe<ArtikelKeySortInput>;
  /** Sales platform */
  platform?: InputMaybe<SortEnumType>;
  /** Id of the sales order */
  salesOrderId?: InputMaybe<VerkaufAuftragKeySortInput>;
};

/** Single Row of the storage location query */
export type StorageLocationListItem = {
  /** Id of the storage location. */
  id: Scalars['ID']['output'];
  /** Default storage location name */
  name: Scalars['String']['output'];
};

/** Single Row of the storage location query */
export type StorageLocationListItemFilterInput = {
  and?: InputMaybe<Array<StorageLocationListItemFilterInput>>;
  /** Id of the storage location. */
  id?: InputMaybe<ComparableWarenLagerPlatzKeyOperationFilterInput>;
  /** Default storage location name */
  name?: InputMaybe<StringOperationFilterInput>;
  or?: InputMaybe<Array<StorageLocationListItemFilterInput>>;
};

/** Single Row of the storage location query */
export type StorageLocationListItemSortInput = {
  /** Id of the storage location. */
  id?: InputMaybe<WarenLagerPlatzKeySortInput>;
  /** Default storage location name */
  name?: InputMaybe<SortEnumType>;
};

export type StringOperationFilterInput = {
  and?: InputMaybe<Array<StringOperationFilterInput>>;
  contains?: InputMaybe<Scalars['String']['input']>;
  endsWith?: InputMaybe<Scalars['String']['input']>;
  eq?: InputMaybe<Scalars['String']['input']>;
  in?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  ncontains?: InputMaybe<Scalars['String']['input']>;
  nendsWith?: InputMaybe<Scalars['String']['input']>;
  neq?: InputMaybe<Scalars['String']['input']>;
  nin?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  nstartsWith?: InputMaybe<Scalars['String']['input']>;
  or?: InputMaybe<Array<StringOperationFilterInput>>;
  startsWith?: InputMaybe<Scalars['String']['input']>;
};

/** Single row of the supplier overview table */
export type Supplier = {
  /** Is drop shipping supplier */
  canDropship: Scalars['Boolean']['output'];
  /** Currency ISO code */
  currencyIso: Scalars['String']['output'];
  /** Unique identifier of the supplier */
  id: Scalars['ID']['output'];
  /** Name of the supplier */
  name: Scalars['String']['output'];
};

/** Single row of the supplier overview table */
export type SupplierFilterInput = {
  and?: InputMaybe<Array<SupplierFilterInput>>;
  /** Is drop shipping supplier */
  canDropship?: InputMaybe<ComparableBooleanOperationFilterInput>;
  /** Currency ISO code */
  currencyIso?: InputMaybe<StringOperationFilterInput>;
  /** Unique identifier of the supplier */
  id?: InputMaybe<ComparableLieferantKeyOperationFilterInput>;
  /** Name of the supplier */
  name?: InputMaybe<StringOperationFilterInput>;
  or?: InputMaybe<Array<SupplierFilterInput>>;
};

export type SupplierPrice = {
  /** Quantity from which the price applies. This value is not editable. To change it, a new scale must be created. */
  fromQuantity: Scalars['Decimal']['output'];
  /** Net price for this scale. */
  netPrice: Scalars['Decimal']['output'];
  /** The percentage discount applied in this scale. */
  percentageDiscount: Scalars['Decimal']['output'];
  /** Indicates whether the scale uses a percentage discount of the NetPurchasePrice. */
  usePercentageDiscount: Scalars['Boolean']['output'];
};

/** Single row of the supplier overview table */
export type SupplierSortInput = {
  /** Is drop shipping supplier */
  canDropship?: InputMaybe<SortEnumType>;
  /** Currency ISO code */
  currencyIso?: InputMaybe<SortEnumType>;
  /** Unique identifier of the supplier */
  id?: InputMaybe<LieferantKeySortInput>;
  /** Name of the supplier */
  name?: InputMaybe<SortEnumType>;
};

/** The current state of a worker sync. */
export type SyncState =
  /** The sync is disabled. */
  | 'DEACTIVATED'
  /** The sync is currently running. */
  | 'RUNNING'
  /** The sync finished with errors. */
  | 'SLEEPING_ERROR'
  /** The sync finished with errors and is locked. */
  | 'SLEEPING_ERROR_GESPERRT'
  /** The sync is starting. */
  | 'STARTING'
  /** The sync is exiting. */
  | 'STOPPING'
  /** The sync finished successfully. */
  | 'SUCCESSFULL_FINISHED'
  /** Exited. */
  | 'SUSPENDED';

/** Represents a tax class in the system */
export type TaxClass = {
  /** The unique identifier of the tax class */
  id: Scalars['ID']['output'];
  /** Indicates if this tax class is the standard tax class */
  isStandard: Scalars['Boolean']['output'];
  /** The name of the tax class */
  name: Scalars['String']['output'];
  /** The type of the tax class */
  taxType: TaxType;
};

/** Represents a tax class in the system */
export type TaxClassFilterInput = {
  and?: InputMaybe<Array<TaxClassFilterInput>>;
  /** The unique identifier of the tax class */
  id?: InputMaybe<ComparableSteuerklasseKeyOperationFilterInput>;
  /** Indicates if this tax class is the standard tax class */
  isStandard?: InputMaybe<ComparableBooleanOperationFilterInput>;
  /** The name of the tax class */
  name?: InputMaybe<StringOperationFilterInput>;
  or?: InputMaybe<Array<TaxClassFilterInput>>;
  /** The type of the tax class */
  taxType?: InputMaybe<ComparableTaxTypeOperationFilterInput>;
};

/** Represents a tax class in the system */
export type TaxClassSortInput = {
  /** The unique identifier of the tax class */
  id?: InputMaybe<SteuerklasseKeySortInput>;
  /** Indicates if this tax class is the standard tax class */
  isStandard?: InputMaybe<SortEnumType>;
  /** The name of the tax class */
  name?: InputMaybe<SortEnumType>;
  /** The type of the tax class */
  taxType?: InputMaybe<SortEnumType>;
};

/** Represents a tax class item in the system */
export type TaxClassWithTaxRate = {
  /** The unique identifier of the tax class. */
  id: Scalars['ID']['output'];
  /** Indicates if this tax class is the standard tax class */
  isStandard: Scalars['Boolean']['output'];
  /** The name of the tax class */
  name: Scalars['String']['output'];
  /** The tax rate in percent calculated for this tax class with the given parameters. */
  rate?: Maybe<Scalars['Decimal']['output']>;
};

/** Represents a tax code in the system */
export type TaxCode = {
  /** The cash discount account of the tax code */
  cashDiscountAccount: Scalars['String']['output'];
  /** The general ledger account of the tax code */
  generalLedgerAccount: Scalars['String']['output'];
  /** The unique identifier of the tax code */
  id: Scalars['ID']['output'];
  /** Indicates if this tax code is automatic */
  isAutomatic: Scalars['Boolean']['output'];
  /** The name of the tax code */
  name: Scalars['String']['output'];
  /** The number of the tax code */
  number?: Maybe<Scalars['Int']['output']>;
};

/** Represents a tax code in the system */
export type TaxCodeFilterInput = {
  and?: InputMaybe<Array<TaxCodeFilterInput>>;
  /** The cash discount account of the tax code */
  cashDiscountAccount?: InputMaybe<StringOperationFilterInput>;
  /** The general ledger account of the tax code */
  generalLedgerAccount?: InputMaybe<StringOperationFilterInput>;
  /** The unique identifier of the tax code */
  id?: InputMaybe<ComparableSteuerschluesselKeyOperationFilterInput>;
  /** Indicates if this tax code is automatic */
  isAutomatic?: InputMaybe<ComparableBooleanOperationFilterInput>;
  /** The name of the tax code */
  name?: InputMaybe<StringOperationFilterInput>;
  /** The number of the tax code */
  number?: InputMaybe<ComparableNullableOfInt32OperationFilterInput>;
  or?: InputMaybe<Array<TaxCodeFilterInput>>;
};

/** Represents a tax code in the system */
export type TaxCodeSortInput = {
  /** The cash discount account of the tax code */
  cashDiscountAccount?: InputMaybe<SortEnumType>;
  /** The general ledger account of the tax code */
  generalLedgerAccount?: InputMaybe<SortEnumType>;
  /** The unique identifier of the tax code */
  id?: InputMaybe<SteuerschluesselKeySortInput>;
  /** Indicates if this tax code is automatic */
  isAutomatic?: InputMaybe<SortEnumType>;
  /** The name of the tax code */
  name?: InputMaybe<SortEnumType>;
  /** The number of the tax code */
  number?: InputMaybe<SortEnumType>;
};

/** Special tax treatment options for tax calculation. */
export type TaxDomainSpecialTaxTreatment =
  /** ExemptFromVat */
  | 'EXEMPT_FROM_VAT'
  /** None */
  | 'NONE'
  /** ReverseCharge */
  | 'REVERSE_CHARGE'
  /** SubjectToVat */
  | 'SUBJECT_TO_VAT';

/** This setting controls which data is used during tax calculation. */
export type TaxDomainTaxReference =
  /** Billing address is used for tax calculation. */
  | 'BILLING_ADDRESS'
  /** Shipment address is used for tax calculation. */
  | 'SHIPMENT_ADDRESS';

/** Type of line item for tax rate key assignments. */
export type TaxLineItemType =
  /** Carton */
  | 'CARTON'
  /** Cash on delivery */
  | 'CASH_ON_DELIVERY'
  /** Coupon */
  | 'COUPON'
  /** Custom line item */
  | 'CUSTOM'
  /** Gift for free */
  | 'GIFT_FOR_FREE'
  /** Interest premium */
  | 'INTEREST_PREMIUM'
  /** Item */
  | 'ITEM'
  /** Multi-purpose voucher */
  | 'MULTI_PURPOSE_VOUCHER'
  /** Multi-purpose voucher (digital) */
  | 'MULTI_PURPOSE_VOUCHER_DIGITAL'
  /** New customer coupon */
  | 'NEW_CUSTOMER_COUPON'
  /** Packing */
  | 'PACKING'
  /** Payment */
  | 'PAYMENT'
  /** Processing fee */
  | 'PROCESSING_FEE'
  /** Return delivery */
  | 'RETURN_DELIVERY'
  /** Shipping */
  | 'SHIPPING'
  /** Shipping surcharge */
  | 'SHIPPING_SURCHARGE'
  /** Shipping surcharge item */
  | 'SHIPPING_SURCHARGE_ITEM'
  /** Single-purpose voucher */
  | 'SINGLE_PURPOSE_VOUCHER'
  /** Single-purpose voucher (digital) */
  | 'SINGLE_PURPOSE_VOUCHER_DIGITAL'
  /** Single-purpose voucher redemption */
  | 'SINGLE_PURPOSE_VOUCHER_REDEMPTION'
  /** TrustedShops */
  | 'TRUSTED_SHOPS'
  /** Voucher */
  | 'VOUCHER';

/** The tax reference controls which data is used during tax calculation. */
export type TaxReference =
  /** Billing address is used for tax calculation. */
  | 'BILLING_ADDRESS'
  /** Shipment address is used for tax calculation. */
  | 'SHIPMENT_ADDRESS';

/** Tax setting for the sales order */
export type TaxSetting =
  /** Delivery with VAT */
  | 'DELIVERY_WITH_VAT'
  /** Exempt from VAT */
  | 'EXEMPT_FROM_VAT'
  /** Exempt from VAT – reverse charge */
  | 'EXEMPT_FROM_VAT_REVERSE_CHARGE'
  /** Intra-community delivery */
  | 'INTRA_COMMUNITY_DELIVERY';

/** Represents the type of a tax class */
export type TaxType =
  /** Intermediate tax rate */
  | 'INTERMEDIATE'
  /** No tax type */
  | 'NONE'
  /** Reduced tax rate */
  | 'REDUCED'
  /** Reduced low tax rate */
  | 'REDUCED_LOW'
  /** Standard tax rate */
  | 'STANDARD'
  /** Super reduced tax rate */
  | 'SUPER_REDUCED';

/** Represents a tax zone with its country assignments, tax rates, and rate key assignments. */
export type TaxZone = {
  /** The company this tax zone belongs to. */
  companyId: Scalars['ID']['output'];
  /** The country assignments for this zone. */
  countries: Array<TaxZoneCountry>;
  /** The ISO code of the departure country this zone is associated with. */
  departureCountryIso: Scalars['String']['output'];
  /** The unique identifier of the tax zone. */
  id: Scalars['ID']['output'];
  /** The name of the tax zone. */
  name: Scalars['String']['output'];
  /** The tax rates for this zone. */
  taxRates: Array<TaxZoneRate>;
  /** The source for VAT ID resolution in B2B transactions. */
  vatIdB2B: VatIdSource;
  /** The source for VAT ID resolution in B2C transactions. */
  vatIdB2C: VatIdSource;
};

/** Represents a country assigned to a tax zone. */
export type TaxZoneCountry = {
  /** The ISO country code. */
  countryIso: Scalars['String']['output'];
  /** The state or province code within the country. */
  stateCode: Scalars['String']['output'];
  /** The ID of the tax zone this country belongs to. */
  taxZoneId: Scalars['ID']['output'];
};

/** Represents a tax zone with its country assignments, tax rates, and rate key assignments. */
export type TaxZoneFilterInput = {
  and?: InputMaybe<Array<TaxZoneFilterInput>>;
  /** The company this tax zone belongs to. */
  companyId?: InputMaybe<ComparableFirmaKeyOperationFilterInput>;
  /** The ISO code of the departure country this zone is associated with. */
  departureCountryIso?: InputMaybe<StringOperationFilterInput>;
  /** The unique identifier of the tax zone. */
  id?: InputMaybe<ComparableSteuerzoneKeyOperationFilterInput>;
  /** The name of the tax zone. */
  name?: InputMaybe<StringOperationFilterInput>;
  or?: InputMaybe<Array<TaxZoneFilterInput>>;
  /** The source for VAT ID resolution in B2B transactions. */
  vatIdB2B?: InputMaybe<ComparableVatIdSourceOperationFilterInput>;
  /** The source for VAT ID resolution in B2C transactions. */
  vatIdB2C?: InputMaybe<ComparableVatIdSourceOperationFilterInput>;
};

/** Represents a tax rate assigned to a tax zone and tax class. */
export type TaxZoneRate = {
  /** The tax code for shipments from EU to non-EU countries (exempt from VAT, not EU). */
  exemptFromVatNotEuTaxCodeId?: Maybe<Scalars['ID']['output']>;
  /** The unique identifier of the tax rate. */
  id: Scalars['ID']['output'];
  /** The intra-community delivery tax code. */
  intraCommunityDeliveryTaxCodeId?: Maybe<Scalars['ID']['output']>;
  /** The priority of this tax rate. */
  priority?: Maybe<Scalars['Byte']['output']>;
  /** The reverse charge tax code. */
  reverseChargeTaxCodeId?: Maybe<Scalars['ID']['output']>;
  /** The tax class this rate applies to. */
  taxClassId?: Maybe<Scalars['ID']['output']>;
  /** The main tax code (Steuerschlüssel). */
  taxCodeId?: Maybe<Scalars['ID']['output']>;
  /** The tax rate key assignments for this rate. */
  taxRateAssignments: Array<TaxZoneRateAssignment>;
  /** The tax zone this rate belongs to. */
  taxZoneId?: Maybe<Scalars['ID']['output']>;
  /** The VAT rate as a decimal value (e.g. 19.0 for 19%). */
  vatRate: Scalars['Decimal']['output'];
};

/** Represents a tax rate key assignment mapping tax codes to product groups, shipping methods, and line item types. */
export type TaxZoneRateAssignment = {
  /** The tax code for shipments from EU to non-EU countries (exempt from VAT, not EU). */
  exemptFromVatNotEuTaxCodeId?: Maybe<Scalars['ID']['output']>;
  /** The intra-community delivery tax code. */
  intraCommunityDeliveryTaxCodeId?: Maybe<Scalars['ID']['output']>;
  /** The line item type. */
  lineItemType: TaxLineItemType;
  /** The product group ID. */
  productGroupId?: Maybe<Scalars['ID']['output']>;
  /** The reverse charge tax code. */
  reverseChargeTaxCodeId?: Maybe<Scalars['ID']['output']>;
  /** The shipping method ID. */
  shippingMethodId?: Maybe<Scalars['ID']['output']>;
  /** The main tax code (Steuerschlüssel). */
  taxCodeId?: Maybe<Scalars['ID']['output']>;
  /** The ID of the tax rate this assignment belongs to. */
  taxRateId: Scalars['ID']['output'];
};

/** Represents a tax zone with its country assignments, tax rates, and rate key assignments. */
export type TaxZoneSortInput = {
  /** The company this tax zone belongs to. */
  companyId?: InputMaybe<FirmaKeySortInput>;
  /** The ISO code of the departure country this zone is associated with. */
  departureCountryIso?: InputMaybe<SortEnumType>;
  /** The unique identifier of the tax zone. */
  id?: InputMaybe<SteuerzoneKeySortInput>;
  /** The name of the tax zone. */
  name?: InputMaybe<SortEnumType>;
  /** The source for VAT ID resolution in B2B transactions. */
  vatIdB2B?: InputMaybe<SortEnumType>;
  /** The source for VAT ID resolution in B2C transactions. */
  vatIdB2C?: InputMaybe<SortEnumType>;
};

/** Triggers offer synchronisation for the specified marketplace offers. - Request */
export type TriggerMarketplaceOfferSynchronisationCommandRequestInput = {
  /** Marketplace offer keys to include in the next offer synchronisation. */
  offerKeys: Array<InputMaybe<Scalars['ID']['input']>>;
};

/** Triggers stock synchronisation for the specified marketplace offers. - Request */
export type TriggerMarketplaceStockSynchronisationCommandRequestInput = {
  /** Marketplace offer keys to include in the next stock synchronisation. */
  offerKeys: Array<InputMaybe<Scalars['ID']['input']>>;
};

/** Unlocks a bin location for available stock, allowing it to be used for stock allocation. - Request */
export type UnlockBinLocationForAvailableStockCommandRequestInput = {
  /** Unique identifier of the bin location to unlock for available stock. */
  binLocationId: Scalars['ID']['input'];
};

export type UpdateAttributeSalesChannelValuesInput = {
  /** Identifies the saleschannel for this attributevalue */
  salesChannelId: Scalars['ID']['input'];
  /** Contains the values for a saleschannel */
  values?: InputMaybe<Array<InputMaybe<UpdateAttributeValueInput>>>;
};

export type UpdateAttributeValueInput = {
  /** ISO2 language code that determines the language for this item description (e.g., "DE" for German, "EN" for English). */
  languageIso: Scalars['String']['input'];
  /** Value of this attribute as string. Please consider the Attribute Type for correct formatting. */
  value: Scalars['String']['input'];
};

export type UpdateAttributeValuesInput = {
  /** Identifies the attribute */
  attributeId: Scalars['ID']['input'];
  /** Defines the default values for the attribute and item in different languages. */
  defaultValues?: InputMaybe<Array<InputMaybe<UpdateAttributeValueInput>>>;
  /** Contains all values for saleschannels for this attribute and item */
  salesChannelValues?: InputMaybe<Array<InputMaybe<UpdateAttributeSalesChannelValuesInput>>>;
};

/** Updates metadata of an existing bin location (name, type, sort order). - Request */
export type UpdateBinLocationMetadataCommandRequestInput = {
  /** Unique identifier of the bin location to update. */
  binLocationId: Scalars['ID']['input'];
  /** New name for the bin location (must be unique within the warehouse, max 50 chars, no apostrophes). */
  name?: InputMaybe<Scalars['String']['input']>;
  /** New sort order. */
  sort?: InputMaybe<Scalars['Int']['input']>;
  /** New type for the bin location (0=Standard, 1=Shelf, 2=Floor, 3=Rack, 4=Picking, 5=Transfer, 6=Clarification). */
  type?: InputMaybe<Scalars['Int']['input']>;
};

/** Updates a new Category - Request */
export type UpdateCategoryCommandRequestInput = {
  /** The category to update */
  id: Scalars['ID']['input'];
  /** The category name. */
  name?: InputMaybe<Scalars['String']['input']>;
  /** The parent category of the category. */
  parentId?: InputMaybe<Scalars['ID']['input']>;
  /** The sort number of the category. */
  sortNumber?: InputMaybe<Scalars['Int']['input']>;
};

/** Updates a new Category - Response */
export type UpdateCategoryCommandResponse = {
  /** Unique ID of the modified category. */
  categoryId: Scalars['ID']['output'];
};

/** Single row of the company VAT id table */
export type UpdateCompanyVatIdDetailsItem = {
  /** The company id. */
  companyId: Scalars['ID']['output'];
  /** The country ISO code. */
  countryIsoCode: Scalars['String']['output'];
  /** Unique VAT ID. */
  id: Scalars['ID']['output'];
  /** If this country is a shipping country */
  isShippingCountry: Scalars['Boolean']['output'];
  /** The VAT id. */
  vatIdentifier: Scalars['String']['output'];
};

/** Single row of the company VAT id table */
export type UpdateCompanyVatIdDetailsItemInput = {
  /** The company id. */
  companyId: Scalars['ID']['input'];
  /** The country ISO code. */
  countryIsoCode: Scalars['String']['input'];
  /** Unique VAT ID. */
  id: Scalars['ID']['input'];
  /** If this country is a shipping country */
  isShippingCountry: Scalars['Boolean']['input'];
  /** The VAT id. */
  vatIdentifier: Scalars['String']['input'];
};

/** Represents a single cross-selling item. */
export type UpdateCrossSellItemInput = {
  /** Id of the item */
  id: Scalars['ID']['input'];
  /** Sku of the item */
  sku?: InputMaybe<Scalars['String']['input']>;
};

/** Updates a customer - Request */
export type UpdateCustomerCommandRequestInput = {
  /** The accounts receivable number of the customer. */
  accountsReceivableNumber?: InputMaybe<Scalars['Int']['input']>;
  /** Addresses of the customer. */
  addresses?: InputMaybe<Array<InputMaybe<UpdateUpdateCustomerAddressInput>>>;
  /** The customer's date of birth. */
  birthday?: InputMaybe<Scalars['DateTime']['input']>;
  /** The customer's commercial register number. */
  commercialRegisterNumber?: InputMaybe<Scalars['String']['input']>;
  /** Id of the company the customer belongs to. Optional — if omitted, the existing company assignment is left unchanged. */
  companyId?: InputMaybe<Scalars['ID']['input']>;
  /** The date and time of the customer's creation. */
  createdDate?: InputMaybe<Scalars['DateTime']['input']>;
  /** The customers category ID. */
  customerCategoryId?: InputMaybe<Scalars['ID']['input']>;
  /** Customer group for the customer to be in. */
  customerGroupId?: InputMaybe<Scalars['ID']['input']>;
  /** Id of the customer. */
  customerId: Scalars['ID']['input'];
  /** Number of the customer. If no number is given when posting a customer, the number will be generated automatically. */
  customerNumber?: InputMaybe<Scalars['String']['input']>;
  /** The customers ebay name. */
  ebayName?: InputMaybe<Scalars['String']['input']>;
  /** The customers homepage URL. */
  homepage?: InputMaybe<Scalars['String']['input']>;
  /** The source of initial contact. This could be for example a specific sales channel, a convention or a marketing campaign. */
  initialContact?: InputMaybe<Scalars['String']['input']>;
  /** States if a customer is from a cash-register or point of sale and if their data should be synchronized with JTL-POS, for example. */
  isCashRegisterBased?: InputMaybe<Scalars['Boolean']['input']>;
  /** The customer's locked status. */
  isLocked?: InputMaybe<Scalars['Boolean']['input']>;
  /** The customer's preferred language in ISO format (e.g. "de", "en"). */
  languageIso?: InputMaybe<Scalars['String']['input']>;
  /** The customers preferred payment method ID. */
  paymentMethodId?: InputMaybe<Scalars['ID']['input']>;
  /** Settings relevant to payment for the customer. */
  paymentSettings?: InputMaybe<UpdateUpdateCustomerPaymentSettingsInput>;
  /** The customer's tax identification number. */
  taxIdentificationNumber?: InputMaybe<Scalars['String']['input']>;
};

/** Updates a customer - Response */
export type UpdateCustomerCommandResponse = {
  /** Id of the changed customer */
  customerId: Scalars['ID']['output'];
};

export type UpdateCustomerGroupSurchargeInput = {
  /** Id of the customergroup */
  customerGroupId: Scalars['ID']['input'];
  /** Defines if the surcharges will be synchronized to online saleschannels. Does not apply for the default customer group surcharges, which are always synchronized when not overriden. */
  isActive?: InputMaybe<Scalars['Boolean']['input']>;
  /** Surcharge for that customergroup */
  surcharge?: InputMaybe<Scalars['Decimal']['input']>;
};

/** Defines a default description of an item in a specific language. This description is used as a fallback when no more specific platform or sales channel descriptions are available. */
export type UpdateDefaultDescriptionInput = {
  /** Contains the actual description data such as name, short and long description as well as SEO-relevant information. */
  descriptionData: UpdateDescriptionDataInput;
  /** ISO2 language code that determines the language for this item description (e.g., "DE" for German, "EN" for English). */
  languageIso: Scalars['String']['input'];
};

/** Defines the actual description data of an item. This structure contains all textual information of an item including SEO-relevant metadata for online shops. */
export type UpdateDescriptionDataInput = {
  /** Detailed description of the item with comprehensive product information and properties. */
  description?: InputMaybe<Scalars['String']['input']>;
  /** The name of the item as displayed in the user interface or shop. */
  itemName?: InputMaybe<Scalars['String']['input']>;
  /** Meta description for search engine optimization (SEO) that is displayed in search results. */
  metaDescription?: InputMaybe<Scalars['String']['input']>;
  /** Meta keywords for search engine optimization to improve discoverability of the item. */
  metaKeywords?: InputMaybe<Scalars['String']['input']>;
  /** Short description of the item for overview displays and search results. */
  shortDescription?: InputMaybe<Scalars['String']['input']>;
  /** HTML title tag for the item that is displayed in the browser tab and search results. */
  titleTag?: InputMaybe<Scalars['String']['input']>;
  /** URL path for the item to create SEO-friendly and speaking URLs. */
  urlPath?: InputMaybe<Scalars['String']['input']>;
};

export type UpdateDescriptionInput = {
  /** ISO2 language code that determines the language for this item description (e.g., "DE" for German, "EN" for English). */
  languageIso: Scalars['String']['input'];
  /** Name of the Variation in the specific language */
  name: Scalars['String']['input'];
};

export type UpdateEbayImagesInput = {
  /** Unique ID to identify an ebay account. */
  ebayAccountId: Scalars['ID']['input'];
  /** List of images assigned to the eBay account. */
  images?: InputMaybe<Array<InputMaybe<UpdateItemImageInput>>>;
};

export type UpdateItemAttributesInput = {
  /** Contains all attribute values assigned to the item */
  values?: InputMaybe<Array<InputMaybe<UpdateAttributeValuesInput>>>;
};

/** Defines the category assignments of an item for creation. This structure manages all categories to which an item can be assigned and enables hierarchical classification for better organization and navigation. */
export type UpdateItemCategoriesInput = {
  /** Contains all categories to which the item is assigned. An item can be assigned to multiple categories simultaneously to enable flexible categorization and better discoverability. */
  categories?: InputMaybe<Array<InputMaybe<UpdateItemCategoryInput>>>;
};

/** Defines a single category assignment for an item. This structure represents the link between an item and a specific category in the hierarchical category system of the ERP system. */
export type UpdateItemCategoryInput = {
  /** Unique key of the category that identifies the specific category to which the item should be assigned. This key establishes the connection to the category data. */
  categoryId: Scalars['ID']['input'];
};

/** Represents a single cross-selling group with its assigned items. */
export type UpdateItemCrosssellingGroupInput = {
  /** Unique identifier of the cross-selling group. */
  crosssellingGroupId: Scalars['ID']['input'];
  /** List of item keys that belong to this cross-selling group. */
  items?: InputMaybe<Array<InputMaybe<UpdateCrossSellItemInput>>>;
};

/** Manages cross-selling groups assigned to an item. Cross-selling groups define related products that should be promoted together. */
export type UpdateItemCrosssellingGroupsInput = {
  /** Collection of cross-selling groups associated with the item. */
  groups?: InputMaybe<Array<InputMaybe<UpdateItemCrosssellingGroupInput>>>;
};

/** Defines a single custom field value for an item. This structure connects a custom field definition with its actual value for a specific item. */
export type UpdateItemCustomFieldValueInput = {
  /** Unique identifier of the custom field definition. References the custom field that was previously created in the system. */
  fieldId: Scalars['ID']['input'];
  /** The actual value stored in this custom field. The format and content depend on the custom field type definition (text, number, date, etc.). */
  value: Scalars['String']['input'];
  /** The culture name (e.g., "en-US", "de-DE") associated with the custom field value. This is important for localized fields where the value may vary based on the user's language or region. When returning those values from the server side this Format is always InvariantCulture. When sending values to the server side the culture name is optional and if not provided, it will be treated as InvariantCulture. Otherwise this value initializes a CultureInfo Object. */
  valueCultureName: Scalars['String']['input'];
};

/** Defines custom fields for an item to store additional, user-defined information. Custom fields allow flexible extension of item data beyond standard properties and can be used for special business requirements, integrations, or custom workflows. */
export type UpdateItemCustomFieldsInput = {
  /** List of custom field values assigned to the item. Each entry represents a custom field with its corresponding value. */
  fieldValues: Array<UpdateItemCustomFieldValueInput>;
};

/** Defines customer group-specific prices for an item. This structure enables differentiated pricing by customer groups, allowing different price levels for different customer segments. */
export type UpdateItemCustomerGroupPricesInput = {
  /** Key of the customer group that identifies the specific customer group (e.g., end customers, resellers, wholesalers). */
  customerGroupId: Scalars['ID']['input'];
  /** List of prices for this customer group - can contain different tier prices or volume discounts. */
  prices: Array<UpdateItemPriceInput>;
};

/** Defines a customer group-specific special price for an item. This structure represents a single promotional price for a specific customer group in a sales channel. */
export type UpdateItemCustomerGroupSpecialPriceInput = {
  /** Key of the customer group that identifies the specific customer group (e.g., end customers, resellers, wholesalers) for which this special price applies. */
  customerGroupId: Scalars['ID']['input'];
  /** Indicates whether this special price is active for this customer group. Automatically set to false when NetPrice is set to null. */
  isActive?: InputMaybe<Scalars['Boolean']['input']>;
  /** Net special price for this customer group without taxes. Setting this to null will deactivate the special price for this customer group. */
  netPrice?: InputMaybe<Scalars['Decimal']['input']>;
};

/** Defines customer-specific prices for an item. This structure enables individual price agreements for specific customers that can deviate from standard or customer group prices. */
export type UpdateItemCustomerPricesInput = {
  /** Key of the customer that identifies the specific customer for whom these individual prices apply. */
  customerId: Scalars['ID']['input'];
  /** List of individual prices for this customer - can contain different tier prices or special conditions. */
  prices: Array<UpdateItemPriceInput>;
};

/** Defines the collection of all descriptions of an item for creation. This structure manages default, platform, and sales channel-specific item descriptions for different languages and distribution channels. */
export type UpdateItemDescriptionsInput = {
  /** Default descriptions of the item. This is used when no more specific platform or sales channel descriptions are available and serves as a fallback description. */
  defaultDescriptions?: InputMaybe<Array<InputMaybe<UpdateDefaultDescriptionInput>>>;
  /** List of platform-specific descriptions for non-sales platforms like print. Allows different descriptions for various output platforms. */
  platformDescriptions?: InputMaybe<Array<InputMaybe<UpdatePlatformDescriptionInput>>>;
  /** List of sales channel-specific descriptions for sales platforms like JTL-Shop. Enables individual customization of item descriptions for specific sales channels. */
  salesChannelDescriptions?: InputMaybe<Array<InputMaybe<UpdateSalesChannelDescriptionInput>>>;
};

/** Defines a single feature assignment for an item. This structure represents the link between an item and a specific feature value from the feature system, allowing detailed product characterization. */
export type UpdateItemFeatureInput = {
  /** Unique key of the feature value that identifies the specific feature characteristic to be assigned to the item. This key establishes the connection to a predefined feature value in the feature system. */
  featureId: Scalars['ID']['input'];
};

/** Defines the feature assignments of an item. This structure manages all features (characteristics/attributes) that describe specific properties or attributes of an item, such as color, size, material, or other custom characteristics used for product differentiation and filtering. */
export type UpdateItemFeaturesInput = {
  /** Contains all features assigned to the item. Each feature represents a specific characteristic or attribute that describes the item in more detail, enabling better product differentiation and advanced filtering capabilities. */
  features?: InputMaybe<Array<InputMaybe<UpdateItemFeatureInput>>>;
};

/** Defines various identifiers of an item for creation. This structure includes all relevant markings and numbers used for unique identification of an item. */
export type UpdateItemIdentifiersInput = {
  /** Amazon FNSKU (Fulfillment Network Stock Keeping Unit) - used by Amazon for inventory management. */
  amazonFnsku?: InputMaybe<Scalars['String']['input']>;
  /** Default ASIN (Amazon Standard Identification Number) - primary Amazon product identification. */
  defaultAsin?: InputMaybe<Scalars['String']['input']>;
  /** GTIN (Global Trade Item Number, formerly EAN) - internationally standardized product identification for global trade. */
  gtin?: InputMaybe<Scalars['String']['input']>;
  /** Hazard number - identifies the type of danger for hazardous goods in transport. */
  hazardNumber?: InputMaybe<Scalars['String']['input']>;
  /** ISBN (International Standard Book Number) - mainly used for books and other publications. */
  isbn?: InputMaybe<Scalars['String']['input']>;
  /** JTL-Fulfillment-SKU (JFSKU) - unique identifier in the JTL Fulfillment Network (FFN) for item identification. */
  jfsku?: InputMaybe<Scalars['String']['input']>;
  /** Manufacturer's item number - the official product number assigned by the manufacturer. */
  manufacturerNumber?: InputMaybe<Scalars['String']['input']>;
  /** Own identifier - user-defined internal identification for company-specific purposes. */
  ownIdentifier?: InputMaybe<Scalars['String']['input']>;
  /** Unique item number (Stock Keeping Unit) - the user-assigned main identification of the item. */
  sku?: InputMaybe<Scalars['String']['input']>;
  /** Taric code - customs tariff number for international trade and customs processing. */
  tariccode?: InputMaybe<Scalars['String']['input']>;
  /** UN number - used for marking dangerous goods in transport. */
  unNumber?: InputMaybe<Scalars['String']['input']>;
  /** UPC (Universal Product Code) - barcode standard mainly used in North America. */
  upc?: InputMaybe<Scalars['String']['input']>;
};

export type UpdateItemImageInput = {
  /** Unique ID to identify an image. */
  blobIdentifier: Scalars['UUID']['input'];
  /** Declares the main image of the item. Typically the image with sort order 1. */
  isMainImage: Scalars['Boolean']['input'];
  /** Sort order of the image. */
  sortNumber: Scalars['Int']['input'];
};

export type UpdateItemImagesInput = {
  /** List of default images assigned to the item. */
  defaultImages?: InputMaybe<Array<InputMaybe<UpdateItemImageInput>>>;
  /** List of images assigned to different eBay accounts. */
  ebayImages?: InputMaybe<Array<InputMaybe<UpdateEbayImagesInput>>>;
  /** List of images assigned to different platforms. */
  platformImages?: InputMaybe<Array<InputMaybe<UpdatePlatformImagesInput>>>;
  /** List of images assigned to different saleschannels. */
  saleschannelImages?: InputMaybe<Array<InputMaybe<UpdateSaleschannelImagesInput>>>;
};

/** Defines the physical dimensions and weight specifications of an item for creation. This structure includes all relevant measurements for storage, shipping and product presentation and is used for shipping cost calculations and storage space optimizations. */
export type UpdateItemMeasurementsInput = {
  /** Height of the item in the configured unit of measurement (usually centimeters or millimeters). */
  height?: InputMaybe<Scalars['Decimal']['input']>;
  /** Length of the item in the configured unit of measurement (usually centimeters or millimeters). */
  length?: InputMaybe<Scalars['Decimal']['input']>;
  /** Shipping weight of the item for shipping cost calculation in the configured weight unit (usually kilograms or grams). May differ from the actual item weight. */
  shippingWeight?: InputMaybe<Scalars['Decimal']['input']>;
  /** Actual weight of the item without packaging in the configured weight unit (usually kilograms or grams). */
  weight?: InputMaybe<Scalars['Decimal']['input']>;
  /** Width of the item in the configured unit of measurement (usually centimeters or millimeters). */
  width?: InputMaybe<Scalars['Decimal']['input']>;
};

/** Defines a single price with tiering options and discount possibilities. This structure forms the basis for complex price structures with volume discounts and percentage price reductions from the standard price. */
export type UpdateItemPriceInput = {
  /** Minimum quantity from which this price applies - enables tier prices based on order quantity (e.g., from 10 pieces). */
  fromQuantity: Scalars['Int']['input'];
  /** Net price for this price tier without taxes - the actual selling price for the specified quantity tier. */
  netPrice?: InputMaybe<Scalars['Decimal']['input']>;
  /** Percentage discount on the standard price - indicates by what percentage the standard price is reduced for this price tier. Used as an alternative to NetPrice. */
  reduceStandardPriceByPercent?: InputMaybe<Scalars['Decimal']['input']>;
};

/** Defines the complete price structure of an item for creation. This structure includes all price information for different sales channels, customer groups and individual customer prices as well as basic price information. */
export type UpdateItemPricesInput = {
  /** Amazon-specific selling price - special price for Amazon sales. */
  amazonPrice?: InputMaybe<Scalars['Decimal']['input']>;
  /** List of customer-specific prices - allows individual price agreements for specific customers. */
  customerPrices?: InputMaybe<Array<InputMaybe<UpdateItemCustomerPricesInput>>>;
  /** List of default prices for different customer groups - these prices serve as fallback when no more specific prices are defined. */
  defaultPrices?: InputMaybe<Array<InputMaybe<UpdateItemCustomerGroupPricesInput>>>;
  /** eBay-specific selling price - special price for eBay sales. */
  ebayPrice?: InputMaybe<Scalars['Decimal']['input']>;
  /** Indicates whether discounts should be ignored for this item. When set to true, no automatic discounts will be applied to the item prices. */
  ignoreDiscounts?: InputMaybe<Scalars['Boolean']['input']>;
  /** Net purchase price without taxes - the price at which the item was purchased. */
  purchasePriceNet?: InputMaybe<Scalars['Decimal']['input']>;
  /** List of sales channel-specific prices - enables different pricing for various sales channels or shops. */
  salesChannelPrices?: InputMaybe<Array<InputMaybe<UpdateItemSaleschannelPricesInput>>>;
  /** Net sales price of the item without taxes and discounts - the basic selling price of the item. */
  salesPriceNet?: InputMaybe<Scalars['Decimal']['input']>;
  /** Manufacturer's suggested retail price (MSRP) - the selling price recommended by the manufacturer. */
  suggestedRetailPrice?: InputMaybe<Scalars['Decimal']['input']>;
};

/** Defines sales channel-specific special prices for an item. This structure enables different promotional pricing for a specific sales channel or shop with customer group-related special price structures. */
export type UpdateItemSalesChannelSpecialPricesInput = {
  /** Key of the sales channel that identifies the specific sales channel or shop for which this special price structure applies. */
  salesChannelId: Scalars['ID']['input'];
  /** List of special prices for different customer groups within this sales channel - enables differentiated promotional pricing by customer groups. */
  specialPrices: Array<UpdateItemCustomerGroupSpecialPriceInput>;
};

/** Updates the active sales channels for a set of items - Request */
export type UpdateItemSalesChannelsCommandRequestInput = {
  /** The sales channels to activate for the item set. */
  activateSalesChannels?: InputMaybe<Array<InputMaybe<Scalars['ID']['input']>>>;
  /** Should sales channel update be applied to child items. */
  applyToChildItems?: InputMaybe<Scalars['Boolean']['input']>;
  /** The sales channels to deactivate for the item set. */
  deactivateSalesChannels?: InputMaybe<Array<InputMaybe<Scalars['ID']['input']>>>;
  /** The items to update. */
  itemKeys: Array<InputMaybe<Scalars['ID']['input']>>;
};

/** Defines sales channel-specific prices for an item. This structure enables different pricing for various sales channels or shops with customer group-related price structures. */
export type UpdateItemSaleschannelPricesInput = {
  /** List of prices for different customer groups within this sales channel - enables differentiated pricing by customer groups. */
  customerGroupPrices: Array<UpdateItemCustomerGroupPricesInput>;
  /** Indicates whether this sales channel is active for the item - determines whether the item can be sold in this sales channel. */
  isActive?: InputMaybe<Scalars['Boolean']['input']>;
  /** Key of the sales channel that identifies the specific sales channel or shop for which this price structure applies. */
  saleschannelId: Scalars['ID']['input'];
};

/** Defines the special prices (promotional prices) structure of an item. This structure includes time-based and stock-based special pricing for different sales channels and customer groups, as well as Amazon-specific special prices. */
export type UpdateItemSpecialPricesInput = {
  /** Date until which the special price remains active. The special price will expire after this date. Only evaluated if IsEndDateActive is true. */
  endDate?: InputMaybe<Scalars['DateTime']['input']>;
  /** Indicates whether special prices are active for this item. When set to true, the special price rules defined below will be applied according to their conditions. */
  isActive?: InputMaybe<Scalars['Boolean']['input']>;
  /** Indicates whether the end date should be considered. If false, the special price has no expiration date. */
  isEndDateActive?: InputMaybe<Scalars['Boolean']['input']>;
  /** Indicates whether the stock restriction should be applied. When true, the special price is only active if the stock level is greater than or equal to MinimumStockQuantity. Can only be activated for items that use stock management. */
  isStockRestrictionActive?: InputMaybe<Scalars['Boolean']['input']>;
  /** Minimum stock quantity that must be available for the special price to remain active. Only evaluated if IsStockRestrictionActive is true. */
  minimumStockQuantity?: InputMaybe<Scalars['Int']['input']>;
  /** List of sales channel-specific special prices - enables different promotional pricing for various sales channels or shops with customer group differentiation. */
  salesChannelSpecialPrices?: InputMaybe<Array<InputMaybe<UpdateItemSalesChannelSpecialPricesInput>>>;
  /** Date from which the special price becomes active. The special price will only be valid from this date onwards. */
  startDate?: InputMaybe<Scalars['DateTime']['input']>;
};

/** Defines the storage and inventory management constraints of an item. This structure includes settings for negative stock handling, inventory management, serial numbers, batch tracking, and best-before date management. */
export type UpdateItemStorageConstraintsInput = {
  /** Allows selling a higher quantity of the item than is actually in stock. This global setting must be activated first before platform-specific or sales channel-specific negative stock settings can be enabled. */
  allowNegativeStock?: InputMaybe<Scalars['Boolean']['input']>;
  /** Item buffer quantity - defines a safety stock buffer that is reserved and not available for sale. This helps prevent overselling and ensures availability for important orders. */
  buffer?: InputMaybe<Scalars['Int']['input']>;
  /** Global minimum stock level across all warehouses. When the total stock falls below this value, the item is flagged for reordering. Used for automatic order suggestions and low-stock warnings. */
  globalMinimumStockLevel?: InputMaybe<Scalars['Decimal']['input']>;
  /** Indicates whether the item uses batch management. When enabled, the item requires batch numbers to be assigned for each stock movement to enable tracking and traceability. */
  hasBatch?: InputMaybe<Scalars['Boolean']['input']>;
  /** Determines if the item is working with best-before date (MHD - Mindesthaltbarkeitsdatum) management. When enabled, stock items must have an assigned best-before date for tracking perishable goods. */
  isBestBeforeManaged?: InputMaybe<Scalars['Boolean']['input']>;
  /** Determines if the item is working with inventory management. When active, stock levels are tracked and managed; when inactive, the item is treated as always available regardless of stock levels. */
  isInventoryManagementActive?: InputMaybe<Scalars['Boolean']['input']>;
  /** Determines if the item can be sold in split quantities (fractional units). When enabled, stock can be managed in decimal quantities (e.g., 2.5 pieces) instead of only whole numbers. */
  isStockDivisible?: InputMaybe<Scalars['Boolean']['input']>;
  /** List of platform-specific negative stock settings. Activates the ability to sell a higher quantity of the item for specific platforms (e.g., eBay, Amazon). AllowNegativeStock must be activated as well for these settings to take effect. */
  itemPlatformNegativeStocks?: InputMaybe<Array<InputMaybe<UpdateNegativeStockPlatformInput>>>;
  /** List of sales channel-specific negative stock settings. Activates the ability to sell a higher quantity of the item for specific sales channels or shops. AllowNegativeStock must be activated as well for these settings to take effect. */
  itemSalesChannelNegativeStocks?: InputMaybe<Array<InputMaybe<UpdateNegativeStockSalesChannelInput>>>;
  /** Determines the type of serial number processing. Defines whether serial numbers are inactive, active, or tracked for this item. */
  serialNumberType?: InputMaybe<SerialNumberType>;
};

export type UpdateItemSupplierInput = {
  /** Delivery time for this item at the supplier (in days). */
  deliveryTimeInDays?: InputMaybe<Scalars['Int']['input']>;
  /** Whether to include the supplier's stock in own inventory. */
  includeSupplierStock?: InputMaybe<Scalars['Boolean']['input']>;
  /** Indicates if this item uses dropshipping from the supplier. */
  isDropshippingActive?: InputMaybe<Scalars['Boolean']['input']>;
  /** Minimum purchase quantity of the item at the supplier. */
  minimumPurchaseQuantity?: InputMaybe<Scalars['Int']['input']>;
  /** Net purchase price of the item at the supplier. */
  netPurchasePrice?: InputMaybe<Scalars['Decimal']['input']>;
  /** Additional notes (max 512 characters). */
  notes?: InputMaybe<Scalars['String']['input']>;
  /** Description of the packaging unit. */
  packageUnitDescription?: InputMaybe<Scalars['String']['input']>;
  /** Quantity per packaging unit. */
  packageUnitQuantity?: InputMaybe<Scalars['Decimal']['input']>;
  /** Purchase interval for this item at the supplier. */
  purchaseInterval?: InputMaybe<Scalars['Decimal']['input']>;
  /** Scale prices defined by the supplier for this item. */
  scalePrices?: InputMaybe<Array<InputMaybe<UpdateSupplierPriceInput>>>;
  /** Stock level of the item at the supplier. */
  stockLevel?: InputMaybe<Scalars['Decimal']['input']>;
  /** Id of the supplier */
  supplierId: Scalars['ID']['input'];
  /** Name of the item at the supplier (max 255 characters). */
  supplierItemName?: InputMaybe<Scalars['String']['input']>;
  /** Item number at the supplier (max 255 characters). */
  supplierItemNumber?: InputMaybe<Scalars['String']['input']>;
  /** Whether to use the supplier's delivery time directly. */
  useSupplierDeliveryTime?: InputMaybe<Scalars['Boolean']['input']>;
  /** VAT rate of the item at the supplier. */
  vatRate?: InputMaybe<Scalars['Decimal']['input']>;
};

export type UpdateItemSuppliersInput = {
  /** Sets the default supplier for dropshipping for the item. */
  defaultDropshippingSupplier?: InputMaybe<Scalars['ID']['input']>;
  /** Sets the default supplier for the item. */
  defaultSupplier?: InputMaybe<Scalars['ID']['input']>;
  /** Assigned suppliers for the item */
  suppliers?: InputMaybe<Array<InputMaybe<UpdateItemSupplierInput>>>;
};

/** Defines the item unit pricing settings for creation and modification. This structure includes all relevant information about the sales unit, packaging unit, inner quantity and base price details for an item. */
export type UpdateItemUnitPricingInput = {
  /** The reference amount used when calculating the base price (e.g. 1 for per liter, 100 for per 100 grams). */
  basePriceReferenceAmount?: InputMaybe<Scalars['Decimal']['input']>;
  /** The measurement unit to which the base price refers (e.g. per liter or per 100 grams). */
  basePriceReferenceUnitId?: InputMaybe<Scalars['ID']['input']>;
  /** The amount of content for one piece of the sales unit, relative to the inner quantity unit. */
  innerQuantity?: InputMaybe<Scalars['Decimal']['input']>;
  /** The measurement unit for the inner quantity (e.g. kg or liter). */
  innerQuantityUnitId?: InputMaybe<Scalars['ID']['input']>;
  /** Indicates whether the base price should be automatically calculated and displayed. */
  isBasePriceDeclared?: InputMaybe<Scalars['Boolean']['input']>;
  /** Id of the packaging unit of the item. */
  packagingUnitId?: InputMaybe<Scalars['ID']['input']>;
  /** Id of the sales unit in which the item is sold (e.g. piece or box). */
  salesUnitId?: InputMaybe<Scalars['ID']['input']>;
};

export type UpdateItemVariationsInput = {
  /** Contains all Variations */
  variations?: InputMaybe<Array<InputMaybe<UpdateVariationInput>>>;
};

/** Defines negative stock settings for a specific platform. This structure enables individual configuration of negative stock handling per platform (e.g., eBay, Amazon), allowing overselling for specific marketplaces when the global AllowNegativeStock is enabled. */
export type UpdateNegativeStockPlatformInput = {
  /** Determines if negative stock is allowed for this platform. When true, orders can be accepted even when the item is out of stock on this specific marketplace. */
  isNegativeStockAllowed: Scalars['Boolean']['input'];
  /** Key of the platform that identifies the specific marketplace or platform (e.g., eBay, Amazon) for which this negative stock setting applies. */
  platformId: Scalars['ID']['input'];
};

/** Defines negative stock settings for a specific sales channel. This structure enables individual configuration of negative stock handling per sales channel, allowing overselling for specific online shops when the global AllowNegativeStock is enabled. */
export type UpdateNegativeStockSalesChannelInput = {
  /** Determines if negative stock is allowed for this sales channel. When true, orders can be accepted even when the item is out of stock in this specific channel. */
  isNegativeStockAllowed: Scalars['Boolean']['input'];
  /** Key of the sales channel that identifies the specific shop or sales channel for which this negative stock setting applies. */
  salesChannelId: Scalars['ID']['input'];
};

/** Defines a platform-specific description of an item. This enables different descriptions for various output platforms like print or other non-sales platforms. */
export type UpdatePlatformDescriptionInput = {
  /** Contains the platform-specific description data with all relevant texts and SEO information. */
  descriptionData: UpdateDescriptionDataInput;
  /** ISO2 language code that determines the language for this item description (e.g., "DE" for German, "EN" for English). */
  languageIso: Scalars['String']['input'];
  /** Unique key of the platform for which this description is intended (e.g., print, labels). */
  platformId: Scalars['ID']['input'];
};

export type UpdatePlatformImagesInput = {
  /** List of images assigned to the platform. */
  images?: InputMaybe<Array<InputMaybe<UpdateItemImageInput>>>;
  /** Unique ID to identify a platform. */
  platformId: Scalars['ID']['input'];
};

/** Defines a product group */
export type UpdateProductGroupInput = {
  /** The id of the product group */
  id: Scalars['ID']['input'];
  /** The new name of the product group */
  name: Scalars['String']['input'];
};

/** Update the properties of product groups. - Request */
export type UpdateProductGroupsCommandRequestInput = {
  /** Product groups to update. */
  productGroups: Array<UpdateProductGroupInput>;
};

/** Updates a production order. - Request */
export type UpdateProductionOrderCommandRequestInput = {
  /** The ID of the bill of materials for the production item used in the production order. */
  billOfMaterialId?: InputMaybe<Scalars['ID']['input']>;
  /** The delivery timestamp of the production order. */
  deliveryTimestamp?: InputMaybe<Scalars['DateTime']['input']>;
  /** The number of lots for the production order. */
  lotCount?: InputMaybe<Scalars['Int']['input']>;
  /** The size of each lot for the production order. */
  lotSize?: InputMaybe<Scalars['Decimal']['input']>;
  /** The notice of the production order. */
  notice?: InputMaybe<Scalars['String']['input']>;
  /** The ID of the item to be produced by the production order. */
  productionItemId?: InputMaybe<Scalars['ID']['input']>;
  /** The ID of the production order to be updated. */
  productionOrderId: Scalars['ID']['input'];
  /** The project number of the production order. */
  projectNumber?: InputMaybe<Scalars['String']['input']>;
  /** The reference number of the production order. */
  referenceNumber?: InputMaybe<Scalars['String']['input']>;
  /** The target completion timestamp of the production order. */
  targetCompletionTimestamp?: InputMaybe<Scalars['DateTime']['input']>;
  /** The target start timestamp of the production order. */
  targetStartTimestamp?: InputMaybe<Scalars['DateTime']['input']>;
};

/** Updates a production order. - Response */
export type UpdateProductionOrderCommandResponse = {
  /** The ID of the modified production order. */
  productionOrderId: Scalars['ID']['output'];
};

/** Defines a sales channel-specific description of an item. This enables individual customization of item descriptions for specific sales channels or shops. */
export type UpdateSalesChannelDescriptionInput = {
  /** Contains the sales channel-specific description data with all relevant texts and SEO information. */
  descriptionData: UpdateDescriptionDataInput;
  /** ISO2 language code that determines the language for this sales channel-specific description. */
  languageIso: Scalars['String']['input'];
  /** Unique key of the sales channel or shop for which this description is intended. */
  salesChannelId: Scalars['ID']['input'];
};

export type UpdateSalesChannelSurchargeInput = {
  /** Id of the saleschannel */
  salesChannelId: Scalars['ID']['input'];
  /** Contains the surcharges for that saleschannel and customergroup */
  surcharges: Array<UpdateCustomerGroupSurchargeInput>;
};

/** Modifies an existing sales order. - Request */
export type UpdateSalesOrderCommandRequestInput = {
  /** SalesOrderBillingAddress */
  billingAddress?: InputMaybe<UpdateUpdateSalesOrderAddressInput>;
  /** The SalesOrder CartonItemId */
  cartonItemId?: InputMaybe<Scalars['ID']['input']>;
  /** Unique ID of the company. */
  companyId?: InputMaybe<Scalars['ID']['input']>;
  /** The ID of the customer associated with the sales order. */
  customerId?: InputMaybe<Scalars['ID']['input']>;
  /** The SalesOrder CustomerSalesOrderNumber */
  customerSalesOrderNumber?: InputMaybe<Scalars['String']['input']>;
  /** DepartureCountry */
  departureCountry?: InputMaybe<UpdateUpdateSalesOrderDepartureCountryInput>;
  /** Indicates whether automatic workflows should be disabled for this sales order. */
  disableAutomaticWorkflows?: InputMaybe<Scalars['Boolean']['input']>;
  /** ExternalDetails */
  externalDetails?: InputMaybe<UpdateUpdateSalesOrderExternalDetailsInput>;
  /** The SalesOrder ItemDescriptionType */
  itemDescriptionType?: InputMaybe<ItemDescriptionType>;
  /** The SalesOrder LanguageISO */
  languageIso?: InputMaybe<Scalars['String']['input']>;
  /** The line items included in the sales order. */
  lineItems?: InputMaybe<Array<InputMaybe<UpdateUpdateSalesOrderLineItemInput>>>;
  /** The SalesOrder OnHoldReasonId */
  onHoldReasonId?: InputMaybe<Scalars['ID']['input']>;
  /** PaymentDetails */
  paymentDetails?: InputMaybe<UpdateUpdateSalesOrderPaymentDetailsInput>;
  /** SalesOrderPaymentInfo */
  paymentInfo?: InputMaybe<UpdateUpdateSalesOrderPaymentInfoInput>;
  /** The ID of the payment method for the sales order. */
  paymentMethodId?: InputMaybe<Scalars['ID']['input']>;
  /** The SalesOrder ProcessColourId */
  processColourId?: InputMaybe<Scalars['ID']['input']>;
  /** The SalesOrder ProcessStatusId */
  processStatusId?: InputMaybe<Scalars['ID']['input']>;
  /** The SalesOrder ReadOnlyType */
  readOnlyType?: InputMaybe<ReadOnlyType>;
  /** The SalesOrder Date */
  salesOrderDate?: InputMaybe<Scalars['DateTime']['input']>;
  /** Unique ID of the sales order to be modified. */
  salesOrderId: Scalars['ID']['input'];
  /** SalesOrderShipmentAddress */
  shipmentAddress?: InputMaybe<UpdateUpdateSalesOrderAddressInput>;
  /** ShippingDetails */
  shippingDetails?: InputMaybe<UpdateUpdateSalesOrderShippingDetailsInput>;
  /** The ID of the shipping method for the sales order. */
  shippingMethodId?: InputMaybe<Scalars['ID']['input']>;
  /** TaxDetails */
  taxDetails?: InputMaybe<UpdateUpdateSalesOrderTaxDetailsInput>;
  /** SalesOrderText */
  text?: InputMaybe<UpdateUpdateSalesOrderTextInput>;
  /** Indicates whether the billing address should be used as the shipment address. */
  useBillingAddressAsShipmentAddress?: InputMaybe<Scalars['Boolean']['input']>;
  /** The SalesOrder VATId */
  vatId?: InputMaybe<Scalars['String']['input']>;
};

/** Modifies an existing sales order. - Response */
export type UpdateSalesOrderCommandResponse = {
  /** Unique ID of the modified sales order. */
  salesOrderId: Scalars['ID']['output'];
};

export type UpdateSaleschannelImagesInput = {
  /** List of images assigned to the saleschannel. */
  images?: InputMaybe<Array<InputMaybe<UpdateItemImageInput>>>;
  /** Unique ID to identify a saleschannel. */
  saleschannelId: Scalars['ID']['input'];
};

/** Updates mutable metadata of an existing shipping box. TypeId is immutable (Rule SB-3). - Request */
export type UpdateShippingBoxMetadataCommandRequestInput = {
  /** Replacement attribute list (omit to keep existing). */
  attributes: Array<Scalars['String']['input']>;
  /** New display name (omit to keep existing). */
  displayId: Scalars['String']['input'];
  /** The shipping box to update. */
  shippingBoxId: Scalars['ID']['input'];
};

export type UpdateSupplierPriceInput = {
  /** Quantity from which the price applies. This value is not editable. To change it, a new scale must be created. */
  fromQuantity: Scalars['Decimal']['input'];
  /** Net price for this scale. */
  netPrice?: InputMaybe<Scalars['Decimal']['input']>;
  /** The percentage discount applied in this scale. */
  percentageDiscount?: InputMaybe<Scalars['Decimal']['input']>;
  /** Indicates whether the scale uses a percentage discount of the NetPurchasePrice. */
  usePercentageDiscount: Scalars['Boolean']['input'];
};

/** Updates an existing tax class - Request */
export type UpdateTaxClassCommandRequestInput = {
  /** The ID of the tax class to update */
  id: Scalars['ID']['input'];
  /** Whether this tax class is the standard tax class. Setting this to true will set all other tax classes to non-standard. */
  isStandard?: InputMaybe<Scalars['Boolean']['input']>;
  /** The name of the tax class */
  name?: InputMaybe<Scalars['String']['input']>;
  /** The type of the tax class */
  taxType?: InputMaybe<TaxType>;
};

/** Updates an existing tax code - Request */
export type UpdateTaxCodeCommandRequestInput = {
  /** The cash discount account of the tax code */
  cashDiscountAccount?: InputMaybe<Scalars['String']['input']>;
  /** The general ledger account of the tax code */
  generalLedgerAccount?: InputMaybe<Scalars['String']['input']>;
  /** The ID of the tax code to update */
  id: Scalars['ID']['input'];
  /** Whether this tax code is automatic */
  isAutomatic?: InputMaybe<Scalars['Boolean']['input']>;
  /** The name of the tax code */
  name?: InputMaybe<Scalars['String']['input']>;
  /** The number of the tax code. Can only be changed when the tax code is not referenced. */
  number?: InputMaybe<Scalars['Int']['input']>;
};

export type UpdateUpdateCustomerAddressInput = {
  /** Additional address information. */
  additionalAddressLine?: InputMaybe<Scalars['String']['input']>;
  /** The customers company extension */
  additionalCompanyLine?: InputMaybe<Scalars['String']['input']>;
  /** Type of the address (shipment, billing, etc.). */
  addressType?: InputMaybe<CustomerAddressType>;
  /** City name of the customer. */
  city?: InputMaybe<Scalars['String']['input']>;
  /** The customers company name */
  companyName?: InputMaybe<Scalars['String']['input']>;
  /** ISO code of the country (2 letter code, e.g. DE, AT, CH). */
  countryIso?: InputMaybe<Scalars['String']['input']>;
  /** Unique identifier for the address. */
  customerAddressId?: InputMaybe<Scalars['ID']['input']>;
  /** The customers email address. */
  emailAddress?: InputMaybe<Scalars['String']['input']>;
  /** The customers fax number. */
  faxNumber?: InputMaybe<Scalars['String']['input']>;
  /** The customers first name */
  firstName?: InputMaybe<Scalars['String']['input']>;
  /** Indicates whether this is the default address. */
  isDefaultAddress?: InputMaybe<Scalars['Boolean']['input']>;
  /** The customers last name */
  lastName?: InputMaybe<Scalars['String']['input']>;
  /** The customers mobile phone number. */
  mobilePhoneNumber?: InputMaybe<Scalars['String']['input']>;
  /** The customers phone number. */
  phoneNumber?: InputMaybe<Scalars['String']['input']>;
  /** Postal code of the customer. */
  postalCode?: InputMaybe<Scalars['String']['input']>;
  /** The customers salutation (e.g. Mr., Mrs., etc.) */
  salutation?: InputMaybe<Scalars['String']['input']>;
  /** Name of the state. */
  state?: InputMaybe<Scalars['String']['input']>;
  /** Name of the street (including number). */
  street?: InputMaybe<Scalars['String']['input']>;
  /** The customers title (e.g. Dr., Prof., etc.) */
  title?: InputMaybe<Scalars['String']['input']>;
  /** The customers VAT ID. */
  vatId?: InputMaybe<Scalars['String']['input']>;
};

export type UpdateUpdateCustomerPaymentSettingsInput = {
  /** The customers credit limit. */
  creditLimit?: InputMaybe<Scalars['Int']['input']>;
  /** The customers discount percentage. */
  discount?: InputMaybe<Scalars['Decimal']['input']>;
  /** Whether the customer is blocked for dunning notices. */
  isDunningBlocked?: InputMaybe<Scalars['Boolean']['input']>;
  /** Payment target (in days). */
  paymentDueDateInDays?: InputMaybe<Scalars['Int']['input']>;
};

/** address details for the sales order. */
export type UpdateUpdateSalesOrderAddressInput = {
  /** The SalesOrderAddress AdditionalAddressLine */
  additionalAddressLine?: InputMaybe<Scalars['String']['input']>;
  /** The SalesOrderAddress AdditionalCompanyLine */
  additionalCompanyLine?: InputMaybe<Scalars['String']['input']>;
  /** The SalesOrderAddress City */
  city?: InputMaybe<Scalars['String']['input']>;
  /** The SalesOrderAddress Company */
  company?: InputMaybe<Scalars['String']['input']>;
  /** The SalesOrderAddress CountryISO */
  countryIso?: InputMaybe<Scalars['String']['input']>;
  /** The SalesOrderAddress EmailAddress */
  emailAddress?: InputMaybe<Scalars['String']['input']>;
  /** The SalesOrderAddress Fax */
  fax?: InputMaybe<Scalars['String']['input']>;
  /** The SalesOrderAddress FirstName */
  firstName?: InputMaybe<Scalars['String']['input']>;
  /** The SalesOrderAddress LastName */
  lastName?: InputMaybe<Scalars['String']['input']>;
  /** The SalesOrderAddress MobilePhoneNumber */
  mobilePhoneNumber?: InputMaybe<Scalars['String']['input']>;
  /** The SalesOrderAddress PhoneNumber */
  phoneNumber?: InputMaybe<Scalars['String']['input']>;
  /** The SalesOrderAddress PostId */
  postId?: InputMaybe<Scalars['String']['input']>;
  /** The SalesOrderAddress PostalCode */
  postalCode?: InputMaybe<Scalars['String']['input']>;
  /** The SalesOrderAddress Salutation */
  salutation?: InputMaybe<Scalars['String']['input']>;
  /** The SalesOrderAddress State */
  state?: InputMaybe<Scalars['String']['input']>;
  /** The SalesOrderAddress Street */
  street?: InputMaybe<Scalars['String']['input']>;
  /** The SalesOrderAddress Title */
  title?: InputMaybe<Scalars['String']['input']>;
  /** The SalesOrderAddress VAT ID */
  vatId?: InputMaybe<Scalars['String']['input']>;
};

/** Departure country information for the sales order to be modified. */
export type UpdateUpdateSalesOrderDepartureCountryInput = {
  /** The ISO code of the departure country. */
  countryIso?: InputMaybe<Scalars['String']['input']>;
  /** The sales order departure country currency factor */
  currencyFactor?: InputMaybe<Scalars['Decimal']['input']>;
  /** The sales order departure country currency iso */
  currencyIso?: InputMaybe<Scalars['String']['input']>;
  /** The SalesOrder StateCode */
  stateCode?: InputMaybe<Scalars['String']['input']>;
};

/** External details for the sales order to be modified. */
export type UpdateUpdateSalesOrderExternalDetailsInput = {
  /** The SalesOrder ExternalCreatedDate */
  externalCreatedDate?: InputMaybe<Scalars['DateTime']['input']>;
  /** The SalesOrder ExternalInvoiceType */
  externalInvoiceType?: InputMaybe<ExternalSalesInvoiceType>;
  /** The SalesOrder ExternalSalesOrderNumber */
  externalSalesOrderNumber?: InputMaybe<Scalars['String']['input']>;
};

/** Line item details for the sales order line item to be modified. */
export type UpdateUpdateSalesOrderLineItemInput = {
  /** The SalesOrderLineItem BillOfMaterialsType */
  billOfMaterialsType?: InputMaybe<BillOfMaterialsType>;
  /** The SalesOrderLineItem ConfigurationItemType */
  configurationItemType?: InputMaybe<ConfigurationItemType>;
  /** The discount of the line item. */
  discountPercent?: InputMaybe<Scalars['Decimal']['input']>;
  /** The SalesOrderLineItem FNSKU */
  fnSku?: InputMaybe<Scalars['String']['input']>;
  /** Unique ID to identify an item. */
  itemId?: InputMaybe<Scalars['ID']['input']>;
  /** Name of the position. */
  name?: InputMaybe<Scalars['String']['input']>;
  /** The SalesOrderLineItem Note */
  note?: InputMaybe<Scalars['String']['input']>;
  /** The SalesOrderLineItem ParentSalesOrderLineItemId */
  parentSalesOrderLineItemId?: InputMaybe<Scalars['ID']['input']>;
  /** The purchase price of the item. */
  purchasePriceNet?: InputMaybe<Scalars['Decimal']['input']>;
  /** The quantity of the line item. */
  quantity?: InputMaybe<Scalars['Decimal']['input']>;
  /** Unique ID of the sales order line item to be modified. */
  salesOrderLineItemId?: InputMaybe<Scalars['ID']['input']>;
  /** DEPRECATED: do not use; use SalesPriceNet instead. */
  salesPriceGross?: InputMaybe<Scalars['Decimal']['input']>;
  /** The net sales price of the item. */
  salesPriceNet?: InputMaybe<Scalars['Decimal']['input']>;
  /** The sales unit of the line item. */
  salesUnit?: InputMaybe<Scalars['String']['input']>;
  /** SKU of the sales order line item. */
  sku?: InputMaybe<Scalars['String']['input']>;
  /** The SalesOrderLineItem TaxClassId */
  taxClassId?: InputMaybe<Scalars['ID']['input']>;
  /** The SalesOrderLineItem TaxCodeId */
  taxCodeId?: InputMaybe<Scalars['ID']['input']>;
  /** The tax rate of the line item. */
  taxRate?: InputMaybe<Scalars['Decimal']['input']>;
  /** The SalesOrderLineItem LineItemType */
  type?: InputMaybe<LineItemType>;
  /** List of SalesOrderLineItemVariant */
  variants?: InputMaybe<Array<InputMaybe<UpdateUpdateSalesOrderLineItemVariantInput>>>;
};

/** Sales order line item variant details for the sales order to be modified. */
export type UpdateUpdateSalesOrderLineItemVariantInput = {
  /** The SalesOrderLineItemVariant ExtraWeight */
  extraWeight?: InputMaybe<Scalars['Decimal']['input']>;
  /** The SalesOrderLineItemVariant ItemVariantId */
  itemVariantId: Scalars['ID']['input'];
  /** The SalesOrderLineItemVariant ItemVariantValueId */
  itemVariantValueId?: InputMaybe<Scalars['ID']['input']>;
  /** The SalesOrderLineItemVariant Name */
  name: Scalars['String']['input'];
  /** The SalesOrderLineItemVariant SurchargeNet */
  surchargeNet?: InputMaybe<Scalars['Decimal']['input']>;
  /** The SalesOrderLineItemVariant Value */
  value?: InputMaybe<Scalars['String']['input']>;
};

/** Payment details for the sales order to be modified. */
export type UpdateUpdateSalesOrderPaymentDetailsInput = {
  /** The SalesOrder CashDiscount */
  cashDiscount?: InputMaybe<Scalars['Decimal']['input']>;
  /** The SalesOrder CashDiscountDays */
  cashDiscountDays?: InputMaybe<Scalars['Int']['input']>;
  /** The sales order currency factor */
  currencyFactor?: InputMaybe<Scalars['Decimal']['input']>;
  /** The sales order currency iso */
  currencyIso?: InputMaybe<Scalars['String']['input']>;
  /** The SalesOrder PaymentDueDateInDays */
  paymentDueDateInDays?: InputMaybe<Scalars['Int']['input']>;
};

/** Payment info for the sales order to be modified. */
export type UpdateUpdateSalesOrderPaymentInfoInput = {
  /** The SalesOrderPaymentInfo AccountHolder */
  accountHolder?: InputMaybe<Scalars['String']['input']>;
  /** The SalesOrderPaymentInfo BankName */
  bankName?: InputMaybe<Scalars['String']['input']>;
  /** The SalesOrderPaymentInfo BIC */
  bic?: InputMaybe<Scalars['String']['input']>;
  /** The SalesOrderPaymentInfo CreditorId */
  creditorId?: InputMaybe<Scalars['String']['input']>;
  /** The SalesOrderPaymentInfo DueDate */
  dueDate?: InputMaybe<Scalars['DateTime']['input']>;
  /** The SalesOrderPaymentInfo EndToEndId */
  endToEndId?: InputMaybe<Scalars['String']['input']>;
  /** The SalesOrderPaymentInfo IBAN */
  iban?: InputMaybe<Scalars['String']['input']>;
  /** The SalesOrderPaymentInfo MandateReference */
  mandateReference?: InputMaybe<Scalars['String']['input']>;
  /** The SalesOrderPaymentInfo PaymentInfo */
  paymentInfo?: InputMaybe<Scalars['String']['input']>;
  /** The SalesOrderPaymentInfo PaymentInfoType */
  paymentInfoType?: InputMaybe<Scalars['Byte']['input']>;
  /** The SalesOrderPaymentInfo PaymentReference */
  paymentReference?: InputMaybe<Scalars['String']['input']>;
  /** The SalesOrderPaymentInfo ReferenceEmail */
  referenceEmail?: InputMaybe<Scalars['String']['input']>;
};

/** Shipping details for the sales order to be modified. */
export type UpdateUpdateSalesOrderShippingDetailsInput = {
  /** The SalesOrder DeliveryFromDate */
  deliveryFromDate?: InputMaybe<Scalars['DateTime']['input']>;
  /** The SalesOrder EstimatedDeliveryDate */
  estimatedDeliveryDate?: InputMaybe<Scalars['DateTime']['input']>;
  /** The SalesOrder ExtraWeight */
  extraWeight?: InputMaybe<Scalars['Decimal']['input']>;
  /** The SalesOrder MaxDeliveryDays */
  maxDeliveryDays?: InputMaybe<Scalars['Int']['input']>;
  /** The SalesOrder ShippingDate */
  shippingDate?: InputMaybe<Scalars['DateTime']['input']>;
  /** The SalesOrder ShippingPriority */
  shippingPriority?: InputMaybe<Scalars['Int']['input']>;
};

/** Tax details for the sales order to be modified. */
export type UpdateUpdateSalesOrderTaxDetailsInput = {
  /** The SalesOrder SpecialTaxTreatment */
  specialTaxTreatment?: InputMaybe<SpecialTaxTreatment>;
  /** The SalesOrder TaxReference. This setting controls which data is used during tax calculation. */
  taxReference?: InputMaybe<TaxReference>;
  /** The SalesOrder TaxSetting */
  taxSetting?: InputMaybe<TaxSetting>;
};

/** Text details for the sales order to be modified. */
export type UpdateUpdateSalesOrderTextInput = {
  /** The SalesOrderText Comment */
  comment?: InputMaybe<Scalars['String']['input']>;
  /** The SalesOrderText CustomerComment */
  customerComment?: InputMaybe<Scalars['String']['input']>;
  /** The SalesOrderText PrintText */
  printText?: InputMaybe<Scalars['String']['input']>;
  /** The SalesOrderText ProcessStatus */
  processStatus?: InputMaybe<Scalars['String']['input']>;
};

export type UpdateVariationInput = {
  /** Descriptions of this Variation in multiple Languages */
  descriptions?: InputMaybe<Array<InputMaybe<UpdateDescriptionInput>>>;
  /** Position of this Variation in the List */
  position?: InputMaybe<Scalars['Int']['input']>;
  /** Values for this Variation */
  values?: InputMaybe<Array<InputMaybe<UpdateVariationValueInput>>>;
  /** Id of the Variation */
  variationId: Scalars['ID']['input'];
  /** Type of the Variation */
  variationType?: InputMaybe<VariationType>;
};

export type UpdateVariationValueInput = {
  /** Descriptions of this VariationValue in multiple Languages */
  descriptions?: InputMaybe<Array<InputMaybe<UpdateDescriptionInput>>>;
  /** GTIN for this variationvalue */
  gtin?: InputMaybe<Scalars['String']['input']>;
  /** Image for this variation value. This image will be used as the main image for the variation combination if this variation value is part of it and the variation combination doesn't have its own image. */
  image?: InputMaybe<Scalars['ID']['input']>;
  /** Itemnumber for this variationvalue */
  itemNumber?: InputMaybe<Scalars['String']['input']>;
  /** Position of this VariationValue in the List */
  position?: InputMaybe<Scalars['Int']['input']>;
  /** Surcharges of this VariationValue */
  surcharges?: InputMaybe<UpdateVariationValueSurchargesInput>;
  /** Id of the VariationValue */
  variationValueId: Scalars['ID']['input'];
  /** Offset for the weight of this variationvalue */
  weightOffset?: InputMaybe<Scalars['Decimal']['input']>;
};

export type UpdateVariationValueSurchargesInput = {
  /** Default Surcharges for specific customergroups in general, independent of saleschannel */
  customerGroupSurcharges?: InputMaybe<Array<InputMaybe<UpdateCustomerGroupSurchargeInput>>>;
  /** Default Surcharge if there is none specified for a specific saleschannel + customergroup */
  defaultSurchargeNet?: InputMaybe<Scalars['Decimal']['input']>;
  /** Surcharge for specific saleschannels + customergroups */
  salesChannelSurcharges?: InputMaybe<Array<InputMaybe<UpdateSalesChannelSurchargeInput>>>;
};

/** Updates mutable metadata (code, description, type) of an existing warehouse zone. - Request */
export type UpdateWarehouseZoneMetadataCommandRequestInput = {
  /** New zone short code (omit to keep existing). */
  code: Scalars['String']['input'];
  /** New zone description (omit to keep existing). */
  description: Scalars['String']['input'];
  /** The zone to update. */
  zoneId: Scalars['ID']['input'];
  /** New zone type (omit to keep existing). */
  zoneType: Scalars['Int']['input'];
};

export type Variation = {
  /** Descriptions of this Variation in multiple Languages */
  descriptions: Array<Description>;
  /** Position of this Variation in the List */
  position: Scalars['Int']['output'];
  /** Values for this Variation */
  values: Array<VariationValue>;
  /** Id of the Variation */
  variationId: Scalars['ID']['output'];
  /** Type of the Variation */
  variationType: VariationType;
};

export type VariationType =
  /** Cannot have predefined values. Optional free text input by the user. Variation children are allowed to use this type. */
  | 'FREE_TEXT'
  /** Cannot have predefined values. Required free text input by the user. Variation children are allowed to use this type. */
  | 'MANDATORY_FREE_TEXT'
  /** Same functionality as Dropdown, but presented as classic radio buttons. Variation children are not allowed to use this type. */
  | 'RADIOBUTTON'
  /** A simple dropdown. One value can be selected. In variation combinations, incompatible options are greyed out. Variation children are not allowed to use this type. */
  | 'SELECTBOX'
  /** Same functionality as Dropdown or Radio button. Displays as buttons with descriptions or images (similar to Amazon). Variation children are not allowed to use this type. */
  | 'SWATCHES'
  /** Same functionality as Dropdown, Radio button, or Swatches. Display is text-only (like on Amazon). Variation children are not allowed to use this type. */
  | 'TEXTBOX'
  /** Undefined VariationType. This should never be used. */
  | 'UNKNOWN';

export type VariationValue = {
  /** Descriptions of this VariationValue in multiple Languages */
  descriptions: Array<Description>;
  /** GTIN for this variationvalue */
  gtin?: Maybe<Scalars['String']['output']>;
  /** Image for this variation value. This image will be used as the main image for the variation combination if this variation value is part of it and the variation combination doesn't have its own image. */
  image?: Maybe<Scalars['ID']['output']>;
  /** Itemnumber for this variationvalue */
  itemNumber?: Maybe<Scalars['String']['output']>;
  /** Position of this VariationValue in the List */
  position: Scalars['Int']['output'];
  /** Surcharges of this VariationValue */
  surcharges: VariationValueSurcharges;
  /** Id of the VariationValue */
  variationValueId: Scalars['ID']['output'];
  /** Offset for the weight of this variationvalue */
  weightOffset: Scalars['Decimal']['output'];
};

export type VariationValueSurcharges = {
  /** Default Surcharges for specific customergroups in general, independent of saleschannel */
  customerGroupSurcharges: Array<CustomerGroupSurcharge>;
  /** Default Surcharge if there is none specified for a specific saleschannel + customergroup */
  defaultSurchargeNet: Scalars['Decimal']['output'];
  /** Surcharge for specific saleschannels + customergroups */
  salesChannelSurcharges: Array<SalesChannelSurcharge>;
};

/** Determines the source for VAT ID resolution in a tax zone. */
export type VatIdSource =
  /** VAT ID is resolved from the company headquarters location. */
  | 'FROM_COMPANY_LOCATION'
  /** VAT ID is resolved from the departure country. */
  | 'FROM_DEPARTURE_COUNTRY'
  /** VAT ID is resolved from tax determination logic. */
  | 'FROM_DETERMINATION';

export type VerkaufAuftragKeySortInput = {
  kAuftrag?: InputMaybe<SortEnumType>;
};

export type VerkaufAuftragPositionKeySortInput = {
  kAuftragPosition?: InputMaybe<SortEnumType>;
};

export type VersandartKeySortInput = {
  kVersandart?: InputMaybe<SortEnumType>;
};

export type VersandklasseKeySortInput = {
  kVersandklasse?: InputMaybe<SortEnumType>;
};

export type VorlagenSetKeySortInput = {
  kVorlagenset?: InputMaybe<SortEnumType>;
};

export type WaehrungKeySortInput = {
  kWaehrung?: InputMaybe<SortEnumType>;
};

/** Represents a warehouse address */
export type WarehouseAddress = {
  /** Address supplement */
  addressSupplement: Scalars['String']['output'];
  /** City */
  city: Scalars['String']['output'];
  /** Country */
  country: Scalars['String']['output'];
  /** Description */
  description: Scalars['String']['output'];
  /** Warehouse ID */
  id: Scalars['ID']['output'];
  /** Mail */
  mail: Scalars['String']['output'];
  /** Warehouse name */
  name: Scalars['String']['output'];
  /** Phone */
  phone: Scalars['String']['output'];
  /** Shortcut */
  shortcut: Scalars['String']['output'];
  /** Street */
  street: Scalars['String']['output'];
  /** Zip code */
  zipCode: Scalars['String']['output'];
};

/** Single Row of the warehouse query */
export type WarehouseListItem = {
  /** Describes if the warehouse is active */
  active: Scalars['Boolean']['output'];
  /** Id of the warehouse. */
  id: Scalars['ID']['output'];
  /** Default warehouse name */
  name: Scalars['String']['output'];
};

/** Single Row of the warehouse query */
export type WarehouseListItemFilterInput = {
  /** Describes if the warehouse is active */
  active?: InputMaybe<ComparableBooleanOperationFilterInput>;
  and?: InputMaybe<Array<WarehouseListItemFilterInput>>;
  /** Id of the warehouse. */
  id?: InputMaybe<ComparableWarenlagerKeyOperationFilterInput>;
  /** Default warehouse name */
  name?: InputMaybe<StringOperationFilterInput>;
  or?: InputMaybe<Array<WarehouseListItemFilterInput>>;
};

/** Single Row of the warehouse query */
export type WarehouseListItemSortInput = {
  /** Describes if the warehouse is active */
  active?: InputMaybe<SortEnumType>;
  /** Id of the warehouse. */
  id?: InputMaybe<WarenlagerKeySortInput>;
  /** Default warehouse name */
  name?: InputMaybe<SortEnumType>;
};

/** Single row of the warehouse zones overview list. */
export type WarehouseZoneListItem = {
  /** Zone short code. */
  code: Scalars['String']['output'];
  /** Zone description (may be empty). */
  description?: Maybe<Scalars['String']['output']>;
  /** Warehouse that owns this zone. */
  warehouseId: Scalars['ID']['output'];
  /** Unique zone identifier. */
  zoneId: Scalars['ID']['output'];
  /** Zone type enum value (0=Standard, 1=Picking, 2=Replenishment, 3=Reserve). */
  zoneType: Scalars['Int']['output'];
};

/** Single row of the warehouse zones overview list. */
export type WarehouseZoneListItemFilterInput = {
  and?: InputMaybe<Array<WarehouseZoneListItemFilterInput>>;
  /** Zone short code. */
  code?: InputMaybe<StringOperationFilterInput>;
  or?: InputMaybe<Array<WarehouseZoneListItemFilterInput>>;
  /** Warehouse that owns this zone. */
  warehouseId?: InputMaybe<ComparableWarenlagerKeyOperationFilterInput>;
  /** Unique zone identifier. */
  zoneId?: InputMaybe<ComparableWarenLagerBereichKeyOperationFilterInput>;
  /** Zone type enum value (0=Standard, 1=Picking, 2=Replenishment, 3=Reserve). */
  zoneType?: InputMaybe<ComparableInt32OperationFilterInput>;
};

/** Single row of the warehouse zones overview list. */
export type WarehouseZoneListItemSortInput = {
  /** Zone short code. */
  code?: InputMaybe<SortEnumType>;
  /** Unique zone identifier. */
  zoneId?: InputMaybe<WarenLagerBereichKeySortInput>;
  /** Zone type enum value (0=Standard, 1=Picking, 2=Replenishment, 3=Reserve). */
  zoneType?: InputMaybe<SortEnumType>;
};

export type WarenLagerBereichKeySortInput = {
  kLagerBereich?: InputMaybe<SortEnumType>;
};

export type WarenLagerEingangKeySortInput = {
  kWarenLagerEingang?: InputMaybe<SortEnumType>;
};

export type WarenLagerPlatzKeySortInput = {
  kWarenLagerPlatz?: InputMaybe<SortEnumType>;
};

export type WarengruppeKeySortInput = {
  kWarengruppe?: InputMaybe<SortEnumType>;
};

export type WarenlagerKeySortInput = {
  kWarenlager?: InputMaybe<SortEnumType>;
};

/** Represents a workbench resource. */
export type WorkbenchResource = {
  /** Specifies whether the dialog for displaying and/or capturing process parameter values in the context of production should be displayed automatically when process parameter values can/must be displayed or captured. */
  autoShowProcessParameterValuesInProduction: Scalars['Boolean']['output'];
  /** This workbench resource's description. */
  description: Scalars['String']['output'];
  /** Specifies whether and to what extent the use of expired components is permitted. */
  expiredComponentsUsage: ExpiredComponentsUsage;
  /** The name of the host assigned to this workbench resource. */
  hostName: Scalars['String']['output'];
  /** This workbench resource's unique ID. */
  id: Scalars['ID']['output'];
  /** This workbench resource's name. */
  name: Scalars['String']['output'];
  /** This workbench resource's unique number. */
  number: Scalars['String']['output'];
  /** Specifies wthether and how available stock should be reserved when creating a replenishment order. */
  replenishmentCreationStockReservationMode: ReplenishmentCreationAvailableStockReservationMode;
  /** The reservation mode of this workbench resource. */
  reservationMode: ReservationMode;
  /** The ID of the warehouse assigned to this workbench resource. */
  warehouseId: Scalars['ID']['output'];
  /** The ID of the resource type assigned to this workbench resource. */
  workbenchResourceTypeId: Scalars['ID']['output'];
};

/** Represents a workbench resource. */
export type WorkbenchResourceFilterInput = {
  and?: InputMaybe<Array<WorkbenchResourceFilterInput>>;
  /** The name of the host assigned to this workbench resource. */
  hostName?: InputMaybe<StringOperationFilterInput>;
  /** This workbench resource's unique ID. */
  id?: InputMaybe<ComparableWorkbenchResourceKeyOperationFilterInput>;
  /** This workbench resource's name. */
  name?: InputMaybe<StringOperationFilterInput>;
  /** This workbench resource's unique number. */
  number?: InputMaybe<StringOperationFilterInput>;
  or?: InputMaybe<Array<WorkbenchResourceFilterInput>>;
  /** The ID of the warehouse assigned to this workbench resource. */
  warehouseId?: InputMaybe<ComparableWarenlagerKeyOperationFilterInput>;
  /** The ID of the resource type assigned to this workbench resource. */
  workbenchResourceTypeId?: InputMaybe<ComparableResourceTypeKeyOperationFilterInput>;
};

export type WorkbenchResourceKeySortInput = {
  kWorkbenchResource?: InputMaybe<SortEnumType>;
};

/** Represents a workbench resource. */
export type WorkbenchResourceSortInput = {
  /** The name of the host assigned to this workbench resource. */
  hostName?: InputMaybe<SortEnumType>;
  /** This workbench resource's unique ID. */
  id?: InputMaybe<WorkbenchResourceKeySortInput>;
  /** This workbench resource's name. */
  name?: InputMaybe<SortEnumType>;
  /** This workbench resource's unique number. */
  number?: InputMaybe<SortEnumType>;
  /** The ID of the warehouse assigned to this workbench resource. */
  warehouseId?: InputMaybe<WarenlagerKeySortInput>;
  /** The ID of the resource type assigned to this workbench resource. */
  workbenchResourceTypeId?: InputMaybe<ResourceTypeKeySortInput>;
};

/** Represents a workbench resource type */
export type WorkbenchResourceType = {
  /** This workbench resource type's unqiue ID. */
  id: Scalars['ID']['output'];
  /** The workbench resource type's name. */
  name: Scalars['String']['output'];
};

/** Represents a workbench resource type */
export type WorkbenchResourceTypeFilterInput = {
  and?: InputMaybe<Array<WorkbenchResourceTypeFilterInput>>;
  /** This workbench resource type's unqiue ID. */
  id?: InputMaybe<ComparableResourceTypeKeyOperationFilterInput>;
  /** The workbench resource type's name. */
  name?: InputMaybe<StringOperationFilterInput>;
  or?: InputMaybe<Array<WorkbenchResourceTypeFilterInput>>;
};

/** Represents a workbench resource type */
export type WorkbenchResourceTypeSortInput = {
  /** This workbench resource type's unqiue ID. */
  id?: InputMaybe<ResourceTypeKeySortInput>;
  /** The workbench resource type's name. */
  name?: InputMaybe<SortEnumType>;
};

/** The control action that can be requested for a worker sync. */
export type WorkerControlAction =
  /** Restart the sync. */
  | 'RESTART'
  /** Start the sync. */
  | 'START'
  /** Stop the sync. */
  | 'STOP';

/** A single configuration entry of a worker sync. */
export type WorkerSyncConfig = {
  /** The current value of the configuration entry. */
  currentValue?: Maybe<Scalars['String']['output']>;
  /** The display description of the configuration entry. */
  displayDescription?: Maybe<Scalars['String']['output']>;
  /** The display name of the configuration entry. */
  displayName?: Maybe<Scalars['String']['output']>;
  /** The unique identifier of the configuration entry. */
  identifier: Scalars['ID']['output'];
  /** Indicates whether the configuration entry is required. */
  isRequired: Scalars['Boolean']['output'];
  /** The type name of the configuration value. */
  type?: Maybe<Scalars['String']['output']>;
};

/** A single configuration value to assign to a worker sync. */
export type WorkerSyncConfigAssignmentInput = {
  /** The identifier of the configuration entry to set. */
  identifier: Scalars['ID']['input'];
  /** The value to assign to the configuration entry. */
  value?: InputMaybe<Scalars['String']['input']>;
};

/** A worker sync and its configuration. */
export type WorkerSyncItem = {
  /** The configuration entries of the worker sync. */
  configurations: Array<WorkerSyncConfig>;
  /** The unique identifier of a sync. */
  identifier: Scalars['ID']['output'];
  /** The sync interval. */
  interval?: Maybe<Scalars['TimeSpan']['output']>;
  /** Indicates whether the sync reports progress in percent. */
  reportProgress: Scalars['Boolean']['output'];
  /** The sales channel for the sync. */
  salesChannelId: Scalars['ID']['output'];
  /** The name of the sales channel. */
  salesChannelName?: Maybe<Scalars['String']['output']>;
  /** The name of the sync. */
  syncName?: Maybe<Scalars['String']['output']>;
};

/** The current status of a worker sync. */
export type WorkerSyncStatus = {
  /** The unique identifier of a sync. */
  identifier: Scalars['ID']['output'];
  /** The timestamp of the last sync run. */
  lastSync: Scalars['DateTime']['output'];
  /** The timestamp of the next scheduled sync run. */
  nextSync: Scalars['DateTime']['output'];
  /** The progress in percent. A negative value indicates that no progress is reported. */
  progress: Scalars['Float']['output'];
  /** The latest progress text reported by the sync. */
  progressText?: Maybe<Scalars['String']['output']>;
  /** The current state of the sync. */
  state: SyncState;
};

export type ZahlungsartKeySortInput = {
  kZahlungsart?: InputMaybe<SortEnumType>;
};

/** Represents a bin location assigned to a warehouse zone. */
export type ZoneBinLocationItem = {
  /** Bin location identifier. */
  binLocationId: Scalars['ID']['output'];
  /** Zone identifier. */
  zoneId: Scalars['ID']['output'];
};

/** Represents a bin location assigned to a warehouse zone. */
export type ZoneBinLocationItemFilterInput = {
  and?: InputMaybe<Array<ZoneBinLocationItemFilterInput>>;
  /** Bin location identifier. */
  binLocationId?: InputMaybe<ComparableWarenLagerPlatzKeyOperationFilterInput>;
  or?: InputMaybe<Array<ZoneBinLocationItemFilterInput>>;
  /** Zone identifier. */
  zoneId?: InputMaybe<ComparableWarenLagerBereichKeyOperationFilterInput>;
};

/** Represents a bin location assigned to a warehouse zone. */
export type ZoneBinLocationItemSortInput = {
  /** Bin location identifier. */
  binLocationId?: InputMaybe<WarenLagerPlatzKeySortInput>;
  /** Zone identifier. */
  zoneId?: InputMaybe<WarenLagerBereichKeySortInput>;
};

/** Reference data describing an available warehouse zone type. */
export type ZoneType = {
  /** Display name for the zone type. */
  name: Scalars['String']['output'];
  /** Zone type numeric value (0=Standard, 1=Picking, 2=Replenishment, 3=Reserve). */
  value: Scalars['Int']['output'];
};

/** Reference data describing an available warehouse zone type. */
export type ZoneTypeFilterInput = {
  and?: InputMaybe<Array<ZoneTypeFilterInput>>;
  /** Display name for the zone type. */
  name?: InputMaybe<StringOperationFilterInput>;
  or?: InputMaybe<Array<ZoneTypeFilterInput>>;
  /** Zone type numeric value (0=Standard, 1=Picking, 2=Replenishment, 3=Reserve). */
  value?: InputMaybe<ComparableInt32OperationFilterInput>;
};

/** Reference data describing an available warehouse zone type. */
export type ZoneTypeSortInput = {
  /** Display name for the zone type. */
  name?: InputMaybe<SortEnumType>;
  /** Zone type numeric value (0=Standard, 1=Picking, 2=Replenishment, 3=Reserve). */
  value?: InputMaybe<SortEnumType>;
};

export type ZustandKeySortInput = {
  kZustand?: InputMaybe<SortEnumType>;
};

export type JtlQueryItemsQueryVariables = Exact<{
  first?: InputMaybe<Scalars['Int']['input']>;
  after?: InputMaybe<Scalars['String']['input']>;
  searchTerm?: InputMaybe<Scalars['String']['input']>;
  searchField?: InputMaybe<Array<ItemSearchField> | ItemSearchField>;
}>;


export type JtlQueryItemsQuery = { QueryItems?: { totalCount: number, pageInfo: { hasNextPage: number, endCursor?: string | null }, nodes?: Array<{ id: string, sku: string, name?: string | null, description?: string | null, shortDescription?: string | null, gtin?: string | null, manufacturerName?: string | null, salesPriceGross: number, salesPriceNet: number, suggestedRetailPrice: number, stockAvailable: number, isActive: boolean, isNew: boolean, isTopItem: boolean }> | null } | null };
