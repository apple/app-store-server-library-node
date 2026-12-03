// Copyright (c) 2026 Apple Inc. Licensed under MIT License.

import { HelperValidationUtils } from "../helper_validation_utils"
import { AdvancedCommerceRefundReason, AdvancedCommerceRefundReasonValidator } from "./AdvancedCommerceRefundReason"
import { AdvancedCommerceRefundType, AdvancedCommerceRefundTypeValidator } from "./AdvancedCommerceRefundType"
import { Validator } from "./Validator"

/**
 * Information about the item to refund, such as its SKU, the type of refund, and whether to revoke entitlement.
 *
 * {@link https://developer.apple.com/documentation/advancedcommerceapi/refunditem RefundItem}
 */
export interface AdvancedCommerceRefundItem {

    /**
     * The product identifier of an Apple In-App Purchase product you manage in your own system.
     *
     * {@link https://developer.apple.com/documentation/advancedcommerceapi/sku SKU}
     */
    SKU: string

    /**
     * A refund amount, in milliunits of the currency.
     *
     * {@link https://developer.apple.com/documentation/advancedcommerceapi/refundamount refundAmount}
     */
    refundAmount?: number

    /**
     * A reason to request a refund.
     *
     * {@link https://developer.apple.com/documentation/advancedcommerceapi/refundreason refundReason}
     */
    refundReason: AdvancedCommerceRefundReason | string

    /**
     * {@link https://developer.apple.com/documentation/advancedcommerceapi/refunditem RefundItem}
     */
    refundType: AdvancedCommerceRefundType | string

    /**
     * {@link https://developer.apple.com/documentation/advancedcommerceapi/refunditem RefundItem}
     */
    revoke: boolean
}

export class AdvancedCommerceRefundItemValidator implements Validator<AdvancedCommerceRefundItem> {
    static readonly refundReasonValidator = new AdvancedCommerceRefundReasonValidator()
    static readonly refundTypeValidator = new AdvancedCommerceRefundTypeValidator()
    validate(obj: any): obj is AdvancedCommerceRefundItem {
        if (typeof obj !== 'object' || obj === null || Array.isArray(obj)) {
            return false
        }
        if (!HelperValidationUtils.validateSku(obj['SKU'])) {
            return false
        }
        if ((typeof obj['refundAmount'] !== 'undefined') && !(typeof obj['refundAmount'] === "number" || obj['refundAmount'] instanceof Number)) {
            return false
        }
        if (!(AdvancedCommerceRefundItemValidator.refundReasonValidator.validate(obj['refundReason']))) {
            return false
        }
        if (!(AdvancedCommerceRefundItemValidator.refundTypeValidator.validate(obj['refundType']))) {
            return false
        }
        if (!(typeof obj['revoke'] === "boolean" || obj['revoke'] instanceof Boolean)) {
            return false
        }
        return true
    }
}
