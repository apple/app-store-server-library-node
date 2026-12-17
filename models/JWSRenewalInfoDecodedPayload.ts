// Copyright (c) 2023 Apple Inc. Licensed under MIT License.

import { AdvancedCommerceRenewalInfo, AdvancedCommerceRenewalInfoValidator } from "./AdvancedCommerceRenewalInfo"
import { AutoRenewStatus, AutoRenewStatusValidator } from "./AutoRenewStatus"
import { DecodedSignedData } from "./DecodedSignedData"
import { Environment, EnvironmentValidator } from "./Environment"
import { ExpirationIntent, ExpirationIntentValidator } from "./ExpirationIntent"
import { OfferDiscountType, OfferDiscountTypeValidator } from "./OfferDiscountType"
import { OfferType, OfferTypeValidator } from "./OfferType"
import { PriceIncreaseStatus, PriceIncreaseStatusValidator } from "./PriceIncreaseStatus"
import { RenewalBillingPlanType, RenewalBillingPlanTypeValidator } from "./RenewalBillingPlanType"
import { RenewalCommitmentInfo, RenewalCommitmentInfoValidator } from "./RenewalCommitmentInfo"
import { RenewalMultiSeatInfo, RenewalMultiSeatInfoValidator } from "./RenewalMultiSeatInfo"
import { Validator } from "./Validator"

/**
 * A decoded payload containing subscription renewal information for an auto-renewable subscription.
 *
 * {@link https://developer.apple.com/documentation/appstoreserverapi/jwsrenewalinfodecodedpayload JWSRenewalInfoDecodedPayload}
 */
export interface JWSRenewalInfoDecodedPayload extends DecodedSignedData {

    /**
     * A UUID you create at the time of purchase that associates the transaction with a customer on your own service.
     *
     * {@link https://developer.apple.com/documentation/appstoreserverapi/appaccounttoken appAccountToken}
     */
    appAccountToken?: string

    /**
     * The unique identifier of the app download transaction.
     *
     * {@link https://developer.apple.com/documentation/appstoreserverapi/apptransactionid appTransactionId}
     */
    appTransactionId?: string

    /**
     * The identifier of the product that renews at the next billing period.
     *
     * {@link https://developer.apple.com/documentation/appstoreserverapi/autorenewproductid autoRenewProductId}
     */
    autoRenewProductId?: string

    /**
     * The renewal status of the auto-renewable subscription.
     *
     * {@link https://developer.apple.com/documentation/appstoreserverapi/autorenewstatus autoRenewStatus}
     */
    autoRenewStatus?: AutoRenewStatus | number

    /**
     * The transaction identifier of the original purchase of the bundle that includes this product.
     *
     * {@link https://developer.apple.com/documentation/appstoreserverapi/bundleoriginaltransactionid bundleOriginalTransactionId}
     */
    bundleOriginalTransactionId?: string

    /**
     * The product identifier of the bundle that includes this product.
     *
     * {@link https://developer.apple.com/documentation/appstoreserverapi/bundleproductid bundleProductId}
     */
    bundleProductId?: string

    /**
     * The subscription group identifier of the bundle that includes this product.
     *
     * {@link https://developer.apple.com/documentation/appstoreserverapi/bundlesubscriptiongroupidentifier bundleSubscriptionGroupIdentifier}
     */
    bundleSubscriptionGroupIdentifier?: string

    /**
     * The unique identifier of the transaction for the bundle that includes this product.
     *
     * {@link https://developer.apple.com/documentation/appstoreserverapi/bundletransactionid bundleTransactionId}
     */
    bundleTransactionId?: string

    /**
     * The currency code for the renewalPrice of the subscription.
     *
     * {@link https://developer.apple.com/documentation/appstoreserverapi/currency currency}
     */
    currency?: string

    /**
     * Information about the renewal of the commitment, such as whether it renews and its renewal price, for a monthly subscription with a 12-month commitment.
     *
     * {@link https://developer.apple.com/documentation/appstoreserverapi/renewalcommitmentinfo RenewalCommitmentInfo}
     */
    commitmentInfo?: RenewalCommitmentInfo

    /**
     * The list of win-back offer IDs that the customer is eligible for.
     *
     * {@link https://developer.apple.com/documentation/appstoreserverapi/eligiblewinbackofferids eligibleWinBackOfferIds}
     */
    eligibleWinBackOfferIds?: string[]

    /**
     * The server environment, either sandbox or production.
     *
     * {@link https://developer.apple.com/documentation/appstoreserverapi/environment environment}
     */
    environment?: Environment | string

    /**
     * The reason the subscription expired.
     *
     * {@link https://developer.apple.com/documentation/appstoreserverapi/expirationintent expirationIntent}
     */
    expirationIntent?: ExpirationIntent | number

    /**
     * The time when the Billing Grace Period for subscription renewals expires.
     *
     * {@link https://developer.apple.com/documentation/appstoreserverapi/graceperiodexpiresdate gracePeriodExpiresDate}
     */
    gracePeriodExpiresDate?: number

    /**
     * A Boolean value that indicates whether the App Store is attempting to automatically renew the expired subscription.
     *
     * {@link https://developer.apple.com/documentation/appstoreserverapi/isinbillingretryperiod isInBillingRetryPeriod}
     */
    isInBillingRetryPeriod?: boolean

    /**
     * Information about the seats in the next renewal.
     *
     * {@link https://developer.apple.com/documentation/appstoreserverapi/renewalmultiseatinfo RenewalMultiSeatInfo}
     */
    multiSeatInfo?: RenewalMultiSeatInfo

    /**
     * The payment mode you configure for the offer.
     *
     * {@link https://developer.apple.com/documentation/appstoreserverapi/offerdiscounttype offerDiscountType}
     */
    offerDiscountType?: OfferDiscountType | string

    /**
     * The offer code or the promotional offer identifier.
     *
     * {@link https://developer.apple.com/documentation/appstoreserverapi/offeridentifier offerIdentifier}
     */
    offerIdentifier?: string

    /**
     * The duration of the offer.
     *
     * {@link https://developer.apple.com/documentation/appstoreserverapi/offerperiod offerPeriod}
     */
    offerPeriod?: string

    /**
     * The type of subscription offer.
     *
     * {@link https://developer.apple.com/documentation/appstoreserverapi/offertype offerType}
     */
    offerType?: OfferType | number

    /**
     * The transaction identifier of the original purchase associated with this transaction.
     *
     * {@link https://developer.apple.com/documentation/appstoreserverapi/originaltransactionid originalTransactionId}
     */
    originalTransactionId?: string

    /**
     * The status that indicates whether the auto-renewable subscription is subject to a price increase.
     *
     * {@link https://developer.apple.com/documentation/appstoreserverapi/priceincreasestatus priceIncreaseStatus}
     */
    priceIncreaseStatus?: PriceIncreaseStatus | number

    /**
     * The product identifier of the In-App Purchase.
     *
     * {@link https://developer.apple.com/documentation/appstoreserverapi/productid productId}
     */
    productId?: string

    /**
     * The earliest start date of the auto-renewable subscription in a series of subscription purchases that ignores all lapses of paid service that are 60 days or fewer.
     *
     * {@link https://developer.apple.com/documentation/appstoreserverapi/recentsubscriptionstartdate recentSubscriptionStartDate}
     */
    recentSubscriptionStartDate?: number

    /**
     * The billing plan of the subscription’s next renewal, either billed up front or billed monthly with a 12-month commitment.
     *
     * {@link https://developer.apple.com/documentation/appstoreserverapi/renewalbillingplantype renewalBillingPlanType}
     */
    renewalBillingPlanType?: RenewalBillingPlanType | string

    /**
     * The UNIX time, in milliseconds, when the most recent auto-renewable subscription purchase expires.
     *
     * {@link https://developer.apple.com/documentation/appstoreserverapi/renewaldate renewalDate}
     */
    renewalDate?: number

    /**
     * The renewal price, in milliunits, of the auto-renewable subscription that renews at the next billing period.
     *
     * {@link https://developer.apple.com/documentation/appstoreserverapi/renewalprice renewalPrice}
     */
    renewalPrice?: number

    /**
     * The number of seats that renew at the next renewal date.
     *
     * {@link https://developer.apple.com/documentation/appstoreserverapi/renewalquantity renewalQuantity}
     */
    renewalQuantity?: number

    /**
     * The UNIX time, in milliseconds, that the App Store signed the JSON Web Signature (JWS) data.
     *
     * {@link https://developer.apple.com/documentation/appstoreserverapi/signeddate signedDate}
     */
    signedDate?: number

    /**
     * A Boolean value that indicates the bundle doesn’t renew at the next renewal date, and the standalone subscription your app contributes to the bundle begins or resumes instead.
     *
     * {@link https://developer.apple.com/documentation/appstoreserverapi/willunbundle willUnbundle}
     */
    willUnbundle?: boolean

    /**
     * Renewal information that is present only for Advanced Commerce SKUs.
     *
     * {@link https://developer.apple.com/documentation/appstoreserverapi/advancedcommercerenewalinfo advancedCommerceRenewalInfo}
     */
    advancedCommerceInfo?: AdvancedCommerceRenewalInfo
}

export class JWSRenewalInfoDecodedPayloadValidator implements Validator<JWSRenewalInfoDecodedPayload> {
    static readonly autoRenewStatusValidator = new AutoRenewStatusValidator()
    static readonly renewalCommitmentInfoValidator = new RenewalCommitmentInfoValidator()
    static readonly environmentValidator = new EnvironmentValidator()
    static readonly expirationIntentValidator = new ExpirationIntentValidator()
    static readonly renewalMultiSeatInfoValidator = new RenewalMultiSeatInfoValidator()
    static readonly offerDiscountTypeValidator = new OfferDiscountTypeValidator()
    static readonly offerTypeValidator = new OfferTypeValidator()
    static readonly priceIncreaseStatusValidator = new PriceIncreaseStatusValidator()
    static readonly renewalBillingPlanTypeValidator = new RenewalBillingPlanTypeValidator()
    static readonly advancedCommerceRenewalInfoValidator = new AdvancedCommerceRenewalInfoValidator()
    validate(obj: any): obj is JWSRenewalInfoDecodedPayload {
        if (typeof obj !== 'object' || obj === null || Array.isArray(obj)) {
            return false
        }
        if ((typeof obj['appAccountToken'] !== 'undefined') && !(typeof obj['appAccountToken'] === "string" || obj['appAccountToken'] instanceof String)) {
            return false
        }
        if ((typeof obj['appTransactionId'] !== 'undefined') && !(typeof obj['appTransactionId'] === "string" || obj['appTransactionId'] instanceof String)) {
            return false
        }
        if ((typeof obj['autoRenewProductId'] !== 'undefined') && !(typeof obj['autoRenewProductId'] === "string" || obj['autoRenewProductId'] instanceof String)) {
            return false
        }
        if ((typeof obj['autoRenewStatus'] !== 'undefined') && !(JWSRenewalInfoDecodedPayloadValidator.autoRenewStatusValidator.validate(obj['autoRenewStatus']))) {
            return false
        }
        if ((typeof obj['bundleOriginalTransactionId'] !== 'undefined') && !(typeof obj['bundleOriginalTransactionId'] === "string" || obj['bundleOriginalTransactionId'] instanceof String)) {
            return false
        }
        if ((typeof obj['bundleProductId'] !== 'undefined') && !(typeof obj['bundleProductId'] === "string" || obj['bundleProductId'] instanceof String)) {
            return false
        }
        if ((typeof obj['bundleSubscriptionGroupIdentifier'] !== 'undefined') && !(typeof obj['bundleSubscriptionGroupIdentifier'] === "string" || obj['bundleSubscriptionGroupIdentifier'] instanceof String)) {
            return false
        }
        if ((typeof obj['bundleTransactionId'] !== 'undefined') && !(typeof obj['bundleTransactionId'] === "string" || obj['bundleTransactionId'] instanceof String)) {
            return false
        }
        if ((typeof obj['currency'] !== 'undefined') && !(typeof obj['currency'] === "string" || obj['currency'] instanceof String)) {
            return false
        }
        if ((typeof obj['commitmentInfo'] !== 'undefined') && !(JWSRenewalInfoDecodedPayloadValidator.renewalCommitmentInfoValidator.validate(obj['commitmentInfo']))) {
            return false
        }
        if (typeof obj['eligibleWinBackOfferIds'] !== 'undefined') {
            if (!Array.isArray(obj['eligibleWinBackOfferIds'])) {
                return false
            }
            for (const eligibleWinBackOfferId of obj['eligibleWinBackOfferIds']) {
                if (!(typeof eligibleWinBackOfferId === "string" || eligibleWinBackOfferId instanceof String)) {
                    return false
                }
            }
        }
        if ((typeof obj['environment'] !== 'undefined') && !(JWSRenewalInfoDecodedPayloadValidator.environmentValidator.validate(obj['environment']))) {
            return false
        }
        if ((typeof obj['expirationIntent'] !== 'undefined') && !(JWSRenewalInfoDecodedPayloadValidator.expirationIntentValidator.validate(obj['expirationIntent']))) {
            return false
        }
        if ((typeof obj['gracePeriodExpiresDate'] !== 'undefined') && !(typeof obj['gracePeriodExpiresDate'] === "number" || obj['gracePeriodExpiresDate'] instanceof Number)) {
            return false
        }
        if ((typeof obj['isInBillingRetryPeriod'] !== 'undefined') && !(typeof obj['isInBillingRetryPeriod'] === "boolean" || obj['isInBillingRetryPeriod'] instanceof Boolean)) {
            return false
        }
        if ((typeof obj['multiSeatInfo'] !== 'undefined') && !(JWSRenewalInfoDecodedPayloadValidator.renewalMultiSeatInfoValidator.validate(obj['multiSeatInfo']))) {
            return false
        }
        if ((typeof obj['offerDiscountType'] !== 'undefined') && !(JWSRenewalInfoDecodedPayloadValidator.offerDiscountTypeValidator.validate(obj['offerDiscountType']))) {
            return false
        }
        if ((typeof obj['offerIdentifier'] !== 'undefined') && !(typeof obj['offerIdentifier'] === "string" || obj['offerIdentifier'] instanceof String)) {
            return false
        }
        if ((typeof obj['offerPeriod'] !== 'undefined') && !(typeof obj['offerPeriod'] === "string" || obj['offerPeriod'] instanceof String)) {
            return false
        }
        if ((typeof obj['offerType'] !== 'undefined') && !(JWSRenewalInfoDecodedPayloadValidator.offerTypeValidator.validate(obj['offerType']))) {
            return false
        }
        if ((typeof obj['originalTransactionId'] !== 'undefined') && !(typeof obj['originalTransactionId'] === "string" || obj['originalTransactionId'] instanceof String)) {
            return false
        }
        if ((typeof obj['priceIncreaseStatus'] !== 'undefined') && !(JWSRenewalInfoDecodedPayloadValidator.priceIncreaseStatusValidator.validate(obj['priceIncreaseStatus']))) {
            return false
        }
        if ((typeof obj['productId'] !== 'undefined') && !(typeof obj['productId'] === "string" || obj['productId'] instanceof String)) {
            return false
        }
        if ((typeof obj['recentSubscriptionStartDate'] !== 'undefined') && !(typeof obj['recentSubscriptionStartDate'] === "number" || obj['recentSubscriptionStartDate'] instanceof Number)) {
            return false
        }
        if ((typeof obj['renewalBillingPlanType'] !== 'undefined') && !(JWSRenewalInfoDecodedPayloadValidator.renewalBillingPlanTypeValidator.validate(obj['renewalBillingPlanType']))) {
            return false
        }
        if ((typeof obj['renewalDate'] !== 'undefined') && !(typeof obj['renewalDate'] === "number" || obj['renewalDate'] instanceof Number)) {
            return false
        }
        if ((typeof obj['renewalPrice'] !== 'undefined') && !(typeof obj['renewalPrice'] === "number" || obj['renewalPrice'] instanceof Number)) {
            return false
        }
        if ((typeof obj['renewalQuantity'] !== 'undefined') && !(typeof obj['renewalQuantity'] === "number" || obj['renewalQuantity'] instanceof Number)) {
            return false
        }
        if ((typeof obj['signedDate'] !== 'undefined') && !(typeof obj['signedDate'] === "number" || obj['signedDate'] instanceof Number)) {
            return false
        }
        if ((typeof obj['willUnbundle'] !== 'undefined') && !(typeof obj['willUnbundle'] === "boolean" || obj['willUnbundle'] instanceof Boolean)) {
            return false
        }
        if ((typeof obj['advancedCommerceInfo'] !== 'undefined') && !(JWSRenewalInfoDecodedPayloadValidator.advancedCommerceRenewalInfoValidator.validate(obj['advancedCommerceInfo']))) {
            return false
        }
        return true
    }
}
