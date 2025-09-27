import React, { useState } from 'react';
import { X } from 'lucide-react';
import { Medicine, Sale } from '../types';
import { translations } from '../utils/translations';

interface SaleModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (sale: Omit<Sale, 'id'>) => void;
  medicine?: Medicine;
  currentLanguage: 'en' | 'hi' | 'pa';
}

const SaleModal: React.FC<SaleModalProps> = ({
  isOpen,
  onClose,
  onSave,
  medicine,
  currentLanguage
}) => {
  const t = (key: string) => translations[key]?.[currentLanguage] || key;
  
  const [saleData, setSaleData] = useState({
    quantity: 1,
    customerName: '',
    prescriptionNumber: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!medicine) return;

    const sale: Omit<Sale, 'id'> = {
      medicineId: medicine.id,
      medicineName: medicine.name,
      quantity: saleData.quantity,
      unitPrice: medicine.sellingPrice,
      totalPrice: saleData.quantity * medicine.sellingPrice,
      saleDate: new Date().toISOString(),
      customerName: saleData.customerName || undefined,
      prescriptionNumber: saleData.prescriptionNumber || undefined
    };

    onSave(sale);
    setSaleData({ quantity: 1, customerName: '', prescriptionNumber: '' });
    onClose();
  };

  if (!isOpen || !medicine) return null;

  const totalPrice = saleData.quantity * medicine.sellingPrice;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-xl shadow-2xl w-full max-w-md mx-4">
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <h2 className="text-xl font-semibold text-gray-900">
            {t('recordSale')}
          </h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <X className="h-5 w-5 text-gray-500" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6">
          <div className="mb-6">
            <h3 className="font-medium text-gray-900 mb-2">{medicine.name}</h3>
            <div className="text-sm text-gray-600 space-y-1">
              <p>Available: {medicine.stockQuantity} {medicine.unit}</p>
              <p>Price per unit: ₹{medicine.sellingPrice}</p>
            </div>
          </div>

          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Quantity *
            </label>
            <input
              type="number"
              required
              min="1"
              max={medicine.stockQuantity}
              value={saleData.quantity}
              onChange={(e) => setSaleData({ ...saleData, quantity: parseInt(e.target.value) || 1 })}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>

          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Customer Name
            </label>
            <input
              type="text"
              value={saleData.customerName}
              onChange={(e) => setSaleData({ ...saleData, customerName: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>

          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Prescription Number
            </label>
            <input
              type="text"
              value={saleData.prescriptionNumber}
              onChange={(e) => setSaleData({ ...saleData, prescriptionNumber: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>

          <div className="mb-6 p-4 bg-blue-50 rounded-lg">
            <div className="flex justify-between items-center">
              <span className="text-sm font-medium text-blue-900">Total Amount:</span>
              <span className="text-xl font-bold text-blue-900">₹{totalPrice.toFixed(2)}</span>
            </div>
          </div>

          <div className="flex space-x-4">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 py-2 px-4 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors font-medium"
            >
              {t('cancel')}
            </button>
            <button
              type="submit"
              disabled={saleData.quantity > medicine.stockQuantity}
              className="flex-1 py-2 px-4 bg-green-600 text-white rounded-lg hover:bg-green-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors font-medium"
            >
              Complete Sale
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default SaleModal;