/* eslint-disable */
import { TypedDocumentNode as DocumentNode } from '@graphql-typed-document-node/core';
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
  /** The javascript `Date` as string. Type represents date and time as the ISO Date string. */
  DateTime: { input: any; output: any; }
};

export type AuthenticateInput = {
  password: Scalars['String']['input'];
};

export type AuthenticateResponse = {
  __typename?: 'AuthenticateResponse';
  error?: Maybe<ErrorResponse>;
  token?: Maybe<Scalars['String']['output']>;
};

export type BoletoCharge = {
  __typename?: 'BoletoCharge';
  bankSlipUrl: Scalars['String']['output'];
  dueDate: Scalars['DateTime']['output'];
  id: Scalars['String']['output'];
  invoiceUrl: Scalars['String']['output'];
  status: Scalars['String']['output'];
};

export type CreateBoletoChargeInput = {
  amount: Scalars['Float']['input'];
  customerId: Scalars['String']['input'];
};

export type CreateBoletoChargeResponse = {
  __typename?: 'CreateBoletoChargeResponse';
  charge: BoletoCharge;
};

export type CreateCreditCardChargeInput = {
  amount: Scalars['Float']['input'];
  creditCard: CreditCard;
  creditCardHolderInfo: CreditCardHolderInfo;
  customerId: Scalars['String']['input'];
  installmentCount: Scalars['Float']['input'];
};

export type CreateCreditCardChargeResponse = {
  __typename?: 'CreateCreditCardChargeResponse';
  charge: CreditCardCharge;
};

export type CreateCustomerInput = {
  address: Scalars['String']['input'];
  addressNumber: Scalars['String']['input'];
  complement: Scalars['String']['input'];
  cpfCnpj: Scalars['String']['input'];
  email: Scalars['String']['input'];
  mobilePhone: Scalars['String']['input'];
  name: Scalars['String']['input'];
  observations: Scalars['String']['input'];
  postalCode: Scalars['String']['input'];
  province: Scalars['String']['input'];
};

export type CreateCustomerResponse = {
  __typename?: 'CreateCustomerResponse';
  customer: Customer;
};

export type CreatePixChargeInput = {
  amount: Scalars['Float']['input'];
  customerId: Scalars['String']['input'];
};

export type CreatePixChargeResponse = {
  __typename?: 'CreatePixChargeResponse';
  charge: PixCharge;
};

export type CreditCard = {
  ccv: Scalars['String']['input'];
  expiryMonth: Scalars['String']['input'];
  expiryYear: Scalars['String']['input'];
  holderName: Scalars['String']['input'];
  number: Scalars['String']['input'];
};

export type CreditCardCharge = {
  __typename?: 'CreditCardCharge';
  dueDate: Scalars['DateTime']['output'];
  id: Scalars['String']['output'];
  invoiceUrl: Scalars['String']['output'];
  status: Scalars['String']['output'];
};

export type CreditCardHolderInfo = {
  addressComplement?: InputMaybe<Scalars['String']['input']>;
  addressNumber: Scalars['String']['input'];
  cpfCnpj: Scalars['String']['input'];
  email: Scalars['String']['input'];
  mobilePhone: Scalars['String']['input'];
  name: Scalars['String']['input'];
  phone?: InputMaybe<Scalars['String']['input']>;
  postalCode: Scalars['String']['input'];
};

export type Customer = {
  __typename?: 'Customer';
  id: Scalars['String']['output'];
};

export type ErrorResponse = {
  __typename?: 'ErrorResponse';
  code: Scalars['String']['output'];
  message: Scalars['String']['output'];
};

export type GetBoletoBarcode = {
  __typename?: 'GetBoletoBarcode';
  barCode: Scalars['String']['output'];
  identificationField: Scalars['String']['output'];
  nossoNumero: Scalars['String']['output'];
};

export type GetBoletoBarcodeInput = {
  chargeId: Scalars['String']['input'];
};

export type GetBoletoBarcodeResponse = {
  __typename?: 'GetBoletoBarcodeResponse';
  boleto: GetBoletoBarcode;
};

export type GetPixQrCode = {
  __typename?: 'GetPixQrCode';
  encodedImage: Scalars['String']['output'];
  expirationDate: Scalars['String']['output'];
  payload: Scalars['String']['output'];
  success: Scalars['Boolean']['output'];
};

export type GetPixQrCodeInput = {
  chargeId: Scalars['String']['input'];
};

export type GetPixQrCodeResponse = {
  __typename?: 'GetPixQrCodeResponse';
  pix: GetPixQrCode;
};

export type GetProductInfo = {
  __typename?: 'GetProductInfo';
  maxInstallmentCount: Scalars['Float']['output'];
  name: Scalars['String']['output'];
  promoDiscount: Scalars['String']['output'];
  promoExpiration: Scalars['String']['output'];
  promoLastPrice: Scalars['String']['output'];
  promoTitle: Scalars['String']['output'];
  value: Scalars['Float']['output'];
};

export type GetProductInfoResponse = {
  __typename?: 'GetProductInfoResponse';
  productInfo: GetProductInfo;
};

export type GetUniqueChargeInput = {
  chargeId: Scalars['String']['input'];
};

export type GetUniqueChargeResponse = {
  __typename?: 'GetUniqueChargeResponse';
  charge: UniqueCharge;
};

export type Mutation = {
  __typename?: 'Mutation';
  authenticate: AuthenticateResponse;
  createBoletoCharge: CreateBoletoChargeResponse;
  createCreditCardCharge: CreateCreditCardChargeResponse;
  createCustomer: CreateCustomerResponse;
  createPixCharge: CreatePixChargeResponse;
  refresh: RefreshResponse;
};


export type MutationAuthenticateArgs = {
  input: AuthenticateInput;
};


export type MutationCreateBoletoChargeArgs = {
  input: CreateBoletoChargeInput;
};


export type MutationCreateCreditCardChargeArgs = {
  input: CreateCreditCardChargeInput;
};


export type MutationCreateCustomerArgs = {
  input: CreateCustomerInput;
};


export type MutationCreatePixChargeArgs = {
  input: CreatePixChargeInput;
};

export type PixCharge = {
  __typename?: 'PixCharge';
  dueDate: Scalars['DateTime']['output'];
  id: Scalars['String']['output'];
  invoiceUrl: Scalars['String']['output'];
  status: Scalars['String']['output'];
};

export type Query = {
  __typename?: 'Query';
  getBoletoBarcode: GetBoletoBarcodeResponse;
  getPixQrCode: GetPixQrCodeResponse;
  getProductInfo: GetProductInfoResponse;
  getUniqueCharge: GetUniqueChargeResponse;
  searchCustomers: SearchCustomersResponse;
  studentCourseCompletation: StudentCourseCompletationResponse;
  validateStudent: ValidateStudentResponse;
};


export type QueryGetBoletoBarcodeArgs = {
  input: GetBoletoBarcodeInput;
};


export type QueryGetPixQrCodeArgs = {
  input: GetPixQrCodeInput;
};


export type QueryGetUniqueChargeArgs = {
  input: GetUniqueChargeInput;
};


export type QuerySearchCustomersArgs = {
  input: SearchCustomersInput;
};


export type QueryStudentCourseCompletationArgs = {
  input: StudentCourseCompletationInput;
};


export type QueryValidateStudentArgs = {
  input: ValidateStudentInput;
};

export type RefreshResponse = {
  __typename?: 'RefreshResponse';
  token?: Maybe<Scalars['String']['output']>;
};

export type SearchCustomers = {
  __typename?: 'SearchCustomers';
  certificationId?: Maybe<Scalars['String']['output']>;
  completedAt?: Maybe<Scalars['DateTime']['output']>;
  cpf: Scalars['String']['output'];
  createdAt: Scalars['DateTime']['output'];
  email: Scalars['String']['output'];
  id: Scalars['String']['output'];
  name: Scalars['String']['output'];
  renach: Scalars['String']['output'];
  ticket: Scalars['String']['output'];
};

export type SearchCustomersInput = {
  page: Scalars['Float']['input'];
  query: Scalars['String']['input'];
};

export type SearchCustomersResponse = {
  __typename?: 'SearchCustomersResponse';
  customers: Array<SearchCustomers>;
  customersCount: Scalars['Float']['output'];
  customersTotal: Scalars['Float']['output'];
};

export type StudentCourseCompletationInput = {
  customerId: Scalars['String']['input'];
  durationHours: Scalars['String']['input'];
  endDate: Scalars['DateTime']['input'];
  startDate: Scalars['DateTime']['input'];
};

export type StudentCourseCompletationResponse = {
  __typename?: 'StudentCourseCompletationResponse';
  error?: Maybe<ErrorResponse>;
};

export type UniqueCharge = {
  __typename?: 'UniqueCharge';
  bankSlipUrl?: Maybe<Scalars['String']['output']>;
  billingType: Scalars['String']['output'];
  description: Scalars['String']['output'];
  dueDate: Scalars['String']['output'];
  id: Scalars['String']['output'];
  invoiceUrl: Scalars['String']['output'];
  status: Scalars['String']['output'];
  value: Scalars['Float']['output'];
};

export type ValidateStudentInput = {
  identification: Scalars['String']['input'];
};

export type ValidateStudentResponse = {
  __typename?: 'ValidateStudentResponse';
  error?: Maybe<ErrorResponse>;
  renach?: Maybe<Scalars['String']['output']>;
  ticket?: Maybe<Scalars['String']['output']>;
};

export type AuthenticateMutationVariables = Exact<{
  input: AuthenticateInput;
}>;


export type AuthenticateMutation = { __typename?: 'Mutation', authenticate: { __typename?: 'AuthenticateResponse', token?: string | null, error?: { __typename?: 'ErrorResponse', message: string, code: string } | null } };

export type StudentCourseCompletationQueryVariables = Exact<{
  input: StudentCourseCompletationInput;
}>;


export type StudentCourseCompletationQuery = { __typename?: 'Query', studentCourseCompletation: { __typename?: 'StudentCourseCompletationResponse', error?: { __typename?: 'ErrorResponse', code: string, message: string } | null } };

export type CreateBoletoChargeMutationVariables = Exact<{
  input: CreateBoletoChargeInput;
}>;


export type CreateBoletoChargeMutation = { __typename?: 'Mutation', createBoletoCharge: { __typename?: 'CreateBoletoChargeResponse', charge: { __typename?: 'BoletoCharge', id: string, dueDate: any, status: string, invoiceUrl: string, bankSlipUrl: string } } };

export type CreateCreditCardChargeMutationVariables = Exact<{
  input: CreateCreditCardChargeInput;
}>;


export type CreateCreditCardChargeMutation = { __typename?: 'Mutation', createCreditCardCharge: { __typename?: 'CreateCreditCardChargeResponse', charge: { __typename?: 'CreditCardCharge', id: string, dueDate: any, status: string, invoiceUrl: string } } };

export type CreateCustomerMutationVariables = Exact<{
  input: CreateCustomerInput;
}>;


export type CreateCustomerMutation = { __typename?: 'Mutation', createCustomer: { __typename?: 'CreateCustomerResponse', customer: { __typename?: 'Customer', id: string } } };

export type CreatePixChargeMutationVariables = Exact<{
  input: CreatePixChargeInput;
}>;


export type CreatePixChargeMutation = { __typename?: 'Mutation', createPixCharge: { __typename?: 'CreatePixChargeResponse', charge: { __typename?: 'PixCharge', id: string, dueDate: any, status: string, invoiceUrl: string } } };

export type RefreshMutationVariables = Exact<{ [key: string]: never; }>;


export type RefreshMutation = { __typename?: 'Mutation', refresh: { __typename?: 'RefreshResponse', token?: string | null } };

export type GetBoletoBarcodeQueryVariables = Exact<{
  input: GetBoletoBarcodeInput;
}>;


export type GetBoletoBarcodeQuery = { __typename?: 'Query', getBoletoBarcode: { __typename?: 'GetBoletoBarcodeResponse', boleto: { __typename?: 'GetBoletoBarcode', identificationField: string, nossoNumero: string, barCode: string } } };

export type GetPixQrCodeQueryVariables = Exact<{
  input: GetPixQrCodeInput;
}>;


export type GetPixQrCodeQuery = { __typename?: 'Query', getPixQrCode: { __typename?: 'GetPixQrCodeResponse', pix: { __typename?: 'GetPixQrCode', success: boolean, encodedImage: string, payload: string, expirationDate: string } } };

export type GetProductInfoQueryVariables = Exact<{ [key: string]: never; }>;


export type GetProductInfoQuery = { __typename?: 'Query', getProductInfo: { __typename?: 'GetProductInfoResponse', productInfo: { __typename?: 'GetProductInfo', name: string, value: number, maxInstallmentCount: number, promoLastPrice: string, promoDiscount: string, promoTitle: string, promoExpiration: string } } };

export type GetUniqueChargeQueryVariables = Exact<{
  input: GetUniqueChargeInput;
}>;


export type GetUniqueChargeQuery = { __typename?: 'Query', getUniqueCharge: { __typename?: 'GetUniqueChargeResponse', charge: { __typename?: 'UniqueCharge', id: string, value: number, description: string, status: string, billingType: string, invoiceUrl: string, bankSlipUrl?: string | null, dueDate: string } } };

export type SearchCustomersQueryVariables = Exact<{
  input: SearchCustomersInput;
}>;


export type SearchCustomersQuery = { __typename?: 'Query', searchCustomers: { __typename?: 'SearchCustomersResponse', customersTotal: number, customersCount: number, customers: Array<{ __typename?: 'SearchCustomers', id: string, name: string, email: string, cpf: string, ticket: string, createdAt: any, completedAt?: any | null, certificationId?: string | null, renach: string }> } };

export type ValidateStudentQueryVariables = Exact<{
  input: ValidateStudentInput;
}>;


export type ValidateStudentQuery = { __typename?: 'Query', validateStudent: { __typename?: 'ValidateStudentResponse', ticket?: string | null, renach?: string | null, error?: { __typename?: 'ErrorResponse', code: string, message: string } | null } };


export const AuthenticateDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"Authenticate"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"input"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"AuthenticateInput"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"authenticate"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"input"},"value":{"kind":"Variable","name":{"kind":"Name","value":"input"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"error"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"message"}},{"kind":"Field","name":{"kind":"Name","value":"code"}}]}},{"kind":"Field","name":{"kind":"Name","value":"token"}}]}}]}}]} as unknown as DocumentNode<AuthenticateMutation, AuthenticateMutationVariables>;
export const StudentCourseCompletationDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"StudentCourseCompletation"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"input"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"StudentCourseCompletationInput"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"studentCourseCompletation"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"input"},"value":{"kind":"Variable","name":{"kind":"Name","value":"input"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"error"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"code"}},{"kind":"Field","name":{"kind":"Name","value":"message"}}]}}]}}]}}]} as unknown as DocumentNode<StudentCourseCompletationQuery, StudentCourseCompletationQueryVariables>;
export const CreateBoletoChargeDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"CreateBoletoCharge"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"input"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"CreateBoletoChargeInput"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"createBoletoCharge"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"input"},"value":{"kind":"Variable","name":{"kind":"Name","value":"input"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"charge"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"dueDate"}},{"kind":"Field","name":{"kind":"Name","value":"status"}},{"kind":"Field","name":{"kind":"Name","value":"invoiceUrl"}},{"kind":"Field","name":{"kind":"Name","value":"bankSlipUrl"}}]}}]}}]}}]} as unknown as DocumentNode<CreateBoletoChargeMutation, CreateBoletoChargeMutationVariables>;
export const CreateCreditCardChargeDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"CreateCreditCardCharge"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"input"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"CreateCreditCardChargeInput"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"createCreditCardCharge"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"input"},"value":{"kind":"Variable","name":{"kind":"Name","value":"input"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"charge"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"dueDate"}},{"kind":"Field","name":{"kind":"Name","value":"status"}},{"kind":"Field","name":{"kind":"Name","value":"invoiceUrl"}}]}}]}}]}}]} as unknown as DocumentNode<CreateCreditCardChargeMutation, CreateCreditCardChargeMutationVariables>;
export const CreateCustomerDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"CreateCustomer"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"input"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"CreateCustomerInput"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"createCustomer"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"input"},"value":{"kind":"Variable","name":{"kind":"Name","value":"input"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"customer"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}}]}}]}}]}}]} as unknown as DocumentNode<CreateCustomerMutation, CreateCustomerMutationVariables>;
export const CreatePixChargeDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"CreatePixCharge"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"input"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"CreatePixChargeInput"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"createPixCharge"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"input"},"value":{"kind":"Variable","name":{"kind":"Name","value":"input"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"charge"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"dueDate"}},{"kind":"Field","name":{"kind":"Name","value":"status"}},{"kind":"Field","name":{"kind":"Name","value":"invoiceUrl"}}]}}]}}]}}]} as unknown as DocumentNode<CreatePixChargeMutation, CreatePixChargeMutationVariables>;
export const RefreshDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"Refresh"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"refresh"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"token"}}]}}]}}]} as unknown as DocumentNode<RefreshMutation, RefreshMutationVariables>;
export const GetBoletoBarcodeDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"GetBoletoBarcode"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"input"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"GetBoletoBarcodeInput"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"getBoletoBarcode"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"input"},"value":{"kind":"Variable","name":{"kind":"Name","value":"input"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"boleto"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"identificationField"}},{"kind":"Field","name":{"kind":"Name","value":"nossoNumero"}},{"kind":"Field","name":{"kind":"Name","value":"barCode"}}]}}]}}]}}]} as unknown as DocumentNode<GetBoletoBarcodeQuery, GetBoletoBarcodeQueryVariables>;
export const GetPixQrCodeDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"GetPixQrCode"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"input"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"GetPixQrCodeInput"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"getPixQrCode"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"input"},"value":{"kind":"Variable","name":{"kind":"Name","value":"input"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"pix"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"success"}},{"kind":"Field","name":{"kind":"Name","value":"encodedImage"}},{"kind":"Field","name":{"kind":"Name","value":"payload"}},{"kind":"Field","name":{"kind":"Name","value":"expirationDate"}}]}}]}}]}}]} as unknown as DocumentNode<GetPixQrCodeQuery, GetPixQrCodeQueryVariables>;
export const GetProductInfoDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"GetProductInfo"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"getProductInfo"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"productInfo"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"name"}},{"kind":"Field","name":{"kind":"Name","value":"value"}},{"kind":"Field","name":{"kind":"Name","value":"maxInstallmentCount"}},{"kind":"Field","name":{"kind":"Name","value":"promoLastPrice"}},{"kind":"Field","name":{"kind":"Name","value":"promoDiscount"}},{"kind":"Field","name":{"kind":"Name","value":"promoTitle"}},{"kind":"Field","name":{"kind":"Name","value":"promoExpiration"}}]}}]}}]}}]} as unknown as DocumentNode<GetProductInfoQuery, GetProductInfoQueryVariables>;
export const GetUniqueChargeDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"GetUniqueCharge"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"input"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"GetUniqueChargeInput"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"getUniqueCharge"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"input"},"value":{"kind":"Variable","name":{"kind":"Name","value":"input"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"charge"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"value"}},{"kind":"Field","name":{"kind":"Name","value":"description"}},{"kind":"Field","name":{"kind":"Name","value":"status"}},{"kind":"Field","name":{"kind":"Name","value":"billingType"}},{"kind":"Field","name":{"kind":"Name","value":"invoiceUrl"}},{"kind":"Field","name":{"kind":"Name","value":"bankSlipUrl"}},{"kind":"Field","name":{"kind":"Name","value":"dueDate"}}]}}]}}]}}]} as unknown as DocumentNode<GetUniqueChargeQuery, GetUniqueChargeQueryVariables>;
export const SearchCustomersDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"SearchCustomers"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"input"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"SearchCustomersInput"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"searchCustomers"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"input"},"value":{"kind":"Variable","name":{"kind":"Name","value":"input"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"customers"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"name"}},{"kind":"Field","name":{"kind":"Name","value":"email"}},{"kind":"Field","name":{"kind":"Name","value":"cpf"}},{"kind":"Field","name":{"kind":"Name","value":"ticket"}},{"kind":"Field","name":{"kind":"Name","value":"createdAt"}},{"kind":"Field","name":{"kind":"Name","value":"completedAt"}},{"kind":"Field","name":{"kind":"Name","value":"certificationId"}},{"kind":"Field","name":{"kind":"Name","value":"renach"}}]}},{"kind":"Field","name":{"kind":"Name","value":"customersTotal"}},{"kind":"Field","name":{"kind":"Name","value":"customersCount"}}]}}]}}]} as unknown as DocumentNode<SearchCustomersQuery, SearchCustomersQueryVariables>;
export const ValidateStudentDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"ValidateStudent"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"input"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"ValidateStudentInput"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"validateStudent"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"input"},"value":{"kind":"Variable","name":{"kind":"Name","value":"input"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"ticket"}},{"kind":"Field","name":{"kind":"Name","value":"renach"}},{"kind":"Field","name":{"kind":"Name","value":"error"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"code"}},{"kind":"Field","name":{"kind":"Name","value":"message"}}]}}]}}]}}]} as unknown as DocumentNode<ValidateStudentQuery, ValidateStudentQueryVariables>;