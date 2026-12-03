// Copyright (c) 2026 Apple Inc. Licensed under MIT License.

import { AdvancedCommerceBundleItem, AdvancedCommerceBundleItemValidator } from "./AdvancedCommerceBundleItem"
import { AdvancedCommerceOffer, AdvancedCommerceOfferValidator } from "./AdvancedCommerceOffer"
import { AdvancedCommercePartner, AdvancedCommercePartnerValidator } from "./AdvancedCommercePartner"
import { AdvancedCommercePriceIncreaseInfo, AdvancedCommercePriceIncreaseInfoValidator } from "./AdvancedCommercePriceIncreaseInfo"
import { AdvancedCommerceSeatPriceTier, AdvancedCommerceSeatPriceTierValidator } from "./AdvancedCommerceSeatPriceTier"
import { Validator } from "./Validator"

/**
 * {@link https://developer.apple.com/documentation/appstoreserverapi/advancedcommercerenewalitem advancedCommerceRenewalItem}
 */
export interface AdvancedCommerceRenewalItem {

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
     * {@link https://developer.apple.com/documentation/appstoreserverapi/advancedcommercepriceincreaseinfo advancedCommercePriceIncreaseInfo}
     */
    priceIncreaseInfo?: AdvancedCommercePriceIncreaseInfo

    /**
     * The price tiers that your app provides for the seats of an Advanced Commerce subscription item.
     *
     * {@link https://developer.apple.com/documentation/appstoreserverapi/advancedcommerceseatpricetiers advancedCommerceSeatPriceTiers}
     */
    seatRenewalPriceTiers?: AdvancedCommerceSeatPriceTier[]
}

export class AdvancedCommerceRenewalItemValidator implements Validator<AdvancedCommerceRenewalItem> {
    static readonly bundleItemValidator = new AdvancedCommerceBundleItemValidator()
    static readonly offerValidator = new AdvancedCommerceOfferValidator()
    static readonly partnerValidator = new AdvancedCommercePartnerValidator()
    static readonly priceIncreaseInfoValidator = new AdvancedCommercePriceIncreaseInfoValidator()
    static readonly seatRenewalPriceTierValidator = new AdvancedCommerceSeatPriceTierValidator()
    private static readonly MAXIMUM_SEAT_RENEWAL_PRICE_TIERS_COUNT = 5
    validate(obj: any): obj is AdvancedCommerceRenewalItem {
        if (typeof obj !== 'object' || obj === null || Array.isArray(obj)) {
            return false
        }
        if ((typeof obj['SKU'] !== 'undefined') && !(typeof obj['SKU'] === "string" || obj['SKU'] instanceof String)) {
            return false
        }
        if ((typeof obj['bundleItem'] !== 'undefined') && !(AdvancedCommerceRenewalItemValidator.bundleItemValidator.validate(obj['bundleItem']))) {
            return false
        }
        if ((typeof obj['description'] !== 'undefined') && !(typeof obj['description'] === "string" || obj['description'] instanceof String)) {
            return false
        }
        if ((typeof obj['displayName'] !== 'undefined') && !(typeof obj['displayName'] === "string" || obj['displayName'] instanceof String)) {
            return false
        }
        if ((typeof obj['offer'] !== 'undefined') && !(AdvancedCommerceRenewalItemValidator.offerValidator.validate(obj['offer']))) {
            return false
        }
        if (typeof obj['partners'] !== 'undefined') {
            if (!Array.isArray(obj['partners'])) {
                return false
            }
            for (const partner of obj['partners']) {
                if (!(AdvancedCommerceRenewalItemValidator.partnerValidator.validate(partner))) {
                    return false
                }
            }
        }
        if ((typeof obj['price'] !== 'undefined') && !(typeof obj['price'] === "number" || obj['price'] instanceof Number)) {
            return false
        }
        if ((typeof obj['priceIncreaseInfo'] !== 'undefined') && !(AdvancedCommerceRenewalItemValidator.priceIncreaseInfoValidator.validate(obj['priceIncreaseInfo']))) {
            return false
        }
        if (typeof obj['seatRenewalPriceTiers'] !== 'undefined') {
            if (!Array.isArray(obj['seatRenewalPriceTiers']) || obj['seatRenewalPriceTiers'].length > AdvancedCommerceRenewalItemValidator.MAXIMUM_SEAT_RENEWAL_PRICE_TIERS_COUNT) {
                return false
            }
            for (const seatRenewalPriceTier of obj['seatRenewalPriceTiers']) {
                if (!(AdvancedCommerceRenewalItemValidator.seatRenewalPriceTierValidator.validate(seatRenewalPriceTier))) {
                    return false
                }
            }
        }
        return true
    }
}
