// Copyright (c) 2026 Apple Inc. Licensed under MIT License.

import { HelperValidationUtils } from "../helper_validation_utils"
import { AdvancedCommerceRequest } from "./AdvancedCommerceRequest"
import { AdvancedCommerceRequestInfo, AdvancedCommerceRequestInfoValidator } from "./AdvancedCommerceRequestInfo"
import { AdvancedCommerceSubscriptionMigrateItem, AdvancedCommerceSubscriptionMigrateItemValidator } from "./AdvancedCommerceSubscriptionMigrateItem"
import { Validator } from "./Validator"

/**
 * The subscription details you provide to migrate a subscription from Apple In-App Purchase to the Advanced Commerce API, such as descriptors, items, storefront, and more.
 *
 * {@link https://developer.apple.com/documentation/advancedcommerceapi/subscriptionmigraterequest SubscriptionMigrateRequest}
 */
export interface AdvancedCommerceSubscriptionMigrateRequest extends AdvancedCommerceRequest {

    /**
     * The metadata to include in server requests.
     *
     * {@link https://developer.apple.com/documentation/advancedcommerceapi/requestinfo RequestInfo}
     */
    requestInfo: AdvancedCommerceRequestInfo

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
     * An array of one or more SKUs, along with descriptions and display names, that are included in the subscription.
     *
     * {@link https://developer.apple.com/documentation/advancedcommerceapi/subscriptionmigrateitem SubscriptionMigrateItem}
     */
    items: AdvancedCommerceSubscriptionMigrateItem[]

    /**
     * An optional array of subscription items that represents the items that renew at the next renewal period, if they differ from items.
     *
     * {@link https://developer.apple.com/documentation/advancedcommerceapi/subscriptionmigrateitem SubscriptionMigrateItem}
     */
    renewalItems?: AdvancedCommerceSubscriptionMigrateItem[]

    /**
     * A three-letter code that represents the country or region associated with the App Store storefront.
     *
     * {@link https://developer.apple.com/documentation/advancedcommerceapi/storefront storefront}
     */
    storefront?: string

    /**
     * Your generic product ID for an auto-renewable subscription.
     *
     * {@link https://developer.apple.com/documentation/advancedcommerceapi/targetproductid targetProductId}
     */
    targetProductId: string

    /**
     * A tax code that applies to a SKU.
     *
     * {@link https://developer.apple.com/documentation/advancedcommerceapi/taxcode taxCode}
     */
    taxCode: string
}

export class AdvancedCommerceSubscriptionMigrateRequestValidator implements Validator<AdvancedCommerceSubscriptionMigrateRequest> {
    static readonly requestInfoValidator = new AdvancedCommerceRequestInfoValidator()
    static readonly itemValidator = new AdvancedCommerceSubscriptionMigrateItemValidator()
    static readonly renewalItemValidator = new AdvancedCommerceSubscriptionMigrateItemValidator()
    validate(obj: any): obj is AdvancedCommerceSubscriptionMigrateRequest {
        if (typeof obj !== 'object' || obj === null || Array.isArray(obj)) {
            return false
        }
        if (!(AdvancedCommerceSubscriptionMigrateRequestValidator.requestInfoValidator.validate(obj['requestInfo']))) {
            return false
        }
        if (typeof obj['description'] !== 'undefined' && !HelperValidationUtils.validateDescription(obj['description'])) {
            return false
        }
        if (typeof obj['displayName'] !== 'undefined' && !HelperValidationUtils.validateDisplayName(obj['displayName'])) {
            return false
        }
        if (!HelperValidationUtils.validateItems(obj['items'])) {
            return false
        }
        for (const item of obj['items']) {
            if (!(AdvancedCommerceSubscriptionMigrateRequestValidator.itemValidator.validate(item))) {
                return false
            }
        }
        if (typeof obj['renewalItems'] !== 'undefined') {
            if (!HelperValidationUtils.validateItems(obj['renewalItems'])) {
                return false
            }
            for (const renewalItem of obj['renewalItems']) {
                if (!(AdvancedCommerceSubscriptionMigrateRequestValidator.renewalItemValidator.validate(renewalItem))) {
                    return false
                }
            }
        }
        if ((typeof obj['storefront'] !== 'undefined') && !(typeof obj['storefront'] === "string" || obj['storefront'] instanceof String)) {
            return false
        }
        if (!(typeof obj['targetProductId'] === "string" || obj['targetProductId'] instanceof String)) {
            return false
        }
        if (!(typeof obj['taxCode'] === "string" || obj['taxCode'] instanceof String)) {
            return false
        }
        return true
    }
}
