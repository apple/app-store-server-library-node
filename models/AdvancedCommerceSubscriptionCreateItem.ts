// Copyright (c) 2026 Apple Inc. Licensed under MIT License.

import { HelperValidationUtils } from "../helper_validation_utils"
import { AbstractAdvancedCommerceItem } from "./AbstractAdvancedCommerceItem"
import { AdvancedCommerceBundleItem, AdvancedCommerceBundleItemValidator } from "./AdvancedCommerceBundleItem"
import { AdvancedCommerceOffer, AdvancedCommerceOfferValidator } from "./AdvancedCommerceOffer"
import { AdvancedCommercePartner, AdvancedCommercePartnerValidator } from "./AdvancedCommercePartner"
import { AdvancedCommercePeriod, AdvancedCommercePeriodValidator } from "./AdvancedCommercePeriod"
import { AdvancedCommerceSeatPriceTier, AdvancedCommerceSeatPriceTierValidator } from "./AdvancedCommerceSeatPriceTier"
import { Validator } from "./Validator"

/**
 * The data that describes a subscription item.
 *
 * {@link https://developer.apple.com/documentation/advancedcommerceapi/subscriptioncreateitem SubscriptionCreateItem}
 */
export interface AdvancedCommerceSubscriptionCreateItem extends AbstractAdvancedCommerceItem {

    /**
     * The item’s product identifier, which you define.
     *
     * {@link https://developer.apple.com/documentation/advancedcommerceapi/sku SKU}
     */
    SKU: string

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
     * {@link https://developer.apple.com/documentation/advancedcommerceapi/bundleitem BundleItem}
     */
    bundleItems?: AdvancedCommerceBundleItem[]

    /**
     * The number of seats for an item that a customer buys as a multiseat purchase.
     *
     * {@link https://developer.apple.com/documentation/advancedcommerceapi/finalquantity finalQuantity}
     */
    finalQuantity?: number

    /**
     * {@link https://developer.apple.com/documentation/advancedcommerceapi/subscriptioncreateitem SubscriptionCreateItem}
     */
    isUnbundleable?: boolean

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
     * The renewal period of the item.
     *
     * {@link https://developer.apple.com/documentation/advancedcommerceapi/period period}
     */
    period?: AdvancedCommercePeriod | string

    /**
     * A unique identifier that the App Store generates for a transaction.
     *
     * {@link https://developer.apple.com/documentation/advancedcommerceapi/transactionid transactionId}
     */
    previousTransactionId?: string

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
     * The tax code for the item.
     *
     * {@link https://developer.apple.com/documentation/advancedcommerceapi/taxcode taxCode}
     */
    taxCode?: string
}

export class AdvancedCommerceSubscriptionCreateItemValidator implements Validator<AdvancedCommerceSubscriptionCreateItem> {
    static readonly bundleItemValidator = new AdvancedCommerceBundleItemValidator()
    static readonly offerValidator = new AdvancedCommerceOfferValidator()
    static readonly partnerValidator = new AdvancedCommercePartnerValidator()
    static readonly periodValidator = new AdvancedCommercePeriodValidator()
    static readonly seatPriceTierValidator = new AdvancedCommerceSeatPriceTierValidator()
    private static readonly MINIMUM_FINAL_QUANTITY = 1
    private static readonly MINIMUM_SEAT_PRICE_TIERS_COUNT = 1
    private static readonly MAXIMUM_SEAT_PRICE_TIERS_COUNT = 5
    validate(obj: any): obj is AdvancedCommerceSubscriptionCreateItem {
        if (typeof obj !== 'object' || obj === null || Array.isArray(obj)) {
            return false
        }
        if (!HelperValidationUtils.validateSku(obj['SKU'])) {
            return false
        }
        if (!HelperValidationUtils.validateDescription(obj['description'])) {
            return false
        }
        if (!HelperValidationUtils.validateDisplayName(obj['displayName'])) {
            return false
        }
        if (typeof obj['bundleItems'] !== 'undefined') {
            if (!Array.isArray(obj['bundleItems'])) {
                return false
            }
            for (const bundleItem of obj['bundleItems']) {
                if (!(AdvancedCommerceSubscriptionCreateItemValidator.bundleItemValidator.validate(bundleItem))) {
                    return false
                }
            }
        }
        if ((typeof obj['finalQuantity'] !== 'undefined') && !((typeof obj['finalQuantity'] === "number" || obj['finalQuantity'] instanceof Number) && obj['finalQuantity'].valueOf() >= AdvancedCommerceSubscriptionCreateItemValidator.MINIMUM_FINAL_QUANTITY)) {
            return false
        }
        if ((typeof obj['isUnbundleable'] !== 'undefined') && !(typeof obj['isUnbundleable'] === "boolean" || obj['isUnbundleable'] instanceof Boolean)) {
            return false
        }
        if ((typeof obj['offer'] !== 'undefined') && !(AdvancedCommerceSubscriptionCreateItemValidator.offerValidator.validate(obj['offer']))) {
            return false
        }
        if (typeof obj['partners'] !== 'undefined') {
            if (!Array.isArray(obj['partners'])) {
                return false
            }
            for (const partner of obj['partners']) {
                if (!(AdvancedCommerceSubscriptionCreateItemValidator.partnerValidator.validate(partner))) {
                    return false
                }
            }
        }
        if ((typeof obj['period'] !== 'undefined') && !(AdvancedCommerceSubscriptionCreateItemValidator.periodValidator.validate(obj['period']))) {
            return false
        }
        if ((typeof obj['previousTransactionId'] !== 'undefined') && !(typeof obj['previousTransactionId'] === "string" || obj['previousTransactionId'] instanceof String)) {
            return false
        }
        if ((typeof obj['price'] !== 'undefined') && !(typeof obj['price'] === "number" || obj['price'] instanceof Number)) {
            return false
        }
        if (typeof obj['seatPriceTiers'] !== 'undefined') {
            if (!Array.isArray(obj['seatPriceTiers']) || obj['seatPriceTiers'].length < AdvancedCommerceSubscriptionCreateItemValidator.MINIMUM_SEAT_PRICE_TIERS_COUNT || obj['seatPriceTiers'].length > AdvancedCommerceSubscriptionCreateItemValidator.MAXIMUM_SEAT_PRICE_TIERS_COUNT) {
                return false
            }
            for (const seatPriceTier of obj['seatPriceTiers']) {
                if (!(AdvancedCommerceSubscriptionCreateItemValidator.seatPriceTierValidator.validate(seatPriceTier))) {
                    return false
                }
            }
        }
        if ((typeof obj['taxCode'] !== 'undefined') && !(typeof obj['taxCode'] === "string" || obj['taxCode'] instanceof String)) {
            return false
        }
        return true
    }
}
