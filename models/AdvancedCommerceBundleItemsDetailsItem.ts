// Copyright (c) 2026 Apple Inc. Licensed under MIT License.

import { HelperValidationUtils } from "../helper_validation_utils"
import { AdvancedCommerceBundleItemsDetailsBundleItem, AdvancedCommerceBundleItemsDetailsBundleItemValidator } from "./AdvancedCommerceBundleItemsDetailsBundleItem"
import { Validator } from "./Validator"

/**
 * {@link https://developer.apple.com/documentation/advancedcommerceapi/bundleitemsdetailsitem BundleItemsDetailsItem}
 */
export interface AdvancedCommerceBundleItemsDetailsItem {

    /**
     * The product identifier of an Apple In-App Purchase product you manage in your own system.
     *
     * {@link https://developer.apple.com/documentation/advancedcommerceapi/sku SKU}
     */
    SKU: string

    /**
     * {@link https://developer.apple.com/documentation/advancedcommerceapi/bundleitemsdetailsbundleitem BundleItemsDetailsBundleItem}
     */
    bundleItems: AdvancedCommerceBundleItemsDetailsBundleItem[]

    /**
     * {@link https://developer.apple.com/documentation/advancedcommerceapi/bundleitemsdetailsitem BundleItemsDetailsItem}
     */
    isUnbundleable: boolean
}

export class AdvancedCommerceBundleItemsDetailsItemValidator implements Validator<AdvancedCommerceBundleItemsDetailsItem> {
    static readonly bundleItemValidator = new AdvancedCommerceBundleItemsDetailsBundleItemValidator()
    validate(obj: any): obj is AdvancedCommerceBundleItemsDetailsItem {
        if (typeof obj !== 'object' || obj === null || Array.isArray(obj)) {
            return false
        }
        if (!HelperValidationUtils.validateSku(obj['SKU'])) {
            return false
        }
        if (!Array.isArray(obj['bundleItems'])) {
            return false
        }
        for (const bundleItem of obj['bundleItems']) {
            if (!(AdvancedCommerceBundleItemsDetailsItemValidator.bundleItemValidator.validate(bundleItem))) {
                return false
            }
        }
        if (!(typeof obj['isUnbundleable'] === "boolean" || obj['isUnbundleable'] instanceof Boolean)) {
            return false
        }
        return true
    }
}
