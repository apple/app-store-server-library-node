// Copyright (c) 2026 Apple Inc. Licensed under MIT License.

import { StringValidator } from "./Validator"

/**
 * The reason that more than one transaction represents a subscription period.
 *
 * {@link https://developer.apple.com/documentation/appstoreserverapi/additionaltransactionreason additionalTransactionReason}
 */
export enum AdditionalTransactionReason {
    /**
     * The group purchaser added seats to the subscription during the period.
     */
    SEAT_ADDITION = "SEAT_ADDITION",
}

export class AdditionalTransactionReasonValidator extends StringValidator {}
