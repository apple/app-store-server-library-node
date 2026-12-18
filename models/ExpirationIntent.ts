// Copyright (c) 2023 Apple Inc. Licensed under MIT License.

import { NumberValidator } from "./Validator"

/**
 * The reason an auto-renewable subscription expired.
 *
 * {@link https://developer.apple.com/documentation/appstoreserverapi/expirationintent expirationIntent}
 */
export enum ExpirationIntent {
    /**
     * The customer canceled their subscription.
     */
    CUSTOMER_CANCELLED = 1,
    /**
     * Billing error; for example, the customer’s payment information is no longer valid.
     */
    BILLING_ERROR = 2,
    /**
     * The customer didn’t consent to an auto-renewable subscription price increase that requires their consent, or to a subscription offer conversion that requires their consent, so the subscription expired.
     */
    CUSTOMER_DID_NOT_CONSENT_TO_PRICE_INCREASE = 3,
    /**
     * The product wasn’t available for purchase at the time of renewal.
     */
    PRODUCT_NOT_AVAILABLE = 4,
    /**
     * The subscription expired for some other reason.
     */
    OTHER = 5,
    /**
     * The customer left the subscription bundle that includes this product, and the subscription renews as a standalone subscription.
     */
    LEFT_SUBSCRIPTION_BUNDLE = 6,
}

export class ExpirationIntentValidator extends NumberValidator {}
