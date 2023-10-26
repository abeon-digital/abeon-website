/* eslint-disable */
import * as types from './graphql';
import { TypedDocumentNode as DocumentNode } from '@graphql-typed-document-node/core';

/**
 * Map of all GraphQL operations in the project.
 *
 * This map has several performance disadvantages:
 * 1. It is not tree-shakeable, so it will include all operations in the project.
 * 2. It is not minifiable, so the string of a GraphQL query will be multiple times inside the bundle.
 * 3. It does not support dead code elimination, so it will add unused operations.
 *
 * Therefore it is highly recommended to use the babel or swc plugin for production.
 */
const documents = {
    "mutation Authenticate($input: AuthenticateInput!) {\n  authenticate(input: $input) {\n    error {\n      message\n      code\n    }\n    token\n  }\n}": types.AuthenticateDocument,
    "query StudentCourseCompletation($input: StudentCourseCompletationInput!) {\n  studentCourseCompletation(input: $input) {\n    error {\n      code\n      message\n    }\n  }\n}": types.StudentCourseCompletationDocument,
    "mutation CreateBoletoCharge($input: CreateBoletoChargeInput!) {\n  createBoletoCharge(input: $input) {\n    charge {\n      id\n      dueDate\n      status\n      invoiceUrl\n      bankSlipUrl\n    }\n  }\n}": types.CreateBoletoChargeDocument,
    "mutation CreateCreditCardCharge($input: CreateCreditCardChargeInput!) {\n  createCreditCardCharge(input: $input) {\n    charge {\n      id\n      dueDate\n      status\n      invoiceUrl\n    }\n  }\n}": types.CreateCreditCardChargeDocument,
    "mutation CreateCustomer($input: CreateCustomerInput!) {\n  createCustomer(input: $input) {\n    customer {\n      id\n    }\n  }\n}": types.CreateCustomerDocument,
    "mutation CreatePixCharge($input: CreatePixChargeInput!) {\n  createPixCharge(input: $input) {\n    charge {\n      id\n      dueDate\n      status\n      invoiceUrl\n    }\n  }\n}": types.CreatePixChargeDocument,
    "mutation Refresh {\n  refresh {\n    token\n  }\n}": types.RefreshDocument,
    "query GetBoletoBarcode($input: GetBoletoBarcodeInput!) {\n  getBoletoBarcode(input: $input) {\n    boleto {\n      identificationField\n      nossoNumero\n      barCode\n    }\n  }\n}": types.GetBoletoBarcodeDocument,
    "query GetPixQrCode($input: GetPixQrCodeInput!) {\n  getPixQrCode(input: $input) {\n    pix {\n      success\n      encodedImage\n      payload\n      expirationDate\n    }\n  }\n}": types.GetPixQrCodeDocument,
    "query GetProductInfo {\n  getProductInfo {\n    productInfo {\n      name\n      value\n      maxInstallmentCount\n      promoLastPrice\n      promoDiscount\n      promoTitle\n      promoExpiration\n    }\n  }\n}": types.GetProductInfoDocument,
    "query GetUniqueCharge($input: GetUniqueChargeInput!) {\n  getUniqueCharge(input: $input) {\n    charge {\n      id\n      value\n      description\n      status\n      billingType\n      invoiceUrl\n      bankSlipUrl\n      dueDate\n    }\n  }\n}": types.GetUniqueChargeDocument,
    "query SearchCustomers($input: SearchCustomersInput!) {\n  searchCustomers(input: $input) {\n    customers {\n      id\n      name\n      email\n      cpf\n      ticket\n      createdAt\n      completedAt\n      certificationId\n      renach\n    }\n    customersTotal\n    customersCount\n  }\n}": types.SearchCustomersDocument,
    "query ValidateStudent($input: ValidateStudentInput!) {\n  validateStudent(input: $input) {\n    ticket\n    renach\n    error {\n      code\n      message\n    }\n  }\n}": types.ValidateStudentDocument,
};

/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 *
 *
 * @example
 * ```ts
 * const query = graphql(`query GetUser($id: ID!) { user(id: $id) { name } }`);
 * ```
 *
 * The query argument is unknown!
 * Please regenerate the types.
 */
export function graphql(source: string): unknown;

/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "mutation Authenticate($input: AuthenticateInput!) {\n  authenticate(input: $input) {\n    error {\n      message\n      code\n    }\n    token\n  }\n}"): (typeof documents)["mutation Authenticate($input: AuthenticateInput!) {\n  authenticate(input: $input) {\n    error {\n      message\n      code\n    }\n    token\n  }\n}"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "query StudentCourseCompletation($input: StudentCourseCompletationInput!) {\n  studentCourseCompletation(input: $input) {\n    error {\n      code\n      message\n    }\n  }\n}"): (typeof documents)["query StudentCourseCompletation($input: StudentCourseCompletationInput!) {\n  studentCourseCompletation(input: $input) {\n    error {\n      code\n      message\n    }\n  }\n}"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "mutation CreateBoletoCharge($input: CreateBoletoChargeInput!) {\n  createBoletoCharge(input: $input) {\n    charge {\n      id\n      dueDate\n      status\n      invoiceUrl\n      bankSlipUrl\n    }\n  }\n}"): (typeof documents)["mutation CreateBoletoCharge($input: CreateBoletoChargeInput!) {\n  createBoletoCharge(input: $input) {\n    charge {\n      id\n      dueDate\n      status\n      invoiceUrl\n      bankSlipUrl\n    }\n  }\n}"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "mutation CreateCreditCardCharge($input: CreateCreditCardChargeInput!) {\n  createCreditCardCharge(input: $input) {\n    charge {\n      id\n      dueDate\n      status\n      invoiceUrl\n    }\n  }\n}"): (typeof documents)["mutation CreateCreditCardCharge($input: CreateCreditCardChargeInput!) {\n  createCreditCardCharge(input: $input) {\n    charge {\n      id\n      dueDate\n      status\n      invoiceUrl\n    }\n  }\n}"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "mutation CreateCustomer($input: CreateCustomerInput!) {\n  createCustomer(input: $input) {\n    customer {\n      id\n    }\n  }\n}"): (typeof documents)["mutation CreateCustomer($input: CreateCustomerInput!) {\n  createCustomer(input: $input) {\n    customer {\n      id\n    }\n  }\n}"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "mutation CreatePixCharge($input: CreatePixChargeInput!) {\n  createPixCharge(input: $input) {\n    charge {\n      id\n      dueDate\n      status\n      invoiceUrl\n    }\n  }\n}"): (typeof documents)["mutation CreatePixCharge($input: CreatePixChargeInput!) {\n  createPixCharge(input: $input) {\n    charge {\n      id\n      dueDate\n      status\n      invoiceUrl\n    }\n  }\n}"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "mutation Refresh {\n  refresh {\n    token\n  }\n}"): (typeof documents)["mutation Refresh {\n  refresh {\n    token\n  }\n}"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "query GetBoletoBarcode($input: GetBoletoBarcodeInput!) {\n  getBoletoBarcode(input: $input) {\n    boleto {\n      identificationField\n      nossoNumero\n      barCode\n    }\n  }\n}"): (typeof documents)["query GetBoletoBarcode($input: GetBoletoBarcodeInput!) {\n  getBoletoBarcode(input: $input) {\n    boleto {\n      identificationField\n      nossoNumero\n      barCode\n    }\n  }\n}"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "query GetPixQrCode($input: GetPixQrCodeInput!) {\n  getPixQrCode(input: $input) {\n    pix {\n      success\n      encodedImage\n      payload\n      expirationDate\n    }\n  }\n}"): (typeof documents)["query GetPixQrCode($input: GetPixQrCodeInput!) {\n  getPixQrCode(input: $input) {\n    pix {\n      success\n      encodedImage\n      payload\n      expirationDate\n    }\n  }\n}"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "query GetProductInfo {\n  getProductInfo {\n    productInfo {\n      name\n      value\n      maxInstallmentCount\n      promoLastPrice\n      promoDiscount\n      promoTitle\n      promoExpiration\n    }\n  }\n}"): (typeof documents)["query GetProductInfo {\n  getProductInfo {\n    productInfo {\n      name\n      value\n      maxInstallmentCount\n      promoLastPrice\n      promoDiscount\n      promoTitle\n      promoExpiration\n    }\n  }\n}"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "query GetUniqueCharge($input: GetUniqueChargeInput!) {\n  getUniqueCharge(input: $input) {\n    charge {\n      id\n      value\n      description\n      status\n      billingType\n      invoiceUrl\n      bankSlipUrl\n      dueDate\n    }\n  }\n}"): (typeof documents)["query GetUniqueCharge($input: GetUniqueChargeInput!) {\n  getUniqueCharge(input: $input) {\n    charge {\n      id\n      value\n      description\n      status\n      billingType\n      invoiceUrl\n      bankSlipUrl\n      dueDate\n    }\n  }\n}"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "query SearchCustomers($input: SearchCustomersInput!) {\n  searchCustomers(input: $input) {\n    customers {\n      id\n      name\n      email\n      cpf\n      ticket\n      createdAt\n      completedAt\n      certificationId\n      renach\n    }\n    customersTotal\n    customersCount\n  }\n}"): (typeof documents)["query SearchCustomers($input: SearchCustomersInput!) {\n  searchCustomers(input: $input) {\n    customers {\n      id\n      name\n      email\n      cpf\n      ticket\n      createdAt\n      completedAt\n      certificationId\n      renach\n    }\n    customersTotal\n    customersCount\n  }\n}"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "query ValidateStudent($input: ValidateStudentInput!) {\n  validateStudent(input: $input) {\n    ticket\n    renach\n    error {\n      code\n      message\n    }\n  }\n}"): (typeof documents)["query ValidateStudent($input: ValidateStudentInput!) {\n  validateStudent(input: $input) {\n    ticket\n    renach\n    error {\n      code\n      message\n    }\n  }\n}"];

export function graphql(source: string) {
  return (documents as any)[source] ?? {};
}

export type DocumentType<TDocumentNode extends DocumentNode<any, any>> = TDocumentNode extends DocumentNode<  infer TType,  any>  ? TType  : never;