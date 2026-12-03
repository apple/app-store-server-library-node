// Copyright (c) 2026 Apple Inc. Licensed under MIT License.

import { HelperValidationUtils } from "../helper_validation_utils"
import { AdvancedCommerceRequest } from "./AdvancedCommerceRequest"
import { AdvancedCommerceRequestInfo, AdvancedCommerceRequestInfoValidator } from "./AdvancedCommerceRequestInfo"
import { AdvancedCommerceSubscriptionChangeMetadataDescriptors, AdvancedCommerceSubscriptionChangeMetadataDescriptorsValidator } from "./AdvancedCommerceSubscriptionChangeMetadataDescriptors"
import { AdvancedCommerceSubscriptionChangeMetadataItemV1, AdvancedCommerceSubscriptionChangeMetadataItemV1Validator } from "./AdvancedCommerceSubscriptionChangeMetadataItemV1"
import { Validator } from "./Validator"

/**
 * {@link https://developer.apple.com/documentation/advancedcommerceapi/subscriptionchangemetadatarequestv1 SubscriptionChangeMetadataRequestV1}
 */
export interface AdvancedCommerceSubscriptionChangeMetadataRequestV1 extends AdvancedCommerceRequest {

    /**
     * The metadata to include in server requests.
     *
     * {@link https://developer.apple.com/documentation/advancedcommerceapi/requestinfo RequestInfo}
     */
    requestInfo: AdvancedCommerceRequestInfo

    /**
     * The subscription metadata to change, specifically the description and display name.
     *
     * {@link https://developer.apple.com/documentation/advancedcommerceapi/subscriptionchangemetadatadescriptors SubscriptionChangeMetadataDescriptors}
     */
    descriptors?: AdvancedCommerceSubscriptionChangeMetadataDescriptors

    /**
     * {@link https://developer.apple.com/documentation/advancedcommerceapi/subscriptionchangemetadataitemv1 SubscriptionChangeMetadataItemV1}
     */
    items?: AdvancedCommerceSubscriptionChangeMetadataItemV1[]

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
    taxCode?: string
}

export class AdvancedCommerceSubscriptionChangeMetadataRequestV1Validator implements Validator<AdvancedCommerceSubscriptionChangeMetadataRequestV1> {
    static readonly requestInfoValidator = new AdvancedCommerceRequestInfoValidator()
    static readonly descriptorsValidator = new AdvancedCommerceSubscriptionChangeMetadataDescriptorsValidator()
    static readonly itemValidator = new AdvancedCommerceSubscriptionChangeMetadataItemV1Validator()
    validate(obj: any): obj is AdvancedCommerceSubscriptionChangeMetadataRequestV1 {
        if (typeof obj !== 'object' || obj === null || Array.isArray(obj)) {
            return false
        }
        if (!(AdvancedCommerceSubscriptionChangeMetadataRequestV1Validator.requestInfoValidator.validate(obj['requestInfo']))) {
            return false
        }
        if ((typeof obj['descriptors'] !== 'undefined') && !(AdvancedCommerceSubscriptionChangeMetadataRequestV1Validator.descriptorsValidator.validate(obj['descriptors']))) {
            return false
        }
        if (typeof obj['items'] !== 'undefined') {
            if (!HelperValidationUtils.validateItems(obj['items'])) {
                return false
            }
            for (const item of obj['items']) {
                if (!(AdvancedCommerceSubscriptionChangeMetadataRequestV1Validator.itemValidator.validate(item))) {
                    return false
                }
            }
        }
        if ((typeof obj['storefront'] !== 'undefined') && !(typeof obj['storefront'] === "string" || obj['storefront'] instanceof String)) {
            return false
        }
        if ((typeof obj['taxCode'] !== 'undefined') && !(typeof obj['taxCode'] === "string" || obj['taxCode'] instanceof String)) {
            return false
        }
        return true
    }
}
