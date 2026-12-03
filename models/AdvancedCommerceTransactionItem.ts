// Copyright (c) 2026 Apple Inc. Licensed under MIT License.

import { AdvancedCommerceBundleItem, AdvancedCommerceBundleItemValidator } from "./AdvancedCommerceBundleItem"
import { AdvancedCommerceOffer, AdvancedCommerceOfferValidator } from "./AdvancedCommerceOffer"
import { AdvancedCommercePartner, AdvancedCommercePartnerValidator } from "./AdvancedCommercePartner"
import { AdvancedCommerceRefund, AdvancedCommerceRefundValidator } from "./AdvancedCommerceRefund"
import { AdvancedCommerceSeatPriceTier, AdvancedCommerceSeatPriceTierValidator } from "./AdvancedCommerceSeatPriceTier"
import { Validator } from "./Validator"

/**
 * {@link https://developer.apple.com/documentation/appstoreserverapi/advancedcommercetransactionitem advancedCommerceTransactionItem}
 */
export interface AdvancedCommerceTransactionItem {

    /**
     * {@link https://developer.apple.com/documentation/appstoreserverapi/advancedcommercesku advancedCommerceSKU}
     */
    SKU?: string

    /**
     * {@link https://developer.apple.com/documentation/appstoreserverapi/advancedcommercebundleitem advancedCommerceBundleItem}
     */
    bundleItem?: AdvancedCommerceBundleItem

    /**
     * {@link https://developer.apple.com/documentation/appstoreserverapi/advancedcommercedescription advancedCommerceDescription}
     */
    description?: string

    /**
     * {@link https://developer.apple.com/documentation/appstoreserverapi/advancedcommercedisplayname advancedCommerceDisplayName}
     */
    displayName?: string

    /**
     * {@link https://developer.apple.com/documentation/appstoreserverapi/advancedcommerceoffer advancedCommerceOffer}
     */
    offer?: AdvancedCommerceOffer

    /**
     * {@link https://developer.apple.com/documentation/appstoreserverapi/advancedcommercepartners advancedCommercePartners}
     */
    partners?: AdvancedCommercePartner[]

    /**
     * {@link https://developer.apple.com/documentation/appstoreserverapi/advancedcommerceprice advancedCommercePrice}
     */
    price?: number

    /**
     * {@link https://developer.apple.com/documentation/appstoreserverapi/advancedcommercerefunds advancedCommerceRefunds}
     */
    refunds?: AdvancedCommerceRefund[]

    /**
     * The UNIX time, in milliseconds, that the App Store refunded the transaction or revoked it from Family Sharing.
     *
     * {@link https://developer.apple.com/documentation/appstoreserverapi/revocationdate revocationDate}
     */
    revocationDate?: number

    /**
     * The price tiers that your app provides for the seats of an Advanced Commerce subscription item.
     *
     * {@link https://developer.apple.com/documentation/appstoreserverapi/advancedcommerceseatpricetiers advancedCommerceSeatPriceTiers}
     */
    seatPriceTiers?: AdvancedCommerceSeatPriceTier[]
}

export class AdvancedCommerceTransactionItemValidator implements Validator<AdvancedCommerceTransactionItem> {
    static readonly bundleItemValidator = new AdvancedCommerceBundleItemValidator()
    static readonly offerValidator = new AdvancedCommerceOfferValidator()
    static readonly partnerValidator = new AdvancedCommercePartnerValidator()
    static readonly refundValidator = new AdvancedCommerceRefundValidator()
    static readonly seatPriceTierValidator = new AdvancedCommerceSeatPriceTierValidator()
    private static readonly MAXIMUM_SEAT_PRICE_TIERS_COUNT = 5
    validate(obj: any): obj is AdvancedCommerceTransactionItem {
        if (typeof obj !== 'object' || obj === null || Array.isArray(obj)) {
            return false
        }
        if ((typeof obj['SKU'] !== 'undefined') && !(typeof obj['SKU'] === "string" || obj['SKU'] instanceof String)) {
            return false
        }
        if ((typeof obj['bundleItem'] !== 'undefined') && !(AdvancedCommerceTransactionItemValidator.bundleItemValidator.validate(obj['bundleItem']))) {
            return false
        }
        if ((typeof obj['description'] !== 'undefined') && !(typeof obj['description'] === "string" || obj['description'] instanceof String)) {
            return false
        }
        if ((typeof obj['displayName'] !== 'undefined') && !(typeof obj['displayName'] === "string" || obj['displayName'] instanceof String)) {
            return false
        }
        if ((typeof obj['offer'] !== 'undefined') && !(AdvancedCommerceTransactionItemValidator.offerValidator.validate(obj['offer']))) {
            return false
        }
        if (typeof obj['partners'] !== 'undefined') {
            if (!Array.isArray(obj['partners'])) {
                return false
            }
            for (const partner of obj['partners']) {
                if (!(AdvancedCommerceTransactionItemValidator.partnerValidator.validate(partner))) {
                    return false
                }
            }
        }
        if ((typeof obj['price'] !== 'undefined') && !(typeof obj['price'] === "number" || obj['price'] instanceof Number)) {
            return false
        }
        if (typeof obj['refunds'] !== 'undefined') {
            if (!Array.isArray(obj['refunds'])) {
                return false
            }
            for (const refund of obj['refunds']) {
                if (!(AdvancedCommerceTransactionItemValidator.refundValidator.validate(refund))) {
                    return false
                }
            }
        }
        if ((typeof obj['revocationDate'] !== 'undefined') && !(typeof obj['revocationDate'] === "number" || obj['revocationDate'] instanceof Number)) {
            return false
        }
        if (typeof obj['seatPriceTiers'] !== 'undefined') {
            if (!Array.isArray(obj['seatPriceTiers']) || obj['seatPriceTiers'].length > AdvancedCommerceTransactionItemValidator.MAXIMUM_SEAT_PRICE_TIERS_COUNT) {
                return false
            }
            for (const seatPriceTier of obj['seatPriceTiers']) {
                if (!(AdvancedCommerceTransactionItemValidator.seatPriceTierValidator.validate(seatPriceTier))) {
                    return false
                }
            }
        }
        return true
    }
}
