// Copyright (c) 2026 Apple Inc. Licensed under MIT License.

import { Environment, EnvironmentValidator } from "./Environment"
import { Validator } from "./Validator"

/**
 * The payload data that identifies the seat claims the App Store unclaimed in a group subscription that uses developer-hosted invitations.
 *
 * {@link https://developer.apple.com/documentation/appstoreservernotifications/unclaiminfo unclaimInfo}
 */
export interface UnclaimInfo {

    /**
     * The unique identifier of the app that the notification applies to.
     *
     * {@link https://developer.apple.com/documentation/appstoreservernotifications/appappleid appAppleId}
     */
    appAppleId?: number

    /**
     * The bundle identifier of the app.
     *
     * {@link https://developer.apple.com/documentation/appstoreservernotifications/bundleid bundleId}
     */
    bundleId?: string

    /**
     * The server environment that the notification applies to, either sandbox or production.
     *
     * {@link https://developer.apple.com/documentation/appstoreservernotifications/environment environment}
     */
    environment?: Environment | string

    /**
     * The original transaction identifier of the group purchaser’s subscription.
     *
     * {@link https://developer.apple.com/documentation/appstoreservernotifications/originaltransactionid originalTransactionId}
     */
    originalTransactionId?: string

    /**
     * An array of the identifiers of the seat claims that the App Store unclaimed.
     *
     * {@link https://developer.apple.com/documentation/appstoreservernotifications/unclaimseatids unclaimSeatIds}
     */
    unclaimSeatIds?: string[]
}

export class UnclaimInfoValidator implements Validator<UnclaimInfo> {
    static readonly environmentValidator = new EnvironmentValidator()
    validate(obj: any): obj is UnclaimInfo {
        if (typeof obj !== 'object' || obj === null || Array.isArray(obj)) {
            return false
        }
        if ((typeof obj['appAppleId'] !== 'undefined') && !(typeof obj['appAppleId'] === "number" || obj['appAppleId'] instanceof Number)) {
            return false
        }
        if ((typeof obj['bundleId'] !== 'undefined') && !(typeof obj['bundleId'] === "string" || obj['bundleId'] instanceof String)) {
            return false
        }
        if ((typeof obj['environment'] !== 'undefined') && !(UnclaimInfoValidator.environmentValidator.validate(obj['environment']))) {
            return false
        }
        if ((typeof obj['originalTransactionId'] !== 'undefined') && !(typeof obj['originalTransactionId'] === "string" || obj['originalTransactionId'] instanceof String)) {
            return false
        }
        if (typeof obj['unclaimSeatIds'] !== 'undefined') {
            if (!Array.isArray(obj['unclaimSeatIds'])) {
                return false
            }
            for (const unclaimSeatId of obj['unclaimSeatIds']) {
                if (!(typeof unclaimSeatId === "string" || unclaimSeatId instanceof String)) {
                    return false
                }
            }
        }
        return true
    }
}
