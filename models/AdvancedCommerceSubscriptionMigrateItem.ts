// Copyright (c) 2026 Apple Inc. Licensed under MIT License.

import { HelperValidationUtils } from "../helper_validation_utils"
import { AbstractAdvancedCommerceItem } from "./AbstractAdvancedCommerceItem"
import { AdvancedCommerceMigrateBundleItem, AdvancedCommerceMigrateBundleItemValidator } from "./AdvancedCommerceMigrateBundleItem"
import { AdvancedCommercePartner, AdvancedCommercePartnerValidator } from "./AdvancedCommercePartner"
import { Validator } from "./Validator"

/**
 * The SKU, description, and display name to use for a migrated subscription item.
 *
 * {@link https://developer.apple.com/documentation/advancedcommerceapi/subscriptionmigrateitem SubscriptionMigrateItem}
 */
export interface AdvancedCommerceSubscriptionMigrateItem extends AbstractAdvancedCommerceItem {

    /**
     * The SKU to use for the migrated item.
     *
     * {@link https://developer.apple.com/documentation/advancedcommerceapi/sku SKU}
     */
    SKU: string

    /**
     * The description of the SKU.
     *
     * {@link https://developer.apple.com/documentation/advancedcommerceapi/description description}
     */
    description: string

    /**
     * The display name of the SKU.
     *
     * {@link https://developer.apple.com/documentation/advancedcommerceapi/displayname displayName}
     */
    displayName: string

    /**
     * {@link https://developer.apple.com/documentation/advancedcommerceapi/migratebundleitem MigrateBundleItem}
     */
    bundleItems?: AdvancedCommerceMigrateBundleItem[]

    /**
     * The identifier and name of a mini app partner associated with a purchase.
     *
     * {@link https://developer.apple.com/documentation/advancedcommerceapi/partner Partner}
     */
    partners?: AdvancedCommercePartner[]
}

export class AdvancedCommerceSubscriptionMigrateItemValidator implements Validator<AdvancedCommerceSubscriptionMigrateItem> {
    static readonly bundleItemValidator = new AdvancedCommerceMigrateBundleItemValidator()
    static readonly partnerValidator = new AdvancedCommercePartnerValidator()
    private static readonly MINIMUM_BUNDLE_ITEMS_COUNT = 2
    private static readonly MAXIMUM_BUNDLE_ITEMS_COUNT = 15
    validate(obj: any): obj is AdvancedCommerceSubscriptionMigrateItem {
        if (typeof obj !== 'object' || obj === null || Array.isArray(obj)) {
            return false
        }
        if (!HelperValidationUtils.validateSku(obj['SKU'])) {
            return false
        }
        if (!HelperValidationUtils.validateDescription(obj['description'])) {
            return false
        }
        if (!HelperValidationUtils.validateDisplayName(obj['displayName'])) {
            return false
        }
        if (typeof obj['bundleItems'] !== 'undefined') {
            if (!HelperValidationUtils.validateItems(obj['bundleItems']) || obj['bundleItems'].length < AdvancedCommerceSubscriptionMigrateItemValidator.MINIMUM_BUNDLE_ITEMS_COUNT || obj['bundleItems'].length > AdvancedCommerceSubscriptionMigrateItemValidator.MAXIMUM_BUNDLE_ITEMS_COUNT) {
                return false
            }
            for (const bundleItem of obj['bundleItems']) {
                if (!(AdvancedCommerceSubscriptionMigrateItemValidator.bundleItemValidator.validate(bundleItem))) {
                    return false
                }
            }
        }
        if (typeof obj['partners'] !== 'undefined') {
            if (!HelperValidationUtils.validateItems(obj['partners'])) {
                return false
            }
            for (const partner of obj['partners']) {
                if (!(AdvancedCommerceSubscriptionMigrateItemValidator.partnerValidator.validate(partner))) {
                    return false
                }
            }
        }
        return true
    }
}
