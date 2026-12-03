// Copyright (c) 2026 Apple Inc. Licensed under MIT License.

import { HelperValidationUtils } from "../helper_validation_utils"
import { Validator } from "./Validator"

/**
 * {@link https://developer.apple.com/documentation/advancedcommerceapi/changemetadatabundleitem ChangeMetadataBundleItem}
 */
export interface AdvancedCommerceChangeMetadataBundleItem {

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
}

export class AdvancedCommerceChangeMetadataBundleItemValidator implements Validator<AdvancedCommerceChangeMetadataBundleItem> {
    validate(obj: any): obj is AdvancedCommerceChangeMetadataBundleItem {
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
        return true
    }
}
