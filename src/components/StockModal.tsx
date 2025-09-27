import React, { useState } from 'react';
import { X, Plus, Minus } from 'lucide-react';
import { Medicine } from '../types';
import { translations } from '../utils/translations';

interface StockModalProps {
  isOpen: boolean;
  onClose: () => void;
  onUpdate: (medicineId: string, newQuantity: number) => void;
  medicine?: Medicine;
  currentLanguage: 'en' | 'hi' | 'pa';
}

const StockModal: React.FC<StockModalProps> = ({
  isOpen,
  onClose,
  onUpdate,
  medicine,
  currentLanguage
}) => {
  const t = (key: string) => translations[key]?.[currentLanguage] || key;
  const [adjustmentType, setAdjustmentType] = useState<'add' | 'subtract'>('add');
  const [adjustmentQuantity, setAdjustmentQuantity] = useState(0);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!medicine) return;

    const newQuantity = adjustmentType === 'add' 
      ? medicine.stockQuantity + adjustmentQuantity
      : Math.max(0, medicine.stockQuantity - adjustmentQuantity);

    onUpdate(medicine.id, newQuantity);
    setAdjustmentQuantity(0);
    onClose();
  };

  if (!isOpen || !medicine) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-xl shadow-2xl w-full max-w-md mx-4">
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <h2 className="text-xl font-semibold text-gray-900">
            {t('updateStock')}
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
            <p className="text-sm text-gray-600">
              {t('stockQuantity')}: {medicine.stockQuantity} {medicine.unit}
            </p>
          </div>

          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-700 mb-3">
              Adjustment Type
            </label>
            <div className="flex space-x-4">
              <button
                type="button"
                onClick={() => setAdjustmentType('add')}
                className={`flex-1 flex items-center justify-center space-x-2 py-3 px-4 rounded-lg border-2 transition-colors ${
                  adjustmentType === 'add'
                    ? 'border-green-500 bg-green-50 text-green-700'
                    : 'border-gray-200 bg-white text-gray-700 hover:bg-gray-50'
                }`}
              >
                <Plus className="h-4 w-4" />
                <span>Add Stock</span>
              </button>
              <button
                type="button"
                onClick={() => setAdjustmentType('subtract')}
                className={`flex-1 flex items-center justify-center space-x-2 py-3 px-4 rounded-lg border-2 transition-colors ${
                  adjustmentType === 'subtract'
                    ? 'border-red-500 bg-red-50 text-red-700'
                    : 'border-gray-200 bg-white text-gray-700 hover:bg-gray-50'
                }`}
              >
                <Minus className="h-4 w-4" />
                <span>Remove Stock</span>
              </button>
            </div>
          </div>

          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Quantity to {adjustmentType === 'add' ? 'Add' : 'Remove'}
            </label>
            <input
              type="number"
              required
              min="1"
              value={adjustmentQuantity}
              onChange={(e) => setAdjustmentQuantity(parseInt(e.target.value) || 0)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>

          {adjustmentQuantity > 0 && (
            <div className="mb-6 p-4 bg-gray-50 rounded-lg">
              <p className="text-sm text-gray-600">
                New stock quantity will be: 
                <span className="font-medium ml-1">
                  {adjustmentType === 'add' 
                    ? medicine.stockQuantity + adjustmentQuantity
                    : Math.max(0, medicine.stockQuantity - adjustmentQuantity)
                  } {medicine.unit}
                </span>
              </p>
            </div>
          )}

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
              className="flex-1 py-2 px-4 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium"
            >
              {t('updateStock')}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default StockModal;