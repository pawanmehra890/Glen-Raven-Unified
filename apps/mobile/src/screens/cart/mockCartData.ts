/**
 * Mock cart data for Cart screen. Replace with cart store or API later.
 */

export interface CartItemType {
  id: string;
  productId: string;
  title: string;
  subtitle?: string;
  image: { uri: string } | number;
  pricePerUnit: string;
  quantity: number;
  uom?: string;
}

function lineTotal(priceStr: string, qty: number): string {
  const num = parseFloat(priceStr.replace(/[^0-9.]/g, '')) || 0;
  return `$${(num * qty).toFixed(2)}`;
}

export function getLineTotal(item: CartItemType): string {
  return lineTotal(item.pricePerUnit, item.quantity);
}

export const MOCK_CART_ITEMS: CartItemType[] = [
  {
    id: 'cart-1',
    productId: '#503125',
    title: 'Sunbrella Awning / Marine 46" Equate Cashmere 4709-0000',
    subtitle: '#503125',
    image: {
      uri: 'https://cdn.pixabay.com/photo/2016/10/17/13/51/navy-blue-1747663_1280.jpg',
    },
    pricePerUnit: '17.24',
    quantity: 2,
    uom: 'yard',
  },
  {
    id: 'cart-2',
    productId: '#503126',
    title: 'Sunbrella Awning / Marine 46" Equate Cashmere 4709-0000',
    subtitle: '#503126',
    image: {
      uri: 'https://cdn.pixabay.com/photo/2016/10/17/13/53/velvet-1747666_1280.jpg',
    },
    pricePerUnit: '19.03',
    quantity: 1,
    uom: 'yard',
  },
];
