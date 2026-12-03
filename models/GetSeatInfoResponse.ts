// Copyright (c) 2026 Apple Inc. Licensed under MIT License.

import { Validator } from "./Validator"

/**
 * A response that contains the seat counts and the seat claims of a group subscription that uses developer-hosted invitations.
 *
 * {@link https://developer.apple.com/documentation/appstoreserverapi/getseatinforesponse GetSeatInfoResponse}
 */
export interface GetSeatInfoResponse {

    /**
     * The number of seats that are available to claim.
     *
     * {@link https://developer.apple.com/documentation/appstoreserverapi/availableseatcount availableSeatCount}
     */
    availableSeatCount?: number

    /**
     * The total number of seats in the subscription.
     *
     * {@link https://developer.apple.com/documentation/appstoreserverapi/totalseatcount totalSeatCount}
     */
    totalSeatCount?: number

    /**
     * An array of the identifiers of the active seat claims.
     *
     * {@link https://developer.apple.com/documentation/appstoreserverapi/seatclaimid seatClaimId}
     */
    assignedSeatClaimIds?: string[]
}

export class GetSeatInfoResponseValidator implements Validator<GetSeatInfoResponse> {
    validate(obj: any): obj is GetSeatInfoResponse {
        if (typeof obj !== 'object' || obj === null || Array.isArray(obj)) {
            return false
        }
        if ((typeof obj['availableSeatCount'] !== 'undefined') && !(typeof obj['availableSeatCount'] === "number" || obj['availableSeatCount'] instanceof Number)) {
            return false
        }
        if ((typeof obj['totalSeatCount'] !== 'undefined') && !(typeof obj['totalSeatCount'] === "number" || obj['totalSeatCount'] instanceof Number)) {
            return false
        }
        if (typeof obj['assignedSeatClaimIds'] !== 'undefined') {
            if (!Array.isArray(obj['assignedSeatClaimIds'])) {
                return false
            }
            for (const assignedSeatClaimId of obj['assignedSeatClaimIds']) {
                if (!(typeof assignedSeatClaimId === "string" || assignedSeatClaimId instanceof String)) {
                    return false
                }
            }
        }
        return true
    }
}
