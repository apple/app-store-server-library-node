// Copyright (c) 2026 Apple Inc. Licensed under MIT License.

import { HelperValidationUtils } from "../helper_validation_utils"
import { AdvancedCommerceOfferPeriod, AdvancedCommerceOfferPeriodValidator } from "./AdvancedCommerceOfferPeriod"
import { AdvancedCommerceOfferReason, AdvancedCommerceOfferReasonValidator } from "./AdvancedCommerceOfferReason"
import { Validator } from "./Validator"

/**
 * {@link https://developer.apple.com/documentation/advancedcommerceapi/offerv1 OfferV1}
 */
export interface AdvancedCommerceOfferV1 {

    /**
     * {@link https://developer.apple.com/documentation/advancedcommerceapi/offerv1 OfferV1}
     */
    period: AdvancedCommerceOfferPeriod | string

    /**
     * {@link https://developer.apple.com/documentation/advancedcommerceapi/offerv1 OfferV1}
     */
    periodCount: number

    /**
     * A price, in milliunits of a currency, for an Advanced Commerce API SKU.
     *
     * {@link https://developer.apple.com/documentation/advancedcommerceapi/price price}
     */
    price: number

    /**
     * {@link https://developer.apple.com/documentation/advancedcommerceapi/offerv1 OfferV1}
     */
    reason: AdvancedCommerceOfferReason | string
}

export class AdvancedCommerceOfferV1Validator implements Validator<AdvancedCommerceOfferV1> {
    static readonly periodValidator = new AdvancedCommerceOfferPeriodValidator()
    static readonly reasonValidator = new AdvancedCommerceOfferReasonValidator()
    validate(obj: any): obj is AdvancedCommerceOfferV1 {
        if (typeof obj !== 'object' || obj === null || Array.isArray(obj)) {
            return false
        }
        if (!(AdvancedCommerceOfferV1Validator.periodValidator.validate(obj['period']))) {
            return false
        }
        if (!HelperValidationUtils.validatePeriodCount(obj['periodCount'])) {
            return false
        }
        if (!(typeof obj['price'] === "number" || obj['price'] instanceof Number)) {
            return false
        }
        if (!(AdvancedCommerceOfferV1Validator.reasonValidator.validate(obj['reason']))) {
            return false
        }
        return true
    }
}
