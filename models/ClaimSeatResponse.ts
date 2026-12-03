// Copyright (c) 2026 Apple Inc. Licensed under MIT License.

import { Validator } from "./Validator"

/**
 * A response that contains the identifier of a seat claim.
 *
 * {@link https://developer.apple.com/documentation/appstoreserverapi/claimseatresponse ClaimSeatResponse}
 */
export interface ClaimSeatResponse {

    /**
     * The identifier of the seat claim that the request created.
     *
     * {@link https://developer.apple.com/documentation/appstoreserverapi/seatclaimid seatClaimId}
     */
    seatClaimId?: string
}

export class ClaimSeatResponseValidator implements Validator<ClaimSeatResponse> {
    validate(obj: any): obj is ClaimSeatResponse {
        if (typeof obj !== 'object' || obj === null || Array.isArray(obj)) {
            return false
        }
        if ((typeof obj['seatClaimId'] !== 'undefined') && !(typeof obj['seatClaimId'] === "string" || obj['seatClaimId'] instanceof String)) {
            return false
        }
        return true
    }
}
