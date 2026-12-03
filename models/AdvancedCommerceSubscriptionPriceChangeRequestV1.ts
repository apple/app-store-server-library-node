// Copyright (c) 2026 Apple Inc. Licensed under MIT License.

import { HelperValidationUtils } from "../helper_validation_utils"
import { AdvancedCommerceRequest } from "./AdvancedCommerceRequest"
import { AdvancedCommerceRequestInfo, AdvancedCommerceRequestInfoValidator } from "./AdvancedCommerceRequestInfo"
import { AdvancedCommerceSubscriptionPriceChangeItemV1, AdvancedCommerceSubscriptionPriceChangeItemV1Validator } from "./AdvancedCommerceSubscriptionPriceChangeItemV1"
import { Validator } from "./Validator"

/**
 * {@link https://developer.apple.com/documentation/advancedcommerceapi/subscriptionpricechangerequestv1 SubscriptionPriceChangeRequestV1}
 */
export interface AdvancedCommerceSubscriptionPriceChangeRequestV1 extends AdvancedCommerceRequest {

    /**
     * The metadata to include in server requests.
     *
     * {@link https://developer.apple.com/documentation/advancedcommerceapi/requestinfo RequestInfo}
     */
    requestInfo: AdvancedCommerceRequestInfo

    /**
     * The three-letter ISO 4217 currency code for the price of a product.
     *
     * {@link https://developer.apple.com/documentation/advancedcommerceapi/currency currency}
     */
    currency?: string

    /**
     * {@link https://developer.apple.com/documentation/advancedcommerceapi/subscriptionpricechangeitemv1 SubscriptionPriceChangeItemV1}
     */
    items: AdvancedCommerceSubscriptionPriceChangeItemV1[]

    /**
     * A three-letter code that represents the country or region associated with the App Store storefront.
     *
     * {@link https://developer.apple.com/documentation/advancedcommerceapi/storefront storefront}
     */
    storefront?: string
}

export class AdvancedCommerceSubscriptionPriceChangeRequestV1Validator implements Validator<AdvancedCommerceSubscriptionPriceChangeRequestV1> {
    static readonly requestInfoValidator = new AdvancedCommerceRequestInfoValidator()
    static readonly itemValidator = new AdvancedCommerceSubscriptionPriceChangeItemV1Validator()
    validate(obj: any): obj is AdvancedCommerceSubscriptionPriceChangeRequestV1 {
        if (typeof obj !== 'object' || obj === null || Array.isArray(obj)) {
            return false
        }
        if (!(AdvancedCommerceSubscriptionPriceChangeRequestV1Validator.requestInfoValidator.validate(obj['requestInfo']))) {
            return false
        }
        if ((typeof obj['currency'] !== 'undefined') && !(typeof obj['currency'] === "string" || obj['currency'] instanceof String)) {
            return false
        }
        if (!HelperValidationUtils.validateItems(obj['items'])) {
            return false
        }
        for (const item of obj['items']) {
            if (!(AdvancedCommerceSubscriptionPriceChangeRequestV1Validator.itemValidator.validate(item))) {
                return false
            }
        }
        if ((typeof obj['storefront'] !== 'undefined') && !(typeof obj['storefront'] === "string" || obj['storefront'] instanceof String)) {
            return false
        }
        return true
    }
}
