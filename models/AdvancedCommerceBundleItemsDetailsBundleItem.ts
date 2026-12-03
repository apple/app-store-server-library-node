// Copyright (c) 2026 Apple Inc. Licensed under MIT License.

import { HelperValidationUtils } from "../helper_validation_utils"
import { Validator } from "./Validator"

/**
 * {@link https://developer.apple.com/documentation/advancedcommerceapi/bundleitemsdetailsbundleitem BundleItemsDetailsBundleItem}
 */
export interface AdvancedCommerceBundleItemsDetailsBundleItem {

    /**
     * The product identifier of an Apple In-App Purchase product you manage in your own system.
     *
     * {@link https://developer.apple.com/documentation/advancedcommerceapi/sku SKU}
     */
    SKU: string

    /**
     * {@link https://developer.apple.com/documentation/advancedcommerceapi/bundleitemsdetailsbundleitem BundleItemsDetailsBundleItem}
     */
    appAppleId?: number

    /**
     * {@link https://developer.apple.com/documentation/advancedcommerceapi/bundleitemsdetailsbundleitem BundleItemsDetailsBundleItem}
     */
    appleProductId?: string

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
     * A price, in milliunits of a currency, for an Advanced Commerce API SKU.
     *
     * {@link https://developer.apple.com/documentation/advancedcommerceapi/price price}
     */
    price: number

    /**
     * A tax code that applies to a SKU.
     *
     * {@link https://developer.apple.com/documentation/advancedcommerceapi/taxcode taxCode}
     */
    taxCode: string
}

export class AdvancedCommerceBundleItemsDetailsBundleItemValidator implements Validator<AdvancedCommerceBundleItemsDetailsBundleItem> {
    validate(obj: any): obj is AdvancedCommerceBundleItemsDetailsBundleItem {
        if (typeof obj !== 'object' || obj === null || Array.isArray(obj)) {
            return false
        }
        if (!HelperValidationUtils.validateSku(obj['SKU'])) {
            return false
        }
        if ((typeof obj['appAppleId'] !== 'undefined') && !(typeof obj['appAppleId'] === "number" || obj['appAppleId'] instanceof Number)) {
            return false
        }
        if ((typeof obj['appleProductId'] !== 'undefined') && !(typeof obj['appleProductId'] === "string" || obj['appleProductId'] instanceof String)) {
            return false
        }
        if (!HelperValidationUtils.validateDescription(obj['description'])) {
            return false
        }
        if (!HelperValidationUtils.validateDisplayName(obj['displayName'])) {
            return false
        }
        if (!(typeof obj['price'] === "number" || obj['price'] instanceof Number)) {
            return false
        }
        if (!(typeof obj['taxCode'] === "string" || obj['taxCode'] instanceof String)) {
            return false
        }
        return true
    }
}
