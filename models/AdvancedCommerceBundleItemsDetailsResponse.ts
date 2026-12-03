// Copyright (c) 2026 Apple Inc. Licensed under MIT License.

import { AdvancedCommerceBundleItemsDetailsItem, AdvancedCommerceBundleItemsDetailsItemValidator } from "./AdvancedCommerceBundleItemsDetailsItem"
import { Validator } from "./Validator"

/**
 * {@link https://developer.apple.com/documentation/advancedcommerceapi/bundleitemsdetailsresponse BundleItemsDetailsResponse}
 */
export interface AdvancedCommerceBundleItemsDetailsResponse {

    /**
     * {@link https://developer.apple.com/documentation/advancedcommerceapi/bundleitemsdetailsitem BundleItemsDetailsItem}
     */
    items: AdvancedCommerceBundleItemsDetailsItem[]
}

export class AdvancedCommerceBundleItemsDetailsResponseValidator implements Validator<AdvancedCommerceBundleItemsDetailsResponse> {
    static readonly itemValidator = new AdvancedCommerceBundleItemsDetailsItemValidator()
    validate(obj: any): obj is AdvancedCommerceBundleItemsDetailsResponse {
        if (typeof obj !== 'object' || obj === null || Array.isArray(obj)) {
            return false
        }
        if (!Array.isArray(obj['items'])) {
            return false
        }
        for (const item of obj['items']) {
            if (!(AdvancedCommerceBundleItemsDetailsResponseValidator.itemValidator.validate(item))) {
                return false
            }
        }
        return true
    }
}
