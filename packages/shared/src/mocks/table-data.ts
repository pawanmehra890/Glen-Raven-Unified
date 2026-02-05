import type { FilterField } from '../types';

/**
 * Mock table data for testing
 * This file contains sample data for all table types
 */

// Orders mock data
export const mockOrdersData = [
  {
    'Order ID': 'ORD-001',
    'Customer ID': 'CUST-001',
    'Customer Name': 'Initech',
    'Preferred DC': 'DC-01',
    'Order Total': '$1,200.00',
    Status: 'Pending',
    'Order Date': 'Nov 12, 2025 09:15 AM',
  },
  {
    'Order ID': 'ORD-002',
    'Customer ID': 'CUST-002',
    'Customer Name': 'Acme corporation',
    'Preferred DC': 'DC-02',
    'Order Total': '$850.00',
    Status: 'In Transit',
    'Order Date': 'Jan 18, 2024 02:30 PM',
  },
  {
    'Order ID': 'ORD-003',
    'Customer ID': 'CUST-003',
    'Customer Name': 'ABC textiles',
    'Preferred DC': 'DC-01',
    'Order Total': '$2,300.00',
    Status: 'Delivered',
    'Order Date': 'Jan 20, 2024 10:00 AM',
  },
  {
    'Order ID': 'ORD-004',
    'Customer ID': 'CUST-001',
    'Customer Name': 'Initech',
    'Preferred DC': 'DC-03',
    'Order Total': '$950.00',
    Status: 'Pending',
    'Order Date': 'Nov 15, 2025 11:30 AM',
  },
  {
    'Order ID': 'ORD-005',
    'Customer ID': 'CUST-004',
    'Customer Name': 'Textiles Inc',
    'Preferred DC': 'DC-01',
    'Order Total': '$1,500.00',
    Status: 'Shipped',
    'Order Date': 'Jan 22, 2024 03:45 PM',
  },
  {
    'Order ID': 'ORD-001',
    'Customer ID': 'CUST-001',
    'Customer Name': 'Initech',
    'Preferred DC': 'DC-01',
    'Order Total': '$1,200.00',
    Status: 'Pending',
    'Order Date': 'Nov 12, 2025 09:15 AM',
  },
  {
    'Order ID': 'ORD-002',
    'Customer ID': 'CUST-002',
    'Customer Name': 'Acme corporation',
    'Preferred DC': 'DC-02',
    'Order Total': '$850.00',
    Status: 'In Transit',
    'Order Date': 'Jan 18, 2024 02:30 PM',
  },
  {
    'Order ID': 'ORD-003',
    'Customer ID': 'CUST-003',
    'Customer Name': 'ABC textiles',
    'Preferred DC': 'DC-01',
    'Order Total': '$2,300.00',
    Status: 'Delivered',
    'Order Date': 'Jan 20, 2024 10:00 AM',
  },
  {
    'Order ID': 'ORD-004',
    'Customer ID': 'CUST-001',
    'Customer Name': 'Initech',
    'Preferred DC': 'DC-03',
    'Order Total': '$950.00',
    Status: 'Pending',
    'Order Date': 'Nov 15, 2025 11:30 AM',
  },
  {
    'Order ID': 'ORD-005',
    'Customer ID': 'CUST-004',
    'Customer Name': 'Textiles Inc',
    'Preferred DC': 'DC-01',
    'Order Total': '$1,500.00',
    Status: 'Shipped',
    'Order Date': 'Jan 22, 2024 03:45 PM',
  },
  {
    'Order ID': 'ORD-001',
    'Customer ID': 'CUST-001',
    'Customer Name': 'Initech',
    'Preferred DC': 'DC-01',
    'Order Total': '$1,200.00',
    Status: 'Pending',
    'Order Date': 'Nov 12, 2025 09:15 AM',
  },
  {
    'Order ID': 'ORD-002',
    'Customer ID': 'CUST-002',
    'Customer Name': 'Acme corporation',
    'Preferred DC': 'DC-02',
    'Order Total': '$850.00',
    Status: 'In Transit',
    'Order Date': 'Jan 18, 2024 02:30 PM',
  },
  {
    'Order ID': 'ORD-003',
    'Customer ID': 'CUST-003',
    'Customer Name': 'ABC textiles',
    'Preferred DC': 'DC-01',
    'Order Total': '$2,300.00',
    Status: 'Delivered',
    'Order Date': 'Jan 20, 2024 10:00 AM',
  },
  {
    'Order ID': 'ORD-004',
    'Customer ID': 'CUST-001',
    'Customer Name': 'Initech',
    'Preferred DC': 'DC-03',
    'Order Total': '$950.00',
    Status: 'Pending',
    'Order Date': 'Nov 15, 2025 11:30 AM',
  },
  {
    'Order ID': 'ORD-005',
    'Customer ID': 'CUST-004',
    'Customer Name': 'Textiles Inc',
    'Preferred DC': 'DC-01',
    'Order Total': '$1,500.00',
    Status: 'Shipped',
    'Order Date': 'Jan 22, 2024 03:45 PM',
  },
];

// Customers mock data
export const mockCustomersData = [
  {
    'Customer ID': '#123782',
    Organization: 'Acme Corp',
    Phone: '(123) 456-7890',
    'Email ID': 'acme123@example.com',
    Address: '123 Main St, Springfield, IL',
  },
  {
    'Customer ID': '#987654',
    Organization: 'Globex Inc',
    Phone: '(987) 654-3210',
    'Email ID': 'globex987@example.com',
    Address: '456 Elm St, Metropolis, NY',
  },
  {
    'Customer ID': '#456321',
    Organization: 'Initech',
    Phone: '(456) 321-6540',
    'Email ID': 'initech456@example.com',
    Address: '789 Oak St, Gotham, NJ',
  },
  {
    'Customer ID': '#789123',
    Organization: 'ABC textiles',
    Phone: '(789) 123-4567',
    'Email ID': 'abc@example.com',
    Address: '321 Pine St, Seattle, WA',
  },
  {
    'Customer ID': '#111222',
    Organization: 'KS Corporation',
    Phone: '(111) 222-3333',
    'Email ID': 'ks@example.com',
    Address: '555 Broadway, New York, NY',
  },
];

// Order Lines mock data
export const mockOrderLinesData = [
  {
    'Product ID': '295782',
    Product: 'Awning Molding #555 Aluminium 90 degree 7\'-6"',
    'Order ID': '295782',
    'Order Date': 'Nov 12, 2025 09:15 AM',
    Quantity: '10.00 Each',
    'Line Total': '$14.97',
    'Fulfillment Method': 'Shipping',
    'Ship Node': 'Dallas DC',
    Status: 'Included In Shipment',
  },
  {
    'Product ID': '295783',
    Product: 'Awning Molding #555 Aluminium 90 degree 7\'-6"',
    'Order ID': '295783',
    'Order Date': 'Nov 12, 2025 09:15 AM',
    Quantity: '10.00 Each',
    'Line Total': '$14.97',
    'Fulfillment Method': 'Shipping',
    'Ship Node': 'Dallas DC',
    Status: 'Included In Shipment',
  },
  {
    'Product ID': '95784',
    Product: 'Awning Molding #555 Aluminium 90 degree 7\'-6"',
    'Order ID': '95784',
    'Order Date': 'Nov 12, 2025 09:15 AM',
    Quantity: '10.00 Each',
    'Line Total': '$14.97',
    'Fulfillment Method': 'Shipping',
    'Ship Node': 'Dallas DC',
    Status: 'Included In Shipment',
  },
  {
    'Product ID': '295784',
    Product: 'Canvas Fabric Premium Grade',
    'Order ID': 'ORD-001',
    'Order Date': 'Nov 12, 2025 09:15 AM',
    Quantity: '5.00 Yard',
    'Line Total': '$45.50',
    'Fulfillment Method': 'Pickup',
    'Ship Node': 'Chicago DC',
    Status: 'Pending',
  },
  {
    'Product ID': '295785',
    Product: 'Upholstery Material Standard',
    'Order ID': 'ORD-002',
    'Order Date': 'Jan 18, 2024 02:30 PM',
    Quantity: '8.50 Yard',
    'Line Total': '$68.00',
    'Fulfillment Method': 'Shipping',
    'Ship Node': 'Dallas DC',
    Status: 'Shipped',
  },
];

/**
 * Mock filter fields configuration for each table type
 */
export const mockFilterFields: Record<string, FilterField[]> = {
  orders: [
    {
      key: 'orderId',
      label: 'Order ID',
      type: 'select-component',
      placeholder: 'Select',
      options: [
        { value: 'ORD-001', label: 'ORD-001' },
        { value: 'ORD-002', label: 'ORD-002' },
        { value: 'ORD-003', label: 'ORD-003' },
        { value: 'ORD-004', label: 'ORD-004' },
        { value: 'ORD-005', label: 'ORD-005' },
      ],
    },
    {
      key: 'customerId',
      label: 'Customer ID',
      type: 'select-component',
      placeholder: 'Select',
      options: [
        { value: 'CUST-001', label: 'CUST-001' },
        { value: 'CUST-002', label: 'CUST-002' },
        { value: 'CUST-003', label: 'CUST-003' },
        { value: 'CUST-004', label: 'CUST-004' },
      ],
    },
    {
      key: 'customerName',
      label: 'Customer Name',
      type: 'multiselect',
      placeholder: 'Select',
      options: [
        { value: 'initech', label: 'Initech' },
        { value: 'acme', label: 'Acme corporation' },
        { value: 'abc', label: 'ABC textiles' },
        { value: 'textiles', label: 'Textiles Inc' },
        { value: 'ks', label: 'KS Corporation' },
      ],
    },
    {
      key: 'postalCode',
      label: 'Postal Code',
      type: 'input',
      placeholder: '40041',
    },
    {
      key: 'status',
      label: 'Status',
      type: 'select-component',
      placeholder: 'Select status',
      options: [
        { value: 'pending', label: 'Pending' },
        { value: 'shipped', label: 'Shipped' },
        { value: 'in-transit', label: 'In Transit' },
        { value: 'delivered', label: 'Delivered' },
      ],
    },
    {
      key: 'orderDate',
      label: 'Order Date',
      type: 'date',
    },
  ],
  customers: [
    {
      key: 'customerId',
      label: 'Customer ID',
      type: 'select-component',
      placeholder: 'Select',
      options: [
        { value: '#123782', label: '#123782' },
        { value: '#987654', label: '#987654' },
        { value: '#456321', label: '#456321' },
        { value: '#789123', label: '#789123' },
        { value: '#111222', label: '#111222' },
      ],
    },
    {
      key: 'organization',
      label: 'Organization',
      type: 'multiselect',
      placeholder: 'Select',
      options: [
        { value: 'acme', label: 'Acme Corp' },
        { value: 'globex', label: 'Globex Inc' },
        { value: 'initech', label: 'Initech' },
        { value: 'abc', label: 'ABC textiles' },
        { value: 'ks', label: 'KS Corporation' },
      ],
    },
    {
      key: 'phone',
      label: 'Phone',
      type: 'input',
      placeholder: '(123) 456-7890',
    },
    {
      key: 'email',
      label: 'Email',
      type: 'input',
      placeholder: 'email@example.com',
    },
    {
      key: 'address',
      label: 'Address',
      type: 'input',
      placeholder: '123 Main St',
    },
  ],
  'order-lines': [
    {
      key: 'productId',
      label: 'Product ID',
      type: 'select-component',
      placeholder: 'Select',
      options: [
        { value: '295782', label: '295782' },
        { value: '295783', label: '295783' },
        { value: '95784', label: '95784' },
        { value: '295784', label: '295784' },
        { value: '295785', label: '295785' },
      ],
    },
    {
      key: 'orderId',
      label: 'Order ID',
      type: 'select-component',
      placeholder: 'Select',
      options: [
        { value: 'ORD-001', label: 'ORD-001' },
        { value: 'ORD-002', label: 'ORD-002' },
        { value: '295782', label: '295782' },
        { value: '295783', label: '295783' },
        { value: '95784', label: '95784' },
      ],
    },
    {
      key: 'product',
      label: 'Product',
      type: 'multiselect',
      placeholder: 'Select',
      options: [
        { value: 'awning', label: 'Awning Molding #555' },
        { value: 'canvas', label: 'Canvas Fabric Premium Grade' },
        { value: 'upholstery', label: 'Upholstery Material Standard' },
      ],
    },
    {
      key: 'fulfillmentMethod',
      label: 'Fulfillment Method',
      type: 'select-component',
      placeholder: 'Select',
      options: [
        { value: 'shipping', label: 'Shipping' },
        { value: 'pickup', label: 'Pickup' },
      ],
    },
    {
      key: 'shipNode',
      label: 'Ship Node',
      type: 'select-component',
      placeholder: 'Select',
      options: [
        { value: 'dallas', label: 'Dallas DC' },
        { value: 'chicago', label: 'Chicago DC' },
      ],
    },
    {
      key: 'status',
      label: 'Status',
      type: 'select-component',
      placeholder: 'Select status',
      options: [
        { value: 'included', label: 'Included In Shipment' },
        { value: 'pending', label: 'Pending' },
        { value: 'shipped', label: 'Shipped' },
      ],
    },
    {
      key: 'orderDate',
      label: 'Order Date',
      type: 'date',
    },
  ],
};

/**
 * Get mock data for a table type
 */
export function getMockTableData(tableType: string): any[] {
  switch (tableType) {
    case 'orders':
      return mockOrdersData;
    case 'customers':
      return mockCustomersData;
    case 'order-lines':
      return mockOrderLinesData;
    default:
      return [];
  }
}

/**
 * Get mock filter fields for a table type
 */
export function getMockFilterFields(tableType: string): FilterField[] {
  return mockFilterFields[tableType] || [];
}
