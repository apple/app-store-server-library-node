// Copyright (c) 2026 Apple Inc. Licensed under MIT License.

import { InvitationManagement, InvitationManagementValidator } from "./InvitationManagement"
import { MultiSeatPriceTier, MultiSeatPriceTierValidator } from "./MultiSeatPriceTier"
import { Validator } from "./Validator"

/**
 * Information about the seats in a transaction for a subscription that a customer buys as a multiseat purchase.
 *
 * {@link https://developer.apple.com/documentation/appstoreserverapi/transactionmultiseatinfo TransactionMultiSeatInfo}
 */
export interface TransactionMultiSeatInfo {

    /**
     * A value that indicates whether Apple or your app hosts the invitations to the seats of the purchase.
     *
     * {@link https://developer.apple.com/documentation/appstoreserverapi/invitationmanagement invitationManagement}
     */
    invitationManagement?: InvitationManagement | string

    /**
     * An array of price tiers, each containing a price per seat and the number of seats in this transaction at that price.
     *
     * {@link https://developer.apple.com/documentation/appstoreserverapi/multiseatpricetier MultiSeatPriceTier}
     */
    priceTiers?: MultiSeatPriceTier[]

    /**
     * The number of seats in this transaction that a seat-based refund revoked.
     *
     * {@link https://developer.apple.com/documentation/appstoreserverapi/revokedseatquantity revokedSeatQuantity}
     */
    revokedSeatQuantity?: number
}

export class TransactionMultiSeatInfoValidator implements Validator<TransactionMultiSeatInfo> {
    static readonly invitationManagementValidator = new InvitationManagementValidator()
    static readonly multiSeatPriceTierValidator = new MultiSeatPriceTierValidator()
    validate(obj: any): obj is TransactionMultiSeatInfo {
        if (typeof obj !== 'object' || obj === null || Array.isArray(obj)) {
            return false
        }
        if ((typeof obj['invitationManagement'] !== 'undefined') && !(TransactionMultiSeatInfoValidator.invitationManagementValidator.validate(obj['invitationManagement']))) {
            return false
        }
        if (typeof obj['priceTiers'] !== 'undefined') {
            if (!Array.isArray(obj['priceTiers'])) {
                return false
            }
            for (const priceTier of obj['priceTiers']) {
                if (!(TransactionMultiSeatInfoValidator.multiSeatPriceTierValidator.validate(priceTier))) {
                    return false
                }
            }
        }
        if ((typeof obj['revokedSeatQuantity'] !== 'undefined') && !(typeof obj['revokedSeatQuantity'] === "number" || obj['revokedSeatQuantity'] instanceof Number)) {
            return false
        }
        return true
    }
}
