# Order Creation – Sales Order: What We Have Done (Progress)

## Alignment with initiative

We are on the right track with the order flow. The new Unified portal supports a single, tabbed order-creation journey with persistent draft orders and a clear path from customer selection through cart, allocation, charges/discounts, and fulfillment—without requiring CCAs to use the IBM Sterling call center portal for the UI flow.

---

## What we have done

### 1. CCA logs into new Unified portal (not IBM Sterling)
- **Done.** CCAs use the new portal; “Create Order” is available from the call-center home. No dependency on logging into IBM Sterling for the UI; backend integration with existing systems remains.

### 2. Customer search → select customer → select contact → Create Order
- **Done.** Customer search and selection exist. On “Create Order,” a draft order is created with a stable order id (e.g. from API), a new tab is opened for that draft, and the order is added to the order store. Tab title reflects the draft (e.g. order number without “DRAFT-” in the UI where desired).

### 3. Draft order and tabbed context
- **Done.** One tab = one draft order. Tab id and tab data (e.g. `OrderHeaderKey`) link the UI to the correct draft in the order store. Multiple drafts can be open; closing a tab removes that order from the store and from persistence.

### 4. Products searched and added to cart
- **Done.** Product search and add-to-cart flow exist. Cart is stored per order in the order store (cart items, quantities). Cart is persisted so draft progress survives refresh.

### 5. Customer-specific pricing (WCS)
- **In scope for backend.** UI is ready to show customer-specific prices; integration with WebSphere Commerce Server (WCS) for fetching and displaying customer-specific pricing is a backend/integration concern. Front-end displays prices and order totals.

### 6. RCN allocation
- **Done (UI flow).** Allocation step exists in the order flow. When the user adds quantities and goes through allocation, line-level allocation state is tracked (e.g. allocated line ids). How and when RCN allocation is triggered (automatically vs on Save, single vs multi-RCN) is driven by backend/API; the UI supports the flow and stores allocation state per order.

### 7. Charges, special services, discounts
- **Done.** Header-level and line-level charges and discounts are supported. Special services and carrier selection are included. All are stored per order in the order store (including line-level and header-level modal data) and persisted so drafts can be completed later.

### 8. Fulfillment method
- **Done.** Fulfillment method (Shipping / Pickup / Dropship) is selectable and stored per order in the order store, and is reflected wherever the fulfillment control is shown.

### 9. Draft saved for later
- **Done.** Order data (customer, cart, allocation/charges/discounts, fulfillment, etc.) is persisted (e.g. in localStorage) per order. If the CCA leaves or refreshes, the draft remains and can be reopened via the same tab or by reopening the draft; closing the tab cleans up that draft from the store.

### 10. Sign out and cleanup
- **Done.** On sign out, order data (and persisted drafts) is cleared so no draft data remains for the next user.

---

## Summary

| Initiative / step | Status |
|-------------------|--------|
| CCA uses new Unified portal only (no IBM Sterling UI) | Done |
| Customer search → select customer/contact → Create Order | Done |
| Draft order created and tabbed workspace | Done |
| Products searched and added to cart | Done |
| Customer-specific pricing (WCS) | Backend integration |
| RCN allocation in flow | Done (UI); backend rules for when/how |
| Charges, special services, discounts | Done |
| Fulfillment method | Done |
| Draft persisted and completable later | Done |
| Address verification | Backend integration (in scope) |
| Open search / elastic search | Backend integration (in scope) |

We have implemented the core order-creation flow and state management (order store, tabbed context, persistence, cleanup). Remaining work is mainly backend integrations (customer-specific pricing, address verification, search) and any final business rules (e.g. exact RCN allocation triggers).
