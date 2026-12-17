// Copyright (c) 2026 Apple Inc. Licensed under MIT License.

import { HelperValidationUtils } from "../helper_validation_utils"
import { AdvancedCommerceModifyBundleItem, AdvancedCommerceModifyBundleItemValidator } from "./AdvancedCommerceModifyBundleItem"
import { AdvancedCommerceOffer, AdvancedCommerceOfferValidator } from "./AdvancedCommerceOffer"
import { AdvancedCommercePartner, AdvancedCommercePartnerValidator } from "./AdvancedCommercePartner"
import { AdvancedCommercePeriod, AdvancedCommercePeriodValidator } from "./AdvancedCommercePeriod"
import { AdvancedCommerceSeatPriceTier, AdvancedCommerceSeatPriceTierValidator } from "./AdvancedCommerceSeatPriceTier"
import { Validator } from "./Validator"

/**
 * The data your app provides to change an item of an auto-renewable subscription.
 *
 * {@link https://developer.apple.com/documentation/advancedcommerceapi/subscriptionmodifychangeitem SubscriptionModifyChangeItem}
 */
export interface AdvancedCommerceSubscriptionModifyChangeItem {

    /**
     * A new SKU for the item.
     *
     * {@link https://developer.apple.com/documentation/advancedcommerceapi/sku SKU}
     */
    SKU?: string

    /**
     * {@link https://developer.apple.com/documentation/advancedcommerceapi/modifybundleitem ModifyBundleItem}
     */
    bundleItems?: AdvancedCommerceModifyBundleItem[]

    /**
     * The item’s current SKU.
     *
     * {@link https://developer.apple.com/documentation/advancedcommerceapi/sku SKU}
     */
    currentSKU: string

    /**
     * A string you provide that describes a SKU.
     *
     * {@link https://developer.apple.com/documentation/advancedcommerceapi/description description}
     */
    description: string

    /**
     * A string with a product name that you can localize and is suitable for display to customers.
     *
     * {@link https://developer.apple.com/documentation/advancedcommerceapi/displayname displayName}
     */
    displayName: string

    /**
     * The total number of seats for an item that a customer buys as a multiseat purchase, after the change.
     *
     * {@link https://developer.apple.com/documentation/advancedcommerceapi/finalquantity finalQuantity}
     */
    finalQuantity?: number

    /**
     * A discount offer for an auto-renewable subscription.
     *
     * {@link https://developer.apple.com/documentation/advancedcommerceapi/offer Offer}
     */
    offer?: AdvancedCommerceOffer

    /**
     * The identifier and name of a mini app partner associated with a purchase.
     *
     * {@link https://developer.apple.com/documentation/advancedcommerceapi/partner Partner}
     */
    partners?: AdvancedCommercePartner[]

    /**
     * The duration of a single cycle of an auto-renewable subscription.
     *
     * {@link https://developer.apple.com/documentation/advancedcommerceapi/period period}
     */
    period: AdvancedCommercePeriod | string

    /**
     * The price of the item.
     *
     * {@link https://developer.apple.com/documentation/advancedcommerceapi/price price}
     */
    price?: number

    /**
     * The volume price tiers for an item that a customer buys as a multiseat purchase, from the most expensive tier to the least expensive.
     *
     * {@link https://developer.apple.com/documentation/advancedcommerceapi/seatpricetier SeatPriceTier}
     */
    seatPriceTiers?: AdvancedCommerceSeatPriceTier[]

    /**
     * A tax code that applies to a SKU.
     *
     * {@link https://developer.apple.com/documentation/advancedcommerceapi/taxcode taxCode}
     */
    taxCode: string

    /**
     * The transaction identifier of the subscription to change.
     *
     * {@link https://developer.apple.com/documentation/advancedcommerceapi/transactionid transactionId}
     */
    transactionId?: string
}

export class AdvancedCommerceSubscriptionModifyChangeItemValidator implements Validator<AdvancedCommerceSubscriptionModifyChangeItem> {
    static readonly bundleItemValidator = new AdvancedCommerceModifyBundleItemValidator()
    static readonly offerValidator = new AdvancedCommerceOfferValidator()
    static readonly partnerValidator = new AdvancedCommercePartnerValidator()
    static readonly periodValidator = new AdvancedCommercePeriodValidator()
    static readonly seatPriceTierValidator = new AdvancedCommerceSeatPriceTierValidator()
    private static readonly MINIMUM_FINAL_QUANTITY = 1
    private static readonly MINIMUM_SEAT_PRICE_TIERS_COUNT = 1
    private static readonly MAXIMUM_SEAT_PRICE_TIERS_COUNT = 5
    validate(obj: any): obj is AdvancedCommerceSubscriptionModifyChangeItem {
        if (typeof obj !== 'object' || obj === null || Array.isArray(obj)) {
            return false
        }
        if (typeof obj['SKU'] !== 'undefined' && !HelperValidationUtils.validateSku(obj['SKU'])) {
            return false
        }
        if (typeof obj['bundleItems'] !== 'undefined') {
            if (!Array.isArray(obj['bundleItems'])) {
                return false
            }
            for (const bundleItem of obj['bundleItems']) {
                if (!(AdvancedCommerceSubscriptionModifyChangeItemValidator.bundleItemValidator.validate(bundleItem))) {
                    return false
                }
            }
        }
        if (!HelperValidationUtils.validateSku(obj['currentSKU'])) {
            return false
        }
        if (!HelperValidationUtils.validateDescription(obj['description'])) {
            return false
        }
        if (!HelperValidationUtils.validateDisplayName(obj['displayName'])) {
            return false
        }
        if ((typeof obj['finalQuantity'] !== 'undefined') && !((typeof obj['finalQuantity'] === "number" || obj['finalQuantity'] instanceof Number) && obj['finalQuantity'].valueOf() >= AdvancedCommerceSubscriptionModifyChangeItemValidator.MINIMUM_FINAL_QUANTITY)) {
            return false
        }
        if ((typeof obj['offer'] !== 'undefined') && !(AdvancedCommerceSubscriptionModifyChangeItemValidator.offerValidator.validate(obj['offer']))) {
            return false
        }
        if (typeof obj['partners'] !== 'undefined') {
            if (!Array.isArray(obj['partners'])) {
                return false
            }
            for (const partner of obj['partners']) {
                if (!(AdvancedCommerceSubscriptionModifyChangeItemValidator.partnerValidator.validate(partner))) {
                    return false
                }
            }
        }
        if (!(AdvancedCommerceSubscriptionModifyChangeItemValidator.periodValidator.validate(obj['period']))) {
            return false
        }
        if ((typeof obj['price'] !== 'undefined') && !(typeof obj['price'] === "number" || obj['price'] instanceof Number)) {
            return false
        }
        if (typeof obj['seatPriceTiers'] !== 'undefined') {
            if (!Array.isArray(obj['seatPriceTiers']) || obj['seatPriceTiers'].length < AdvancedCommerceSubscriptionModifyChangeItemValidator.MINIMUM_SEAT_PRICE_TIERS_COUNT || obj['seatPriceTiers'].length > AdvancedCommerceSubscriptionModifyChangeItemValidator.MAXIMUM_SEAT_PRICE_TIERS_COUNT) {
                return false
            }
            for (const seatPriceTier of obj['seatPriceTiers']) {
                if (!(AdvancedCommerceSubscriptionModifyChangeItemValidator.seatPriceTierValidator.validate(seatPriceTier))) {
                    return false
                }
            }
        }
        if (!(typeof obj['taxCode'] === "string" || obj['taxCode'] instanceof String)) {
            return false
        }
        if ((typeof obj['transactionId'] !== 'undefined') && !(typeof obj['transactionId'] === "string" || obj['transactionId'] instanceof String)) {
            return false
        }
        return true
    }
}
