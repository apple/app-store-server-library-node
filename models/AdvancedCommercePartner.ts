// Copyright (c) 2026 Apple Inc. Licensed under MIT License.

import { Validator } from "./Validator"

/**
 * The identifier and name of a mini app partner associated with a purchase.
 *
 * {@link https://developer.apple.com/documentation/advancedcommerceapi/partner Partner}
 */
export interface AdvancedCommercePartner {

    /**
     * The unique identifier you set for the mini app partner.
     *
     * {@link https://developer.apple.com/documentation/advancedcommerceapi/partner Partner}
     */
    id: string

    /**
     * The name of the mini app partner.
     *
     * {@link https://developer.apple.com/documentation/advancedcommerceapi/partner Partner}
     */
    name: string
}

export class AdvancedCommercePartnerValidator implements Validator<AdvancedCommercePartner> {
    validate(obj: any): obj is AdvancedCommercePartner {
        if (typeof obj !== 'object' || obj === null || Array.isArray(obj)) {
            return false
        }
        if (!(typeof obj['id'] === "string" || obj['id'] instanceof String)) {
            return false
        }
        if (!(typeof obj['name'] === "string" || obj['name'] instanceof String)) {
            return false
        }
        return true
    }
}
