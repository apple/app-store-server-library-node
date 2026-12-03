// Copyright (c) 2023 Apple Inc. Licensed under MIT License.

import { AutoRenewStatus } from "../../models/AutoRenewStatus";
import { Environment } from "../../models/Environment";
import { ExpirationIntent } from "../../models/ExpirationIntent";
import { NotificationTypeV2 } from "../../models/NotificationTypeV2";
import { OfferType } from "../../models/OfferType";
import { PriceIncreaseStatus } from "../../models/PriceIncreaseStatus";
import { PurchasePlatform } from "../../models/PurchasePlatform";
import { StoreType } from "../../models/StoreType";
import { Status } from "../../models/Status";
import { Subtype } from "../../models/Subtype";
import { TokenType } from "../../models/TokenType";
import { createSignedDataFromJson, getDefaultSignedPayloadVerifier } from "../util"
import { InAppOwnershipType } from "../../models/InAppOwnershipType";
import { RevocationReason } from "../../models/RevocationReason";
import { RevocationType } from "../../models/RevocationType";
import { TransactionReason } from "../../models/TransactionReason";
import { Type } from "../../models/Type";
import { ConsumptionRequestReason } from "../../models/ConsumptionRequestReason";
import { AdditionalTransactionReason } from "../../models/AdditionalTransactionReason";
import { InvitationManagement } from "../../models/InvitationManagement";
import { OfferDiscountType } from "../../models/OfferDiscountType";
import { JWSTransactionDecodedPayloadValidator } from "../../models/JWSTransactionDecodedPayload";
import { AdvancedCommercePeriod } from "../../models/AdvancedCommercePeriod";
import { AdvancedCommercePriceIncreaseInfoStatus } from "../../models/AdvancedCommercePriceIncreaseInfoStatus";
import { AdvancedCommerceRefundReason } from "../../models/AdvancedCommerceRefundReason";
import { AdvancedCommerceRefundType } from "../../models/AdvancedCommerceRefundType";
import { BillingPlanType } from "../../models/BillingPlanType";
import { RenewalBillingPlanType } from "../../models/RenewalBillingPlanType";


describe('Testing decoding of signed data', () => {
    it('should decode an app transaction', async () => {
        const signedAppTransaction = createSignedDataFromJson("tests/resources/models/appTransaction.json")

        const appTransaction = await getDefaultSignedPayloadVerifier().verifyAndDecodeAppTransaction(signedAppTransaction)

        expect(Environment.LOCAL_TESTING).toBe(appTransaction.receiptType)
        expect(531412).toBe(appTransaction.appAppleId)
        expect("com.example").toBe(appTransaction.bundleId)
        expect("1.2.3").toBe(appTransaction.applicationVersion)
        expect(512).toBe(appTransaction.versionExternalIdentifier)
        expect(1698148900000).toBe(appTransaction.receiptCreationDate)
        expect(1698148800000).toBe(appTransaction.originalPurchaseDate)
        expect("1.1.2").toBe(appTransaction.originalApplicationVersion)
        expect("device_verification_value").toBe(appTransaction.deviceVerification)
        expect("48ccfa42-7431-4f22-9908-7e88983e105a").toBe(appTransaction.deviceVerificationNonce)
        expect(1698148700000).toBe(appTransaction.preorderDate)
        expect("71134").toBe(appTransaction.appTransactionId)
        expect(PurchasePlatform.IOS).toBe(appTransaction.originalPlatform)
        expect(StoreType.CONSUMER).toBe(appTransaction.storeType)
    })
    it('should decode a renewal info', async () => {
        const signedRenewalInfo = createSignedDataFromJson("tests/resources/models/signedRenewalInfo.json")

        const renewalInfo = await getDefaultSignedPayloadVerifier().verifyAndDecodeRenewalInfo(signedRenewalInfo)

        expect(ExpirationIntent.CUSTOMER_CANCELLED).toBe(renewalInfo.expirationIntent)
        expect("12345").toBe(renewalInfo.originalTransactionId)
        expect("com.example.product.2").toBe(renewalInfo.autoRenewProductId)
        expect("com.example.product").toBe(renewalInfo.productId)
        expect(AutoRenewStatus.ON).toBe(renewalInfo.autoRenewStatus)
        expect(renewalInfo.isInBillingRetryPeriod).toBe(true)
        expect(PriceIncreaseStatus.CUSTOMER_HAS_NOT_RESPONDED).toBe(renewalInfo.priceIncreaseStatus)
        expect(1698148900000).toBe(renewalInfo.gracePeriodExpiresDate)
        expect(OfferType.PROMOTIONAL_OFFER).toBe(renewalInfo.offerType)
        expect("abc.123").toBe(renewalInfo.offerIdentifier)
        expect(1698148800000).toBe(renewalInfo.signedDate)
        expect(Environment.LOCAL_TESTING).toBe(renewalInfo.environment)
        expect(1698148800000).toBe(renewalInfo.recentSubscriptionStartDate)
        expect(1698148850000).toBe(renewalInfo.renewalDate)
        expect(9990).toBe(renewalInfo.renewalPrice)
        expect("USD").toBe(renewalInfo.currency)
        expect(OfferDiscountType.PAY_AS_YOU_GO).toBe(renewalInfo.offerDiscountType)
        expect(["eligible1", "eligible2"]).toStrictEqual(renewalInfo.eligibleWinBackOfferIds)
        expect("71134").toBe(renewalInfo.appTransactionId)
        expect("P1Y").toBe(renewalInfo.offerPeriod)
        expect("7e3fb20b-4cdb-47cc-936d-99d65f608138").toBe(renewalInfo.appAccountToken)
        expect(renewalInfo.advancedCommerceInfo).toBeDefined()
        const acInfo = renewalInfo.advancedCommerceInfo!
        expect("token-abc-123").toBe(acInfo.consistencyToken)
        expect(acInfo.descriptors).toBeDefined()
        expect("Premium Plan").toBe(acInfo.descriptors!.description)
        expect("Premium").toBe(acInfo.descriptors!.displayName)
        expect(AdvancedCommercePeriod.P1M).toBe(acInfo.period)
        expect("ref-12345").toBe(acInfo.requestReferenceId)
        expect("TAX_CODE_1").toBe(acInfo.taxCode)
        expect(acInfo.items).toBeDefined()
        expect(1).toBe(acInfo.items!.length)
        const renewalItem = acInfo.items![0]
        expect("com.example.sku.premium").toBe(renewalItem.SKU)
        expect("Premium feature").toBe(renewalItem.description)
        expect("Premium Feature").toBe(renewalItem.displayName)
        expect(9990).toBe(renewalItem.price)
        expect(renewalItem.priceIncreaseInfo).toBeDefined()
        expect(["com.example.sku.1", "com.example.sku.2"]).toStrictEqual(renewalItem.priceIncreaseInfo!.dependentSKUs)
        expect(12990).toBe(renewalItem.priceIncreaseInfo!.price)
        expect(AdvancedCommercePriceIncreaseInfoStatus.PENDING).toBe(renewalItem.priceIncreaseInfo!.status)
        expect(renewalItem.bundleItem).toEqual({ SKU: "com.example.sku.bundle", description: "Bundle item", displayName: "Bundle Item", price: 1990 })
        expect(renewalItem.partners).toEqual([{ id: "partner-1", name: "Partner One" }])
        expect(renewalItem.seatRenewalPriceTiers).toEqual([{ maximumSeatQuantity: 5, price: 4490 }, { price: 3490 }])
        expect(renewalInfo.commitmentInfo).toBeDefined()
        const commitment = renewalInfo.commitmentInfo!
        expect("com.example.product.commitment").toBe(commitment.commitmentAutoRenewProductId)
        expect(AutoRenewStatus.ON).toBe(commitment.commitmentAutoRenewStatus)
        expect(RenewalBillingPlanType.MONTHLY).toBe(commitment.commitmentRenewalBillingPlanType)
        expect(1698149500000).toBe(commitment.commitmentRenewalDate)
        expect(9990).toBe(commitment.commitmentRenewalPrice)
        expect(RenewalBillingPlanType.MONTHLY).toBe(renewalInfo.renewalBillingPlanType)
        expect(6).toBe(renewalInfo.renewalQuantity)
        expect(renewalInfo.multiSeatInfo).toBeDefined()
        expect(renewalInfo.multiSeatInfo!.renewalPriceTiers).toEqual([{ price: 4490, quantity: 6 }])
    })
    it('should decode a transaction info', async () => {
        const signedTransaction = createSignedDataFromJson("tests/resources/models/signedTransaction.json")

        const transaction = await getDefaultSignedPayloadVerifier().verifyAndDecodeTransaction(signedTransaction)

        expect("12345").toBe(transaction.originalTransactionId)
        expect("23456").toBe(transaction.transactionId)
        expect("34343").toBe(transaction.webOrderLineItemId)
        expect("com.example").toBe(transaction.bundleId)
        expect("com.example.product").toBe(transaction.productId)
        expect("55555").toBe(transaction.subscriptionGroupIdentifier)
        expect(1698148800000).toBe(transaction.originalPurchaseDate)
        expect(1698148900000).toBe(transaction.purchaseDate)
        expect(1698148950000).toBe(transaction.revocationDate)
        expect(1698149000000).toBe(transaction.expiresDate)
        expect(1).toBe(transaction.quantity)
        expect(Type.AUTO_RENEWABLE_SUBSCRIPTION).toBe(transaction.type)
        expect("7e3fb20b-4cdb-47cc-936d-99d65f608138").toBe(transaction.appAccountToken)
        expect(InAppOwnershipType.PURCHASED).toBe(transaction.inAppOwnershipType)
        expect(1698148900000).toBe(transaction.signedDate)
        expect(RevocationReason.REFUNDED_DUE_TO_ISSUE).toBe(transaction.revocationReason)
        expect("abc.123").toBe(transaction.offerIdentifier)
        expect(transaction.isUpgraded).toBe(true)
        expect(OfferType.INTRODUCTORY_OFFER).toBe(transaction.offerType)
        expect("USA").toBe(transaction.storefront)
        expect("143441").toBe(transaction.storefrontId)
        expect(TransactionReason.PURCHASE).toBe(transaction.transactionReason)
        expect(Environment.LOCAL_TESTING).toBe(transaction.environment)
        expect(10990).toBe(transaction.price)
        expect("USD").toBe(transaction.currency)
        expect(OfferDiscountType.PAY_AS_YOU_GO).toBe(transaction.offerDiscountType)
        expect("71134").toBe(transaction.appTransactionId)
        expect("P1Y").toBe(transaction.offerPeriod)
        expect("11111").toBe(transaction.previousOriginalTransactionId)
        expect(AdditionalTransactionReason.SEAT_ADDITION).toBe(transaction.additionalTransactionReason)
        expect(transaction.multiSeatInfo).toBeDefined()
        expect(InvitationManagement.DEVELOPER).toBe(transaction.multiSeatInfo!.invitationManagement)
        expect(transaction.multiSeatInfo!.priceTiers).toEqual([{ price: 4990, quantity: 5 }])
        expect(1).toBe(transaction.multiSeatInfo!.revokedSeatQuantity)
        expect(transaction.advancedCommerceInfo).toBeDefined()
        const info = transaction.advancedCommerceInfo!
        expect(info.descriptors).toBeDefined()
        expect("Premium Plan").toBe(info.descriptors!.description)
        expect("Premium").toBe(info.descriptors!.displayName)
        expect(1500).toBe(info.estimatedTax)
        expect(AdvancedCommercePeriod.P1M).toBe(info.period)
        expect("ref-12345").toBe(info.requestReferenceId)
        expect("TAX_CODE_1").toBe(info.taxCode)
        expect(8490).toBe(info.taxExclusivePrice)
        expect("0.15").toBe(info.taxRate)
        expect(info.items).toBeDefined()
        expect(1).toBe(info.items!.length)
        const acItem = info.items![0]
        expect("com.example.sku.premium").toBe(acItem.SKU)
        expect("Premium feature").toBe(acItem.description)
        expect("Premium Feature").toBe(acItem.displayName)
        expect(9990).toBe(acItem.price)
        expect(1698149200000).toBe(acItem.revocationDate)
        expect(acItem.refunds).toBeDefined()
        expect(1).toBe(acItem.refunds!.length)
        const refund = acItem.refunds![0]
        expect(5000).toBe(refund.refundAmount)
        expect(1698149100000).toBe(refund.refundDate)
        expect(AdvancedCommerceRefundReason.FULFILLMENT_ISSUE).toBe(refund.refundReason)
        expect(AdvancedCommerceRefundType.PRORATED).toBe(refund.refundType)
        expect(2).toBe(refund.revokedSeatQuantity)
        expect(acItem.bundleItem).toBeDefined()
        const bundleItem = acItem.bundleItem!
        expect("com.example.sku.bundle").toBe(bundleItem.SKU)
        expect("Bundle item").toBe(bundleItem.description)
        expect("Bundle Item").toBe(bundleItem.displayName)
        expect(1990).toBe(bundleItem.price)
        expect("TAX_CODE_2").toBe(bundleItem.taxCode)
        expect(1234567890).toBe(bundleItem.appAppleId)
        expect("com.example.partner.product").toBe(bundleItem.appleProductId)
        expect("22222").toBe(bundleItem.previousTransactionId)
        expect(acItem.partners).toEqual([{ id: "partner-1", name: "Partner One" }])
        expect(acItem.seatPriceTiers).toEqual([{ maximumSeatQuantity: 5, price: 4990 }, { price: 3990 }])
        expect(BillingPlanType.MONTHLY).toBe(transaction.billingPlanType)
        expect(transaction.commitmentInfo).toBeDefined()
        const txnCommitment = transaction.commitmentInfo!
        expect(3).toBe(txnCommitment.billingPeriodNumber)
        expect(1698150000000).toBe(txnCommitment.commitmentExpiresDate)
        expect(119880).toBe(txnCommitment.commitmentPrice)
        expect(12).toBe(txnCommitment.totalBillingPeriods)
    })
    it('should decode a transaction with revocation', async () => {
        const signedTransaction = createSignedDataFromJson("tests/resources/models/signedTransactionWithRevocation.json")

        const transaction = await getDefaultSignedPayloadVerifier().verifyAndDecodeTransaction(signedTransaction)

        expect("12345").toBe(transaction.originalTransactionId)
        expect("23456").toBe(transaction.transactionId)
        expect("34343").toBe(transaction.webOrderLineItemId)
        expect("com.example").toBe(transaction.bundleId)
        expect("com.example.product").toBe(transaction.productId)
        expect("55555").toBe(transaction.subscriptionGroupIdentifier)
        expect(1698148800000).toBe(transaction.originalPurchaseDate)
        expect(1698148900000).toBe(transaction.purchaseDate)
        expect(1698148950000).toBe(transaction.revocationDate)
        expect(1698149000000).toBe(transaction.expiresDate)
        expect(1).toBe(transaction.quantity)
        expect(Type.AUTO_RENEWABLE_SUBSCRIPTION).toBe(transaction.type)
        expect("7e3fb20b-4cdb-47cc-936d-99d65f608138").toBe(transaction.appAccountToken)
        expect(InAppOwnershipType.PURCHASED).toBe(transaction.inAppOwnershipType)
        expect(1698148900000).toBe(transaction.signedDate)
        expect(RevocationReason.REFUNDED_DUE_TO_ISSUE).toBe(transaction.revocationReason)
        expect("abc.123").toBe(transaction.offerIdentifier)
        expect(transaction.isUpgraded).toBe(true)
        expect(OfferType.INTRODUCTORY_OFFER).toBe(transaction.offerType)
        expect("USA").toBe(transaction.storefront)
        expect("143441").toBe(transaction.storefrontId)
        expect(TransactionReason.PURCHASE).toBe(transaction.transactionReason)
        expect(Environment.LOCAL_TESTING).toBe(transaction.environment)
        expect(10990).toBe(transaction.price)
        expect("USD").toBe(transaction.currency)
        expect(OfferDiscountType.PAY_AS_YOU_GO).toBe(transaction.offerDiscountType)
        expect("71134").toBe(transaction.appTransactionId)
        expect("P1Y").toBe(transaction.offerPeriod)
        expect(RevocationType.REFUND_PRORATED).toBe(transaction.revocationType)
        expect(50000).toBe(transaction.revocationPercentage)
    })
    /**
     * The payload of a JWS is always UTF-8 encoded, so decoding it must not depend on the default charset of the runtime.
     * The expected values below are written as escape sequences so that this test does not depend on the encoding
     * used to compile it either.
     */
    it('should decode non-ASCII data independently of the default charset', async () => {
        const signedTransaction = createSignedDataFromJson("tests/resources/models/signedTransactionWithNonAsciiData.json")

        const transaction = await getDefaultSignedPayloadVerifier().verifyAndDecodeTransaction(signedTransaction)

        const advancedCommerceInfo = transaction.advancedCommerceInfo!
        expect("Abonnement Caf\u00e9 \u2014 5,99 \u20ac par mois").toBe(advancedCommerceInfo.descriptors!.description)
        expect("Caf\u00e9 Premium").toBe(advancedCommerceInfo.descriptors!.displayName)
        expect("\u30d7\u30ec\u30df\u30a2\u30e0\u6a5f\u80fd").toBe(advancedCommerceInfo.items![0].description)
        expect("\u30d7\u30ec\u30df\u30a2\u30e0").toBe(advancedCommerceInfo.items![0].displayName)
    })
    it('should decode a signed notification', async () => {
        const signedNotification = createSignedDataFromJson("tests/resources/models/signedNotification.json")

        const notification = await getDefaultSignedPayloadVerifier().verifyAndDecodeNotification(signedNotification)

        expect(NotificationTypeV2.SUBSCRIBED).toBe(notification.notificationType)
        expect(Subtype.INITIAL_BUY).toBe(notification.subtype)
        expect("002e14d5-51f5-4503-b5a8-c3a1af68eb20").toBe(notification.notificationUUID)
        expect("2.0").toBe(notification.version)
        expect(1698148900000).toBe(notification.signedDate)
        expect(notification.data).toBeTruthy()
        expect(notification.summary).toBeFalsy()
        expect(notification.externalPurchaseToken).toBeFalsy()
        expect(Environment.LOCAL_TESTING).toBe(notification.data!.environment)
        expect(41234).toBe(notification.data!.appAppleId)
        expect("com.example").toBe(notification.data!.bundleId)
        expect("1.2.3").toBe(notification.data!.bundleVersion)
        expect("signed_transaction_info_value").toBe(notification.data!.signedTransactionInfo)
        expect("signed_renewal_info_value").toBe(notification.data!.signedRenewalInfo)
        expect(Status.ACTIVE).toBe(notification.data!.status)
        expect(notification.data!.consumptionRequestReason).toBeFalsy()
    })
    it('should decode a signed CONSUMPTION_REQUEST notification', async () => {
        const signedNotification = createSignedDataFromJson("tests/resources/models/signedConsumptionRequestNotification.json")

        const notification = await getDefaultSignedPayloadVerifier().verifyAndDecodeNotification(signedNotification)

        expect(NotificationTypeV2.CONSUMPTION_REQUEST).toBe(notification.notificationType)
        expect(notification.subtype).toBeFalsy()
        expect("002e14d5-51f5-4503-b5a8-c3a1af68eb20").toBe(notification.notificationUUID)
        expect("2.0").toBe(notification.version)
        expect(1698148900000).toBe(notification.signedDate)
        expect(notification.data).toBeTruthy()
        expect(notification.summary).toBeFalsy()
        expect(notification.externalPurchaseToken).toBeFalsy()
        expect(Environment.LOCAL_TESTING).toBe(notification.data!.environment)
        expect(41234).toBe(notification.data!.appAppleId)
        expect("com.example").toBe(notification.data!.bundleId)
        expect("1.2.3").toBe(notification.data!.bundleVersion)
        expect("signed_transaction_info_value").toBe(notification.data!.signedTransactionInfo)
        expect("signed_renewal_info_value").toBe(notification.data!.signedRenewalInfo)
        expect(Status.ACTIVE).toBe(notification.data!.status)
        expect(ConsumptionRequestReason.UNINTENDED_PURCHASE).toBe(notification.data!.consumptionRequestReason)
    })
    it('should decode a signed summary notification', async () => {
        const signedNotification = createSignedDataFromJson("tests/resources/models/signedSummaryNotification.json")

        const notification = await getDefaultSignedPayloadVerifier().verifyAndDecodeNotification(signedNotification)

        expect(NotificationTypeV2.RENEWAL_EXTENSION).toBe(notification.notificationType)
        expect(Subtype.SUMMARY).toBe(notification.subtype)
        expect("002e14d5-51f5-4503-b5a8-c3a1af68eb20").toBe(notification.notificationUUID)
        expect("2.0").toBe(notification.version)
        expect(1698148900000).toBe(notification.signedDate)
        expect(notification.data).toBeFalsy();
        expect(notification.summary).toBeTruthy();
        expect(notification.externalPurchaseToken).toBeFalsy()
        expect(Environment.LOCAL_TESTING).toBe(notification.summary!.environment)
        expect(41234).toBe(notification.summary!.appAppleId)
        expect("com.example").toBe(notification.summary!.bundleId)
        expect("com.example.product").toBe(notification.summary!.productId)
        expect("efb27071-45a4-4aca-9854-2a1e9146f265").toBe(notification.summary!.requestIdentifier)
        expect(["CAN", "USA", "MEX"]).toStrictEqual(notification.summary!.storefrontCountryCodes)
        expect(5).toBe(notification.summary!.succeededCount)
        expect(2).toBe(notification.summary!.failedCount)
    })

    it('should decode a signed external purchase token notification', async () => {
        const signedNotification = createSignedDataFromJson("tests/resources/models/signedExternalPurchaseTokenNotification.json")

        const verifier = await getDefaultSignedPayloadVerifier();
        (verifier as any).verifyNotification = function(bundleId?: string, appAppleId?: number, environment?: string) {
            expect(bundleId).toBe("com.example")
            expect(appAppleId).toBe(55555)
            expect(environment).toBe(Environment.PRODUCTION)
        }
        const notification = await verifier.verifyAndDecodeNotification(signedNotification)

        expect(NotificationTypeV2.EXTERNAL_PURCHASE_TOKEN).toBe(notification.notificationType)
        expect(Subtype.UNREPORTED).toBe(notification.subtype)
        expect("002e14d5-51f5-4503-b5a8-c3a1af68eb20").toBe(notification.notificationUUID)
        expect("2.0").toBe(notification.version)
        expect(1698148900000).toBe(notification.signedDate)
        expect(notification.data).toBeFalsy();
        expect(notification.summary).toBeFalsy();
        expect(notification.externalPurchaseToken).toBeTruthy()
        expect("b2158121-7af9-49d4-9561-1f588205523e").toBe(notification.externalPurchaseToken!.externalPurchaseId)
        expect(1698148950000).toBe(notification.externalPurchaseToken!.tokenCreationDate)
        expect(55555).toBe(notification.externalPurchaseToken!.appAppleId)
        expect("com.example").toBe(notification.externalPurchaseToken!.bundleId)
        expect(TokenType.ACQUISITION).toBe(notification.externalPurchaseToken!.tokenType)
        expect(1698149000000).toBe(notification.externalPurchaseToken!.tokenExpirationDate)
    })

    it('should decode a signed sandbox external purchase token notification', async () => {
        const signedNotification = createSignedDataFromJson("tests/resources/models/signedExternalPurchaseTokenSandboxNotification.json")

        const verifier = await getDefaultSignedPayloadVerifier();
        (verifier as any).verifyNotification = function(bundleId?: string, appAppleId?: number, environment?: string) {
            expect(bundleId).toBe("com.example")
            expect(appAppleId).toBe(55555)
            expect(environment).toBe(Environment.SANDBOX)
        }
        const notification = await verifier.verifyAndDecodeNotification(signedNotification)

        expect(NotificationTypeV2.EXTERNAL_PURCHASE_TOKEN).toBe(notification.notificationType)
        expect(Subtype.UNREPORTED).toBe(notification.subtype)
        expect("002e14d5-51f5-4503-b5a8-c3a1af68eb20").toBe(notification.notificationUUID)
        expect("2.0").toBe(notification.version)
        expect(1698148900000).toBe(notification.signedDate)
        expect(notification.data).toBeFalsy();
        expect(notification.summary).toBeFalsy();
        expect(notification.externalPurchaseToken).toBeTruthy()
        expect("SANDBOX_b2158121-7af9-49d4-9561-1f588205523e").toBe(notification.externalPurchaseToken!.externalPurchaseId)
        expect(1698148950000).toBe(notification.externalPurchaseToken!.tokenCreationDate)
        expect(55555).toBe(notification.externalPurchaseToken!.appAppleId)
        expect("com.example").toBe(notification.externalPurchaseToken!.bundleId)
        expect(TokenType.ACQUISITION).toBe(notification.externalPurchaseToken!.tokenType)
        expect(1698149000000).toBe(notification.externalPurchaseToken!.tokenExpirationDate)
    })

    it('should decode a signed RESCIND_CONSENT notification', async () => {
        const signedNotification = createSignedDataFromJson("tests/resources/models/signedRescindConsentNotification.json")

        const verifier = await getDefaultSignedPayloadVerifier();
        (verifier as any).verifyNotification = function(bundleId?: string, appAppleId?: number, environment?: string) {
            expect(bundleId).toBe("com.example")
            expect(appAppleId).toBe(41234)
            expect(environment).toBe(Environment.LOCAL_TESTING)
        }
        const notification = await verifier.verifyAndDecodeNotification(signedNotification)

        expect(NotificationTypeV2.RESCIND_CONSENT).toBe(notification.notificationType)
        expect(notification.subtype).toBeFalsy()
        expect("002e14d5-51f5-4503-b5a8-c3a1af68eb20").toBe(notification.notificationUUID)
        expect("2.0").toBe(notification.version)
        expect(1698148900000).toBe(notification.signedDate)
        expect(notification.data).toBeFalsy();
        expect(notification.summary).toBeFalsy();
        expect(notification.externalPurchaseToken).toBeFalsy()
        expect(notification.appData).toBeTruthy()
        expect(Environment.LOCAL_TESTING).toBe(notification.appData!.environment)
        expect(41234).toBe(notification.appData!.appAppleId)
        expect("com.example").toBe(notification.appData!.bundleId)
        expect("signed_app_transaction_info_value").toBe(notification.appData!.signedAppTransactionInfo)
    })

    it('should decode an unclaim seats notification', async () => {
        const signedNotification = createSignedDataFromJson("tests/resources/models/signedUnclaimSeatsNotification.json")

        const verifier = await getDefaultSignedPayloadVerifier();
        (verifier as any).verifyNotification = function(bundleId?: string, appAppleId?: number, environment?: string) {
            expect(bundleId).toBe("com.example")
            expect(appAppleId).toBe(41234)
            expect(environment).toBe(Environment.LOCAL_TESTING)
        }
        const notification = await verifier.verifyAndDecodeNotification(signedNotification)

        expect(NotificationTypeV2.UNCLAIM_SEATS).toBe(notification.notificationType)
        expect(notification.subtype).toBeFalsy()
        expect("002e14d5-51f5-4503-b5a8-c3a1af68eb20").toBe(notification.notificationUUID)
        expect("2.0").toBe(notification.version)
        expect(1698148900000).toBe(notification.signedDate)
        expect(notification.data).toBeFalsy()
        expect(notification.appData).toBeFalsy()
        expect(notification.unclaimInfo).toBeTruthy()
        expect(41234).toBe(notification.unclaimInfo!.appAppleId)
        expect("com.example").toBe(notification.unclaimInfo!.bundleId)
        expect(Environment.LOCAL_TESTING).toBe(notification.unclaimInfo!.environment)
        expect("12345").toBe(notification.unclaimInfo!.originalTransactionId)
        expect(notification.unclaimInfo!.unclaimSeatIds).toEqual(["8b2c4c4b-3a6f-4e1b-9d8e-6f0a1b2c3d4e", "1f0e2d3c-4b5a-4968-8776-655443322110"])
    })

    it('should validate valid transaction with revocationType as string', () => {
        const validator = new JWSTransactionDecodedPayloadValidator()
        const validTransaction = {
            originalTransactionId: "12345",
            transactionId: "23456",
            bundleId: "com.example",
            productId: "com.example.product",
            revocationType: "REFUND_FULL"
        }

        expect(validator.validate(validTransaction)).toBe(true)
    })
})