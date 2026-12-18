// Copyright (c) 2026 Apple Inc. Licensed under MIT License.

import { HelperValidationUtils } from "../helper_validation_utils"
import { AbstractAdvancedCommerceBaseItem } from "./AbstractAdvancedCommerceBaseItem"
import { AdvancedCommerceSeatPriceTier, AdvancedCommerceSeatPriceTierValidator } from "./AdvancedCommerceSeatPriceTier"
import { Validator } from "./Validator"

/**
 * The data your app provides to change a subscription price.
 *
 * {@link https://developer.apple.com/documentation/advancedcommerceapi/subscriptionpricechangeitem SubscriptionPriceChangeItem}
 */
export interface AdvancedCommerceSubscriptionPriceChangeItem extends AbstractAdvancedCommerceBaseItem {

    /**
     * The product identifier of an Apple In-App Purchase product you manage in your own system.
     *
     * {@link https://developer.apple.com/documentation/advancedcommerceapi/sku SKU}
     */
    SKU: string

    /**
     * The new price of the item.
     *
     * {@link https://developer.apple.com/documentation/advancedcommerceapi/price price}
     */
    price?: number

    /**
     * The new volume price tiers for an item that a customer buys as a multiseat purchase, from the most expensive tier to the least expensive.
     *
     * {@link https://developer.apple.com/documentation/advancedcommerceapi/seatpricetier SeatPriceTier}
     */
    seatPriceTiers?: AdvancedCommerceSeatPriceTier[]
}

export class AdvancedCommerceSubscriptionPriceChangeItemValidator implements Validator<AdvancedCommerceSubscriptionPriceChangeItem> {
    static readonly seatPriceTierValidator = new AdvancedCommerceSeatPriceTierValidator()
    private static readonly MINIMUM_SEAT_PRICE_TIERS_COUNT = 1
    private static readonly MAXIMUM_SEAT_PRICE_TIERS_COUNT = 5
    validate(obj: any): obj is AdvancedCommerceSubscriptionPriceChangeItem {
        if (typeof obj !== 'object' || obj === null || Array.isArray(obj)) {
            return false
        }
        if (!HelperValidationUtils.validateSku(obj['SKU'])) {
            return false
        }
        if ((typeof obj['price'] !== 'undefined') && !(typeof obj['price'] === "number" || obj['price'] instanceof Number)) {
            return false
        }
        if (typeof obj['seatPriceTiers'] !== 'undefined') {
            if (!Array.isArray(obj['seatPriceTiers']) || obj['seatPriceTiers'].length < AdvancedCommerceSubscriptionPriceChangeItemValidator.MINIMUM_SEAT_PRICE_TIERS_COUNT || obj['seatPriceTiers'].length > AdvancedCommerceSubscriptionPriceChangeItemValidator.MAXIMUM_SEAT_PRICE_TIERS_COUNT) {
                return false
            }
            for (const seatPriceTier of obj['seatPriceTiers']) {
                if (!(AdvancedCommerceSubscriptionPriceChangeItemValidator.seatPriceTierValidator.validate(seatPriceTier))) {
                    return false
                }
            }
        }
        return true
    }
}
