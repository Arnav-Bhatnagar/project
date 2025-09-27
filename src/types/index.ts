export interface Medicine {
  id: string;
  name: string;
  genericName: string;
  category: string;
  manufacturer: string;
  batchNumber: string;
  expiryDate: string;
  purchasePrice: number;
  sellingPrice: number;
  stockQuantity: number;
  minStockLevel: number;
  description: string;
  dosage: string;
  unit: string;
}

export interface Sale {
  id: string;
  medicineId: string;
  medicineName: string;
  quantity: number;
  unitPrice: number;
  totalPrice: number;
  saleDate: string;
  customerName?: string;
  prescriptionNumber?: string;
}

export interface Language {
  code: 'en' | 'hi' | 'pa';
  name: string;
  nativeName: string;
}

export interface Translations {
  [key: string]: {
    en: string;
    hi: string;
    pa: string;
  };
}