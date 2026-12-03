// Copyright (c) 2026 Apple Inc. Licensed under MIT License.

import { MultiSeatPriceTier, MultiSeatPriceTierValidator } from "./MultiSeatPriceTier"
import { Validator } from "./Validator"

/**
 * Information about the seats in the next renewal of a subscription that renews as a multiseat purchase.
 *
 * {@link https://developer.apple.com/documentation/appstoreserverapi/renewalmultiseatinfo RenewalMultiSeatInfo}
 */
export interface RenewalMultiSeatInfo {

    /**
     * An array of price tiers, each containing a price per seat and the number of seats at that price for the next renewal.
     *
     * {@link https://developer.apple.com/documentation/appstoreserverapi/multiseatpricetier MultiSeatPriceTier}
     */
    renewalPriceTiers?: MultiSeatPriceTier[]
}

export class RenewalMultiSeatInfoValidator implements Validator<RenewalMultiSeatInfo> {
    static readonly multiSeatPriceTierValidator = new MultiSeatPriceTierValidator()
    validate(obj: any): obj is RenewalMultiSeatInfo {
        if (typeof obj !== 'object' || obj === null || Array.isArray(obj)) {
            return false
        }
        if (typeof obj['renewalPriceTiers'] !== 'undefined') {
            if (!Array.isArray(obj['renewalPriceTiers'])) {
                return false
            }
            for (const renewalPriceTier of obj['renewalPriceTiers']) {
                if (!(RenewalMultiSeatInfoValidator.multiSeatPriceTierValidator.validate(renewalPriceTier))) {
                    return false
                }
            }
        }
        return true
    }
}
