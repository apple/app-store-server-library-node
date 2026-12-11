// Copyright (c) 2026 Apple Inc. Licensed under MIT License.

import { AdvancedCommercePeriod } from "../../models/AdvancedCommercePeriod"
import { AdvancedCommerceReason } from "../../models/AdvancedCommerceReason"
import { AdvancedCommerceRefundReason } from "../../models/AdvancedCommerceRefundReason"
import { AdvancedCommerceRefundType } from "../../models/AdvancedCommerceRefundType"
import { AdvancedCommerceOfferPeriod } from "../../models/AdvancedCommerceOfferPeriod"
import { AdvancedCommerceOfferReason } from "../../models/AdvancedCommerceOfferReason"
import { AdvancedCommerceEffective } from "../../models/AdvancedCommerceEffective"
import { HelperValidationUtils } from "../../helper_validation_utils"
import { AdvancedCommerceDescriptors, AdvancedCommerceDescriptorsValidator } from "../../models/AdvancedCommerceDescriptors"
import { AdvancedCommerceOneTimeChargeItemV1, AdvancedCommerceOneTimeChargeItemV1Validator } from "../../models/AdvancedCommerceOneTimeChargeItemV1"
import { AdvancedCommerceSubscriptionCreateItemV1, AdvancedCommerceSubscriptionCreateItemV1Validator } from "../../models/AdvancedCommerceSubscriptionCreateItemV1"
import { AdvancedCommerceRequestRefundItem, AdvancedCommerceRequestRefundItemValidator } from "../../models/AdvancedCommerceRequestRefundItem"
import { AdvancedCommerceOfferV1, AdvancedCommerceOfferV1Validator } from "../../models/AdvancedCommerceOfferV1"
import { AdvancedCommerceOneTimeChargeCreateRequestV1, AdvancedCommerceOneTimeChargeCreateRequestV1Validator } from "../../models/AdvancedCommerceOneTimeChargeCreateRequestV1"
import { AdvancedCommerceSubscriptionCreateRequestV1, AdvancedCommerceSubscriptionCreateRequestV1Validator } from "../../models/AdvancedCommerceSubscriptionCreateRequestV1"
import { AdvancedCommerceRequestRefundRequestV1, AdvancedCommerceRequestRefundRequestV1Validator } from "../../models/AdvancedCommerceRequestRefundRequestV1"
import { AdvancedCommerceSubscriptionCancelRequest, AdvancedCommerceSubscriptionCancelRequestValidator } from "../../models/AdvancedCommerceSubscriptionCancelRequest"
import { AdvancedCommerceSubscriptionRevokeRequest, AdvancedCommerceSubscriptionRevokeRequestValidator } from "../../models/AdvancedCommerceSubscriptionRevokeRequest"
import { AdvancedCommerceSubscriptionPriceChangeRequestV1, AdvancedCommerceSubscriptionPriceChangeRequestV1Validator } from "../../models/AdvancedCommerceSubscriptionPriceChangeRequestV1"
import { AdvancedCommerceRequestRefundResponse, AdvancedCommerceRequestRefundResponseValidator } from "../../models/AdvancedCommerceRequestRefundResponse"
import { AdvancedCommerceSubscriptionCancelResponse, AdvancedCommerceSubscriptionCancelResponseValidator } from "../../models/AdvancedCommerceSubscriptionCancelResponse"
import { AdvancedCommerceSubscriptionRevokeResponse, AdvancedCommerceSubscriptionRevokeResponseValidator } from "../../models/AdvancedCommerceSubscriptionRevokeResponse"
import { AdvancedCommerceSubscriptionPriceChangeResponse, AdvancedCommerceSubscriptionPriceChangeResponseValidator } from "../../models/AdvancedCommerceSubscriptionPriceChangeResponse"
import { AdvancedCommerceSubscriptionChangeMetadataResponse, AdvancedCommerceSubscriptionChangeMetadataResponseValidator } from "../../models/AdvancedCommerceSubscriptionChangeMetadataResponse"
import { AdvancedCommerceSubscriptionMigrateRequestV1, AdvancedCommerceSubscriptionMigrateRequestV1Validator } from "../../models/AdvancedCommerceSubscriptionMigrateRequestV1"
import { AdvancedCommerceSubscriptionModifyInAppRequestV1, AdvancedCommerceSubscriptionModifyInAppRequestV1Validator } from "../../models/AdvancedCommerceSubscriptionModifyInAppRequestV1"
import { AdvancedCommerceSubscriptionReactivateInAppRequestV1, AdvancedCommerceSubscriptionReactivateInAppRequestV1Validator } from "../../models/AdvancedCommerceSubscriptionReactivateInAppRequestV1"
import { AdvancedCommerceSubscriptionChangeMetadataRequestV1, AdvancedCommerceSubscriptionChangeMetadataRequestV1Validator } from "../../models/AdvancedCommerceSubscriptionChangeMetadataRequestV1"
import { AdvancedCommerceSubscriptionMigrateDescriptors, AdvancedCommerceSubscriptionMigrateDescriptorsValidator } from "../../models/AdvancedCommerceSubscriptionMigrateDescriptors"
import { AdvancedCommerceSubscriptionModifyDescriptors, AdvancedCommerceSubscriptionModifyDescriptorsValidator } from "../../models/AdvancedCommerceSubscriptionModifyDescriptors"
import { AdvancedCommerceSubscriptionChangeMetadataDescriptors, AdvancedCommerceSubscriptionChangeMetadataDescriptorsValidator } from "../../models/AdvancedCommerceSubscriptionChangeMetadataDescriptors"
import { AdvancedCommerceSubscriptionMigrateItemV1, AdvancedCommerceSubscriptionMigrateItemV1Validator } from "../../models/AdvancedCommerceSubscriptionMigrateItemV1"
import { AdvancedCommerceSubscriptionMigrateRenewalItem, AdvancedCommerceSubscriptionMigrateRenewalItemValidator } from "../../models/AdvancedCommerceSubscriptionMigrateRenewalItem"
import { AdvancedCommerceSubscriptionModifyAddItem, AdvancedCommerceSubscriptionModifyAddItemValidator } from "../../models/AdvancedCommerceSubscriptionModifyAddItem"
import { AdvancedCommerceSubscriptionModifyChangeItemV1, AdvancedCommerceSubscriptionModifyChangeItemV1Validator } from "../../models/AdvancedCommerceSubscriptionModifyChangeItemV1"
import { AdvancedCommerceSubscriptionModifyRemoveItem, AdvancedCommerceSubscriptionModifyRemoveItemValidator } from "../../models/AdvancedCommerceSubscriptionModifyRemoveItem"
import { AdvancedCommerceSubscriptionModifyPeriodChange, AdvancedCommerceSubscriptionModifyPeriodChangeValidator } from "../../models/AdvancedCommerceSubscriptionModifyPeriodChange"
import { AdvancedCommerceSubscriptionPriceChangeItemV1, AdvancedCommerceSubscriptionPriceChangeItemV1Validator } from "../../models/AdvancedCommerceSubscriptionPriceChangeItemV1"
import { AdvancedCommerceSubscriptionReactivateItem, AdvancedCommerceSubscriptionReactivateItemValidator } from "../../models/AdvancedCommerceSubscriptionReactivateItem"
import { AdvancedCommerceSubscriptionChangeMetadataItemV1, AdvancedCommerceSubscriptionChangeMetadataItemV1Validator } from "../../models/AdvancedCommerceSubscriptionChangeMetadataItemV1"
import { AdvancedCommerceRequestInfo, AdvancedCommerceRequestInfoValidator } from "../../models/AdvancedCommerceRequestInfo"
import { AdvancedCommerceSubscriptionMigrateResponse, AdvancedCommerceSubscriptionMigrateResponseValidator } from "../../models/AdvancedCommerceSubscriptionMigrateResponse"
import { TransactionCommitmentInfoValidator } from "../../models/TransactionCommitmentInfo"
import { AdvancedCommercePriceIncreaseInfoStatus } from "../../models/AdvancedCommercePriceIncreaseInfoStatus"
import { BillingPlanType } from "../../models/BillingPlanType"
import { RenewalBillingPlanType } from "../../models/RenewalBillingPlanType"
import { AdvancedCommerceInAppRequestValidator } from "../../models/AbstractAdvancedCommerceInAppRequest"
import { JWSTransactionDecodedPayloadValidator } from "../../models/JWSTransactionDecodedPayload"
import { JWSRenewalInfoDecodedPayloadValidator } from "../../models/JWSRenewalInfoDecodedPayload"
import { AdvancedCommerceOffer, AdvancedCommerceOfferValidator } from "../../models/AdvancedCommerceOffer"
import { AdvancedCommerceOneTimeChargeCreateRequest, AdvancedCommerceOneTimeChargeCreateRequestValidator } from "../../models/AdvancedCommerceOneTimeChargeCreateRequest"
import { AdvancedCommerceOneTimeChargeItem, AdvancedCommerceOneTimeChargeItemValidator } from "../../models/AdvancedCommerceOneTimeChargeItem"
import { AdvancedCommerceSubscriptionCreateRequest, AdvancedCommerceSubscriptionCreateRequestValidator } from "../../models/AdvancedCommerceSubscriptionCreateRequest"
import { AdvancedCommerceSubscriptionCreateItem, AdvancedCommerceSubscriptionCreateItemValidator } from "../../models/AdvancedCommerceSubscriptionCreateItem"
import { AdvancedCommerceRequestRefundRequest, AdvancedCommerceRequestRefundRequestValidator } from "../../models/AdvancedCommerceRequestRefundRequest"
import { AdvancedCommerceRefundItem, AdvancedCommerceRefundItemValidator } from "../../models/AdvancedCommerceRefundItem"
import { AdvancedCommerceSubscriptionChangeMetadataRequest, AdvancedCommerceSubscriptionChangeMetadataRequestValidator } from "../../models/AdvancedCommerceSubscriptionChangeMetadataRequest"
import { AdvancedCommerceSubscriptionChangeMetadataItem, AdvancedCommerceSubscriptionChangeMetadataItemValidator } from "../../models/AdvancedCommerceSubscriptionChangeMetadataItem"
import { AdvancedCommerceSubscriptionMigrateRequest, AdvancedCommerceSubscriptionMigrateRequestValidator } from "../../models/AdvancedCommerceSubscriptionMigrateRequest"
import { AdvancedCommerceSubscriptionMigrateItem, AdvancedCommerceSubscriptionMigrateItemValidator } from "../../models/AdvancedCommerceSubscriptionMigrateItem"
import { AdvancedCommerceSubscriptionModifyInAppRequest, AdvancedCommerceSubscriptionModifyInAppRequestValidator } from "../../models/AdvancedCommerceSubscriptionModifyInAppRequest"
import { AdvancedCommerceSubscriptionModifyChangeItem, AdvancedCommerceSubscriptionModifyChangeItemValidator } from "../../models/AdvancedCommerceSubscriptionModifyChangeItem"
import { AdvancedCommerceSubscriptionPriceChangeRequest, AdvancedCommerceSubscriptionPriceChangeRequestValidator } from "../../models/AdvancedCommerceSubscriptionPriceChangeRequest"
import { AdvancedCommerceSubscriptionPriceChangeItem, AdvancedCommerceSubscriptionPriceChangeItemValidator } from "../../models/AdvancedCommerceSubscriptionPriceChangeItem"
import { AdvancedCommerceSubscriptionReactivateInAppRequest, AdvancedCommerceSubscriptionReactivateInAppRequestValidator } from "../../models/AdvancedCommerceSubscriptionReactivateInAppRequest"
import { AdvancedCommerceTransactionsResponse, AdvancedCommerceTransactionsResponseValidator } from "../../models/AdvancedCommerceTransactionsResponse"
import { AdvancedCommerceBundleItemsDetailsResponse, AdvancedCommerceBundleItemsDetailsResponseValidator } from "../../models/AdvancedCommerceBundleItemsDetailsResponse"
import { AdvancedCommerceSeatPriceTierValidator } from "../../models/AdvancedCommerceSeatPriceTier"
import { AdvancedCommercePartnerValidator } from "../../models/AdvancedCommercePartner"
import { AdvancedCommerceBundleItemValidator } from "../../models/AdvancedCommerceBundleItem"
import { Validator } from "../../models/Validator"
import { VerificationException, VerificationStatus } from "../../jws_verification"
import { createSignedDataFromJson, createSignedDataFromObject, Equals, getDefaultSignedPayloadVerifier, RequiredKeys } from "../util"
import * as fs from 'fs'

type GuardedType<V> = V extends { validate(obj: any): obj is infer T } ? T : never

function readJson(path: string): any {
    return JSON.parse(fs.readFileSync(path, 'utf8'))
}

describe('AdvancedCommerceModels', () => {
    it('should test AdvancedCommercePeriod enum values', () => {
        expect(AdvancedCommercePeriod.P1W).toBe("P1W")
        expect(AdvancedCommercePeriod.P1M).toBe("P1M")
        expect(AdvancedCommercePeriod.P2M).toBe("P2M")
        expect(AdvancedCommercePeriod.P3M).toBe("P3M")
        expect(AdvancedCommercePeriod.P6M).toBe("P6M")
        expect(AdvancedCommercePeriod.P1Y).toBe("P1Y")
    })

    it('should test AdvancedCommerceReason enum values', () => {
        expect(AdvancedCommerceReason.UPGRADE).toBe("UPGRADE")
        expect(AdvancedCommerceReason.DOWNGRADE).toBe("DOWNGRADE")
        expect(AdvancedCommerceReason.APPLY_OFFER).toBe("APPLY_OFFER")
    })

    it('should test AdvancedCommerceRefundReason enum values', () => {
        expect(AdvancedCommerceRefundReason.UNINTENDED_PURCHASE).toBe("UNINTENDED_PURCHASE")
        expect(AdvancedCommerceRefundReason.FULFILLMENT_ISSUE).toBe("FULFILLMENT_ISSUE")
        expect(AdvancedCommerceRefundReason.UNSATISFIED_WITH_PURCHASE).toBe("UNSATISFIED_WITH_PURCHASE")
        expect(AdvancedCommerceRefundReason.LEGAL).toBe("LEGAL")
        expect(AdvancedCommerceRefundReason.OTHER).toBe("OTHER")
        expect(AdvancedCommerceRefundReason.MODIFY_ITEMS_REFUND).toBe("MODIFY_ITEMS_REFUND")
        expect(AdvancedCommerceRefundReason.SIMULATE_REFUND_DECLINE).toBe("SIMULATE_REFUND_DECLINE")
    })

    it('should test AdvancedCommerceRefundType enum values', () => {
        expect(AdvancedCommerceRefundType.FULL).toBe("FULL")
        expect(AdvancedCommerceRefundType.PRORATED).toBe("PRORATED")
        expect(AdvancedCommerceRefundType.CUSTOM).toBe("CUSTOM")
    })

    it('should test AdvancedCommerceOfferPeriod enum values', () => {
        expect(AdvancedCommerceOfferPeriod.P3D).toBe("P3D")
        expect(AdvancedCommerceOfferPeriod.P1W).toBe("P1W")
        expect(AdvancedCommerceOfferPeriod.P2W).toBe("P2W")
        expect(AdvancedCommerceOfferPeriod.P1M).toBe("P1M")
        expect(AdvancedCommerceOfferPeriod.P2M).toBe("P2M")
        expect(AdvancedCommerceOfferPeriod.P3M).toBe("P3M")
        expect(AdvancedCommerceOfferPeriod.P6M).toBe("P6M")
        expect(AdvancedCommerceOfferPeriod.P9M).toBe("P9M")
        expect(AdvancedCommerceOfferPeriod.P1Y).toBe("P1Y")
    })

    it('should test AdvancedCommerceOfferReason enum values', () => {
        expect(AdvancedCommerceOfferReason.ACQUISITION).toBe("ACQUISITION")
        expect(AdvancedCommerceOfferReason.WIN_BACK).toBe("WIN_BACK")
        expect(AdvancedCommerceOfferReason.RETENTION).toBe("RETENTION")
    })

    it('should test AdvancedCommerceEffective enum values', () => {
        expect(AdvancedCommerceEffective.IMMEDIATELY).toBe("IMMEDIATELY")
        expect(AdvancedCommerceEffective.NEXT_BILL_CYCLE).toBe("NEXT_BILL_CYCLE")
    })

    it('should validate description with valid input', () => {
        expect(HelperValidationUtils.validateDescription("Valid description")).toBe(true)
    })

    it('should validate description at max length', () => {
        expect(HelperValidationUtils.validateDescription("A".repeat(45))).toBe(true)
    })

    it('should reject description exceeding max length', () => {
        expect(HelperValidationUtils.validateDescription("A".repeat(46))).toBe(false)
    })

    it('should reject null description', () => {
        expect(HelperValidationUtils.validateDescription(null)).toBe(false)
    })

    it('should count description length in Unicode code points', () => {
        expect(HelperValidationUtils.validateDescription("\u{1F44D}".repeat(45))).toBe(true)
        expect(HelperValidationUtils.validateDescription("\u{1F44D}".repeat(46))).toBe(false)
    })

    it('should validate displayName with valid input', () => {
        expect(HelperValidationUtils.validateDisplayName("Valid Name")).toBe(true)
    })

    it('should validate displayName at max length', () => {
        expect(HelperValidationUtils.validateDisplayName("A".repeat(30))).toBe(true)
    })

    it('should reject displayName exceeding max length', () => {
        expect(HelperValidationUtils.validateDisplayName("A".repeat(31))).toBe(false)
    })

    it('should reject null displayName', () => {
        expect(HelperValidationUtils.validateDisplayName(null)).toBe(false)
    })

    it('should count displayName length in Unicode code points', () => {
        expect(HelperValidationUtils.validateDisplayName("\u{1F44D}".repeat(30))).toBe(true)
        expect(HelperValidationUtils.validateDisplayName("\u{1F44D}".repeat(31))).toBe(false)
    })

    it('should validate SKU with valid input', () => {
        expect(HelperValidationUtils.validateSku("valid.sku.123")).toBe(true)
    })

    it('should validate SKU at max length', () => {
        expect(HelperValidationUtils.validateSku("A".repeat(128))).toBe(true)
    })

    it('should reject SKU exceeding max length', () => {
        expect(HelperValidationUtils.validateSku("A".repeat(129))).toBe(false)
    })

    it('should reject null SKU', () => {
        expect(HelperValidationUtils.validateSku(null)).toBe(false)
    })

    it('should count SKU length in Unicode code points', () => {
        expect(HelperValidationUtils.validateSku("\u{1F44D}".repeat(128))).toBe(true)
        expect(HelperValidationUtils.validateSku("\u{1F44D}".repeat(129))).toBe(false)
    })

    it('should validate periodCount with valid values', () => {
        expect(HelperValidationUtils.validatePeriodCount(1)).toBe(true)
        expect(HelperValidationUtils.validatePeriodCount(6)).toBe(true)
        expect(HelperValidationUtils.validatePeriodCount(12)).toBe(true)
    })

    it('should reject periodCount below minimum', () => {
        expect(HelperValidationUtils.validatePeriodCount(0)).toBe(false)
    })

    it('should reject periodCount above maximum', () => {
        expect(HelperValidationUtils.validatePeriodCount(13)).toBe(false)
    })

    it('should reject null periodCount', () => {
        expect(HelperValidationUtils.validatePeriodCount(null)).toBe(false)
    })

    it.each([1.5, 6.25, 11.9])('should reject fractional periodCount %s', (periodCount) => {
        expect(HelperValidationUtils.validatePeriodCount(periodCount)).toBe(false)
    })

    it('should reject fractional periods in offers and transaction commitments', () => {
        const offer = {
            period: AdvancedCommerceOfferPeriod.P1M,
            periodCount: 1.5,
            price: 1000,
            reason: AdvancedCommerceOfferReason.ACQUISITION
        }
        const offerValidator = new AdvancedCommerceOfferValidator()
        expect(offerValidator.validate(offer)).toBe(false)
        expect(offerValidator.validate({...offer, periodCount: 1})).toBe(true)

        const commitmentValidator = new TransactionCommitmentInfoValidator()
        expect(commitmentValidator.validate({billingPeriodNumber: 1.5})).toBe(false)
        expect(commitmentValidator.validate({billingPeriodNumber: 1})).toBe(true)
        expect(commitmentValidator.validate({billingPeriodNumber: new Number(1.5)})).toBe(false)
        expect(commitmentValidator.validate({billingPeriodNumber: new Number(1)})).toBe(true)
        expect(commitmentValidator.validate({billingPeriodNumber: 0})).toBe(false)
        expect(commitmentValidator.validate({billingPeriodNumber: 13})).toBe(false)
        expect(commitmentValidator.validate({billingPeriodNumber: "1"})).toBe(false)
        expect(commitmentValidator.validate({billingPeriodNumber: null})).toBe(false)
        expect(commitmentValidator.validate({})).toBe(true)
    })

    it('should reject non-integer periodCount', () => {
        expect(HelperValidationUtils.validatePeriodCount(1.5)).toBe(false)
        expect(HelperValidationUtils.validatePeriodCount("3")).toBe(false)
    })

    it('should validate items with non-empty array', () => {
        const validList = [{ SKU: "sku1", description: "desc", displayName: "name", price: 1000 }]
        expect(HelperValidationUtils.validateItems(validList)).toBe(true)
    })

    it('should reject null items', () => {
        expect(HelperValidationUtils.validateItems(null)).toBe(false)
    })

    it('should reject empty items array', () => {
        expect(HelperValidationUtils.validateItems([])).toBe(false)
    })

    it('should reject items array with null element', () => {
        expect(HelperValidationUtils.validateItems([null] as any)).toBe(false)
    })

    it('should deserialize AdvancedCommerceDescriptors from JSON', () => {
        const json = fs.readFileSync('tests/resources/models/advancedCommerceDescriptors.json', 'utf8')
        const descriptors: AdvancedCommerceDescriptors = JSON.parse(json)

        expect(descriptors.description).toBe("description")
        expect(descriptors.displayName).toBe("display name")
    })

    it('should deserialize AdvancedCommerceOneTimeChargeItemV1 from JSON', () => {
        const json = fs.readFileSync('tests/resources/models/advancedCommerceOneTimeChargeItemV1.json', 'utf8')
        const item: AdvancedCommerceOneTimeChargeItemV1 = JSON.parse(json)

        expect(item.description).toBe("description")
        expect(item.displayName).toBe("display name")
        expect(item.SKU).toBe("sku")
        expect(item.price).toBe(15000)
    })

    it('should deserialize AdvancedCommerceSubscriptionCreateItemV1 from JSON', () => {
        const json = fs.readFileSync('tests/resources/models/advancedCommerceSubscriptionCreateItemV1.json', 'utf8')
        const item: AdvancedCommerceSubscriptionCreateItemV1 = JSON.parse(json)

        expect(item.description).toBe("description")
        expect(item.displayName).toBe("display name")
        expect(item.SKU).toBe("sku")
        expect(item.price).toBe(20000)
    })

    it('should deserialize AdvancedCommerceRequestRefundItem from JSON', () => {
        const json = fs.readFileSync('tests/resources/models/advancedCommerceRequestRefundItem.json', 'utf8')
        const item: AdvancedCommerceRequestRefundItem = JSON.parse(json)

        expect(item.SKU).toBe("sku")
        expect(item.refundReason).toBe(AdvancedCommerceRefundReason.LEGAL)
        expect(item.refundType).toBe(AdvancedCommerceRefundType.FULL)
        expect(item.revoke).toBe(true)
        expect(item.refundAmount).toBe(5000)
    })

    it('should deserialize AdvancedCommerceOfferV1 from JSON', () => {
        const json = fs.readFileSync('tests/resources/models/advancedCommerceOfferV1.json', 'utf8')
        const offer: AdvancedCommerceOfferV1 = JSON.parse(json)

        expect(offer.period).toBe(AdvancedCommerceOfferPeriod.P1W)
        expect(offer.periodCount).toBe(3)
        expect(offer.price).toBe(5000)
        expect(offer.reason).toBe(AdvancedCommerceOfferReason.WIN_BACK)
    })

    it('should deserialize AdvancedCommerceOneTimeChargeCreateRequestV1 from JSON', () => {
        const json = fs.readFileSync('tests/resources/models/advancedCommerceOneTimeChargeCreateRequestV1.json', 'utf8')
        const request: AdvancedCommerceOneTimeChargeCreateRequestV1 = JSON.parse(json)

        expect(request.currency).toBe("USD")
        expect(request.item).toBeTruthy()
        expect(request.taxCode).toBe("taxCode")
        expect(request.requestInfo).toBeTruthy()
        expect(request.storefront).toBe("USA")
    })

    it('should deserialize AdvancedCommerceSubscriptionCreateRequestV1 from JSON', () => {
        const json = fs.readFileSync('tests/resources/models/advancedCommerceSubscriptionCreateRequestV1.json', 'utf8')
        const request: AdvancedCommerceSubscriptionCreateRequestV1 = JSON.parse(json)

        expect(request.currency).toBe("USD")
        expect(request.descriptors).toBeTruthy()
        expect(request.items).toBeTruthy()
        expect(request.items.length).toBe(2)
        expect(request.period).toBe(AdvancedCommercePeriod.P1M)
        expect(request.taxCode).toBe("taxCode")
        expect(request.storefront).toBe("USA")
        expect(request.previousTransactionId).toBe("transactionId")
    })

    it('should deserialize AdvancedCommerceRequestRefundRequestV1 from JSON', () => {
        const json = fs.readFileSync('tests/resources/models/advancedCommerceRequestRefundRequestV1.json', 'utf8')
        const request: AdvancedCommerceRequestRefundRequestV1 = JSON.parse(json)

        expect(request.items).toBeTruthy()
        expect(request.items.length).toBe(2)
        expect(request.refundRiskingPreference).toBe(true)
        expect(request.requestInfo).toBeTruthy()
        expect(request.currency).toBe("USD")
        expect(request.storefront).toBe("USA")
    })

    it('should deserialize AdvancedCommerceSubscriptionCancelRequest from JSON', () => {
        const json = fs.readFileSync('tests/resources/models/advancedCommerceSubscriptionCancelRequest.json', 'utf8')
        const request: AdvancedCommerceSubscriptionCancelRequest = JSON.parse(json)

        expect(request.requestInfo).toBeTruthy()
        expect(request.storefront).toBe("USA")
    })

    it('should deserialize AdvancedCommerceSubscriptionRevokeRequest from JSON', () => {
        const json = fs.readFileSync('tests/resources/models/advancedCommerceSubscriptionRevokeRequest.json', 'utf8')
        const request: AdvancedCommerceSubscriptionRevokeRequest = JSON.parse(json)

        expect(request.requestInfo).toBeTruthy()
        expect(request.refundRiskingPreference).toBe(true)
        expect(request.refundReason).toBe(AdvancedCommerceRefundReason.LEGAL)
        expect(request.refundType).toBe("FULL")
        expect(request.storefront).toBe("USA")
    })

    it('should deserialize AdvancedCommerceSubscriptionPriceChangeRequestV1 from JSON', () => {
        const json = fs.readFileSync('tests/resources/models/advancedCommerceSubscriptionPriceChangeRequestV1.json', 'utf8')
        const request: AdvancedCommerceSubscriptionPriceChangeRequestV1 = JSON.parse(json)

        expect(request.items).toBeTruthy()
        expect(request.requestInfo).toBeTruthy()
        expect(request.currency).toBe("USD")
    })

    it('should deserialize AdvancedCommerceRequestRefundResponse from JSON', () => {
        const json = fs.readFileSync('tests/resources/models/advancedCommerceRequestRefundResponse.json', 'utf8')
        const response: AdvancedCommerceRequestRefundResponse = JSON.parse(json)

        expect(response.signedRenewalInfo).toBeFalsy()
        expect(response.signedTransactionInfo).toBe("signed_transaction_info_value")
    })

    it('should deserialize AdvancedCommerceSubscriptionCancelResponse from JSON', () => {
        const json = fs.readFileSync('tests/resources/models/advancedCommerceSubscriptionCancelResponse.json', 'utf8')
        const response: AdvancedCommerceSubscriptionCancelResponse = JSON.parse(json)

        expect(response.signedRenewalInfo).toBe("signed_renewal_info")
        expect(response.signedTransactionInfo).toBe("signed_transaction_info")
    })

    it('should deserialize AdvancedCommerceSubscriptionRevokeResponse from JSON', () => {
        const json = fs.readFileSync('tests/resources/models/advancedCommerceSubscriptionRevokeResponse.json', 'utf8')
        const response: AdvancedCommerceSubscriptionRevokeResponse = JSON.parse(json)

        expect(response.signedRenewalInfo).toBe("signed_renewal_info")
        expect(response.signedTransactionInfo).toBe("signed_transaction_info")
    })

    it('should deserialize AdvancedCommerceSubscriptionPriceChangeResponse from JSON', () => {
        const json = fs.readFileSync('tests/resources/models/advancedCommerceSubscriptionPriceChangeResponse.json', 'utf8')
        const response: AdvancedCommerceSubscriptionPriceChangeResponse = JSON.parse(json)

        expect(response.signedRenewalInfo).toBe("signed_renewal_info")
        expect(response.signedTransactionInfo).toBe("signed_transaction_info")
    })

    it('should deserialize AdvancedCommerceSubscriptionChangeMetadataResponse from JSON', () => {
        const json = fs.readFileSync('tests/resources/models/advancedCommerceSubscriptionChangeMetadataResponse.json', 'utf8')
        const response: AdvancedCommerceSubscriptionChangeMetadataResponse = JSON.parse(json)

        expect(response.signedRenewalInfo).toBe("signed_renewal_info")
        expect(response.signedTransactionInfo).toBe("signed_transaction_info")
    })

    it('should deserialize AdvancedCommerceSubscriptionMigrateRequestV1 from JSON', () => {
        const json = fs.readFileSync('tests/resources/models/advancedCommerceSubscriptionMigrateRequestV1.json', 'utf8')
        const request: AdvancedCommerceSubscriptionMigrateRequestV1 = JSON.parse(json)

        expect(request.descriptors).toBeTruthy()
        expect(request.items).toBeTruthy()
        expect(request.taxCode).toBe("taxCode")
        expect(request.targetProductId).toBe("targetProductId")
    })

    it('should deserialize AdvancedCommerceSubscriptionModifyInAppRequestV1 from JSON', () => {
        const json = fs.readFileSync('tests/resources/models/advancedCommerceSubscriptionModifyInAppRequestV1.json', 'utf8')
        const request: AdvancedCommerceSubscriptionModifyInAppRequestV1 = JSON.parse(json)

        expect(request.currency).toBe("USD")
        expect(request.descriptors).toBeTruthy()
        expect(request.taxCode).toBe("taxCode")
        expect(request.transactionId).toBe("transactionId")
        expect(request.retainBillingCycle).toBe(true)
    })

    it('should deserialize AdvancedCommerceSubscriptionReactivateInAppRequestV1 from JSON', () => {
        const json = fs.readFileSync('tests/resources/models/advancedCommerceSubscriptionReactivateInAppRequestV1.json', 'utf8')
        const request: AdvancedCommerceSubscriptionReactivateInAppRequestV1 = JSON.parse(json)

        expect(request.items).toBeTruthy()
        expect(request.transactionId).toBe("transactionId")
    })

    it('should deserialize AdvancedCommerceSubscriptionChangeMetadataRequestV1 from JSON', () => {
        const json = fs.readFileSync('tests/resources/models/advancedCommerceSubscriptionChangeMetadataRequestV1.json', 'utf8')
        const request: AdvancedCommerceSubscriptionChangeMetadataRequestV1 = JSON.parse(json)

        expect(request.items).toBeTruthy()
        expect(request.requestInfo).toBeTruthy()
    })

    it('should deserialize AdvancedCommerceSubscriptionMigrateDescriptors from JSON', () => {
        const json = fs.readFileSync('tests/resources/models/advancedCommerceSubscriptionMigrateDescriptors.json', 'utf8')
        const descriptors: AdvancedCommerceSubscriptionMigrateDescriptors = JSON.parse(json)

        expect(descriptors.description).toBe("description")
        expect(descriptors.displayName).toBe("displayName")
    })

    it('should deserialize AdvancedCommerceSubscriptionModifyDescriptors from JSON', () => {
        const json = fs.readFileSync('tests/resources/models/advancedCommerceSubscriptionModifyDescriptors.json', 'utf8')
        const descriptors: AdvancedCommerceSubscriptionModifyDescriptors = JSON.parse(json)

        expect(descriptors.description).toBe("description")
        expect(descriptors.displayName).toBe("displayName")
        expect(descriptors.effective).toBe(AdvancedCommerceEffective.IMMEDIATELY)
    })

    it('should deserialize AdvancedCommerceSubscriptionChangeMetadataDescriptors from JSON', () => {
        const json = fs.readFileSync('tests/resources/models/advancedCommerceSubscriptionChangeMetadataDescriptors.json', 'utf8')
        const descriptors: AdvancedCommerceSubscriptionChangeMetadataDescriptors = JSON.parse(json)

        expect(descriptors.description).toBe("description")
        expect(descriptors.displayName).toBe("displayName")
        expect(descriptors.effective).toBe(AdvancedCommerceEffective.IMMEDIATELY)
    })

    it('should deserialize AdvancedCommerceSubscriptionMigrateItemV1 from JSON', () => {
        const json = fs.readFileSync('tests/resources/models/advancedCommerceSubscriptionMigrateItemV1.json', 'utf8')
        const item: AdvancedCommerceSubscriptionMigrateItemV1 = JSON.parse(json)

        expect(item.description).toBe("description")
        expect(item.displayName).toBe("displayName")
        expect(item.SKU).toBe("sku")
    })

    it('should deserialize AdvancedCommerceSubscriptionMigrateRenewalItem from JSON', () => {
        const json = fs.readFileSync('tests/resources/models/advancedCommerceSubscriptionMigrateRenewalItem.json', 'utf8')
        const item: AdvancedCommerceSubscriptionMigrateRenewalItem = JSON.parse(json)

        expect(item.description).toBe("description")
        expect(item.displayName).toBe("displayName")
        expect(item.SKU).toBe("sku")
    })

    it('should deserialize AdvancedCommerceSubscriptionModifyAddItem from JSON', () => {
        const json = fs.readFileSync('tests/resources/models/advancedCommerceSubscriptionModifyAddItem.json', 'utf8')
        const item: AdvancedCommerceSubscriptionModifyAddItem = JSON.parse(json)

        expect(item.description).toBe("description")
        expect(item.displayName).toBe("displayName")
        expect(item.SKU).toBe("sku")
        expect(item.price).toBe(12000)
    })

    it('should deserialize AdvancedCommerceSubscriptionModifyChangeItemV1 from JSON', () => {
        const json = fs.readFileSync('tests/resources/models/advancedCommerceSubscriptionModifyChangeItemV1.json', 'utf8')
        const item: AdvancedCommerceSubscriptionModifyChangeItemV1 = JSON.parse(json)

        expect(item.description).toBe("description")
        expect(item.displayName).toBe("displayName")
        expect(item.SKU).toBe("sku")
        expect(item.currentSKU).toBe("currentSku")
        expect(item.price).toBe(13000)
        expect(item.effective).toBe(AdvancedCommerceEffective.IMMEDIATELY)
        expect(item.reason).toBe(AdvancedCommerceReason.UPGRADE)
    })

    it('should deserialize AdvancedCommerceSubscriptionModifyRemoveItem from JSON', () => {
        const json = fs.readFileSync('tests/resources/models/advancedCommerceSubscriptionModifyRemoveItem.json', 'utf8')
        const item: AdvancedCommerceSubscriptionModifyRemoveItem = JSON.parse(json)

        expect(item.SKU).toBe("sku")
    })

    it('should deserialize AdvancedCommerceSubscriptionModifyPeriodChange from JSON', () => {
        const json = fs.readFileSync('tests/resources/models/advancedCommerceSubscriptionModifyPeriodChange.json', 'utf8')
        const periodChange: AdvancedCommerceSubscriptionModifyPeriodChange = JSON.parse(json)

        expect(periodChange.period).toBe(AdvancedCommercePeriod.P3M)
        expect(periodChange.effective).toBe(AdvancedCommerceEffective.IMMEDIATELY)
    })

    it('should deserialize AdvancedCommerceSubscriptionPriceChangeItemV1 from JSON', () => {
        const json = fs.readFileSync('tests/resources/models/advancedCommerceSubscriptionPriceChangeItemV1.json', 'utf8')
        const item: AdvancedCommerceSubscriptionPriceChangeItemV1 = JSON.parse(json)

        expect(item.SKU).toBe("sku")
        expect(item.price).toBe(16000)
        expect(item.dependentSKUs).toBeDefined()
        expect(item.dependentSKUs![0]).toBe("dependentSKU")
    })

    it('should deserialize AdvancedCommerceSubscriptionReactivateItem from JSON', () => {
        const json = fs.readFileSync('tests/resources/models/advancedCommerceSubscriptionReactivateItem.json', 'utf8')
        const item: AdvancedCommerceSubscriptionReactivateItem = JSON.parse(json)

        expect(item.SKU).toBe("sku")
    })

    it('should deserialize AdvancedCommerceSubscriptionChangeMetadataItemV1 from JSON', () => {
        const json = fs.readFileSync('tests/resources/models/advancedCommerceSubscriptionChangeMetadataItemV1.json', 'utf8')
        const item: AdvancedCommerceSubscriptionChangeMetadataItemV1 = JSON.parse(json)

        expect(item.description).toBe("description")
        expect(item.displayName).toBe("displayName")
        expect(item.SKU).toBe("sku")
        expect(item.currentSKU).toBe("currentSku")
        expect(item.effective).toBe(AdvancedCommerceEffective.NEXT_BILL_CYCLE)
    })

    it('should deserialize AdvancedCommerceRequestInfo from JSON', () => {
        const json = fs.readFileSync('tests/resources/models/advancedCommerceRequestInfo.json', 'utf8')
        const requestInfo: AdvancedCommerceRequestInfo = JSON.parse(json)

        expect(requestInfo.requestReferenceId).toBe("550e8400-e29b-41d4-a716-446655440010")
        expect(requestInfo.appAccountToken).toBe("660e8400-e29b-41d4-a716-446655440011")
        expect(requestInfo.consistencyToken).toBe("consistency_token_value")
    })

    it('should deserialize AdvancedCommerceSubscriptionMigrateResponse from JSON', () => {
        const json = fs.readFileSync('tests/resources/models/advancedCommerceSubscriptionMigrateResponse.json', 'utf8')
        const response: AdvancedCommerceSubscriptionMigrateResponse = JSON.parse(json)

        expect(response.signedRenewalInfo).toBe("signed_renewal_info_value")
        expect(response.signedTransactionInfo).toBe("signed_transaction_info_value")
    })

    it('should test AdvancedCommercePriceIncreaseInfoStatus enum values', () => {
        expect(AdvancedCommercePriceIncreaseInfoStatus.SCHEDULED).toBe("SCHEDULED")
        expect(AdvancedCommercePriceIncreaseInfoStatus.PENDING).toBe("PENDING")
        expect(AdvancedCommercePriceIncreaseInfoStatus.ACCEPTED).toBe("ACCEPTED")
    })

    it('should verify OneTimeChargeCreateRequest operation and version after deserialization', () => {
        const json = fs.readFileSync('tests/resources/models/advancedCommerceOneTimeChargeCreateRequestV1.json', 'utf8')
        const request = JSON.parse(json)

        expect(request.operation).toBe("CREATE_ONE_TIME_CHARGE")
        expect(request.version).toBe("1")
        expect(new AdvancedCommerceOneTimeChargeCreateRequestV1Validator().validate(request)).toBe(true)

        request.operation = "INVALID_OPERATION"
        expect(new AdvancedCommerceOneTimeChargeCreateRequestV1Validator().validate(request)).toBe(false)

        request.operation = "CREATE_ONE_TIME_CHARGE"
        request.version = "2"
        expect(new AdvancedCommerceOneTimeChargeCreateRequestV1Validator().validate(request)).toBe(false)
    })

    it('should verify SubscriptionCreateRequest operation and version after deserialization', () => {
        const json = fs.readFileSync('tests/resources/models/advancedCommerceSubscriptionCreateRequestV1.json', 'utf8')
        const request = JSON.parse(json)

        expect(request.operation).toBe("CREATE_SUBSCRIPTION")
        expect(request.version).toBe("1")
        expect(new AdvancedCommerceSubscriptionCreateRequestV1Validator().validate(request)).toBe(true)

        request.operation = "INVALID_OPERATION"
        expect(new AdvancedCommerceSubscriptionCreateRequestV1Validator().validate(request)).toBe(false)

        request.operation = "CREATE_SUBSCRIPTION"
        request.version = "2"
        expect(new AdvancedCommerceSubscriptionCreateRequestV1Validator().validate(request)).toBe(false)
    })

    it('should verify SubscriptionModifyInAppRequest operation and version after deserialization', () => {
        const json = fs.readFileSync('tests/resources/models/advancedCommerceSubscriptionModifyInAppRequestV1.json', 'utf8')
        const request = JSON.parse(json)

        expect(request.operation).toBe("MODIFY_SUBSCRIPTION")
        expect(request.version).toBe("1")
        expect(new AdvancedCommerceSubscriptionModifyInAppRequestV1Validator().validate(request)).toBe(true)

        request.operation = "INVALID_OPERATION"
        expect(new AdvancedCommerceSubscriptionModifyInAppRequestV1Validator().validate(request)).toBe(false)

        request.operation = "MODIFY_SUBSCRIPTION"
        request.version = "2"
        expect(new AdvancedCommerceSubscriptionModifyInAppRequestV1Validator().validate(request)).toBe(false)
    })

    it('should verify SubscriptionReactivateInAppRequest operation and version after deserialization', () => {
        const json = fs.readFileSync('tests/resources/models/advancedCommerceSubscriptionReactivateInAppRequestV1.json', 'utf8')
        const request = JSON.parse(json)

        expect(request.operation).toBe("REACTIVATE_SUBSCRIPTION")
        expect(request.version).toBe("1")
        expect(new AdvancedCommerceSubscriptionReactivateInAppRequestV1Validator().validate(request)).toBe(true)

        request.operation = "INVALID_OPERATION"
        expect(new AdvancedCommerceSubscriptionReactivateInAppRequestV1Validator().validate(request)).toBe(false)

        request.operation = "REACTIVATE_SUBSCRIPTION"
        request.version = "2"
        expect(new AdvancedCommerceSubscriptionReactivateInAppRequestV1Validator().validate(request)).toBe(false)
    })

    it('should validate SubscriptionReactivateInAppRequest items: rejected when empty or with a null item, accepted when omitted or valid', () => {
        const validator = new AdvancedCommerceSubscriptionReactivateInAppRequestV1Validator()
        const request = JSON.parse(fs.readFileSync('tests/resources/models/advancedCommerceSubscriptionReactivateInAppRequestV1.json', 'utf8'))
        expect(validator.validate(request)).toBe(true)

        request.items = []
        expect(validator.validate(request)).toBe(false)

        request.items = [null]
        expect(validator.validate(request)).toBe(false)

        request.items = [{ SKU: "sku" }, null]
        expect(validator.validate(request)).toBe(false)

        delete request.items
        expect(validator.validate(request)).toBe(true)

        request.items = [{ SKU: "sku" }]
        expect(validator.validate(request)).toBe(true)
    })

    it('should test BillingPlanType enum values', () => {
        expect(BillingPlanType.BILLED_UPFRONT).toBe("BILLED_UPFRONT")
        expect(BillingPlanType.MONTHLY).toBe("MONTHLY")
    })

    it('should test RenewalBillingPlanType enum values', () => {
        expect(RenewalBillingPlanType.BILLED_UPFRONT).toBe("BILLED_UPFRONT")
        expect(RenewalBillingPlanType.MONTHLY).toBe("MONTHLY")
    })

    it('should validate every Advanced Commerce request fixture with its validator', () => {
        expect(new AdvancedCommerceRequestInfoValidator().validate(readJson('tests/resources/models/advancedCommerceRequestInfo.json'))).toBe(true)
        expect(new AdvancedCommerceDescriptorsValidator().validate(readJson('tests/resources/models/advancedCommerceDescriptors.json'))).toBe(true)
        expect(new AdvancedCommerceOfferV1Validator().validate(readJson('tests/resources/models/advancedCommerceOfferV1.json'))).toBe(true)
        expect(new AdvancedCommerceOneTimeChargeItemV1Validator().validate(readJson('tests/resources/models/advancedCommerceOneTimeChargeItemV1.json'))).toBe(true)
        expect(new AdvancedCommerceOneTimeChargeCreateRequestV1Validator().validate(readJson('tests/resources/models/advancedCommerceOneTimeChargeCreateRequestV1.json'))).toBe(true)
        expect(new AdvancedCommerceSubscriptionCreateItemV1Validator().validate(readJson('tests/resources/models/advancedCommerceSubscriptionCreateItemV1.json'))).toBe(true)
        expect(new AdvancedCommerceSubscriptionCreateRequestV1Validator().validate(readJson('tests/resources/models/advancedCommerceSubscriptionCreateRequestV1.json'))).toBe(true)
        expect(new AdvancedCommerceSubscriptionModifyAddItemValidator().validate(readJson('tests/resources/models/advancedCommerceSubscriptionModifyAddItem.json'))).toBe(true)
        expect(new AdvancedCommerceSubscriptionModifyChangeItemV1Validator().validate(readJson('tests/resources/models/advancedCommerceSubscriptionModifyChangeItemV1.json'))).toBe(true)
        expect(new AdvancedCommerceSubscriptionModifyRemoveItemValidator().validate(readJson('tests/resources/models/advancedCommerceSubscriptionModifyRemoveItem.json'))).toBe(true)
        expect(new AdvancedCommerceSubscriptionModifyPeriodChangeValidator().validate(readJson('tests/resources/models/advancedCommerceSubscriptionModifyPeriodChange.json'))).toBe(true)
        expect(new AdvancedCommerceSubscriptionModifyDescriptorsValidator().validate(readJson('tests/resources/models/advancedCommerceSubscriptionModifyDescriptors.json'))).toBe(true)
        expect(new AdvancedCommerceSubscriptionModifyInAppRequestV1Validator().validate(readJson('tests/resources/models/advancedCommerceSubscriptionModifyInAppRequestV1.json'))).toBe(true)
        expect(new AdvancedCommerceSubscriptionReactivateItemValidator().validate(readJson('tests/resources/models/advancedCommerceSubscriptionReactivateItem.json'))).toBe(true)
        expect(new AdvancedCommerceSubscriptionReactivateInAppRequestV1Validator().validate(readJson('tests/resources/models/advancedCommerceSubscriptionReactivateInAppRequestV1.json'))).toBe(true)
        expect(new AdvancedCommerceRequestRefundItemValidator().validate(readJson('tests/resources/models/advancedCommerceRequestRefundItem.json'))).toBe(true)
        expect(new AdvancedCommerceRequestRefundRequestV1Validator().validate(readJson('tests/resources/models/advancedCommerceRequestRefundRequestV1.json'))).toBe(true)
        expect(new AdvancedCommerceSubscriptionCancelRequestValidator().validate(readJson('tests/resources/models/advancedCommerceSubscriptionCancelRequest.json'))).toBe(true)
        expect(new AdvancedCommerceSubscriptionRevokeRequestValidator().validate(readJson('tests/resources/models/advancedCommerceSubscriptionRevokeRequest.json'))).toBe(true)
        expect(new AdvancedCommerceSubscriptionChangeMetadataDescriptorsValidator().validate(readJson('tests/resources/models/advancedCommerceSubscriptionChangeMetadataDescriptors.json'))).toBe(true)
        expect(new AdvancedCommerceSubscriptionChangeMetadataItemV1Validator().validate(readJson('tests/resources/models/advancedCommerceSubscriptionChangeMetadataItemV1.json'))).toBe(true)
        expect(new AdvancedCommerceSubscriptionChangeMetadataRequestV1Validator().validate(readJson('tests/resources/models/advancedCommerceSubscriptionChangeMetadataRequestV1.json'))).toBe(true)
        expect(new AdvancedCommerceSubscriptionMigrateDescriptorsValidator().validate(readJson('tests/resources/models/advancedCommerceSubscriptionMigrateDescriptors.json'))).toBe(true)
        expect(new AdvancedCommerceSubscriptionMigrateItemV1Validator().validate(readJson('tests/resources/models/advancedCommerceSubscriptionMigrateItemV1.json'))).toBe(true)
        expect(new AdvancedCommerceSubscriptionMigrateRenewalItemValidator().validate(readJson('tests/resources/models/advancedCommerceSubscriptionMigrateRenewalItem.json'))).toBe(true)
        expect(new AdvancedCommerceSubscriptionMigrateRequestV1Validator().validate(readJson('tests/resources/models/advancedCommerceSubscriptionMigrateRequestV1.json'))).toBe(true)
        expect(new AdvancedCommerceSubscriptionPriceChangeItemV1Validator().validate(readJson('tests/resources/models/advancedCommerceSubscriptionPriceChangeItemV1.json'))).toBe(true)
        expect(new AdvancedCommerceSubscriptionPriceChangeRequestV1Validator().validate(readJson('tests/resources/models/advancedCommerceSubscriptionPriceChangeRequestV1.json'))).toBe(true)
    })

    it('should reject Advanced Commerce requests that break documented constraints', () => {
        const oneTimeCharge = readJson('tests/resources/models/advancedCommerceOneTimeChargeCreateRequestV1.json')
        oneTimeCharge.item.description = "A".repeat(46)
        expect(new AdvancedCommerceOneTimeChargeCreateRequestV1Validator().validate(oneTimeCharge)).toBe(false)

        const subscriptionCreate = readJson('tests/resources/models/advancedCommerceSubscriptionCreateRequestV1.json')
        subscriptionCreate.descriptors.displayName = "A".repeat(31)
        expect(new AdvancedCommerceSubscriptionCreateRequestV1Validator().validate(subscriptionCreate)).toBe(false)

        const subscriptionCreateWithoutItems = readJson('tests/resources/models/advancedCommerceSubscriptionCreateRequestV1.json')
        subscriptionCreateWithoutItems.items = []
        expect(new AdvancedCommerceSubscriptionCreateRequestV1Validator().validate(subscriptionCreateWithoutItems)).toBe(false)

        const subscriptionCreateWithOffer = readJson('tests/resources/models/advancedCommerceSubscriptionCreateRequestV1.json')
        subscriptionCreateWithOffer.items[0].offer = { period: "P1M", periodCount: 13, price: 0, reason: "ACQUISITION" }
        expect(new AdvancedCommerceSubscriptionCreateRequestV1Validator().validate(subscriptionCreateWithOffer)).toBe(false)

        const modify = readJson('tests/resources/models/advancedCommerceSubscriptionModifyInAppRequestV1.json')
        modify.removeItems = [{ SKU: "A".repeat(129) }]
        expect(new AdvancedCommerceSubscriptionModifyInAppRequestV1Validator().validate(modify)).toBe(false)

        const refund = readJson('tests/resources/models/advancedCommerceRequestRefundRequestV1.json')
        delete refund.refundRiskingPreference
        expect(new AdvancedCommerceRequestRefundRequestV1Validator().validate(refund)).toBe(false)

        const revoke = readJson('tests/resources/models/advancedCommerceSubscriptionRevokeRequest.json')
        delete revoke.refundType
        expect(new AdvancedCommerceSubscriptionRevokeRequestValidator().validate(revoke)).toBe(false)

        const migrate = readJson('tests/resources/models/advancedCommerceSubscriptionMigrateRequestV1.json')
        migrate.renewalItems = []
        expect(new AdvancedCommerceSubscriptionMigrateRequestV1Validator().validate(migrate)).toBe(false)

        const priceChange = readJson('tests/resources/models/advancedCommerceSubscriptionPriceChangeRequestV1.json')
        priceChange.items[0].dependentSKUs = ["A".repeat(129)]
        expect(new AdvancedCommerceSubscriptionPriceChangeRequestV1Validator().validate(priceChange)).toBe(false)

        const requestInfo = readJson('tests/resources/models/advancedCommerceRequestInfo.json')
        delete requestInfo.requestReferenceId
        expect(new AdvancedCommerceRequestInfoValidator().validate(requestInfo)).toBe(false)
    })

    it('should return false instead of throwing when a required nested object is missing or null', () => {
        expect(new AdvancedCommerceSubscriptionCancelRequestValidator().validate({})).toBe(false)
        expect(new AdvancedCommerceSubscriptionCancelRequestValidator().validate({ requestInfo: null })).toBe(false)
        expect(new AdvancedCommerceSubscriptionCancelRequestValidator().validate(null)).toBe(false)
        expect(new AdvancedCommerceSubscriptionRevokeRequestValidator().validate(undefined)).toBe(false)

        const oneTimeCharge = readJson('tests/resources/models/advancedCommerceOneTimeChargeCreateRequestV1.json')
        delete oneTimeCharge.item
        expect(new AdvancedCommerceOneTimeChargeCreateRequestV1Validator().validate(oneTimeCharge)).toBe(false)

        const subscriptionCreate = readJson('tests/resources/models/advancedCommerceSubscriptionCreateRequestV1.json')
        subscriptionCreate.descriptors = null
        expect(new AdvancedCommerceSubscriptionCreateRequestV1Validator().validate(subscriptionCreate)).toBe(false)

        const migrate = readJson('tests/resources/models/advancedCommerceSubscriptionMigrateRequestV1.json')
        delete migrate.descriptors
        expect(new AdvancedCommerceSubscriptionMigrateRequestV1Validator().validate(migrate)).toBe(false)

        const priceChange = readJson('tests/resources/models/advancedCommerceSubscriptionPriceChangeRequestV1.json')
        delete priceChange.requestInfo
        expect(new AdvancedCommerceSubscriptionPriceChangeRequestV1Validator().validate(priceChange)).toBe(false)
    })

    it('should require at least one non-null item in SubscriptionChangeMetadataRequest items when included', () => {
        const validator = new AdvancedCommerceSubscriptionChangeMetadataRequestV1Validator()
        const request = readJson('tests/resources/models/advancedCommerceSubscriptionChangeMetadataRequestV1.json')
        request.items = [null]
        expect(validator.validate(request)).toBe(false)
        request.items = []
        expect(validator.validate(request)).toBe(false)
        delete request.items
        expect(validator.validate(request)).toBe(true)
    })

    it('should accept an empty SubscriptionPriceChangeItem dependentSKUs array', () => {
        const validator = new AdvancedCommerceSubscriptionPriceChangeItemV1Validator()
        const item = readJson('tests/resources/models/advancedCommerceSubscriptionPriceChangeItemV1.json')
        item.dependentSKUs = []
        expect(validator.validate(item)).toBe(true)
        item.dependentSKUs = [null]
        expect(validator.validate(item)).toBe(false)
    })

    it('should validate in-app requests with the validator for their operation', () => {
        const validator = new AdvancedCommerceInAppRequestValidator()
        expect(validator.validate(readJson('tests/resources/models/advancedCommerceOneTimeChargeCreateRequestV1.json'))).toBe(true)
        expect(validator.validate(readJson('tests/resources/models/advancedCommerceSubscriptionCreateRequestV1.json'))).toBe(true)
        expect(validator.validate(readJson('tests/resources/models/advancedCommerceSubscriptionModifyInAppRequestV1.json'))).toBe(true)
        expect(validator.validate(readJson('tests/resources/models/advancedCommerceSubscriptionReactivateInAppRequestV1.json'))).toBe(true)

        const subscriptionCreate = readJson('tests/resources/models/advancedCommerceSubscriptionCreateRequestV1.json')
        subscriptionCreate.items[0].SKU = "A".repeat(129)
        expect(validator.validate(subscriptionCreate)).toBe(false)

        const reactivate = readJson('tests/resources/models/advancedCommerceSubscriptionReactivateInAppRequestV1.json')
        delete reactivate.transactionId
        expect(validator.validate(reactivate)).toBe(false)

        expect(validator.validate({ operation: "NEW_OPERATION", version: "1" })).toBe(true)
        expect(validator.validate({ testValue: "testValue" })).toBe(true)
        expect(validator.validate("not a request")).toBe(false)
        expect(validator.validate(null)).toBe(false)
    })

    it('should check the request limits of descriptors and offers, and their fields', () => {
        const descriptors = { displayName: "Premium", description: "Premium Plan" }
        expect(new AdvancedCommerceDescriptorsValidator().validate(descriptors)).toBe(true)
        expect(new AdvancedCommerceDescriptorsValidator().validate({ displayName: "A".repeat(30), description: "A".repeat(45) })).toBe(true)
        expect(new AdvancedCommerceDescriptorsValidator().validate({ ...descriptors, displayName: "A".repeat(31) })).toBe(false)
        expect(new AdvancedCommerceDescriptorsValidator().validate({ ...descriptors, description: "A".repeat(46) })).toBe(false)
        expect(new AdvancedCommerceDescriptorsValidator().validate({ ...descriptors, description: 1 })).toBe(false)
        for (const key of ['displayName', 'description']) {
            const missing: any = { ...descriptors }
            delete missing[key]
            expect([key, new AdvancedCommerceDescriptorsValidator().validate(missing)]).toEqual([key, false])
        }

        const offer = { price: 5000, period: "P1M", periodCount: 3, reason: "ACQUISITION" }
        expect(new AdvancedCommerceOfferV1Validator().validate(offer)).toBe(true)
        expect(new AdvancedCommerceOfferV1Validator().validate({ ...offer, periodCount: 1 })).toBe(true)
        expect(new AdvancedCommerceOfferV1Validator().validate({ ...offer, periodCount: 12 })).toBe(true)
        expect(new AdvancedCommerceOfferV1Validator().validate({ ...offer, periodCount: 0 })).toBe(false)
        expect(new AdvancedCommerceOfferV1Validator().validate({ ...offer, periodCount: 13 })).toBe(false)
        expect(new AdvancedCommerceOfferV1Validator().validate({ ...offer, price: "5000" })).toBe(false)
        expect(new AdvancedCommerceOfferV1Validator().validate({ ...offer, periodCount: "3" })).toBe(false)
        expect(new AdvancedCommerceOfferV1Validator().validate({ ...offer, reason: 1 })).toBe(false)
        for (const key of ['price', 'period', 'periodCount', 'reason']) {
            const missing: any = { ...offer }
            delete missing[key]
            expect([key, new AdvancedCommerceOfferV1Validator().validate(missing)]).toEqual([key, false])
        }

        const transaction = readJson('tests/resources/models/signedTransactionWithAdvancedCommerceOffer.json')
        expect(new JWSTransactionDecodedPayloadValidator().validate(transaction)).toBe(true)
        transaction.advancedCommerceInfo.items[0].offer.periodCount = 13
        expect(new JWSTransactionDecodedPayloadValidator().validate(transaction)).toBe(false)
        const renewalInfo = readJson('tests/resources/models/signedRenewalInfoWithAdvancedCommerceOffer.json')
        expect(new JWSRenewalInfoDecodedPayloadValidator().validate(renewalInfo)).toBe(true)
        renewalInfo.advancedCommerceInfo.descriptors.displayName = "A".repeat(31)
        expect(new JWSRenewalInfoDecodedPayloadValidator().validate(renewalInfo)).toBe(false)
    })

    it('should type the offer and descriptors validators with the full interfaces', () => {
        const offerRequired: Equals<RequiredKeys<AdvancedCommerceOfferV1>, 'period' | 'periodCount' | 'price' | 'reason'> = true
        const descriptorsRequired: Equals<RequiredKeys<AdvancedCommerceDescriptors>, 'description' | 'displayName'> = true
        const offerGuard: Equals<GuardedType<AdvancedCommerceOfferV1Validator>, AdvancedCommerceOfferV1> = true
        const descriptorsGuard: Equals<GuardedType<AdvancedCommerceDescriptorsValidator>, AdvancedCommerceDescriptors> = true
        expect([offerRequired, descriptorsRequired, offerGuard, descriptorsGuard]).not.toContain(false)
    })

    it('should decode a transaction with an Advanced Commerce offer and descriptors', async () => {
        const signedTransaction = createSignedDataFromJson("tests/resources/models/signedTransactionWithAdvancedCommerceOffer.json")

        const transaction = await getDefaultSignedPayloadVerifier().verifyAndDecodeTransaction(signedTransaction)

        const info = transaction.advancedCommerceInfo!
        expect("A premium subscription").toBe(info.descriptors!.description)
        expect(2).toBe(info.items!.length)
        const offer = info.items![0].offer!
        expect(AdvancedCommerceOfferPeriod.P1W).toBe(offer.period)
        expect(3).toBe(offer.periodCount)
        expect(4990).toBe(offer.price)
        expect(AdvancedCommerceOfferReason.ACQUISITION).toBe(offer.reason)
        const secondOffer = info.items![1].offer!
        expect(AdvancedCommerceOfferPeriod.P9M).toBe(secondOffer.period)
        expect(12).toBe(secondOffer.periodCount)
        expect(990).toBe(secondOffer.price)
        expect(AdvancedCommerceOfferReason.RETENTION).toBe(secondOffer.reason)
        expect("Premium").toBe(info.descriptors!.displayName)
    })

    it('should decode renewal info with an Advanced Commerce offer and descriptors', async () => {
        const signedRenewalInfo = createSignedDataFromJson("tests/resources/models/signedRenewalInfoWithAdvancedCommerceOffer.json")

        const renewalInfo = await getDefaultSignedPayloadVerifier().verifyAndDecodeRenewalInfo(signedRenewalInfo)

        const info = renewalInfo.advancedCommerceInfo!
        expect("Premium").toBe(info.descriptors!.displayName)
        expect("Premium Plan").toBe(info.descriptors!.description)
        expect(2).toBe(info.items!.length)
        const offer = info.items![0].offer!
        expect(AdvancedCommerceOfferPeriod.P1Y).toBe(offer.period)
        expect(1).toBe(offer.periodCount)
        expect(0).toBe(offer.price)
        expect(AdvancedCommerceOfferReason.WIN_BACK).toBe(offer.reason)
        const secondOffer = info.items![1].offer!
        expect(AdvancedCommerceOfferPeriod.P1M).toBe(secondOffer.period)
        expect(6).toBe(secondOffer.periodCount)
        expect(1990).toBe(secondOffer.price)
        expect(AdvancedCommerceOfferReason.RETENTION).toBe(secondOffer.reason)
    })

    it.each([
        ['transaction', 'offer', 'periodCount', 13], ['transaction', 'offer', 'periodCount', 0],
        ['transaction', 'descriptors', 'displayName', "A".repeat(31)], ['transaction', 'descriptors', 'description', "A".repeat(46)],
        ['renewal info', 'offer', 'periodCount', 13], ['renewal info', 'offer', 'periodCount', 0],
        ['renewal info', 'descriptors', 'displayName', "A".repeat(31)], ['renewal info', 'descriptors', 'description', "A".repeat(46)],
    ] as [string, string, string, unknown][])('should reject a signed %s whose %s has %s %p, outside the request limits', async (payload, object, key, value) => {
        const json = readJson(payload === 'transaction' ? 'tests/resources/models/signedTransactionWithAdvancedCommerceOffer.json' : 'tests/resources/models/signedRenewalInfoWithAdvancedCommerceOffer.json')
        const info = json.advancedCommerceInfo
        ;(object === 'descriptors' ? info.descriptors : info.items[0].offer)[key] = value
        const verifier = getDefaultSignedPayloadVerifier()
        const signed = createSignedDataFromObject(json)

        const decoding = payload === 'transaction' ? verifier.verifyAndDecodeTransaction(signed) : verifier.verifyAndDecodeRenewalInfo(signed)

        await expect(decoding).rejects.toBeInstanceOf(VerificationException)
        await expect(decoding).rejects.toMatchObject({ status: VerificationStatus.FAILURE })
    })

    it.each([
        ['transaction', 'offer', 'periodCount', 1], ['transaction', 'offer', 'periodCount', 12],
        ['transaction', 'descriptors', 'displayName', "A".repeat(30)], ['transaction', 'descriptors', 'description', "A".repeat(45)],
        ['renewal info', 'offer', 'periodCount', 1], ['renewal info', 'offer', 'periodCount', 12],
        ['renewal info', 'descriptors', 'displayName', "A".repeat(30)], ['renewal info', 'descriptors', 'description', "A".repeat(45)],
    ] as [string, string, string, unknown][])('should decode a signed %s whose %s has %s %p, at the request limits', async (payload, object, key, value) => {
        const json = readJson(payload === 'transaction' ? 'tests/resources/models/signedTransactionWithAdvancedCommerceOffer.json' : 'tests/resources/models/signedRenewalInfoWithAdvancedCommerceOffer.json')
        ;(object === 'descriptors' ? json.advancedCommerceInfo.descriptors : json.advancedCommerceInfo.items[0].offer)[key] = value
        const verifier = getDefaultSignedPayloadVerifier()
        const signed = createSignedDataFromObject(json)

        const decoded = payload === 'transaction' ? await verifier.verifyAndDecodeTransaction(signed) : await verifier.verifyAndDecodeRenewalInfo(signed)

        const info: any = decoded.advancedCommerceInfo!
        expect((object === 'descriptors' ? info.descriptors : info.items[0].offer)[key]).toBe(value)
    })

    it('should require every offer and descriptors field to build one', () => {
        const offerKeys: Equals<RequiredKeys<AdvancedCommerceOfferV1>, 'period' | 'periodCount' | 'price' | 'reason'> = true
        const descriptorsKeys: Equals<RequiredKeys<AdvancedCommerceDescriptors>, 'description' | 'displayName'> = true
        expect([offerKeys, descriptorsKeys]).not.toContain(false)
        const inAppRequestValidator = new AdvancedCommerceInAppRequestValidator()
        const offer = readJson('tests/resources/models/advancedCommerceOfferV1.json')
        for (const key of ['period', 'periodCount', 'price', 'reason']) {
            const request = readJson('tests/resources/models/advancedCommerceSubscriptionCreateRequestV1.json')
            request.items[0].offer = { ...offer }
            expect(inAppRequestValidator.validate(request)).toBe(true)
            delete request.items[0].offer[key]
            expect([key, inAppRequestValidator.validate(request)]).toEqual([key, false])
        }
        for (const key of ['description', 'displayName']) {
            const request = readJson('tests/resources/models/advancedCommerceSubscriptionCreateRequestV1.json')
            delete request.descriptors[key]
            expect([key, inAppRequestValidator.validate(request)]).toEqual([key, false])
        }
        const request = readJson('tests/resources/models/advancedCommerceSubscriptionCreateRequestV1.json')
        request.items[0].offer = { ...offer, periodCount: 13 }
        expect(inAppRequestValidator.validate(request)).toBe(false)
    })

    it.each([
        ['transaction', 'descriptors', 'displayName'], ['transaction', 'descriptors', 'description'],
        ['transaction', 'offer', 'price'], ['transaction', 'offer', 'period'], ['transaction', 'offer', 'periodCount'],
        ['renewal info', 'descriptors', 'displayName'], ['renewal info', 'descriptors', 'description'],
        ['renewal info', 'offer', 'price'], ['renewal info', 'offer', 'period'], ['renewal info', 'offer', 'periodCount'],
    ])('should reject a signed %s whose %s lacks %s', async (payload, object, key) => {
        const json = readJson(payload === 'transaction' ? 'tests/resources/models/signedTransactionWithAdvancedCommerceOffer.json' : 'tests/resources/models/signedRenewalInfoWithAdvancedCommerceOffer.json')
        const info = json.advancedCommerceInfo
        delete (object === 'descriptors' ? info.descriptors : info.items[0].offer)[key]
        const verifier = getDefaultSignedPayloadVerifier()
        const signed = createSignedDataFromObject(json)

        const decoding = payload === 'transaction' ? verifier.verifyAndDecodeTransaction(signed) : verifier.verifyAndDecodeRenewalInfo(signed)

        await expect(decoding).rejects.toBeInstanceOf(VerificationException)
        await expect(decoding).rejects.toMatchObject({ status: VerificationStatus.FAILURE })
    })

    it('should decode a one-time charge transaction without descriptors and an item without an offer', async () => {
        const json = readJson('tests/resources/models/signedTransactionWithAdvancedCommerceOffer.json')
        delete json.advancedCommerceInfo.descriptors
        delete json.advancedCommerceInfo.period
        delete json.advancedCommerceInfo.items[0].offer

        const transaction = await getDefaultSignedPayloadVerifier().verifyAndDecodeTransaction(createSignedDataFromObject(json))

        const info = transaction.advancedCommerceInfo!
        expect(info.descriptors).toBeUndefined()
        expect(info.period).toBeUndefined()
        expect(info.items![0].offer).toBeUndefined()
        expect("com.example.sku.premium").toBe(info.items![0].SKU)
    })

    it.each([
        ['OneTimeChargeCreateRequestV1', new AdvancedCommerceOneTimeChargeCreateRequestV1Validator(), 'advancedCommerceOneTimeChargeCreateRequestV1.json', ['operation', 'version', 'requestInfo', 'currency', 'taxCode', 'item']],
        ['SubscriptionCreateRequestV1', new AdvancedCommerceSubscriptionCreateRequestV1Validator(), 'advancedCommerceSubscriptionCreateRequestV1.json', ['operation', 'version', 'requestInfo', 'currency', 'taxCode', 'period', 'descriptors', 'items']],
        ['SubscriptionModifyInAppRequestV1', new AdvancedCommerceSubscriptionModifyInAppRequestV1Validator(), 'advancedCommerceSubscriptionModifyInAppRequestV1.json', ['operation', 'version', 'transactionId', 'requestInfo', 'retainBillingCycle']],
        ['SubscriptionReactivateInAppRequestV1', new AdvancedCommerceSubscriptionReactivateInAppRequestV1Validator(), 'advancedCommerceSubscriptionReactivateInAppRequestV1.json', ['operation', 'version', 'transactionId', 'requestInfo']],
        ['RequestRefundRequestV1', new AdvancedCommerceRequestRefundRequestV1Validator(), 'advancedCommerceRequestRefundRequestV1.json', ['requestInfo', 'items', 'refundRiskingPreference']],
        ['SubscriptionCancelRequest', new AdvancedCommerceSubscriptionCancelRequestValidator(), 'advancedCommerceSubscriptionCancelRequest.json', ['requestInfo']],
        ['SubscriptionRevokeRequest', new AdvancedCommerceSubscriptionRevokeRequestValidator(), 'advancedCommerceSubscriptionRevokeRequest.json', ['requestInfo', 'refundReason', 'refundType', 'refundRiskingPreference']],
        ['SubscriptionChangeMetadataRequestV1', new AdvancedCommerceSubscriptionChangeMetadataRequestV1Validator(), 'advancedCommerceSubscriptionChangeMetadataRequestV1.json', ['requestInfo']],
        ['SubscriptionMigrateRequestV1', new AdvancedCommerceSubscriptionMigrateRequestV1Validator(), 'advancedCommerceSubscriptionMigrateRequestV1.json', ['requestInfo', 'targetProductId', 'descriptors', 'taxCode', 'items']],
        ['SubscriptionPriceChangeRequestV1', new AdvancedCommerceSubscriptionPriceChangeRequestV1Validator(), 'advancedCommerceSubscriptionPriceChangeRequestV1.json', ['requestInfo', 'items']],
        ['RequestInfo', new AdvancedCommerceRequestInfoValidator(), 'advancedCommerceRequestInfo.json', ['requestReferenceId']],
        ['Descriptors', new AdvancedCommerceDescriptorsValidator(), 'advancedCommerceDescriptors.json', ['displayName', 'description']],
        ['OfferV1', new AdvancedCommerceOfferV1Validator(), 'advancedCommerceOfferV1.json', ['price', 'period', 'periodCount', 'reason']],
        ['OneTimeChargeItemV1', new AdvancedCommerceOneTimeChargeItemV1Validator(), 'advancedCommerceOneTimeChargeItemV1.json', ['displayName', 'description', 'price', 'SKU']],
        ['SubscriptionCreateItemV1', new AdvancedCommerceSubscriptionCreateItemV1Validator(), 'advancedCommerceSubscriptionCreateItemV1.json', ['displayName', 'description', 'SKU']],
        ['SubscriptionModifyAddItem', new AdvancedCommerceSubscriptionModifyAddItemValidator(), 'advancedCommerceSubscriptionModifyAddItem.json', ['displayName', 'description', 'price', 'SKU']],
        ['SubscriptionModifyChangeItemV1', new AdvancedCommerceSubscriptionModifyChangeItemV1Validator(), 'advancedCommerceSubscriptionModifyChangeItemV1.json', ['effective', 'SKU', 'displayName', 'description', 'reason', 'currentSKU']],
        ['SubscriptionModifyRemoveItem', new AdvancedCommerceSubscriptionModifyRemoveItemValidator(), 'advancedCommerceSubscriptionModifyRemoveItem.json', ['SKU']],
        ['SubscriptionModifyPeriodChange', new AdvancedCommerceSubscriptionModifyPeriodChangeValidator(), 'advancedCommerceSubscriptionModifyPeriodChange.json', ['period', 'effective']],
        ['SubscriptionModifyDescriptors', new AdvancedCommerceSubscriptionModifyDescriptorsValidator(), 'advancedCommerceSubscriptionModifyDescriptors.json', ['effective']],
        ['SubscriptionReactivateItem', new AdvancedCommerceSubscriptionReactivateItemValidator(), 'advancedCommerceSubscriptionReactivateItem.json', ['SKU']],
        ['RequestRefundItem', new AdvancedCommerceRequestRefundItemValidator(), 'advancedCommerceRequestRefundItem.json', ['SKU', 'refundType', 'revoke', 'refundReason']],
        ['SubscriptionChangeMetadataDescriptors', new AdvancedCommerceSubscriptionChangeMetadataDescriptorsValidator(), 'advancedCommerceSubscriptionChangeMetadataDescriptors.json', ['effective']],
        ['SubscriptionChangeMetadataItemV1', new AdvancedCommerceSubscriptionChangeMetadataItemV1Validator(), 'advancedCommerceSubscriptionChangeMetadataItemV1.json', ['effective', 'currentSKU']],
        ['SubscriptionMigrateDescriptors', new AdvancedCommerceSubscriptionMigrateDescriptorsValidator(), 'advancedCommerceSubscriptionMigrateDescriptors.json', ['displayName', 'description']],
        ['SubscriptionMigrateItemV1', new AdvancedCommerceSubscriptionMigrateItemV1Validator(), 'advancedCommerceSubscriptionMigrateItemV1.json', ['displayName', 'description', 'SKU']],
        ['SubscriptionMigrateRenewalItem', new AdvancedCommerceSubscriptionMigrateRenewalItemValidator(), 'advancedCommerceSubscriptionMigrateRenewalItem.json', ['displayName', 'description', 'SKU']],
        ['SubscriptionPriceChangeItemV1', new AdvancedCommerceSubscriptionPriceChangeItemV1Validator(), 'advancedCommerceSubscriptionPriceChangeItemV1.json', ['SKU']],
    ] as [string, Validator<unknown>, string, string[]][])('should reject a %s that lacks a required field', (name, validator, fixture, requiredKeys) => {
        expect(validator.validate(readJson('tests/resources/models/' + fixture))).toBe(true)
        for (const requiredKey of requiredKeys) {
            const request = readJson('tests/resources/models/' + fixture)
            expect(request).toHaveProperty(requiredKey)
            delete request[requiredKey]
            expect([requiredKey, validator.validate(request)]).toEqual([requiredKey, false])
        }
    })

    it.each([
        ['RequestRefundResponse', new AdvancedCommerceRequestRefundResponseValidator(), 'advancedCommerceRequestRefundResponse.json', ['signedTransactionInfo']],
        ['SubscriptionCancelResponse', new AdvancedCommerceSubscriptionCancelResponseValidator(), 'advancedCommerceSubscriptionCancelResponse.json', ['signedRenewalInfo', 'signedTransactionInfo']],
        ['SubscriptionChangeMetadataResponse', new AdvancedCommerceSubscriptionChangeMetadataResponseValidator(), 'advancedCommerceSubscriptionChangeMetadataResponse.json', ['signedRenewalInfo', 'signedTransactionInfo']],
        ['SubscriptionMigrateResponse', new AdvancedCommerceSubscriptionMigrateResponseValidator(), 'advancedCommerceSubscriptionMigrateResponse.json', ['signedRenewalInfo', 'signedTransactionInfo']],
        ['SubscriptionPriceChangeResponse', new AdvancedCommerceSubscriptionPriceChangeResponseValidator(), 'advancedCommerceSubscriptionPriceChangeResponse.json', ['signedRenewalInfo', 'signedTransactionInfo']],
        ['SubscriptionRevokeResponse', new AdvancedCommerceSubscriptionRevokeResponseValidator(), 'advancedCommerceSubscriptionRevokeResponse.json', ['signedRenewalInfo', 'signedTransactionInfo']],
    ] as [string, Validator<unknown>, string, string[]][])('should reject a %s that lacks a required field', (name, validator, fixture, requiredKeys) => {
        expect(validator.validate(readJson('tests/resources/models/' + fixture))).toBe(true)
        for (const requiredKey of requiredKeys) {
            const response = readJson('tests/resources/models/' + fixture)
            expect(response).toHaveProperty(requiredKey)
            delete response[requiredKey]
            expect([requiredKey, validator.validate(response)]).toEqual([requiredKey, false])
        }
    })

    it('should declare the signed fields the documentation requires in responses as required', () => {
        const requestRefund: Equals<RequiredKeys<AdvancedCommerceRequestRefundResponse>, 'signedTransactionInfo'> = true
        const cancel: Equals<RequiredKeys<AdvancedCommerceSubscriptionCancelResponse>, 'signedRenewalInfo' | 'signedTransactionInfo'> = true
        const changeMetadata: Equals<RequiredKeys<AdvancedCommerceSubscriptionChangeMetadataResponse>, 'signedRenewalInfo' | 'signedTransactionInfo'> = true
        const migrate: Equals<RequiredKeys<AdvancedCommerceSubscriptionMigrateResponse>, 'signedRenewalInfo' | 'signedTransactionInfo'> = true
        const priceChange: Equals<RequiredKeys<AdvancedCommerceSubscriptionPriceChangeResponse>, 'signedRenewalInfo' | 'signedTransactionInfo'> = true
        const revoke: Equals<RequiredKeys<AdvancedCommerceSubscriptionRevokeResponse>, 'signedRenewalInfo' | 'signedTransactionInfo'> = true

        expect([requestRefund, cancel, changeMetadata, migrate, priceChange, revoke]).not.toContain(false)
    })
})

describe('AdvancedCommerceModels V2', () => {
    const fixture = (name: string) => readJson('tests/resources/models/' + name + '.json')

    it('should deserialize AdvancedCommerceOneTimeChargeCreateRequest from JSON', () => {
        const request: AdvancedCommerceOneTimeChargeCreateRequest = fixture('advancedCommerceOneTimeChargeCreateRequest')

        expect(new AdvancedCommerceOneTimeChargeCreateRequestValidator().validate(request)).toBe(true)
        expect(request.version).toBe("2")
        expect(request.items.length).toBe(2)
        expect(request.items[1].partners).toEqual([{ id: "partner-1", name: "Partner One" }])
        expect(request.taxCode).toBe("taxCode")
    })

    it('should deserialize AdvancedCommerceOneTimeChargeItem from JSON', () => {
        const item: AdvancedCommerceOneTimeChargeItem = fixture('advancedCommerceOneTimeChargeItem')

        expect(new AdvancedCommerceOneTimeChargeItemValidator().validate(item)).toBe(true)
        expect(item.taxCode).toBe("taxCode")
        expect(item.partners![0].name).toBe("Partner One")
    })

    it('should deserialize AdvancedCommerceSubscriptionCreateRequest and its item from JSON', () => {
        const request: AdvancedCommerceSubscriptionCreateRequest = fixture('advancedCommerceSubscriptionCreateRequest')

        expect(new AdvancedCommerceSubscriptionCreateRequestValidator().validate(request)).toBe(true)
        expect(request.version).toBe("2")
        expect(request.displayName).toBe("display name")
        expect(request.principalAppAppleId).toBe(1234567890)
        expect(request.period).toBe(AdvancedCommercePeriod.P1M)

        const item: AdvancedCommerceSubscriptionCreateItem = fixture('advancedCommerceSubscriptionCreateItem')
        expect(new AdvancedCommerceSubscriptionCreateItemValidator().validate(item)).toBe(true)
        expect(item.previousTransactionId).toBe("transactionId")
        expect(item.period).toBe(AdvancedCommercePeriod.P1M)
        expect(item.seatPriceTiers).toEqual([{ maximumSeatQuantity: 5, price: 4990 }, { price: 3990 }])
        expect(item.finalQuantity).toBe(3)
        expect(item.offer).toEqual({ period: "P1W", periodCount: 3, price: 5000 })
        expect(item.isUnbundleable).toBe(true)
        expect(item.bundleItems!.length).toBe(2)
        expect(item.bundleItems![0].previousTransactionId).toBe("previousTransactionId")
        expect(item.bundleItems![1].appAppleId).toBe(1234567890)
        expect(item.bundleItems![1].appleProductId).toBe("com.example.partner.product")
    })

    it('should deserialize AdvancedCommerceRequestRefundRequest and its refund item from JSON', () => {
        const request: AdvancedCommerceRequestRefundRequest = fixture('advancedCommerceRequestRefundRequest')

        expect(new AdvancedCommerceRequestRefundRequestValidator().validate(request)).toBe(true)
        expect(request.refundRiskingPreference).toBe(true)
        const refundItem: AdvancedCommerceRefundItem = request.refundItem
        expect(new AdvancedCommerceRefundItemValidator().validate(refundItem)).toBe(true)
        expect(refundItem).toEqual(fixture('advancedCommerceRefundItem'))
        expect(refundItem.refundType).toBe(AdvancedCommerceRefundType.CUSTOM)
        expect(refundItem.refundReason).toBe(AdvancedCommerceRefundReason.LEGAL)
        expect(refundItem.refundAmount).toBe(5000)
    })

    it('should deserialize AdvancedCommerceSubscriptionChangeMetadataRequest and its item from JSON', () => {
        const request: AdvancedCommerceSubscriptionChangeMetadataRequest = fixture('advancedCommerceSubscriptionChangeMetadataRequest')

        expect(new AdvancedCommerceSubscriptionChangeMetadataRequestValidator().validate(request)).toBe(true)
        expect(request.effective).toBe(AdvancedCommerceEffective.NEXT_BILL_CYCLE)
        expect(request.displayName).toBe("display name")

        const item: AdvancedCommerceSubscriptionChangeMetadataItem = fixture('advancedCommerceSubscriptionChangeMetadataItem')
        expect(new AdvancedCommerceSubscriptionChangeMetadataItemValidator().validate(item)).toBe(true)
        expect(item.currentSKU).toBe("currentSku")
        expect(item.taxCode).toBe("taxCode")
        expect(item.bundleItems).toEqual([{ currentSKU: "currentBundleSku", SKU: "bundleSku", displayName: "displayName", description: "description" }])
    })

    it('should deserialize AdvancedCommerceSubscriptionMigrateRequest and its item from JSON', () => {
        const request: AdvancedCommerceSubscriptionMigrateRequest = fixture('advancedCommerceSubscriptionMigrateRequest')

        expect(new AdvancedCommerceSubscriptionMigrateRequestValidator().validate(request)).toBe(true)
        expect(request.displayName).toBe("display name")
        expect(request.description).toBe("description")
        expect(request.renewalItems![0].SKU).toBe("renewalSku")

        const item: AdvancedCommerceSubscriptionMigrateItem = fixture('advancedCommerceSubscriptionMigrateItem')
        expect(new AdvancedCommerceSubscriptionMigrateItemValidator().validate(item)).toBe(true)
        expect(item.bundleItems!.length).toBe(2)
        expect(item.bundleItems![0].taxCode).toBe("taxCode")
    })

    it('should deserialize AdvancedCommerceSubscriptionModifyInAppRequest and its change item from JSON', () => {
        const request: AdvancedCommerceSubscriptionModifyInAppRequest = fixture('advancedCommerceSubscriptionModifyInAppRequest')

        expect(new AdvancedCommerceSubscriptionModifyInAppRequestValidator().validate(request)).toBe(true)
        expect(request.version).toBe("2")
        expect(request.effective).toBe(AdvancedCommerceEffective.IMMEDIATELY)
        expect(request.displayName).toBe("display name")

        const item: AdvancedCommerceSubscriptionModifyChangeItem = fixture('advancedCommerceSubscriptionModifyChangeItem')
        expect(new AdvancedCommerceSubscriptionModifyChangeItemValidator().validate(item)).toBe(true)
        expect(item.transactionId).toBe("itemTransactionId")
        expect(item.period).toBe(AdvancedCommercePeriod.P1M)
        expect(item.finalQuantity).toBe(2)
        expect(item.offer!.reason).toBe(AdvancedCommerceOfferReason.RETENTION)
        expect(item.bundleItems![0].currentSKU).toBe("currentBundleSku")
    })

    it('should accept a SubscriptionModifyChangeItem without a SKU', () => {
        const item = fixture('advancedCommerceSubscriptionModifyChangeItem')
        delete item.SKU
        expect(new AdvancedCommerceSubscriptionModifyChangeItemValidator().validate(item)).toBe(true)
        const keepsSku: AdvancedCommerceSubscriptionModifyChangeItem = { currentSKU: "currentSku", displayName: "displayName", description: "description", taxCode: "taxCode", period: AdvancedCommercePeriod.P1M }
        expect(keepsSku.SKU).toBeUndefined()
    })

    it('should deserialize AdvancedCommerceSubscriptionPriceChangeRequest and its item from JSON', () => {
        const request: AdvancedCommerceSubscriptionPriceChangeRequest = fixture('advancedCommerceSubscriptionPriceChangeRequest')

        expect(new AdvancedCommerceSubscriptionPriceChangeRequestValidator().validate(request)).toBe(true)
        expect(request.items.length).toBe(2)

        const item: AdvancedCommerceSubscriptionPriceChangeItem = fixture('advancedCommerceSubscriptionPriceChangeItem')
        expect(new AdvancedCommerceSubscriptionPriceChangeItemValidator().validate(item)).toBe(true)
        expect(item.seatPriceTiers).toEqual([{ maximumSeatQuantity: 5, price: 4990 }, { price: 3990 }])
    })

    it('should deserialize AdvancedCommerceSubscriptionReactivateInAppRequest from JSON', () => {
        const request: AdvancedCommerceSubscriptionReactivateInAppRequest = fixture('advancedCommerceSubscriptionReactivateInAppRequest')

        expect(new AdvancedCommerceSubscriptionReactivateInAppRequestValidator().validate(request)).toBe(true)
        expect(request.version).toBe("2")
        expect(request.transactionId).toBe("transactionId")
    })

    it('should deserialize AdvancedCommerceTransactionsResponse from JSON', () => {
        const response: AdvancedCommerceTransactionsResponse = fixture('advancedCommerceTransactionsResponse')

        expect(new AdvancedCommerceTransactionsResponseValidator().validate(response)).toBe(true)
        expect(response.signedTransactionInfo).toBe("signed_transaction_info")
        expect(response.signedRenewalInfo).toBe("signed_renewal_info")
        expect(response.transactions).toEqual([
            { signedTransactionInfo: "signed_transaction_info_1", signedRenewalInfo: "signed_renewal_info_1" },
            { signedTransactionInfo: "signed_transaction_info_2" },
        ])
        expect(new AdvancedCommerceTransactionsResponseValidator().validate({ ...response, transactions: undefined })).toBe(false)
        expect(new AdvancedCommerceTransactionsResponseValidator().validate({ transactions: [{ signedRenewalInfo: "signed_renewal_info" }] })).toBe(false)
    })

    it('should deserialize AdvancedCommerceBundleItemsDetailsResponse from JSON', () => {
        const response: AdvancedCommerceBundleItemsDetailsResponse = fixture('advancedCommerceBundleItemsDetailsResponse')

        expect(new AdvancedCommerceBundleItemsDetailsResponseValidator().validate(response)).toBe(true)
        expect(response.items[0].SKU).toBe("sku")
        expect(response.items[0].isUnbundleable).toBe(true)
        expect(response.items[0].bundleItems.length).toBe(2)
        expect(response.items[0].bundleItems[0].appAppleId).toBe(1234567890)
        expect(response.items[0].bundleItems[1].taxCode).toBe("taxCode")
        const missingTaxCode = fixture('advancedCommerceBundleItemsDetailsResponse')
        delete missingTaxCode.items[0].bundleItems[1].taxCode
        expect(new AdvancedCommerceBundleItemsDetailsResponseValidator().validate(missingTaxCode)).toBe(false)
    })

    it('should decode the transactions of a cancel and a revoke response', () => {
        const cancel = fixture('advancedCommerceSubscriptionCancelResponse')
        expect(new AdvancedCommerceSubscriptionCancelResponseValidator().validate(cancel)).toBe(true)
        expect((cancel as AdvancedCommerceSubscriptionCancelResponse).transactions).toEqual([{ signedTransactionInfo: "signed_bundle_transaction_info", signedRenewalInfo: "signed_bundle_renewal_info" }])
        const revoke = fixture('advancedCommerceSubscriptionRevokeResponse')
        expect(new AdvancedCommerceSubscriptionRevokeResponseValidator().validate(revoke)).toBe(true)
        revoke.transactions = [{ signedTransactionInfo: "signed_bundle_transaction_info" }]
        expect(new AdvancedCommerceSubscriptionRevokeResponseValidator().validate(revoke)).toBe(false)
    })

    it('should make the offer reason optional', () => {
        const offer: AdvancedCommerceOffer = { period: AdvancedCommerceOfferPeriod.P1M, periodCount: 1, price: 0 }
        expect(new AdvancedCommerceOfferValidator().validate(offer)).toBe(true)
        expect(new AdvancedCommerceOfferValidator().validate({ ...offer, periodCount: 13 })).toBe(false)
        const offerRequired: Equals<RequiredKeys<AdvancedCommerceOffer>, 'period' | 'periodCount' | 'price'> = true
        expect(offerRequired).toBe(true)
    })

    it('should check the documented seat, quantity and bundle limits', () => {
        const seatTier = new AdvancedCommerceSeatPriceTierValidator()
        expect(seatTier.validate({ price: 100 })).toBe(true)
        expect(seatTier.validate({ price: 100, maximumSeatQuantity: 1 })).toBe(true)
        expect(seatTier.validate({ price: 100, maximumSeatQuantity: 0 })).toBe(false)

        const createItem = new AdvancedCommerceSubscriptionCreateItemValidator()
        const item = fixture('advancedCommerceSubscriptionCreateItem')
        item.seatPriceTiers = []
        expect(createItem.validate(item)).toBe(false)
        item.seatPriceTiers = Array(5).fill({ price: 100 })
        expect(createItem.validate(item)).toBe(true)
        item.seatPriceTiers = Array(6).fill({ price: 100 })
        expect(createItem.validate(item)).toBe(false)
        item.seatPriceTiers = [{ price: 100 }]
        item.finalQuantity = 0
        expect(createItem.validate(item)).toBe(false)

        const migrateItem = new AdvancedCommerceSubscriptionMigrateItemValidator()
        const migrate = fixture('advancedCommerceSubscriptionMigrateItem')
        const bundleItem = migrate.bundleItems[0]
        migrate.bundleItems = [bundleItem]
        expect(migrateItem.validate(migrate)).toBe(false)
        migrate.bundleItems = Array(15).fill(bundleItem)
        expect(migrateItem.validate(migrate)).toBe(true)
        migrate.bundleItems = Array(16).fill(bundleItem)
        expect(migrateItem.validate(migrate)).toBe(false)

        const revoke = fixture('advancedCommerceSubscriptionRevokeRequest')
        revoke.revokeSeatQuantity = 1
        expect(new AdvancedCommerceSubscriptionRevokeRequestValidator().validate(revoke)).toBe(true)
        revoke.revokeSeatQuantity = 0
        expect(new AdvancedCommerceSubscriptionRevokeRequestValidator().validate(revoke)).toBe(false)

        const changeMetadata = fixture('advancedCommerceSubscriptionChangeMetadataRequest')
        changeMetadata.items = []
        expect(new AdvancedCommerceSubscriptionChangeMetadataRequestValidator().validate(changeMetadata)).toBe(false)

        expect(new AdvancedCommercePartnerValidator().validate({ id: "partner-1" })).toBe(false)
        expect(new AdvancedCommerceBundleItemValidator().validate({ SKU: "sku", description: "description", displayName: "displayName" })).toBe(false)
    })

    it.each([
        ['OneTimeChargeCreateRequest', new AdvancedCommerceOneTimeChargeCreateRequestValidator(), 'advancedCommerceOneTimeChargeCreateRequest', ['operation', 'version', 'requestInfo', 'currency', 'items']],
        ['OneTimeChargeItem', new AdvancedCommerceOneTimeChargeItemValidator(), 'advancedCommerceOneTimeChargeItem', ['SKU', 'displayName', 'description', 'price']],
        ['SubscriptionCreateRequest', new AdvancedCommerceSubscriptionCreateRequestValidator(), 'advancedCommerceSubscriptionCreateRequest', ['operation', 'version', 'requestInfo', 'currency', 'items']],
        ['SubscriptionCreateItem', new AdvancedCommerceSubscriptionCreateItemValidator(), 'advancedCommerceSubscriptionCreateItem', ['SKU', 'displayName', 'description']],
        ['RequestRefundRequest', new AdvancedCommerceRequestRefundRequestValidator(), 'advancedCommerceRequestRefundRequest', ['requestInfo', 'refundItem']],
        ['RefundItem', new AdvancedCommerceRefundItemValidator(), 'advancedCommerceRefundItem', ['SKU', 'refundType', 'revoke', 'refundReason']],
        ['SubscriptionChangeMetadataRequest', new AdvancedCommerceSubscriptionChangeMetadataRequestValidator(), 'advancedCommerceSubscriptionChangeMetadataRequest', ['requestInfo', 'effective']],
        ['SubscriptionChangeMetadataItem', new AdvancedCommerceSubscriptionChangeMetadataItemValidator(), 'advancedCommerceSubscriptionChangeMetadataItem', ['currentSKU']],
        ['SubscriptionMigrateRequest', new AdvancedCommerceSubscriptionMigrateRequestValidator(), 'advancedCommerceSubscriptionMigrateRequest', ['requestInfo', 'targetProductId', 'taxCode', 'items']],
        ['SubscriptionMigrateItem', new AdvancedCommerceSubscriptionMigrateItemValidator(), 'advancedCommerceSubscriptionMigrateItem', ['SKU', 'displayName', 'description']],
        ['SubscriptionModifyInAppRequest', new AdvancedCommerceSubscriptionModifyInAppRequestValidator(), 'advancedCommerceSubscriptionModifyInAppRequest', ['operation', 'version', 'transactionId', 'requestInfo', 'currency', 'effective', 'changeItems']],
        ['SubscriptionModifyChangeItem', new AdvancedCommerceSubscriptionModifyChangeItemValidator(), 'advancedCommerceSubscriptionModifyChangeItem', ['currentSKU', 'displayName', 'description', 'taxCode', 'period']],
        ['SubscriptionPriceChangeRequest', new AdvancedCommerceSubscriptionPriceChangeRequestValidator(), 'advancedCommerceSubscriptionPriceChangeRequest', ['requestInfo', 'items']],
        ['SubscriptionPriceChangeItem', new AdvancedCommerceSubscriptionPriceChangeItemValidator(), 'advancedCommerceSubscriptionPriceChangeItem', ['SKU']],
        ['SubscriptionReactivateInAppRequest', new AdvancedCommerceSubscriptionReactivateInAppRequestValidator(), 'advancedCommerceSubscriptionReactivateInAppRequest', ['operation', 'version', 'transactionId', 'requestInfo']],
        ['TransactionsResponse', new AdvancedCommerceTransactionsResponseValidator(), 'advancedCommerceTransactionsResponse', ['transactions']],
        ['BundleItemsDetailsResponse', new AdvancedCommerceBundleItemsDetailsResponseValidator(), 'advancedCommerceBundleItemsDetailsResponse', ['items']],
    ] as [string, Validator<unknown>, string, string[]][])('should reject a V2 %s that lacks a required field', (name, validator, name2, requiredKeys) => {
        expect(validator.validate(fixture(name2))).toBe(true)
        for (const requiredKey of requiredKeys) {
            const value = fixture(name2)
            expect(value).toHaveProperty(requiredKey)
            delete value[requiredKey]
            expect([requiredKey, validator.validate(value)]).toEqual([requiredKey, false])
        }
    })

    it('should validate V1 and V2 in-app requests with the validator for their version', () => {
        const validator = new AdvancedCommerceInAppRequestValidator()
        for (const name of ['advancedCommerceOneTimeChargeCreateRequest', 'advancedCommerceSubscriptionCreateRequest', 'advancedCommerceSubscriptionModifyInAppRequest', 'advancedCommerceSubscriptionReactivateInAppRequest']) {
            expect([name, validator.validate(fixture(name))]).toEqual([name, true])
            expect([name + 'V1', validator.validate(fixture(name + 'V1'))]).toEqual([name + 'V1', true])
            const v2AsV1 = fixture(name)
            v2AsV1.version = "1"
            expect([name, 'as V1', validator.validate(v2AsV1)]).toEqual([name, 'as V1', name === 'advancedCommerceSubscriptionReactivateInAppRequest'])
            const unknownVersion = fixture(name)
            unknownVersion.version = "3"
            expect([name, 'version 3', validator.validate(unknownVersion)]).toEqual([name, 'version 3', false])
        }
        const subscriptionCreate = fixture('advancedCommerceSubscriptionCreateRequest')
        subscriptionCreate.items[0].seatPriceTiers = []
        expect(validator.validate(subscriptionCreate)).toBe(false)
    })
})
