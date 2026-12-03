// Copyright (c) 2026 Apple Inc. Licensed under MIT License.

import { HelperValidationUtils } from "../helper_validation_utils"
import { AbstractAdvancedCommerceItem } from "./AbstractAdvancedCommerceItem"
import { AdvancedCommerceEffective, AdvancedCommerceEffectiveValidator } from "./AdvancedCommerceEffective"
import { AdvancedCommerceOfferV1, AdvancedCommerceOfferV1Validator } from "./AdvancedCommerceOfferV1"
import { AdvancedCommercePartner, AdvancedCommercePartnerValidator } from "./AdvancedCommercePartner"
import { AdvancedCommerceReason, AdvancedCommerceReasonValidator } from "./AdvancedCommerceReason"
import { Validator } from "./Validator"

/**
 * {@link https://developer.apple.com/documentation/advancedcommerceapi/subscriptionmodifychangeitemv1 SubscriptionModifyChangeItemV1}
 */
export interface AdvancedCommerceSubscriptionModifyChangeItemV1 extends AbstractAdvancedCommerceItem {

    /**
     * The product identifier of an Apple In-App Purchase product you manage in your own system.
     *
     * {@link https://developer.apple.com/documentation/advancedcommerceapi/sku SKU}
     */
    SKU: string

    /**
     * A string you provide that describes a SKU.
     *
     * {@link https://developer.apple.com/documentation/advancedcommerceapi/description description}
     */
    description: string

    /**
     * A string with a product name that you can localize and is suitable for display to customers.
     *
     * {@link https://developer.apple.com/documentation/advancedcommerceapi/displayname displayName}
     */
    displayName: string

    /**
     * The product identifier of an Apple In-App Purchase product you manage in your own system.
     *
     * {@link https://developer.apple.com/documentation/advancedcommerceapi/sku SKU}
     */
    currentSKU: string

    /**
     * A string value that indicates when a requested change to an auto-renewable subscription goes into effect.
     *
     * {@link https://developer.apple.com/documentation/advancedcommerceapi/effective effective}
     */
    effective: AdvancedCommerceEffective | string

    /**
     * {@link https://developer.apple.com/documentation/advancedcommerceapi/offerv1 OfferV1}
     */
    offer?: AdvancedCommerceOfferV1

    /**
     * The identifier and name of a mini app partner associated with a purchase.
     *
     * {@link https://developer.apple.com/documentation/advancedcommerceapi/partner Partner}
     */
    partners?: AdvancedCommercePartner[]

    /**
     * A price, in milliunits of a currency, for an Advanced Commerce API SKU.
     *
     * {@link https://developer.apple.com/documentation/advancedcommerceapi/price price}
     */
    price?: number

    /**
     * A prorated price, in milliunits of a currency, for an Advanced Commerce API SKU.
     *
     * {@link https://developer.apple.com/documentation/advancedcommerceapi/proratedprice proratedPrice}
     */
    proratedPrice?: number

    /**
     * {@link https://developer.apple.com/documentation/advancedcommerceapi/subscriptionmodifychangeitemv1 SubscriptionModifyChangeItemV1}
     */
    reason: AdvancedCommerceReason | string
}

export class AdvancedCommerceSubscriptionModifyChangeItemV1Validator implements Validator<AdvancedCommerceSubscriptionModifyChangeItemV1> {
    static readonly effectiveValidator = new AdvancedCommerceEffectiveValidator()
    static readonly offerValidator = new AdvancedCommerceOfferV1Validator()
    static readonly partnerValidator = new AdvancedCommercePartnerValidator()
    static readonly reasonValidator = new AdvancedCommerceReasonValidator()
    validate(obj: any): obj is AdvancedCommerceSubscriptionModifyChangeItemV1 {
        if (typeof obj !== 'object' || obj === null || Array.isArray(obj)) {
            return false
        }
        if (!HelperValidationUtils.validateSku(obj['SKU'])) {
            return false
        }
        if (!HelperValidationUtils.validateDescription(obj['description'])) {
            return false
        }
        if (!HelperValidationUtils.validateDisplayName(obj['displayName'])) {
            return false
        }
        if (!HelperValidationUtils.validateSku(obj['currentSKU'])) {
            return false
        }
        if (!(AdvancedCommerceSubscriptionModifyChangeItemV1Validator.effectiveValidator.validate(obj['effective']))) {
            return false
        }
        if ((typeof obj['offer'] !== 'undefined') && !(AdvancedCommerceSubscriptionModifyChangeItemV1Validator.offerValidator.validate(obj['offer']))) {
            return false
        }
        if (typeof obj['partners'] !== 'undefined') {
            if (!HelperValidationUtils.validateItems(obj['partners'])) {
                return false
            }
            for (const partner of obj['partners']) {
                if (!(AdvancedCommerceSubscriptionModifyChangeItemV1Validator.partnerValidator.validate(partner))) {
                    return false
                }
            }
        }
        if ((typeof obj['price'] !== 'undefined') && !(typeof obj['price'] === "number" || obj['price'] instanceof Number)) {
            return false
        }
        if ((typeof obj['proratedPrice'] !== 'undefined') && !(typeof obj['proratedPrice'] === "number" || obj['proratedPrice'] instanceof Number)) {
            return false
        }
        if (!(AdvancedCommerceSubscriptionModifyChangeItemV1Validator.reasonValidator.validate(obj['reason']))) {
            return false
        }
        return true
    }
}
