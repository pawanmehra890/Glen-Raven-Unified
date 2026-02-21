export type AddToCartOrderItem = {
    partNumber: string;
    quantity: string;
  };
  
  export type AddToCartPayload = {
    orderItem: AddToCartOrderItem[];
    WCTrustedToken: string;
    WCToken: string;
  };
  
  // Response structure not finalized yet from backend,
  // we keep it flexible for now.
  export type AddToCartResponse = any;
  