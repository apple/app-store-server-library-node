// Copyright (c) 2026 Apple Inc. Licensed under MIT License.

import { AbstractAdvancedCommerceResponse } from "./AbstractAdvancedCommerceResponse"
import { AdvancedCommerceBundleTransaction, AdvancedCommerceBundleTransactionValidator } from "./AdvancedCommerceBundleTransaction"
import { Validator } from "./Validator"

/**
 * The response body for a successful subscription cancellation.
 *
 * {@link https://developer.apple.com/documentation/advancedcommerceapi/subscriptioncancelresponse SubscriptionCancelResponse}
 */
export interface AdvancedCommerceSubscriptionCancelResponse extends AbstractAdvancedCommerceResponse {

    /**
     * Subscription renewal information signed by the App Store, in JSON Web Signature (JWS) format.
     *
     * {@link https://developer.apple.com/documentation/advancedcommerceapi/jwsrenewalinfo JWSRenewalInfo}
     */
    signedRenewalInfo: string

    /**
     * Transaction information signed by the App Store, in JWS Compact Serialization format.
     *
     * {@link https://developer.apple.com/documentation/advancedcommerceapi/jwstransaction JWSTransaction}
     */
    signedTransactionInfo: string

    /**
     * {@link https://developer.apple.com/documentation/advancedcommerceapi/bundletransaction BundleTransaction}
     */
    transactions?: AdvancedCommerceBundleTransaction[]
}

export class AdvancedCommerceSubscriptionCancelResponseValidator implements Validator<AdvancedCommerceSubscriptionCancelResponse> {
    static readonly transactionValidator = new AdvancedCommerceBundleTransactionValidator()
    validate(obj: any): obj is AdvancedCommerceSubscriptionCancelResponse {
        if (typeof obj !== 'object' || obj === null || Array.isArray(obj)) {
            return false
        }
        if (!(typeof obj['signedRenewalInfo'] === "string" || obj['signedRenewalInfo'] instanceof String)) {
            return false
        }
        if (!(typeof obj['signedTransactionInfo'] === "string" || obj['signedTransactionInfo'] instanceof String)) {
            return false
        }
        if (typeof obj['transactions'] !== 'undefined') {
            if (!Array.isArray(obj['transactions'])) {
                return false
            }
            for (const transaction of obj['transactions']) {
                if (!(AdvancedCommerceSubscriptionCancelResponseValidator.transactionValidator.validate(transaction))) {
                    return false
                }
            }
        }
        return true
    }
}
