// Copyright (c) 2026 Apple Inc. Licensed under MIT License.

import { AdvancedCommerceInAppRequest } from '../jws_signature_creator'
import { AdvancedCommerceOneTimeChargeCreateRequestValidator } from './AdvancedCommerceOneTimeChargeCreateRequest'
import { AdvancedCommerceOneTimeChargeCreateRequestV1Validator } from './AdvancedCommerceOneTimeChargeCreateRequestV1'
import { AdvancedCommerceRequest } from './AdvancedCommerceRequest'
import { AdvancedCommerceSubscriptionCreateRequestValidator } from './AdvancedCommerceSubscriptionCreateRequest'
import { AdvancedCommerceSubscriptionCreateRequestV1Validator } from './AdvancedCommerceSubscriptionCreateRequestV1'
import { AdvancedCommerceSubscriptionModifyInAppRequestValidator } from './AdvancedCommerceSubscriptionModifyInAppRequest'
import { AdvancedCommerceSubscriptionModifyInAppRequestV1Validator } from './AdvancedCommerceSubscriptionModifyInAppRequestV1'
import { AdvancedCommerceSubscriptionReactivateInAppRequestValidator } from './AdvancedCommerceSubscriptionReactivateInAppRequest'
import { AdvancedCommerceSubscriptionReactivateInAppRequestV1Validator } from './AdvancedCommerceSubscriptionReactivateInAppRequestV1'
import { Validator } from './Validator'

export interface AbstractAdvancedCommerceInAppRequest extends AdvancedCommerceRequest, AdvancedCommerceInAppRequest {
    readonly operation: string
    readonly version: string
}

export class AdvancedCommerceInAppRequestValidator implements Validator<AdvancedCommerceInAppRequest> {
    static readonly validators: { [version: string]: { [operation: string]: Validator<unknown> } } = {
        "1": {
            "CREATE_ONE_TIME_CHARGE": new AdvancedCommerceOneTimeChargeCreateRequestV1Validator(),
            "CREATE_SUBSCRIPTION": new AdvancedCommerceSubscriptionCreateRequestV1Validator(),
            "MODIFY_SUBSCRIPTION": new AdvancedCommerceSubscriptionModifyInAppRequestV1Validator(),
            "REACTIVATE_SUBSCRIPTION": new AdvancedCommerceSubscriptionReactivateInAppRequestV1Validator(),
        },
        "2": {
            "CREATE_ONE_TIME_CHARGE": new AdvancedCommerceOneTimeChargeCreateRequestValidator(),
            "CREATE_SUBSCRIPTION": new AdvancedCommerceSubscriptionCreateRequestValidator(),
            "MODIFY_SUBSCRIPTION": new AdvancedCommerceSubscriptionModifyInAppRequestValidator(),
            "REACTIVATE_SUBSCRIPTION": new AdvancedCommerceSubscriptionReactivateInAppRequestValidator(),
        },
    }

    validate(obj: any): obj is AdvancedCommerceInAppRequest {
        if (typeof obj !== 'object' || obj === null) {
            return false
        }

        // a version the library does not know is checked against the latest version, which rejects it
        const version = Object.prototype.hasOwnProperty.call(AdvancedCommerceInAppRequestValidator.validators, obj['version']) ? obj['version'] : "2"
        const byOperation = AdvancedCommerceInAppRequestValidator.validators[version]
        if (Object.prototype.hasOwnProperty.call(byOperation, obj['operation'])) {
            return byOperation[obj['operation']].validate(obj)
        }
        return true
    }
}
