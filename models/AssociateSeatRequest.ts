// Copyright (c) 2026 Apple Inc. Licensed under MIT License.

import { Validator } from "./Validator"

/**
 * The request body that contains the app transaction identifier of the customer who occupies a claimed seat.
 *
 * {@link https://developer.apple.com/documentation/appstoreserverapi/associateseatrequest AssociateSeatRequest}
 */
export interface AssociateSeatRequest {

    /**
     * The app transaction identifier of the customer who occupies the seat.
     *
     * {@link https://developer.apple.com/documentation/appstoreserverapi/apptransactionid appTransactionId}
     */
    appTransactionId: string
}

export class AssociateSeatRequestValidator implements Validator<AssociateSeatRequest> {
    validate(obj: any): obj is AssociateSeatRequest {
        if (typeof obj !== 'object' || obj === null || Array.isArray(obj)) {
            return false
        }
        if (!(typeof obj['appTransactionId'] === "string" || obj['appTransactionId'] instanceof String)) {
            return false
        }
        return true
    }
}
