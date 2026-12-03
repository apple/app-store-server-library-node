// Copyright (c) 2026 Apple Inc. Licensed under MIT License.

import { Validator } from "./Validator"

/**
 * The request body that contains the information to claim a seat in a group subscription that uses developer-hosted invitations.
 *
 * {@link https://developer.apple.com/documentation/appstoreserverapi/claimseatrequest ClaimSeatRequest}
 */
export interface ClaimSeatRequest {

    /**
     * A unique identifier you generate for the claim, which makes the request safe to repeat.
     *
     * {@link https://developer.apple.com/documentation/appstoreserverapi/requestidentifier requestIdentifier}
     */
    requestIdentifier: string

    /**
     * The app transaction identifier of the customer who occupies the seat.
     *
     * {@link https://developer.apple.com/documentation/appstoreserverapi/apptransactionid appTransactionId}
     */
    appTransactionId?: string
}

export class ClaimSeatRequestValidator implements Validator<ClaimSeatRequest> {
    private static readonly MAXIMUM_REQUEST_IDENTIFIER_LENGTH = 128
    validate(obj: any): obj is ClaimSeatRequest {
        if (typeof obj !== 'object' || obj === null || Array.isArray(obj)) {
            return false
        }
        if (!((typeof obj['requestIdentifier'] === "string" || obj['requestIdentifier'] instanceof String) && [...obj['requestIdentifier']].length <= ClaimSeatRequestValidator.MAXIMUM_REQUEST_IDENTIFIER_LENGTH)) {
            return false
        }
        if ((typeof obj['appTransactionId'] !== 'undefined') && !(typeof obj['appTransactionId'] === "string" || obj['appTransactionId'] instanceof String)) {
            return false
        }
        return true
    }
}
