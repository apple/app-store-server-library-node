// Copyright (c) 2026 Apple Inc. Licensed under MIT License.

import { AbstractAdvancedCommerceInAppRequest } from "./AbstractAdvancedCommerceInAppRequest"
import { AdvancedCommerceOneTimeChargeItemV1, AdvancedCommerceOneTimeChargeItemV1Validator } from "./AdvancedCommerceOneTimeChargeItemV1"
import { AdvancedCommerceRequestInfo, AdvancedCommerceRequestInfoValidator } from "./AdvancedCommerceRequestInfo"
import { Validator } from "./Validator"

/**
 * {@link https://developer.apple.com/documentation/advancedcommerceapi/onetimechargecreaterequestv1 OneTimeChargeCreateRequestV1}
 */
export interface AdvancedCommerceOneTimeChargeCreateRequestV1 extends AbstractAdvancedCommerceInAppRequest {

    /**
     * The metadata to include in server requests.
     *
     * {@link https://developer.apple.com/documentation/advancedcommerceapi/requestinfo RequestInfo}
     */
    requestInfo: AdvancedCommerceRequestInfo

    /**
     * The three-letter ISO 4217 currency code for the price of a product.
     *
     * {@link https://developer.apple.com/documentation/advancedcommerceapi/currency currency}
     */
    currency: string

    /**
     * {@link https://developer.apple.com/documentation/advancedcommerceapi/onetimechargeitemv1 OneTimeChargeItemV1}
     */
    item: AdvancedCommerceOneTimeChargeItemV1

    /**
     * {@link https://developer.apple.com/documentation/advancedcommerceapi/onetimechargecreaterequestv1 OneTimeChargeCreateRequestV1}
     */
    operation: "CREATE_ONE_TIME_CHARGE"

    /**
     * A three-letter code that represents the country or region associated with the App Store storefront.
     *
     * {@link https://developer.apple.com/documentation/advancedcommerceapi/storefront storefront}
     */
    storefront?: string

    /**
     * A tax code that applies to a SKU.
     *
     * {@link https://developer.apple.com/documentation/advancedcommerceapi/taxcode taxCode}
     */
    taxCode: string

    /**
     * A number that represents the version of the data structure or Advanced Commerce API.
     *
     * {@link https://developer.apple.com/documentation/advancedcommerceapi/versionv1 versionV1}
     */
    version: "1"
}

export class AdvancedCommerceOneTimeChargeCreateRequestV1Validator implements Validator<AdvancedCommerceOneTimeChargeCreateRequestV1> {
    static readonly requestInfoValidator = new AdvancedCommerceRequestInfoValidator()
    static readonly itemValidator = new AdvancedCommerceOneTimeChargeItemV1Validator()
    validate(obj: any): obj is AdvancedCommerceOneTimeChargeCreateRequestV1 {
        if (typeof obj !== 'object' || obj === null || Array.isArray(obj)) {
            return false
        }
        if (!(AdvancedCommerceOneTimeChargeCreateRequestV1Validator.requestInfoValidator.validate(obj['requestInfo']))) {
            return false
        }
        if (!(typeof obj['currency'] === "string" || obj['currency'] instanceof String)) {
            return false
        }
        if (!(AdvancedCommerceOneTimeChargeCreateRequestV1Validator.itemValidator.validate(obj['item']))) {
            return false
        }
        if (obj['operation'] !== "CREATE_ONE_TIME_CHARGE") {
            return false
        }
        if ((typeof obj['storefront'] !== 'undefined') && !(typeof obj['storefront'] === "string" || obj['storefront'] instanceof String)) {
            return false
        }
        if (!(typeof obj['taxCode'] === "string" || obj['taxCode'] instanceof String)) {
            return false
        }
        if (obj['version'] !== "1") {
            return false
        }
        return true
    }
}
