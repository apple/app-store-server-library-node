# Changelog

## Version 4.0.0
- Fix the @param name on verifyAndDecodeTransaction [https://github.com/apple/app-store-server-library-node/pull/428] from @darkdi
- Add a request timeout to the API client [https://github.com/apple/app-store-server-library-node/pull/425] from @strawberryeleven
- Add the Retry-After header value to API exceptions [https://github.com/apple/app-store-server-library-node/pull/432]
- Incorporate changes for App Store Server Notifications v2.17 [https://github.com/apple/app-store-server-library-node/pull/430]
- Support jsrsasign 11.1.5 [https://github.com/apple/app-store-server-library-node/pull/437]
- Fix AppTransactionValidator to validate receiptType [https://github.com/apple/app-store-server-library-node/pull/440] from @kavyabhand
- Add Advanced Commerce API client calls [https://github.com/apple/app-store-server-library-node/pull/459]
- Incorporate changes for App Store Server API v1.22, and align the models with the documentation [https://github.com/apple/app-store-server-library-node/pull/473]
  - Fields the documentation marks as required are now required in the types, and decoding fails when a required field is missing, which is a breaking change
  - Validators reject a value that is not a JSON object
  - APIError has one name per error code, and the five *_ERROR names are removed, which is a breaking change
  - The deprecated PENDING_REVIEW members of ImageState and MessageState and the unused FirstSendAttemptResult are removed, which is a breaking change
  - Documented limits are checked when a request is sent and when a response is decoded
  - ReceiptUtility throws an Error for a malformed receipt instead of returning null
  - Path parameters are percent-encoded, and an empty, "." or ".." value is rejected before the request is sent
- Make urlBase protected so makeFetchRequest overrides can use it [https://github.com/apple/app-store-server-library-node/pull/438] from @Ahmed8881
- Incorporate changes for App Store Server API v1.23 through v1.25, Advanced Commerce API v1.3 and Retention Messaging API v1.6 [https://github.com/apple/app-store-server-library-node/pull/484] from @riyazpanjwani
  - The Advanced Commerce API models use the V2 shapes under their existing names, the V1 shapes are new ...V1 types, and the V1 client calls are new ...V1 methods, which is a breaking change
- Use Node's built-in fetch instead of node-fetch [https://github.com/apple/app-store-server-library-node/pull/488], suggested by @SilverClash in [https://github.com/apple/app-store-server-library-node/issues/481]
  - makeFetchRequest returns the global Response, so overrides that return a node-fetch Response or pass node-fetch options must be updated, which is a breaking change
  - Network failures reject with TypeError("fetch failed") and timeouts with a TimeoutError DOMException instead of node-fetch's FetchError, which is a breaking change
  - APIException.headers follows the Fetch standard (a repeated header is one comma-joined entry), and APIException.errorMessage is null when the error body has none
  - On Node 24 and later, a proxy can be configured with the NODE_USE_ENV_PROXY and HTTPS_PROXY environment variables
- Incorporate changes for App Store Server API v1.26, Retention Messaging API v1.7 and new Advanced Commerce API error codes [https://github.com/apple/app-store-server-library-node/pull/489]
  - Optional lists may be empty, and lists reject null elements
  - Enum members follow the order of the documentation in ImageSize, NotificationTypeV2, RevocationReason, SendAttemptResult and Subtype
- Build with TypeScript 6.0.3 [https://github.com/apple/app-store-server-library-node/pull/490]

## Version 3.1.0
- Incorporate changes for Advanced Commerce API, Retention Messaging API 1.5 and App Store Server API v1.21 [https://github.com/apple/app-store-server-library-node/pull/401] [https://github.com/apple/app-store-server-library-node/pull/403] from @riyazpanjwani
- Incorporate changes for App Store Server API v1.20 [https://github.com/apple/app-store-server-library-node/pull/406] from @riyazpanjwani
- Incorporate changes for Retention Messaging API v1.3 and 1.4 [https://github.com/apple/app-store-server-library-node/pull/394]

## Version 3.0.0
- Incorporate changes for App Store Server API v1.19 [https://github.com/apple/app-store-server-library-node/pull/365] from @riyazpanjwani
  - This changes ConsumptionRequest and several dependent types to the V2 variant, while the V1 version was created as a new type, to align with documentation, which is a breaking change

## Version 2.0.0
- Support Retention Messaging API [https://github.com/apple/app-store-server-library-node/pull/341]
  - This changes internal details of AppStoreServerAPIClient, which is a breaking change for subclassing clients
- Incorporate changes for App Store Server API v1.17 [https://github.com/apple/app-store-server-library-node/pull/344] from @riyazpanjwani
- Add a new VerificationStatus case for retryable OCSP network failures [https://github.com/apple/app-store-server-library-node/pull/345]
- Incorporate changes for App Store Server API v1.18 [https://github.com/apple/app-store-server-library-node/pull/348] from @izanger
  - This changes OfferType's case SUBSCRIPTION_OFFER_CODE to OFFER_CODE, which is a breaking change

## Version 1.6.0
- Incorporate changes for App Store Server API v1.16 [https://github.com/apple/app-store-server-library-node/pull/275]

## Version 1.5.0
- Incorporate changes for App Store Server API v1.15 and App Store Server Notifications v2.15 [https://github.com/apple/app-store-server-library-node/pull/236]
- Add verified chain caching to improve performance [https://github.com/apple/app-store-server-library-node/pull/235]
- Expose VerificationStatus and VerificationException [https://github.com/apple/app-store-server-library-node/pull/222]
- Typo corrections [https://github.com/apple/app-store-server-library-node/pull/199] from @hakusai22

## Version 1.4.0
- Incorporate changes for App Store Server API v1.13 and App Store Server Notifications v2.13 [https://github.com/apple/app-store-server-library-node/pull/163]
- Add missing export for OfferDiscountType [https://github.com/apple/app-store-server-library-node/pull/159] from @coltkenn2658

## Version 1.3.0
- Incorporate changes for App Store Server API v1.12 and App Store Server Notifications v2.12 [https://github.com/apple/app-store-server-library-node/pull/146]

## Version 1.2.0
- Incorporate changes for App Store Server API v1.11 and App Store Server Notifications v2.11 [https://github.com/apple/app-store-server-library-node/pull/132]
- Various documentation and quality of life improvements, including contributions from @yidinghan

## Version 1.1.0
- Support App Store Server Notifications v2.10 [https://github.com/apple/app-store-server-library-node/pull/107]
- Require appAppleId in SignedDataVerifier for the Production environment [https://github.com/apple/app-store-server-library-node/pull/86]

## Version 1.0.1
- Bump jsrsasign package version [https://github.com/apple/app-store-server-library-node/pull/62]

## Version 1.0.0
- Add error message to APIException [https://github.com/apple/app-store-server-library-node/pull/48]

## Version 0.2.0
- Add support for reading unknown enum values [https://github.com/apple/app-store-server-library-node/pull/35]
- Add support for Xcode and LocalTesting environments [https://github.com/apple/app-store-server-library-node/pull/34]
- Add error codes from App Store Server API v1.9 [https://github.com/apple/app-store-server-library-node/pull/33]
- Add new fields from App Store Server API v1.10 [https://github.com/apple/app-store-server-library-node/pull/27]
- Document error codes [https://github.com/apple/app-store-server-library-node/pull/23]
- Correct naming of SignedDataVerifier to match other libraries [https://github.com/apple/app-store-server-library-node/pull/40]
