// Copyright (c) 2026 Apple Inc. Licensed under MIT License.

import { StringValidator } from "./Validator"

/**
 * A value that indicates whether Apple or your app hosts the invitations to the seats of a multiseat purchase.
 *
 * {@link https://developer.apple.com/documentation/appstoreserverapi/invitationmanagement invitationManagement}
 */
export enum InvitationManagement {
    /**
     * The subscription uses invitations that Apple hosts.
     */
    APPLE = "APPLE",
    /**
     * The subscription uses invitations that your app hosts.
     */
    DEVELOPER = "DEVELOPER",
}

export class InvitationManagementValidator extends StringValidator {}
