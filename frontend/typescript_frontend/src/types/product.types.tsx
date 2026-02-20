export interface Product {
  _id: string;
  name: string;
  description: string;
  price: number;
}

export interface ProductPayload {
  name: string;
  description: string;
  price: number;
}
