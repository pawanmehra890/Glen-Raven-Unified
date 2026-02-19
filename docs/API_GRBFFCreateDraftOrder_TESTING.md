# GRBFFCreateDraftOrder – Integration & Testing

## Status

- **Integrated:** Yes. The app calls this API when creating a new draft order.
- **Tested:** Not yet. Ready for QA.

---

## Endpoint

| Item | Value |
|------|--------|
| **Method** | POST |
| **Full URL** | `https://aekyam-gr-qa-api-gw.acuverinnovation.com/grdev/BFF/GRBFFCreateDraftOrder` |
| **Base URL** | From `API_CONFIG.BASE_URL` in `packages/shared/src/constants/index.ts` |
| **Path** | `/BFF/GRBFFCreateDraftOrder` (`API_ENDPOINTS.ORDERS.CREATE_DRAFT_ORDER`) |

---

## Where it’s used

- **Call Center home:** “Create order” (or equivalent) triggers `useCreateDraftOrder` → `createDraftOrder({})`.
- **useItems hook:** `createDraftOrder({})` used when creating a new order from the items flow.
- **Flow:** User action → `createDraftOrder(payload)` → API post → response used to set order/tab (e.g. `OrderHeaderKey`, `OrderNo`).

---

## Request

- **Payload:** `CreateDraftOrderPayload` with `loginid`, `token`, and order fields. `loginid` and `token` come from auth store (user email/id and envTokenData.access_token or accessToken). Example:
```json
{
  "DisplayLocalizedFieldInLocale": "en_US_EST",
  "DocumentType": "0001",
  "DraftOrderFlag": "Y",
  "EnterpriseCode": "TV",
  "EntryType": "Call Center",
  "IgnoreOrdering": "Y",
  "ValidateItem": "N",
  "PriceInfo": { "Currency": "USD" },
  "loginid": "<user email or id>",
  "token": "<access token from env/auth>"
}
```
- **Headers:** Same as other BFF calls (e.g. auth via `apiClient` interceptors).

If the backend expects a specific body shape, update `CreateDraftOrderPayload` in `packages/shared/src/types/orders.ts` and pass the correct object from the call sites.

---

## Response

- **API returns:** Nested `{ API: { Output: { Order: {...} } } }` or flat `{ Order: {...} }`.
- **Parsed:** `Order` with `OrderHeaderKey` (store key), `OrderNo` (draft order id for display), `DocumentType`, `EnterpriseCode`, etc.
- **Usage:** `OrderHeaderKey` → order store key, tab data; `OrderNo` → tab title "Draft Order #Y105037242"; both set in order store via `addOrder`, `setCustomerSelectForOrder`.

---

## How to test

1. **Environment:** Ensure the app is using the QA base URL (e.g. `https://aekyam-gr-qa-api-gw.acuverinnovation.com/grdev`). Already set in `API_CONFIG.BASE_URL`.
2. **Auth / Payload:** `loginid` and `token` are passed in the request body. They come from:
   - Auth store: `user.email` or `user.id` for loginid; `envTokenData?.access_token` or `accessToken` for token (set after login / fetchEnvTokens).
   - Optional env fallback for QA: set `VITE_CREATE_ORDER_LOGIN_ID` and `VITE_CREATE_ORDER_TOKEN` in `.env` if auth token is not available.
3. **Trigger:** From Call Center home (or the flow that creates a new order), trigger “Create order” so that `createDraftOrder` is called.
4. **Verify:** In Network tab, confirm a POST to `.../BFF/GRBFFCreateDraftOrder` with 200 and a body that matches (or can be mapped to) `CreateDraftOrderResponse`. Check that the new draft opens (e.g. new tab or updated content with `OrderHeaderKey` / `OrderNo`).

---

## Code references

- **API call:** `packages/shared/src/api/order.ts` – `createDraftOrder`
- **Hook:** `packages/shared/src/hooks/orders/useCreateDraftOrder.ts`
- **Types:** `packages/shared/src/types/orders.ts` – `CreateDraftOrderPayload`, `CreateDraftOrderResponse`
- **Endpoint constant:** `packages/shared/src/constants/index.ts` – `CREATE_DRAFT_ORDER: '/BFF/GRBFFCreateDraftOrder'`
- **Usage (examples):** `apps/web/src/pages/dashboard/home/call-center/index.tsx`, `apps/web/src/hooks/useItems.tsx`
