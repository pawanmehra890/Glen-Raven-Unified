import { useState, useEffect, useRef, useCallback } from 'react';
import Modal from '@/components/dashboard/Modal';
import Select from '@/components/input/select';
import type { SelectOption } from '@/components/input/select';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';
import { Input } from '@/components/ui/input';
import {
  useTabsStore,
  useBreadcrumbStore,
  useAuthStore,
} from '@glen-raven/shared';
import { buildFlow } from '@glen-raven/shared/utils';
import { getBffAuthPayload } from '@glen-raven/shared';
import {
  useGetCompleteCustomerList,
  useModifyFulfillmentOptions,
} from '@glen-raven/shared/hooks/orders';
import { getTabContent } from '@/utils/tabContentMap';
import { useOrderDataStore } from '@glen-raven/shared/stores/order';
import { mockOrderHeaderKey } from '@glen-raven/shared/mocks';
import toast from 'react-hot-toast';

export type CustomerContactValue = string;

interface SelectedCustomer {
  id: string;
  name: string;
}

interface SelectedContact {
  id: string;
  name: string;
}

type Props = {
  open: boolean;
  onClose: () => void;
  onCancel?: () => void;
  title?: string;
  onAttach?: (contactValue: CustomerContactValue) => void;
};

const CustomerSelectModal = ({
  open,
  onClose,
  onCancel,
  title = 'Select Contact',
  onAttach,
}: Props) => {
  const { activeTabId, updateTabContent, updateTabData, addTab, getTabData } =
    useTabsStore();
  const setBreadcrumb = useBreadcrumbStore(s => s.setBreadcrumb);
  const {
    currentOrderId,
    getDraftOrderResponseForOrder,
    addOrder,
    setCustomerSelectForOrder,
    setCurrentOrderId,
    setModifyFulfillmentResponseForOrder,
  } = useOrderDataStore();

  const DEBOUNCE_MS = 300;
  const MIN_SEARCH_CHARS = 3;

  const [customerData, setCustomerData] = useState<any[]>([]);
  const [customersList, setCustomersList] = useState<SelectOption[]>([]);
  const [contactsList, setContactsList] = useState<SelectOption[]>([]);
  const [selectedCustomer, setSelectedCustomer] =
    useState<SelectedCustomer | null>(null);
  const [selectedContact, setSelectedContact] =
    useState<SelectedContact | null>(null);
  const [customerSearchOpen, setCustomerSearchOpen] = useState(false);
  const [customerSearchText, setCustomerSearchText] = useState('');
  const customerInputRef = useRef<HTMLDivElement>(null);
  const [popoverWidth, setPopoverWidth] = useState<number>(0);

  // Hook to fetch customer list
  const { mutate: fetchCustomers, isSubmitting: isLoadingCustomers } =
    useGetCompleteCustomerList({
      onSuccess: response => {
        const allCustomers = response.CustomerList.Customer ?? [];
        // Filter to active customers only (Status "30" = Active; "10" = Inactive per Sterling OMS)
        const activeCustomers = allCustomers.filter(
          (c: any) => String(c.Status ?? c.AggregateStatus ?? '') === '30'
        );
        // Fallback to all if filter yields none (status codes may vary)
        setCustomerData(
          activeCustomers.length > 0 ? activeCustomers : allCustomers
        );

        // Convert API response – use OrganizationName or Company from address
        const customersForOptions =
          activeCustomers.length > 0 ? activeCustomers : allCustomers;
        const customerOptions: SelectOption[] = customersForOptions.map(
          (customer: any) => {
            const company =
              customer.OrganizationName ??
              (customer.BuyerOrganization as any)?.OrganizationName ??
              customer.DefaultBillToAddress?.PersonInfo?.Company ??
              customer.DefaultBillToAddress?.Company ??
              customer.CustomerAdditionalAddressList
                ?.CustomerAdditionalAddress?.[0]?.PersonInfo?.Company ??
              customer.OrganizationCode ??
              '';
            // Use BuyerOrganizationCode or CustomerID (unique per customer); OrganizationCode "TV" is not unique
            const value =
              customer.BuyerOrganizationCode ??
              customer.CustomerID ??
              customer.OrganizationCode ??
              '';
            return { value, label: company };
          }
        );
        setCustomersList(customerOptions);
      },
      onError: error => {
        console.error('Error fetching customers:', error);
      },
    });

  // Store attach context for proceed-on-failure (open next tab even when API fails)
  type AttachContext = {
    customer: any;
    contact: any;
    orderNo: string;
    orderHeaderKey: string;
    orderDateStr: string;
  };
  const attachContextRef = useRef<AttachContext | null>(null);
  const proceedToNextTabRef = useRef<((ctx: AttachContext) => void) | null>(
    null
  );

  const proceedToNextTab = useCallback(
    (ctx: AttachContext) => {
      if (!selectedCustomer || !selectedContact) return;
      const { customer, contact, orderNo, orderHeaderKey, orderDateStr } = ctx;
      const billToAddress =
        contact.DefaultBillToAddress || customer.DefaultBillToAddress;
      const shipToAddress =
        contact.DefaultShipToAddress || customer.DefaultShipToAddress;
      const soldToAddress =
        contact.DefaultSoldToAddress || customer.DefaultSoldToAddress;

      const addrFields = (addr: any) => addr?.PersonInfo ?? addr ?? {};
      const billToFields = billToAddress ? addrFields(billToAddress) : null;
      const billingAddressStr = billToFields
        ? [
            billToFields.AddressLine1,
            billToFields.City,
            billToFields.State,
            billToFields.ZipCode,
          ]
            .filter(Boolean)
            .join(', ') || 'N/A'
        : 'N/A';

      const emailVal = contact.EmailID ?? (contact as any).EMailID ?? '';
      const phoneVal = contact.DayPhone ?? (contact as any).DayPhone ?? '';

      const customerPayload = {
        customerName:
          `${contact.FirstName || ''} ${contact.LastName || ''}`.trim() ||
          customer.OrganizationName,
        customerEmail: emailVal,
        customerPhone: phoneVal,
        customerId: customer.CustomerID,
        organizationCode: customer.OrganizationCode,
        organizationName: customer.OrganizationName,
        customerTags: [
          { label: 'Trivantage +', variant: 'trivant' as const },
          { label: 'Active', variant: 'active' as const },
        ],
        contactDetails: [
          { label: 'Email ID', value: emailVal || 'N/A' },
          { label: 'Contact No', value: phoneVal || 'N/A' },
          { label: 'Billing Address', value: billingAddressStr },
          { label: 'Customer Since', value: '10-10-2022' },
        ],
        customerNotes: [
          {
            label:
              'Customer prefers email communication for all order updates.',
            value: new Date().toLocaleDateString('en-US'),
          },
          {
            label: '+ Add More',
            value: '',
            onClick: () => console.log('Add note'),
          },
        ],
      };

      const billToF = billToAddress ? addrFields(billToAddress) : {};
      const shipToF = shipToAddress ? addrFields(shipToAddress) : {};
      const soldToF = soldToAddress ? addrFields(soldToAddress) : {};

      const addressPayload =
        billToAddress && shipToAddress && soldToAddress
          ? {
              billToAddress: {
                addressLine1: billToF.AddressLine1,
                addressLine2: billToF.AddressLine2,
                city: billToF.City,
                state: billToF.State,
                zipCode: billToF.ZipCode,
                country: billToF.Country,
                personInfoKey:
                  billToF.PersonInfoKey ?? billToAddress.PersonInfoKey,
              },
              shipToAddress: {
                addressLine1: shipToF.AddressLine1,
                addressLine2: shipToF.AddressLine2,
                city: shipToF.City,
                state: shipToF.State,
                zipCode: shipToF.ZipCode,
                country: shipToF.Country,
                personInfoKey:
                  shipToF.PersonInfoKey ?? shipToAddress.PersonInfoKey,
              },
              soldToAddress: {
                addressLine1: soldToF.AddressLine1,
                addressLine2: soldToF.AddressLine2,
                city: soldToF.City,
                state: soldToF.State,
                zipCode: soldToF.ZipCode,
                country: soldToF.Country,
                personInfoKey:
                  soldToF.PersonInfoKey ?? soldToAddress.PersonInfoKey,
              },
            }
          : null;

      addOrder(orderNo);
      setCurrentOrderId(orderNo);
      setCustomerSelectForOrder(orderNo, {
        customer: customerPayload,
        address: addressPayload,
        orderNo,
        orderHeaderKey,
        orderDate: orderDateStr,
        selectedCustomer: {
          id: selectedCustomer.id,
          name: selectedCustomer.name,
        },
        selectedContact: { id: selectedContact.id, name: selectedContact.name },
      });

      const tabTitle = `Draft Order #${orderNo}`;
      const content = getTabContent('product-search-cart');
      const tabId = activeTabId || `draft-order-${orderNo}`;
      const finalTabId = tabId;
      const tabData = {
        OrderHeaderKey: orderHeaderKey,
        OrderNo: orderNo,
        OrderDate: orderDateStr,
        DocumentType: '0001',
        EnterpriseCode: 'TV',
      };

      const breadcrumb = buildFlow('order-from-customer', {
        companyName: selectedCustomer.name,
        contactName: selectedContact.name,
        tabId: finalTabId,
      });

      if (content) {
        setBreadcrumb(breadcrumb);
        if (activeTabId) {
          updateTabData(finalTabId, tabData);
          updateTabContent(activeTabId, content, tabTitle, breadcrumb);
        } else {
          addTab({ id: tabId, title: tabTitle, content, breadcrumb, data: tabData });
        }
      }
      onAttach?.(selectedContact.id);
      onClose();
    },
    [
      selectedCustomer,
      selectedContact,
      activeTabId,
      addOrder,
      setCurrentOrderId,
      setCustomerSelectForOrder,
      updateTabData,
      setBreadcrumb,
      updateTabContent,
      addTab,
      getTabContent,
      onAttach,
      onClose,
    ]
  );

  proceedToNextTabRef.current = proceedToNextTab;

  // GRBFFModifyFulfillmentOptions – Attach customer to draft. Integrated, needs E2E testing.
  const {
    mutateAsync: modifyFulfillmentOptionsAsync,
    isSubmitting: isModifying,
  } = useModifyFulfillmentOptions({
    onSuccess: response => {
      if (!selectedCustomer || !selectedContact) return;

      // If API returned 200 with errors in body, show toast but still proceed
      const errors = (
        response as { errors?: Array<{ ErrorDescription?: string }> }
      )?.errors;
      if (Array.isArray(errors) && errors.length > 0) {
        const msg = errors[0]?.ErrorDescription ?? 'Failed to attach customer';
        toast.error(msg);
      }

      const orderKey =
        (response as { OrderNo?: string }).OrderNo ?? currentOrderId ?? '';
      if (orderKey) {
        setModifyFulfillmentResponseForOrder(
          orderKey,
          response as Record<string, unknown>
        );
      }

      // Find the full customer and contact/address data
      const customer = customerData.find(
        (c: any) =>
          String(c.BuyerOrganizationCode ?? '') ===
            String(selectedCustomer!.id) ||
          String(c.CustomerID ?? '') === String(selectedCustomer!.id)
      );
      let contact = customer?.CustomerContactList?.CustomerContact?.find(
        (c: any) => c.CustomerContactID === selectedContact.id
      );
      const addr =
        customer?.CustomerAdditionalAddressList?.CustomerAdditionalAddress?.find(
          (a: any) => a.CustomerAdditionalAddressID === selectedContact.id
        );
      if (addr && !contact) {
        const p = addr.PersonInfo || {};
        const addrShape = {
          ...p,
          CustomerAdditionalAddressID: addr.CustomerAdditionalAddressID,
          PersonInfoKey: p.PersonInfoKey,
        };
        contact = {
          CustomerContactID: addr.CustomerAdditionalAddressID,
          FirstName: p.FirstName,
          LastName: p.LastName,
          EmailID: p.EMailID,
          DayPhone: p.DayPhone,
          DefaultBillToAddress: addr.IsBillTo === 'Y' ? addrShape : undefined,
          DefaultShipToAddress: addr.IsShipTo === 'Y' ? addrShape : undefined,
          DefaultSoldToAddress: addr.IsSoldTo === 'Y' ? addrShape : undefined,
        };
      }
      if (!customer || !contact) return;

      const orderHeaderKey =
        (response as { OrderHeaderKey?: string }).OrderHeaderKey ??
        (currentOrderId
          ? (getDraftOrderResponseForOrder(currentOrderId)
              ?.OrderHeaderKey as string)
          : undefined) ??
        '';
      const orderNo =
        (response as { OrderNo?: string }).OrderNo ?? currentOrderId ?? '';
      const tabData = activeTabId ? getTabData(activeTabId) : undefined;
      const orderDateStr =
        (draft?.OrderDate as string) ??
        (tabData?.OrderDate as string) ??
        new Date().toISOString();

      proceedToNextTabRef.current?.({
        customer,
        contact,
        orderNo,
        orderHeaderKey,
        orderDateStr,
      });
    },
    onError: (error: Error) => {
      console.error('Error modifying fulfillment options:', error);
      const msg =
        (
          error as {
            response?: {
              data?: { errors?: Array<{ ErrorDescription?: string }> };
            };
          }
        )?.response?.data?.errors?.[0]?.ErrorDescription ?? error.message;
      toast.error(msg || 'Failed to attach customer');
      // Proceed to next tab even on API failure
      const ctx = attachContextRef.current;
      if (ctx && selectedCustomer && selectedContact) {
        proceedToNextTabRef.current?.(ctx);
      }
    },
  });

  const draft = currentOrderId
    ? getDraftOrderResponseForOrder(currentOrderId)
    : undefined;
  const orderKey = draft?.OrderHeaderKey as string | undefined;
  const hasDraftOrder = !!(
    orderKey &&
    draft?.OrderNo &&
    orderKey !== mockOrderHeaderKey
  );

  const isApplyDisabled =
    !selectedCustomer ||
    !selectedContact ||
    !hasDraftOrder ||
    isLoadingCustomers ||
    isModifying;

  const handleAttach = () => {
    if (!selectedCustomer || !selectedContact) return;

    // Find the selected customer by BuyerOrganizationCode or CustomerID (unique per customer)
    // Do NOT match OrganizationCode "TV" – it is shared across customers
    const customer = customerData.find(
      (c: any) =>
        String(c.BuyerOrganizationCode ?? '') === String(selectedCustomer.id) ||
        String(c.CustomerID ?? '') === String(selectedCustomer.id)
    );

    let contact = customer?.CustomerContactList?.CustomerContact?.find(
      (c: any) => c.CustomerContactID === selectedContact.id
    );
    const addr =
      customer?.CustomerAdditionalAddressList?.CustomerAdditionalAddress?.find(
        (a: any) => a.CustomerAdditionalAddressID === selectedContact.id
      );
    if (addr && !contact) {
      const p = addr.PersonInfo || {};
      const addrShape = {
        ...p,
        CustomerAdditionalAddressID: addr.CustomerAdditionalAddressID,
        PersonInfoKey: p.PersonInfoKey,
      };
      contact = {
        CustomerContactID: addr.CustomerAdditionalAddressID,
        FirstName: p.FirstName,
        LastName: p.LastName,
        EmailID: p.EMailID,
        DayPhone: p.DayPhone,
        DefaultBillToAddress: addr.IsBillTo === 'Y' ? addrShape : undefined,
        DefaultShipToAddress: addr.IsShipTo === 'Y' ? addrShape : undefined,
        DefaultSoldToAddress: addr.IsSoldTo === 'Y' ? addrShape : undefined,
      };
    }
    if (!customer || !contact) {
      console.error('Customer or contact data not found');
      toast.error('Customer or contact data not found');
      return;
    }

    // Use customer's DEFAULT addresses for BillToID, ShipToID, PersonInfo* – must all be from same customer
    const billToAddress = customer.DefaultBillToAddress;
    const shipToAddress = customer.DefaultShipToAddress;
    const soldToAddress = customer.DefaultSoldToAddress;

    if (
      !billToAddress?.CustomerAdditionalAddressID ||
      !shipToAddress?.CustomerAdditionalAddressID
    ) {
      console.error('Customer missing default BillTo or ShipTo address');
      toast.error('Customer is missing required default addresses');
      return;
    }

    // API returns PersonInfo nested; support both nested and flat
    const addrFields = (addr: any) => addr?.PersonInfo ?? addr ?? {};

    // Use OrderHeaderKey and OrderNo from draftOrderApiResponse in store
    const draft = currentOrderId
      ? getDraftOrderResponseForOrder(currentOrderId)
      : undefined;
    const orderHeaderKey = (draft?.OrderHeaderKey as string) ?? '';
    const orderNo = (draft?.OrderNo as string) ?? currentOrderId ?? '';
    if (!orderHeaderKey || !orderNo) {
      console.error('No draft order – create a draft order first');
      return;
    }
    if (orderHeaderKey === mockOrderHeaderKey) {
      console.error(
        'Invalid draft order – OrderHeaderKey is mock. Create a draft order from Call Center to attach a customer.'
      );
      return;
    }

    const { loginId, userToken } = useAuthStore.getState();
    const payload = {
      loginid: loginId ?? '',
      token: userToken ?? '',
      DocumentType: (draft?.DocumentType as string) ?? '0001',
      EnterpriseCode: (draft?.EnterpriseCode as string) ?? 'TV',
      BillToID:
        billToAddress?.CustomerAdditionalAddressID ?? customer.CustomerID ?? '',
      ShipToID:
        shipToAddress?.CustomerAdditionalAddressID ?? customer.CustomerID ?? '',
      BuyerOrganizationCode:
        customer.BuyerOrganizationCode || customer.OrganizationCode || '',
      CustomerContactID: contact.CustomerContactID || '',
      CustomerEMailID: contact.EmailID || (contact as any).EMailID || '',
      CustomerFirstName: contact.FirstName || (contact as any).FirstName || '',
      CustomerLastName: contact.LastName || (contact as any).LastName || '',
      CustomerPONo: '',
      CustomerPhoneNo: contact.DayPhone || '',
      DisplayLocalizedFieldInLocale: 'en_US_EST',
      DraftOrderFlag: 'Y',
      IgnoreOrdering: 'Y',
      OrderHeaderKey: orderHeaderKey,
      OrderNo: orderNo,
      OrderType: ' ',
      TaxExemptFlag: 'N',
      TaxExemptionCertificate: '',
      Extn: {
        ExtnExportToCountry: '',
        ExtnPreferredDC: 'TE',
      },
      PriceInfo: {
        Currency: 'USD',
      },
      // BillTo Address from customer DefaultBillToAddress
      PersonInfoBillTo: (() => {
        const p = addrFields(billToAddress);
        return {
          AddressLine1: p.AddressLine1 || '',
          AddressLine2: p.AddressLine2 || '',
          City: p.City || '',
          Company:
            p.Company ||
            customer.OrganizationName ||
            (customer.BuyerOrganization as any)?.OrganizationName ||
            '',
          Country: p.Country || 'US',
          CountryDesc: p.Country || 'US',
          DayPhone: p.DayPhone || '',
          EMailID: p.EMailID || p.EmailID || '',
          FirstName: p.FirstName || '',
          IsCommercialAddress: p.IsCommercialAddress || 'N',
          LastName: p.LastName || '',
          PersonID: '',
          PersonInfoKey: p.PersonInfoKey || '',
          State: p.State || '',
          ZipCode: p.ZipCode || '',
          Extn: {
            ExtnIsTaxExempted: 'N',
            ExtnTaxExemptExpiryDate: '1900-01-01',
            ExtnTaxExemptionCertificate: '',
            ExtnTaxExemptionCode: '',
          },
        };
      })(),
      // SoldTo Address from customer DefaultSoldToAddress
      PersonInfoSoldTo: (() => {
        const p = addrFields(soldToAddress);
        return {
          AddressLine1: p.AddressLine1 || '',
          City: p.City || '',
          Company:
            p.Company ||
            customer.OrganizationName ||
            (customer.BuyerOrganization as any)?.OrganizationName ||
            '',
          Country: p.Country || 'US',
          DayPhone: p.DayPhone || contact.DayPhone || '',
          EMailID:
            p.EMailID || p.EmailID || contact.EmailID || contact.EMailID || '',
          FirstName: p.FirstName || contact.FirstName || '',
          IsAddressVerified: p.IsAddressVerified || 'N',
          IsCommercialAddress: p.IsCommercialAddress || 'Y',
          LastName: p.LastName || contact.LastName || '',
          PersonInfoKey: p.PersonInfoKey || '',
          State: p.State || '',
          ZipCode: p.ZipCode || '',
          Extn: {
            ExtnIsTaxExempted: 'N',
            ExtnTaxExemptExpiryDate: '1900-01-01',
            ExtnTaxExemptionCertificate: '',
            ExtnTaxExemptionCode: '',
          },
        };
      })(),
      // ShipTo Address from customer DefaultShipToAddress
      PersonInfoShipTo: (() => {
        const p = addrFields(shipToAddress);
        return {
          AddressLine1: p.AddressLine1 || '',
          AddressLine2: p.AddressLine2 || '',
          City: p.City || '',
          Company: p.Company || '',
          Country: p.Country || 'US',
          DayPhone: p.DayPhone || '',
          FirstName: p.FirstName || '',
          IsAddressVerified: p.IsAddressVerified || 'N',
          IsCommercialAddress: p.IsCommercialAddress || 'Y',
          LastName: p.LastName || '',
          PersonInfoKey: p.PersonInfoKey || '',
          State: p.State || '',
          ZipCode: p.ZipCode || '',
          Extn: {
            ExtnIsTaxExempted: 'N',
            ExtnTaxExemptExpiryDate: '1900-01-01',
            ExtnTaxExemptionCertificate: '',
            ExtnTaxExemptionCode: '',
          },
        };
      })(),
    };

    console.log('📦 STEP 3: Attaching Customer to Draft Order');
    console.log('📤 ModifyFulfillmentOptions Payload:', payload);

    const tabData = activeTabId ? getTabData(activeTabId) : undefined;
    const orderDateStr =
      (draft?.OrderDate as string) ??
      (tabData?.OrderDate as string) ??
      new Date().toISOString();

    // Store context so we can proceed to next tab even when API fails
    attachContextRef.current = {
      customer,
      contact,
      orderNo,
      orderHeaderKey,
      orderDateStr,
    };

    // Call the modify fulfillment options API (STEP 3: Attach Customer)
    // Tab content will be updated in onSuccess, or onError (proceed on failure)
    modifyFulfillmentOptionsAsync(payload).catch(() => {
      // Error handled in onError; proceed logic runs there via attachContextRef
    });
  };

  // Update contacts when customer is selected
  useEffect(() => {
    if (!selectedCustomer || !customerData.length) {
      setContactsList([]);
      return;
    }

    // Find the selected customer by BuyerOrganizationCode or CustomerID
    const customer = customerData.find(
      (c: any) =>
        String(c.BuyerOrganizationCode ?? '') === String(selectedCustomer.id) ||
        String(c.CustomerID ?? '') === String(selectedCustomer.id)
    );

    // CustomerContactList.CustomerContact OR CustomerAdditionalAddressList (addresses as contacts)
    // Filter to active contacts only (Status "30" = Active; "10" = Inactive)
    const allContacts = customer?.CustomerContactList?.CustomerContact ?? [];
    const activeContacts = allContacts.filter(
      (c: any) => String(c.Status ?? c.AggregateStatus ?? '') === '30'
    );
    const contacts = activeContacts.length > 0 ? activeContacts : allContacts;
    const addresses =
      customer?.CustomerAdditionalAddressList?.CustomerAdditionalAddress;
    if (contacts?.length) {
      const contactOptions: SelectOption[] = contacts.map((contact: any) => {
        const name =
          `${contact.FirstName || ''} ${contact.LastName || ''}`.trim();
        const label =
          name ||
          contact.EmailID ||
          contact.Company ||
          contact.CustomerContactID ||
          '';
        return { value: contact.CustomerContactID, label };
      });
      setContactsList(contactOptions);
    } else if (addresses?.length) {
      const contactOptions: SelectOption[] = addresses.map(
        (addr: any, i: number) => {
          const p = addr.PersonInfo || {};
          const name = `${p.FirstName || ''} ${p.LastName || ''}`.trim();
          const label =
            name ||
            p.Company ||
            addr.CustomerAdditionalAddressID ||
            `Contact ${i + 1}`;
          return { value: addr.CustomerAdditionalAddressID, label };
        }
      );
      setContactsList(contactOptions);
    } else {
      setContactsList([]);
    }
    setSelectedContact(null);
  }, [selectedCustomer, customerData]);

  /** Helper: build payload for customer search API – applies search input to Value field */
  const buildCustomerSearchPayload = (searchValue: string) => {
    const { loginId, userToken } = useAuthStore.getState();

    const value = searchValue?.trim() || '*';
    return {
      CallingOrganizationCode: 'TV',
      MaximumRecords: '10',
      QueryTimeout: '60',
      loginid: loginId ?? '',
      token: userToken ?? '',
      BuyerOrganization: {
        ComplexQuery: {
          Operator: 'OR',
          And: {
            Or: {
              Exp: [
                { Name: 'OrganizationName', QryType: 'LIKE', Value: value },
                { Name: 'OrganizationCode', QryType: 'LIKE', Value: value },
                { Name: 'Company', QryType: 'LIKE', Value: value },
              ],
            },
          },
        },
      },
    };
  };

  /** Debounced customer search – calls API 300ms after user stops typing, only when 3+ chars or empty */
  useEffect(() => {
    if (!open) return;
    const trimmed = customerSearchText.trim();
    if (trimmed.length > 0 && trimmed.length < MIN_SEARCH_CHARS) return; // wait for 3 chars
    const timer = setTimeout(() => {
      fetchCustomers(buildCustomerSearchPayload(customerSearchText));
    }, DEBOUNCE_MS);
    return () => clearTimeout(timer);
  }, [open, customerSearchText]);

  // Measure the input width for popover
  useEffect(() => {
    if (open && customerInputRef.current) {
      setPopoverWidth(customerInputRef.current.offsetWidth);
    }

    const handleResize = () => {
      if (customerInputRef.current) {
        setPopoverWidth(customerInputRef.current.offsetWidth);
      }
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [open]);

  // Update width when popover opens
  useEffect(() => {
    if (customerSearchOpen && customerInputRef.current) {
      setPopoverWidth(customerInputRef.current.offsetWidth);
    }
  }, [customerSearchOpen]);

  // Reset state when modal opens
  useEffect(() => {
    if (open) {
      setSelectedCustomer(null);
      setSelectedContact(null);
      setContactsList([]);
      setCustomerSearchText('');
      setCustomerSearchOpen(false);
    }
  }, [open]);

  return (
    <Modal
      open={open}
      onClose={onClose}
      onCancel={onCancel}
      title={title}
      maxWidth="max-w-3xl"
      showFooter
      confirmText="Attach"
      cancelText="Cancel"
      onConfirm={handleAttach}
      confirmDisabled={isApplyDisabled}
      confirmLoading={isModifying}
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="space-y-2">
          <label className="block text-sm font-medium text-destructive-text-color">
            Customer Name
          </label>
          <Popover
            open={customerSearchOpen}
            onOpenChange={setCustomerSearchOpen}
          >
            <PopoverTrigger asChild>
              <div ref={customerInputRef} className="w-full">
                <Input
                  placeholder={
                    isLoadingCustomers
                      ? 'Loading customers...'
                      : 'Search and select customer...'
                  }
                  value={selectedCustomer?.name || customerSearchText}
                  onChange={e => {
                    setCustomerSearchText(e.target.value);
                    if (selectedCustomer) {
                      setSelectedCustomer(null);
                    }
                  }}
                  disabled={isLoadingCustomers}
                  className="w-full cursor-pointer"
                />
              </div>
            </PopoverTrigger>
            <PopoverContent
              className="p-0 border-0 shadow-lg bg-white"
              style={{ width: popoverWidth ? `${popoverWidth}px` : '100%' }}
              align="start"
              sideOffset={8}
              onOpenAutoFocus={e => e.preventDefault()}
            >
              <div className="bg-white border border-[#E0E0E0] rounded-md shadow-lg">
                <div className={`max-h-64 overflow-y-auto`}>
                  {customersList.length > 0 ? (
                    customersList.map(customer => (
                      <button
                        key={customer.value}
                        type="button"
                        onClick={() => {
                          setSelectedCustomer({
                            id: customer.value,
                            name: customer.label,
                          });
                          setCustomerSearchText('');
                          setCustomerSearchOpen(false);
                        }}
                        className={`w-full text-left px-3 py-2 text-sm hover:bg-gray-50 ${
                          selectedCustomer?.id === customer.value
                            ? 'bg-blue-50 text-blue-600 font-medium'
                            : 'text-gray-700'
                        }`}
                      >
                        {customer.label}
                      </button>
                    ))
                  ) : (
                    <div className="px-3 py-8 text-center text-sm text-gray-500">
                      {customersList.length === 0
                        ? isLoadingCustomers
                          ? 'Loading customers...'
                          : 'No customers found.'
                        : 'No results found.'}
                    </div>
                  )}
                </div>
              </div>
            </PopoverContent>
          </Popover>
        </div>
        <div className="space-y-2">
          <label className="block text-sm font-medium text-destructive-text-color">
            Contact Name
          </label>
          <Select
            options={contactsList}
            value={selectedContact?.id || ''}
            onChange={v => {
              const contact = contactsList.find(c => c.value === v);
              if (contact) {
                setSelectedContact({ id: contact.value, name: contact.label });
              } else {
                setSelectedContact(null);
              }
            }}
            placeholder={
              isLoadingCustomers
                ? 'Loading...'
                : !selectedCustomer
                  ? 'Select a customer first'
                  : contactsList.length === 0
                    ? 'No contacts available'
                    : 'Select contact'
            }
            showSearch={true}
            showClear={false}
            disabled={
              isLoadingCustomers ||
              !selectedCustomer ||
              contactsList.length === 0
            }
          />
        </div>
      </div>
    </Modal>
  );
};

export default CustomerSelectModal;
