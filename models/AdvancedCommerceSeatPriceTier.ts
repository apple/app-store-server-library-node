// Copyright (c) 2026 Apple Inc. Licensed under MIT License.

import { Validator } from "./Validator"

/**
 * A volume price tier for a subscription item that a customer buys as a multiseat purchase.
 *
 * {@link https://developer.apple.com/documentation/appstoreserverapi/advancedcommerceseatpricetier}
 * {@link https://developer.apple.com/documentation/advancedcommerceapi/seatpricetier SeatPriceTier}
 */
export interface AdvancedCommerceSeatPriceTier {

    /**
     * The number of seats in the tier.
     *
     * {@link https://developer.apple.com/documentation/advancedcommerceapi/seatpricetier SeatPriceTier}
     */
    maximumSeatQuantity?: number

    /**
     * The price per seat for the tier, in milliunits of the currency.
     *
     * {@link https://developer.apple.com/documentation/advancedcommerceapi/price price}
     */
    price: number
}

export class AdvancedCommerceSeatPriceTierValidator implements Validator<AdvancedCommerceSeatPriceTier> {
    private static readonly MINIMUM_MAXIMUM_SEAT_QUANTITY = 1
    validate(obj: any): obj is AdvancedCommerceSeatPriceTier {
        if (typeof obj !== 'object' || obj === null || Array.isArray(obj)) {
            return false
        }
        if ((typeof obj['maximumSeatQuantity'] !== 'undefined') && !((typeof obj['maximumSeatQuantity'] === "number" || obj['maximumSeatQuantity'] instanceof Number) && obj['maximumSeatQuantity'].valueOf() >= AdvancedCommerceSeatPriceTierValidator.MINIMUM_MAXIMUM_SEAT_QUANTITY)) {
            return false
        }
        if (!(typeof obj['price'] === "number" || obj['price'] instanceof Number)) {
            return false
        }
        return true
    }
}
