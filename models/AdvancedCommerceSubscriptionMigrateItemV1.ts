// Copyright (c) 2026 Apple Inc. Licensed under MIT License.

import { HelperValidationUtils } from "../helper_validation_utils"
import { AbstractAdvancedCommerceItem } from "./AbstractAdvancedCommerceItem"
import { AdvancedCommercePartner, AdvancedCommercePartnerValidator } from "./AdvancedCommercePartner"
import { Validator } from "./Validator"

/**
 * {@link https://developer.apple.com/documentation/advancedcommerceapi/subscriptionmigrateitemv1 SubscriptionMigrateItemV1}
 */
export interface AdvancedCommerceSubscriptionMigrateItemV1 extends AbstractAdvancedCommerceItem {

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
     * The identifier and name of a mini app partner associated with a purchase.
     *
     * {@link https://developer.apple.com/documentation/advancedcommerceapi/partner Partner}
     */
    partners?: AdvancedCommercePartner[]
}

export class AdvancedCommerceSubscriptionMigrateItemV1Validator implements Validator<AdvancedCommerceSubscriptionMigrateItemV1> {
    static readonly partnerValidator = new AdvancedCommercePartnerValidator()
    validate(obj: any): obj is AdvancedCommerceSubscriptionMigrateItemV1 {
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
        if (typeof obj['partners'] !== 'undefined') {
            if (!HelperValidationUtils.validateItems(obj['partners'])) {
                return false
            }
            for (const partner of obj['partners']) {
                if (!(AdvancedCommerceSubscriptionMigrateItemV1Validator.partnerValidator.validate(partner))) {
                    return false
                }
            }
        }
        return true
    }
}
