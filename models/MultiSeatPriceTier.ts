// Copyright (c) 2026 Apple Inc. Licensed under MIT License.

import { Validator } from "./Validator"

/**
 * A price per seat, and the number of seats at that price, in a subscription that a customer buys as a multiseat purchase.
 *
 * {@link https://developer.apple.com/documentation/appstoreserverapi/multiseatpricetier MultiSeatPriceTier}
 */
export interface MultiSeatPriceTier {

    /**
     * The price per seat, in milliunits of the currency, for this tier.
     *
     * {@link https://developer.apple.com/documentation/appstoreserverapi/tierprice tierPrice}
     */
    price?: number

    /**
     * The number of seats at this tier’s price.
     *
     * {@link https://developer.apple.com/documentation/appstoreserverapi/tierquantity tierQuantity}
     */
    quantity?: number
}

export class MultiSeatPriceTierValidator implements Validator<MultiSeatPriceTier> {
    validate(obj: any): obj is MultiSeatPriceTier {
        if (typeof obj !== 'object' || obj === null || Array.isArray(obj)) {
            return false
        }
        if ((typeof obj['price'] !== 'undefined') && !(typeof obj['price'] === "number" || obj['price'] instanceof Number)) {
            return false
        }
        if ((typeof obj['quantity'] !== 'undefined') && !(typeof obj['quantity'] === "number" || obj['quantity'] instanceof Number)) {
            return false
        }
        return true
    }
}
