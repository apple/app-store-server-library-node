// Copyright (c) 2026 Apple Inc. Licensed under MIT License.

import { HelperValidationUtils } from "../helper_validation_utils"
import { AdvancedCommerceChangeMetadataBundleItem, AdvancedCommerceChangeMetadataBundleItemValidator } from "./AdvancedCommerceChangeMetadataBundleItem"
import { AdvancedCommercePartner, AdvancedCommercePartnerValidator } from "./AdvancedCommercePartner"
import { Validator } from "./Validator"

/**
 * The metadata to change for an item, specifically its SKU, description, and display name.
 *
 * {@link https://developer.apple.com/documentation/advancedcommerceapi/subscriptionchangemetadataitem SubscriptionChangeMetadataItem}
 */
export interface AdvancedCommerceSubscriptionChangeMetadataItem {

    /**
     * The new SKU of the item.
     *
     * {@link https://developer.apple.com/documentation/advancedcommerceapi/sku SKU}
     */
    SKU?: string

    /**
     * {@link https://developer.apple.com/documentation/advancedcommerceapi/changemetadatabundleitem ChangeMetadataBundleItem}
     */
    bundleItems?: AdvancedCommerceChangeMetadataBundleItem[]

    /**
     * The original SKU of the item.
     *
     * {@link https://developer.apple.com/documentation/advancedcommerceapi/sku SKU}
     */
    currentSKU: string

    /**
     * The new description for the item.
     *
     * {@link https://developer.apple.com/documentation/advancedcommerceapi/description description}
     */
    description?: string

    /**
     * The new display name for the item.
     *
     * {@link https://developer.apple.com/documentation/advancedcommerceapi/displayname displayName}
     */
    displayName?: string

    /**
     * The identifier and name of a mini app partner associated with a purchase.
     *
     * {@link https://developer.apple.com/documentation/advancedcommerceapi/partner Partner}
     */
    partners?: AdvancedCommercePartner[]

    /**
     * A tax code that applies to a SKU.
     *
     * {@link https://developer.apple.com/documentation/advancedcommerceapi/taxcode taxCode}
     */
    taxCode?: string
}

export class AdvancedCommerceSubscriptionChangeMetadataItemValidator implements Validator<AdvancedCommerceSubscriptionChangeMetadataItem> {
    static readonly bundleItemValidator = new AdvancedCommerceChangeMetadataBundleItemValidator()
    static readonly partnerValidator = new AdvancedCommercePartnerValidator()
    validate(obj: any): obj is AdvancedCommerceSubscriptionChangeMetadataItem {
        if (typeof obj !== 'object' || obj === null || Array.isArray(obj)) {
            return false
        }
        if (typeof obj['SKU'] !== 'undefined' && !HelperValidationUtils.validateSku(obj['SKU'])) {
            return false
        }
        if (typeof obj['bundleItems'] !== 'undefined') {
            if (!HelperValidationUtils.validateItems(obj['bundleItems'])) {
                return false
            }
            for (const bundleItem of obj['bundleItems']) {
                if (!(AdvancedCommerceSubscriptionChangeMetadataItemValidator.bundleItemValidator.validate(bundleItem))) {
                    return false
                }
            }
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
        if (typeof obj['partners'] !== 'undefined') {
            if (!HelperValidationUtils.validateItems(obj['partners'])) {
                return false
            }
            for (const partner of obj['partners']) {
                if (!(AdvancedCommerceSubscriptionChangeMetadataItemValidator.partnerValidator.validate(partner))) {
                    return false
                }
            }
        }
        if ((typeof obj['taxCode'] !== 'undefined') && !(typeof obj['taxCode'] === "string" || obj['taxCode'] instanceof String)) {
            return false
        }
        return true
    }
}
