// Copyright (c) 2026 Apple Inc. Licensed under MIT License.

import { HelperValidationUtils } from "../helper_validation_utils"
import { AdvancedCommerceRequest } from "./AdvancedCommerceRequest"
import { AdvancedCommerceRequestInfo, AdvancedCommerceRequestInfoValidator } from "./AdvancedCommerceRequestInfo"
import { AdvancedCommerceSubscriptionMigrateDescriptors, AdvancedCommerceSubscriptionMigrateDescriptorsValidator } from "./AdvancedCommerceSubscriptionMigrateDescriptors"
import { AdvancedCommerceSubscriptionMigrateItemV1, AdvancedCommerceSubscriptionMigrateItemV1Validator } from "./AdvancedCommerceSubscriptionMigrateItemV1"
import { AdvancedCommerceSubscriptionMigrateRenewalItem, AdvancedCommerceSubscriptionMigrateRenewalItemValidator } from "./AdvancedCommerceSubscriptionMigrateRenewalItem"
import { Validator } from "./Validator"

/**
 * {@link https://developer.apple.com/documentation/advancedcommerceapi/subscriptionmigraterequestv1 SubscriptionMigrateRequestV1}
 */
export interface AdvancedCommerceSubscriptionMigrateRequestV1 extends AdvancedCommerceRequest {

    /**
     * The metadata to include in server requests.
     *
     * {@link https://developer.apple.com/documentation/advancedcommerceapi/requestinfo RequestInfo}
     */
    requestInfo: AdvancedCommerceRequestInfo

    /**
     * The description and display name of the subscription to migrate to that you manage.
     *
     * {@link https://developer.apple.com/documentation/advancedcommerceapi/subscriptionmigratedescriptors SubscriptionMigrateDescriptors}
     */
    descriptors: AdvancedCommerceSubscriptionMigrateDescriptors

    /**
     * {@link https://developer.apple.com/documentation/advancedcommerceapi/subscriptionmigrateitemv1 SubscriptionMigrateItemV1}
     */
    items: AdvancedCommerceSubscriptionMigrateItemV1[]

    /**
     * The item information that replaces a migrated subscription item when the subscription renews.
     *
     * {@link https://developer.apple.com/documentation/advancedcommerceapi/subscriptionmigraterenewalitem SubscriptionMigrateRenewalItem}
     */
    renewalItems?: AdvancedCommerceSubscriptionMigrateRenewalItem[]

    /**
     * A three-letter code that represents the country or region associated with the App Store storefront.
     *
     * {@link https://developer.apple.com/documentation/advancedcommerceapi/storefront storefront}
     */
    storefront?: string

    /**
     * A generic product identifier that represents all Advanced Commerce API products to App Store Connect, which you use when you migrate a product.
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

export class AdvancedCommerceSubscriptionMigrateRequestV1Validator implements Validator<AdvancedCommerceSubscriptionMigrateRequestV1> {
    static readonly requestInfoValidator = new AdvancedCommerceRequestInfoValidator()
    static readonly descriptorsValidator = new AdvancedCommerceSubscriptionMigrateDescriptorsValidator()
    static readonly itemValidator = new AdvancedCommerceSubscriptionMigrateItemV1Validator()
    static readonly renewalItemValidator = new AdvancedCommerceSubscriptionMigrateRenewalItemValidator()
    validate(obj: any): obj is AdvancedCommerceSubscriptionMigrateRequestV1 {
        if (typeof obj !== 'object' || obj === null || Array.isArray(obj)) {
            return false
        }
        if (!(AdvancedCommerceSubscriptionMigrateRequestV1Validator.requestInfoValidator.validate(obj['requestInfo']))) {
            return false
        }
        if (!(AdvancedCommerceSubscriptionMigrateRequestV1Validator.descriptorsValidator.validate(obj['descriptors']))) {
            return false
        }
        if (!HelperValidationUtils.validateItems(obj['items'])) {
            return false
        }
        for (const item of obj['items']) {
            if (!(AdvancedCommerceSubscriptionMigrateRequestV1Validator.itemValidator.validate(item))) {
                return false
            }
        }
        if (typeof obj['renewalItems'] !== 'undefined') {
            if (!HelperValidationUtils.validateItems(obj['renewalItems'])) {
                return false
            }
            for (const renewalItem of obj['renewalItems']) {
                if (!(AdvancedCommerceSubscriptionMigrateRequestV1Validator.renewalItemValidator.validate(renewalItem))) {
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
