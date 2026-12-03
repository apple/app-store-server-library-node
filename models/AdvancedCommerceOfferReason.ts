// Copyright (c) 2026 Apple Inc. Licensed under MIT License.

import { StringValidator } from "./Validator"

/**
 * {@link https://developer.apple.com/documentation/advancedcommerceapi/offer}
 * {@link https://developer.apple.com/documentation/advancedcommerceapi/offerv1 OfferV1}
 */
export enum AdvancedCommerceOfferReason {
    ACQUISITION = "ACQUISITION",
    WIN_BACK = "WIN_BACK",
    RETENTION = "RETENTION",
}

export class AdvancedCommerceOfferReasonValidator extends StringValidator {}
