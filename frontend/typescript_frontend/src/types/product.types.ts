export interface Product {
  _id: string;
  name: string;
  description: string;
  price: number;
    image?: string;


}

export interface ProductPayload {
  name: string;
  description: string;
  price: number;
   image?: File | null;
}
