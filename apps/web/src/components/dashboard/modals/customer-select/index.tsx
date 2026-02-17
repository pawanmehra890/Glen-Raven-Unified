import { useState, useEffect, useRef } from 'react';
import Modal from '@/components/dashboard/Modal';
import Select from '@/components/input/select';
import type { SelectOption } from '@/components/input/select';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';
import { Input } from '@/components/ui/input';
import { useTabsStore, useBreadcrumbStore } from '@glen-raven/shared';
import { buildFlow } from '@glen-raven/shared/utils';
import {
  useGetCompleteCustomerList,
  useModifyFulfillmentOptions,
} from '@glen-raven/shared/hooks/orders';
import { getTabContent } from '@/utils/tabContentMap';
import { useOrderDataStore } from '@glen-raven/shared/stores/order';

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
  const { activeTabId, updateTabContent, updateTabData, addTab } =
    useTabsStore();
  const setBreadcrumb = useBreadcrumbStore(s => s.setBreadcrumb);
  const {
    currentOrderId,
    getCustomerSelect,
    addOrder,
    setCustomerSelectForOrder,
    setCurrentOrderId,
  } = useOrderDataStore();

  /** Order keys used for this attach so onSuccess can use them if API doesn't return */
  const attachedOrderRef = useRef<{
    orderHeaderKey: string;
    orderNo: string;
  } | null>(null);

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
        // Store full customer data
        setCustomerData(response.CustomerList.Customer);

        // Convert API response to SelectOption format
        const customerOptions: SelectOption[] =
          response.CustomerList.Customer.map((customer: any) => ({
            value: customer.OrganizationCode,
            label: customer.OrganizationName,
          }));
        setCustomersList(customerOptions);
      },
      onError: error => {
        console.error('Error fetching customers:', error);
      },
    });

  // Hook to modify fulfillment options
  const { mutate: modifyFulfillmentOptions, isSubmitting: isModifying } =
    useModifyFulfillmentOptions({
      onSuccess: response => {
        // Now update tab content after successful API call
        if (!selectedCustomer || !selectedContact) return;

        // Find the full customer and contact data
        const customer = customerData.find(
          (c: any) => c.OrganizationCode === selectedCustomer.id
        );
        const contact = customer?.CustomerContactList?.CustomerContact?.find(
          (c: any) => c.CustomerContactID === selectedContact.id
        );

        if (!customer || !contact) return;

        // Get addresses
        const billToAddress =
          contact.DefaultBillToAddress || customer.DefaultBillToAddress;
        const shipToAddress =
          contact.DefaultShipToAddress || customer.DefaultShipToAddress;
        const soldToAddress =
          contact.DefaultSoldToAddress || customer.DefaultSoldToAddress;

        // Use order key from API or the one we sent (attach uses same draft – bifurcated data per order)
        const orderHeaderKey =
          response.OrderHeaderKey ??
          attachedOrderRef.current?.orderHeaderKey ??
          `DRAFT-${Date.now()}`;
        const orderNo =
          (response as { OrderNo?: string }).OrderNo ??
          attachedOrderRef.current?.orderNo ??
          `Y${Date.now().toString().slice(-9)}`;
        const orderDate = new Date();

        const customerPayload = {
          customerName:
            `${contact.FirstName || ''} ${contact.LastName || ''}`.trim() ||
            customer.OrganizationName,
          customerEmail: contact.EmailID || '',
          customerPhone: contact.DayPhone || '',
          customerId: customer.CustomerID,
          organizationCode: customer.OrganizationCode,
          organizationName: customer.OrganizationName,
          customerTags: [
            { label: 'Trivantage +', variant: 'trivant' as const },
            { label: 'Active', variant: 'active' as const },
          ],
          contactDetails: [
            { label: 'Email ID', value: contact.EmailID || 'N/A' },
            { label: 'Contact No', value: contact.DayPhone || 'N/A' },
            {
              label: 'Billing Address',
              value: billToAddress
                ? `${billToAddress.AddressLine1}, ${billToAddress.City}, ${billToAddress.State} ${billToAddress.ZipCode}`
                : 'N/A',
            },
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

        const addressPayload =
          billToAddress && shipToAddress && soldToAddress
            ? {
                billToAddress: {
                  addressLine1: billToAddress.AddressLine1,
                  addressLine2: billToAddress.AddressLine2,
                  city: billToAddress.City,
                  state: billToAddress.State,
                  zipCode: billToAddress.ZipCode,
                  country: billToAddress.Country,
                  personInfoKey: billToAddress.PersonInfoKey,
                },
                shipToAddress: {
                  addressLine1: shipToAddress.AddressLine1,
                  addressLine2: shipToAddress.AddressLine2,
                  city: shipToAddress.City,
                  state: shipToAddress.State,
                  zipCode: shipToAddress.ZipCode,
                  country: shipToAddress.Country,
                  personInfoKey: shipToAddress.PersonInfoKey,
                },
                soldToAddress: {
                  addressLine1: soldToAddress.AddressLine1,
                  addressLine2: soldToAddress.AddressLine2,
                  city: soldToAddress.City,
                  state: soldToAddress.State,
                  zipCode: soldToAddress.ZipCode,
                  country: soldToAddress.Country,
                  personInfoKey: soldToAddress.PersonInfoKey,
                },
              }
            : null;

        // New order store only: persist customer-select data and set current order
        addOrder(orderHeaderKey);
        setCurrentOrderId(orderHeaderKey);
        setCustomerSelectForOrder(orderHeaderKey, {
          customer: customerPayload,
          address: addressPayload,
          orderNo,
          orderDate: orderDate.toISOString(),
          selectedCustomer: {
            id: selectedCustomer.id,
            name: selectedCustomer.name,
          },
          selectedContact: {
            id: selectedContact.id,
            name: selectedContact.name,
          },
        });

        const tabTitle = `Draft Order #${orderNo}`;
        const content = getTabContent('product-search-cart');
        const tabId = activeTabId || `draft-order-${orderNo}`;
        const finalTabId = tabId;

        // Store order key on tab so layout can restore this draft when switching tabs (cart per draft)
        updateTabData(finalTabId, {
          OrderHeaderKey: orderHeaderKey,
          OrderNo: orderNo,
          OrderDate: orderDate.toISOString(),
          DocumentType: '0001',
          EnterpriseCode: 'TV',
        });

        const breadcrumb = buildFlow('order-from-customer', {
          companyName: selectedCustomer.name,
          contactName: selectedContact.name,
          tabId: finalTabId,
        });

        if (content) {
          setBreadcrumb(breadcrumb);
          if (activeTabId) {
            updateTabContent(activeTabId, content, tabTitle, breadcrumb);
          } else {
            addTab({
              id: tabId,
              title: tabTitle,
              content,
              breadcrumb,
            });
          }
        }
        onAttach?.(selectedContact.id);
        onClose();
      },
      onError: (error: Error) => {
        console.error('Error modifying fulfillment options:', error);
      },
    });

  const isApplyDisabled =
    !selectedCustomer || !selectedContact || isLoadingCustomers || isModifying;

  const handleAttach = () => {
    if (!selectedCustomer || !selectedContact) return;

    // Find the selected customer data
    const customer = customerData.find(
      (c: any) => c.OrganizationCode === selectedCustomer.id
    );

    // Find the selected contact data (NEW STRUCTURE)
    const contact = customer?.CustomerContactList?.CustomerContact?.find(
      (c: any) => c.CustomerContactID === selectedContact.id
    );

    if (!customer || !contact) {
      console.error('Customer or contact data not found');
      return;
    }

    // Get addresses from proper structure (CustomerContact or Customer level)
    // Priority: 1. Contact level, 2. Customer level
    const billToAddress =
      contact.DefaultBillToAddress || customer.DefaultBillToAddress;
    const shipToAddress =
      contact.DefaultShipToAddress || customer.DefaultShipToAddress;
    const soldToAddress =
      contact.DefaultSoldToAddress || customer.DefaultSoldToAddress;

    // Use current order from new order store, or fallback for new draft
    const existingSelect = currentOrderId
      ? getCustomerSelect(currentOrderId)
      : undefined;
    const orderHeaderKey = currentOrderId ?? `DRAFT-${Date.now()}`;
    const orderNo =
      (existingSelect?.orderNo as string) ??
      `Y${Date.now().toString().slice(-9)}`;
    attachedOrderRef.current = { orderHeaderKey, orderNo };

    const payload = {
      BillToID:
        billToAddress?.CustomerAdditionalAddressID || customer.CustomerID || '',
      BuyerOrganizationCode: customer.BuyerOrganizationCode || '',
      CustomerContactID: contact.CustomerContactID || '',
      CustomerEMailID: contact.EmailID || '',
      CustomerFirstName: contact.FirstName || '',
      CustomerLastName: contact.LastName || '',
      CustomerPONo: '',
      CustomerPhoneNo: contact.DayPhone || '',
      DisplayLocalizedFieldInLocale: 'en_US_EST',
      DocumentType: '0001',
      DraftOrderFlag: 'Y',
      EnterpriseCode: 'TV',
      IgnoreOrdering: 'Y',
      OrderHeaderKey: orderHeaderKey,
      OrderNo: orderNo,
      OrderType: ' ',
      ShipToID:
        shipToAddress?.CustomerAdditionalAddressID || customer.CustomerID || '',
      TaxExemptFlag: 'N',
      TaxExemptionCertificate: '',
      Extn: {
        ExtnExportToCountry: '',
        ExtnPreferredDC: 'TE',
      },
      PriceInfo: {
        Currency: 'USD',
      },
      // BillTo Address from customer/contact
      PersonInfoBillTo: {
        AddressLine1: billToAddress?.AddressLine1 || '',
        AddressLine2: billToAddress?.AddressLine2 || '',
        City: billToAddress?.City || '',
        Company: billToAddress?.Company || customer.OrganizationName || '',
        Country: billToAddress?.Country || 'US',
        CountryDesc: billToAddress?.CountryDesc || 'US',
        DayPhone: billToAddress?.DayPhone || '',
        EMailID: billToAddress?.EMailID || '',
        FirstName: billToAddress?.FirstName || '',
        IsCommercialAddress: billToAddress?.IsCommercialAddress || 'N',
        LastName: billToAddress?.LastName || '',
        PersonID: '',
        PersonInfoKey: billToAddress?.PersonInfoKey || '',
        State: billToAddress?.State || '',
        ZipCode: billToAddress?.ZipCode || '',
        Extn: {
          ExtnIsTaxExempted: 'N',
          ExtnTaxExemptExpiryDate: '1900-01-01',
          ExtnTaxExemptionCertificate: '',
          ExtnTaxExemptionCode: '',
        },
      },
      // SoldTo Address from customer/contact
      PersonInfoSoldTo: {
        AddressLine1: soldToAddress?.AddressLine1 || '',
        City: soldToAddress?.City || '',
        Company: soldToAddress?.Company || customer.OrganizationName || '',
        Country: soldToAddress?.Country || 'US',
        DayPhone: soldToAddress?.DayPhone || contact.DayPhone || '',
        EMailID: soldToAddress?.EMailID || contact.EmailID || '',
        FirstName: soldToAddress?.FirstName || contact.FirstName || '',
        IsAddressVerified: soldToAddress?.IsAddressVerified || 'N',
        IsCommercialAddress: soldToAddress?.IsCommercialAddress || 'Y',
        LastName: soldToAddress?.LastName || contact.LastName || '',
        PersonInfoKey: soldToAddress?.PersonInfoKey || '',
        State: soldToAddress?.State || '',
        ZipCode: soldToAddress?.ZipCode || '',
        Extn: {
          ExtnIsTaxExempted: 'N',
          ExtnTaxExemptExpiryDate: '1900-01-01',
          ExtnTaxExemptionCertificate: '',
          ExtnTaxExemptionCode: '',
        },
      },
      // ShipTo Address from customer/contact
      PersonInfoShipTo: {
        AddressLine1: shipToAddress?.AddressLine1 || '',
        AddressLine2: shipToAddress?.AddressLine2 || '',
        City: shipToAddress?.City || '',
        Company: shipToAddress?.Company || '',
        Country: shipToAddress?.Country || 'US',
        DayPhone: shipToAddress?.DayPhone || '',
        FirstName: shipToAddress?.FirstName || '',
        IsAddressVerified: shipToAddress?.IsAddressVerified || 'N',
        IsCommercialAddress: shipToAddress?.IsCommercialAddress || 'Y',
        LastName: shipToAddress?.LastName || '',
        PersonInfoKey: shipToAddress?.PersonInfoKey || '',
        State: shipToAddress?.State || '',
        ZipCode: shipToAddress?.ZipCode || '',
        Extn: {
          ExtnIsTaxExempted: 'N',
          ExtnTaxExemptExpiryDate: '1900-01-01',
          ExtnTaxExemptionCertificate: '',
          ExtnTaxExemptionCode: '',
        },
      },
    };

    console.log('📦 STEP 3: Attaching Customer to Draft Order');
    console.log('📤 ModifyFulfillmentOptions Payload:', payload);

    // Call the modify fulfillment options API (STEP 3: Attach Customer)
    // Tab content will be updated in the onSuccess callback
    modifyFulfillmentOptions(payload);
  };

  // Update contacts when customer is selected
  useEffect(() => {
    if (!selectedCustomer || !customerData.length) {
      setContactsList([]);
      return;
    }

    // Find the selected customer
    const customer = customerData.find(
      (c: any) => c.OrganizationCode === selectedCustomer.id
    );

    // NEW STRUCTURE: CustomerContactList.CustomerContact
    if (customer?.CustomerContactList?.CustomerContact) {
      // Convert contacts to SelectOption format
      const contactOptions: SelectOption[] =
        customer.CustomerContactList.CustomerContact.map((contact: any) => ({
          value: contact.CustomerContactID,
          label:
            `${contact.FirstName || ''} ${contact.LastName || ''}`.trim() ||
            contact.CustomerContactID,
        }));
      setContactsList(contactOptions);
      // Reset contact selection when customer changes
      setSelectedContact(null);
    } else {
      setContactsList([]);
    }
  }, [selectedCustomer, customerData]);

  // Load initial customer data when modal opens
  useEffect(() => {
    if (open && customersList.length === 0) {
      fetchCustomers({
        Customer: {
          CallingOrganizationCode: 'TV',
          MaximumRecords: '10',
          QueryTimeout: '60',
          BuyerOrganization: {
            ComplexQuery: {
              Operator: 'OR',
              And: {
                Or: {
                  Exp: [
                    {
                      Name: 'OrganizationName',
                      QryType: 'LIKE',
                      Value: 'DAVID',
                    },
                    {
                      Name: 'OrganizationCode',
                      QryType: 'LIKE',
                      Value: 'DAVID',
                    },
                  ],
                },
              },
            },
          },
        },
      });
    }
  }, [open, customersList.length, fetchCustomers]);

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
                  {selectedCustomer?.name || customerSearchText.trim() ? (
                    (() => {
                      const searchTerm =
                        selectedCustomer?.name || customerSearchText;
                      const filtered = customersList.filter(c => {
                        const lowerSearch = searchTerm.toLowerCase();
                        return (
                          c.label.toLowerCase().includes(lowerSearch) ||
                          c.value.toLowerCase().includes(lowerSearch)
                        );
                      });

                      return filtered.length > 0 ? (
                        filtered.map(customer => (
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
                          No results found.
                        </div>
                      );
                    })()
                  ) : (
                    <div className="px-3 py-8 text-center text-sm text-gray-500">
                      Start typing to search customers...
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
