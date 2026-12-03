// Copyright (c) 2026 Apple Inc. Licensed under MIT License.

import { HelperValidationUtils } from "../helper_validation_utils"
import { AbstractAdvancedCommerceInAppRequest } from "./AbstractAdvancedCommerceInAppRequest"
import { AdvancedCommerceEffective, AdvancedCommerceEffectiveValidator } from "./AdvancedCommerceEffective"
import { AdvancedCommerceRequestInfo, AdvancedCommerceRequestInfoValidator } from "./AdvancedCommerceRequestInfo"
import { AdvancedCommerceSubscriptionModifyChangeItem, AdvancedCommerceSubscriptionModifyChangeItemValidator } from "./AdvancedCommerceSubscriptionModifyChangeItem"
import { Validator } from "./Validator"

/**
 * The request data your app provides to make changes to an auto-renewable subscription.
 *
 * {@link https://developer.apple.com/documentation/advancedcommerceapi/subscriptionmodifyinapprequest SubscriptionModifyInAppRequest}
 */
export interface AdvancedCommerceSubscriptionModifyInAppRequest extends AbstractAdvancedCommerceInAppRequest {

    /**
     * The metadata to include in server requests.
     *
     * {@link https://developer.apple.com/documentation/advancedcommerceapi/requestinfo RequestInfo}
     */
    requestInfo: AdvancedCommerceRequestInfo

    /**
     * The data your app provides to change an item of an auto-renewable subscription.
     *
     * {@link https://developer.apple.com/documentation/advancedcommerceapi/subscriptionmodifychangeitem SubscriptionModifyChangeItem}
     */
    changeItems: AdvancedCommerceSubscriptionModifyChangeItem[]

    /**
     * The three-letter ISO 4217 currency code for the price of a product.
     *
     * {@link https://developer.apple.com/documentation/advancedcommerceapi/currency currency}
     */
    currency: string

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
     * {@link https://developer.apple.com/documentation/advancedcommerceapi/subscriptionmodifyinapprequest SubscriptionModifyInAppRequest}
     */
    operation: "MODIFY_SUBSCRIPTION"

    /**
     * A three-letter code that represents the country or region associated with the App Store storefront.
     *
     * {@link https://developer.apple.com/documentation/advancedcommerceapi/storefront storefront}
     */
    storefront?: string

    /**
     * A unique identifier that the App Store generates for a transaction.
     *
     * {@link https://developer.apple.com/documentation/advancedcommerceapi/transactionid transactionId}
     */
    transactionId: string

    /**
     * A number that represents the version of the data structure or Advanced Commerce API.
     *
     * {@link https://developer.apple.com/documentation/advancedcommerceapi/version version}
     */
    version: "2"
}

export class AdvancedCommerceSubscriptionModifyInAppRequestValidator implements Validator<AdvancedCommerceSubscriptionModifyInAppRequest> {
    static readonly requestInfoValidator = new AdvancedCommerceRequestInfoValidator()
    static readonly changeItemValidator = new AdvancedCommerceSubscriptionModifyChangeItemValidator()
    static readonly effectiveValidator = new AdvancedCommerceEffectiveValidator()
    validate(obj: any): obj is AdvancedCommerceSubscriptionModifyInAppRequest {
        if (typeof obj !== 'object' || obj === null || Array.isArray(obj)) {
            return false
        }
        if (!(AdvancedCommerceSubscriptionModifyInAppRequestValidator.requestInfoValidator.validate(obj['requestInfo']))) {
            return false
        }
        if (!HelperValidationUtils.validateItems(obj['changeItems'])) {
            return false
        }
        for (const changeItem of obj['changeItems']) {
            if (!(AdvancedCommerceSubscriptionModifyInAppRequestValidator.changeItemValidator.validate(changeItem))) {
                return false
            }
        }
        if (!(typeof obj['currency'] === "string" || obj['currency'] instanceof String)) {
            return false
        }
        if (typeof obj['displayName'] !== 'undefined' && !HelperValidationUtils.validateDisplayName(obj['displayName'])) {
            return false
        }
        if (!(AdvancedCommerceSubscriptionModifyInAppRequestValidator.effectiveValidator.validate(obj['effective']))) {
            return false
        }
        if (obj['operation'] !== "MODIFY_SUBSCRIPTION") {
            return false
        }
        if ((typeof obj['storefront'] !== 'undefined') && !(typeof obj['storefront'] === "string" || obj['storefront'] instanceof String)) {
            return false
        }
        if (!(typeof obj['transactionId'] === "string" || obj['transactionId'] instanceof String)) {
            return false
        }
        if (obj['version'] !== "2") {
            return false
        }
        return true
    }
}
