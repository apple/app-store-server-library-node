// Copyright (c) 2026 Apple Inc. Licensed under MIT License.

import { HelperValidationUtils } from "../helper_validation_utils"
import { AdvancedCommerceEffective, AdvancedCommerceEffectiveValidator } from "./AdvancedCommerceEffective"
import { AdvancedCommercePartner, AdvancedCommercePartnerValidator } from "./AdvancedCommercePartner"
import { Validator } from "./Validator"

/**
 * {@link https://developer.apple.com/documentation/advancedcommerceapi/subscriptionchangemetadataitemv1 SubscriptionChangeMetadataItemV1}
 */
export interface AdvancedCommerceSubscriptionChangeMetadataItemV1 {

    /**
     * The product identifier of an Apple In-App Purchase product you manage in your own system.
     *
     * {@link https://developer.apple.com/documentation/advancedcommerceapi/sku SKU}
     */
    SKU?: string

    /**
     * The product identifier of an Apple In-App Purchase product you manage in your own system.
     *
     * {@link https://developer.apple.com/documentation/advancedcommerceapi/sku SKU}
     */
    currentSKU: string

    /**
     * A string you provide that describes a SKU.
     *
     * {@link https://developer.apple.com/documentation/advancedcommerceapi/description description}
     */
    description?: string

    /**
     * A string with a product name that you can localize and is suitable for display to customers.
     *
     * {@link https://developer.apple.com/documentation/advancedcommerceapi/displayname displayName}
     */
    displayName?: string

    /**
     * A string value that indicates when a requested change to an auto-renewable subscription goes into effect.
     *
     * {@link https://developer.apple.com/documentation/advancedcommerceapi/effective effective}
     */
    effective: AdvancedCommerceEffective | string

    /**
     * The identifier and name of a mini app partner associated with a purchase.
     *
     * {@link https://developer.apple.com/documentation/advancedcommerceapi/partner Partner}
     */
    partners?: AdvancedCommercePartner[]
}

export class AdvancedCommerceSubscriptionChangeMetadataItemV1Validator implements Validator<AdvancedCommerceSubscriptionChangeMetadataItemV1> {
    static readonly effectiveValidator = new AdvancedCommerceEffectiveValidator()
    static readonly partnerValidator = new AdvancedCommercePartnerValidator()
    validate(obj: any): obj is AdvancedCommerceSubscriptionChangeMetadataItemV1 {
        if (typeof obj !== 'object' || obj === null || Array.isArray(obj)) {
            return false
        }
        if (typeof obj['SKU'] !== 'undefined' && !HelperValidationUtils.validateSku(obj['SKU'])) {
            return false
        }
        if (!HelperValidationUtils.validateSku(obj['currentSKU'])) {
            return false
        }
        if (typeof obj['description'] !== 'undefined' && !HelperValidationUtils.validateDescription(obj['description'])) {
            return false
        }
        if (typeof obj['displayName'] !== 'undefined' && !HelperValidationUtils.validateDisplayName(obj['displayName'])) {
            return false
        }
        if (!(AdvancedCommerceSubscriptionChangeMetadataItemV1Validator.effectiveValidator.validate(obj['effective']))) {
            return false
        }
        if (typeof obj['partners'] !== 'undefined') {
            if (!HelperValidationUtils.validateItems(obj['partners'])) {
                return false
            }
            for (const partner of obj['partners']) {
                if (!(AdvancedCommerceSubscriptionChangeMetadataItemV1Validator.partnerValidator.validate(partner))) {
                    return false
                }
            }
        }
        return true
    }
}
