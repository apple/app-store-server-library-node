// Copyright (c) 2026 Apple Inc. Licensed under MIT License.

import { AdvancedCommerceTransaction, AdvancedCommerceTransactionValidator } from "./AdvancedCommerceTransaction"
import { Validator } from "./Validator"

/**
 * {@link https://developer.apple.com/documentation/advancedcommerceapi/transactionsresponse TransactionsResponse}
 */
export interface AdvancedCommerceTransactionsResponse {

    /**
     * Subscription renewal information signed by the App Store, in JSON Web Signature (JWS) format.
     *
     * {@link https://developer.apple.com/documentation/advancedcommerceapi/jwsrenewalinfo JWSRenewalInfo}
     */
    signedRenewalInfo?: string

    /**
     * Transaction information signed by the App Store, in JSON Web Signature (JWS) Compact Serialization format.
     *
     * {@link https://developer.apple.com/documentation/advancedcommerceapi/jwstransaction JWSTransaction}
     */
    signedTransactionInfo?: string

    /**
     * {@link https://developer.apple.com/documentation/advancedcommerceapi/transaction Transaction}
     */
    transactions: AdvancedCommerceTransaction[]
}

export class AdvancedCommerceTransactionsResponseValidator implements Validator<AdvancedCommerceTransactionsResponse> {
    static readonly transactionValidator = new AdvancedCommerceTransactionValidator()
    validate(obj: any): obj is AdvancedCommerceTransactionsResponse {
        if (typeof obj !== 'object' || obj === null || Array.isArray(obj)) {
            return false
        }
        if ((typeof obj['signedRenewalInfo'] !== 'undefined') && !(typeof obj['signedRenewalInfo'] === "string" || obj['signedRenewalInfo'] instanceof String)) {
            return false
        }
        if ((typeof obj['signedTransactionInfo'] !== 'undefined') && !(typeof obj['signedTransactionInfo'] === "string" || obj['signedTransactionInfo'] instanceof String)) {
            return false
        }
        if (!Array.isArray(obj['transactions'])) {
            return false
        }
        for (const transaction of obj['transactions']) {
            if (!(AdvancedCommerceTransactionsResponseValidator.transactionValidator.validate(transaction))) {
                return false
            }
        }
        return true
    }
}
