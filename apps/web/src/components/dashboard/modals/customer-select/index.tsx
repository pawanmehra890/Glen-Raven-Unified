import { useState, useEffect } from 'react';
import Modal from '@/components/dashboard/Modal';
import Select from '@/components/input/select';
import type { SelectOption } from '@/components/input/select';
import { useTabsStore, useBreadcrumbStore } from '@glen-raven/shared';
import {
  useGetCompleteCustomerList,
  useModifyFulfillmentOptions,
} from '@glen-raven/shared/hooks/orders';
import { getTabContent } from '@/utils/tabContentMap';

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
  const { activeTabId, updateTabContent, addTab } = useTabsStore();
  const setBreadcrumb = useBreadcrumbStore(s => s.setBreadcrumb);

  const [customerData, setCustomerData] = useState<any[]>([]);
  const [customersList, setCustomersList] = useState<SelectOption[]>([]);
  const [contactsList, setContactsList] = useState<SelectOption[]>([]);
  const [selectedCustomer, setSelectedCustomer] =
    useState<SelectedCustomer | null>(null);
  const [selectedContact, setSelectedContact] =
    useState<SelectedContact | null>(null);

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
        console.log('Fulfillment options modified successfully', response);

        // Now update tab content after successful API call
        if (!selectedCustomer || !selectedContact) return;

        const tabTitle = `Title`;
        const content = getTabContent('product-search-cart');

        const tabId = activeTabId!;
        const finalTabId = activeTabId;

        const breadcrumb = [
          { label: 'Home', tabId: null },
          { label: 'Customers', tabId: null },
          // Company level → isi tab pe BusinessDetails content dikhana hai
          {
            label: selectedCustomer.name,
            tabId: finalTabId,
            contentKey: 'business-details',
          },
          // Contact level → isi tab pe BusinessContact content dikhana hai
          {
            label: selectedContact.name,
            tabId: finalTabId,
            contentKey: 'business-contact',
          },
          // Last level → Create Order (product-search-cart)
          {
            label: 'Create Order',
            tabId: finalTabId,
            contentKey: 'product-search-cart',
          },
        ];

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

    // Find the selected contact data
    const contact = customer?.Contacts?.find(
      (c: any) => c.ContactID === selectedContact.id
    );

    if (!customer || !contact) {
      console.error('Customer or contact data not found');
      return;
    }

    // Build the payload for modifyFulfillmentOptions
    const payload = {
      BillToID: customer.OrganizationCode || '',
      BuyerOrganizationCode: customer.BuyerOrganizationCode || '',
      CustomerContactID: contact.ContactID || '',
      CustomerEMailID: contact.EmailAddress || '',
      CustomerFirstName: contact.ContactName?.split(' ')[0] || '',
      CustomerLastName:
        contact.ContactName?.split(' ').slice(1).join(' ') || '',
      CustomerPONo: '',
      CustomerPhoneNo: contact.PhoneNumber || '',
      DisplayLocalizedFieldInLocale: 'en_US_EST',
      DocumentType: '0001',
      DraftOrderFlag: 'Y',
      EnterpriseCode: 'TV',
      IgnoreOrdering: 'Y',
      OrderHeaderKey: '',
      OrderNo: '',
      OrderType: ' ',
      ShipToID: customer.OrganizationCode || '',
      TaxExemptFlag: 'N',
      TaxExemptionCertificate: '',
      Extn: {
        ExtnExportToCountry: '',
        ExtnPreferredDC: 'TE',
      },
      PriceInfo: {
        Currency: 'USD',
      },
      PersonInfoBillTo: {
        AddressLine1: customer.AddressLine1 || '',
        AddressLine2: customer.AddressLine2 || '',
        City: customer.City || '',
        Company: customer.OrganizationName || '',
        Country: customer.Country || '',
        CountryDesc: customer.Country || '',
        DayPhone: customer.PhoneNumber || '',
        EMailID: customer.EmailAddress || '',
        FirstName: '',
        IsCommercialAddress: 'N',
        LastName: '',
        PersonInfoKey: '',
        State: customer.State || '',
        ZipCode: customer.ZipCode || '',
        Extn: {
          ExtnIsTaxExempted: 'N',
          ExtnTaxExemptExpiryDate: '1900-01-01',
          ExtnTaxExemptionCertificate: '',
          ExtnTaxExemptionCode: '',
        },
      },
      PersonInfoSoldTo: {
        AddressLine1: customer.AddressLine1 || '',
        City: customer.City || '',
        Company: customer.OrganizationName || '',
        Country: customer.Country || '',
        DayPhone: contact.PhoneNumber || '',
        EMailID: contact.EmailAddress || '',
        FirstName: contact.ContactName?.split(' ')[0] || '',
        IsAddressVerified: 'N',
        IsCommercialAddress: 'Y',
        LastName: contact.ContactName?.split(' ').slice(1).join(' ') || '',
        PersonInfoKey: '',
        State: customer.State || '',
        ZipCode: customer.ZipCode || '',
        Extn: {
          ExtnIsTaxExempted: 'N',
          ExtnTaxExemptExpiryDate: '1900-01-01',
          ExtnTaxExemptionCertificate: '',
          ExtnTaxExemptionCode: '',
        },
      },
      PersonInfoShipTo: {
        AddressLine1: customer.AddressLine1 || '',
        City: customer.City || '',
        Country: customer.Country || '',
        DayPhone: contact.PhoneNumber || '',
        FirstName: contact.ContactName?.split(' ')[0] || '',
        IsAddressVerified: 'N',
        IsCommercialAddress: 'Y',
        PersonInfoKey: '',
        State: customer.State || '',
        ZipCode: customer.ZipCode || '',
        Extn: {
          ExtnIsTaxExempted: 'N',
          ExtnTaxExemptExpiryDate: '1900-01-01',
          ExtnTaxExemptionCertificate: '',
          ExtnTaxExemptionCode: '',
        },
      },
    };

    // Call the modify fulfillment options API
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

    if (customer?.Contacts) {
      // Convert contacts to SelectOption format
      const contactOptions: SelectOption[] = customer.Contacts.map(
        (contact: any) => ({
          value: contact.ContactID,
          label: `${contact.ContactName}${contact.Title ? ` - ${contact.Title}` : ''}${contact.IsPrimary === 'Y' ? ' (Primary)' : ''}`,
        })
      );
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

  // Reset state when modal opens
  useEffect(() => {
    if (open) {
      setSelectedCustomer(null);
      setSelectedContact(null);
      setContactsList([]);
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
          <Select
            options={customersList}
            value={selectedCustomer?.id || ''}
            onChange={v => {
              const customer = customersList.find(c => c.value === v);
              if (customer) {
                setSelectedCustomer({
                  id: customer.value,
                  name: customer.label,
                });
              } else {
                setSelectedCustomer(null);
              }
            }}
            placeholder={
              isLoadingCustomers
                ? 'Loading customers...'
                : 'Search and select customer...'
            }
            showSearch={true}
            showClear={true}
            disabled={isLoadingCustomers}
          />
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
