import React from 'react';
import { Edit, Trash2, ShoppingCart, Package, AlertTriangle, Calendar } from 'lucide-react';
import { Medicine } from '../types';
import { translations } from '../utils/translations';

interface MedicineCardProps {
  medicine: Medicine;
  currentLanguage: 'en' | 'hi' | 'pa';
  onEdit: (medicine: Medicine) => void;
  onDelete: (id: string) => void;
  onRecordSale: (medicine: Medicine) => void;
  onUpdateStock: (medicine: Medicine) => void;
}

const MedicineCard: React.FC<MedicineCardProps> = ({
  medicine,
  currentLanguage,
  onEdit,
  onDelete,
  onRecordSale,
  onUpdateStock
}) => {
  const t = (key: string) => translations[key]?.[currentLanguage] || key;
  
  const isExpired = new Date(medicine.expiryDate) < new Date();
  const isNearExpiry = new Date(medicine.expiryDate) < new Date(Date.now() + 30 * 24 * 60 * 60 * 1000);
  const isLowStock = medicine.stockQuantity <= medicine.minStockLevel;

  const getStatusColor = () => {
    if (isExpired) return 'text-red-600 bg-red-50';
    if (isNearExpiry) return 'text-orange-600 bg-orange-50';
    if (isLowStock) return 'text-yellow-600 bg-yellow-50';
    return 'text-green-600 bg-green-50';
  };

  const getStatusText = () => {
    if (isExpired) return t('expired');
    if (isNearExpiry) return t('nearExpiry');
    if (isLowStock) return t('lowStockWarning');
    return t('inStock');
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow">
      <div className="flex justify-between items-start mb-4">
        <div className="flex-1">
          <h3 className="text-lg font-semibold text-gray-900 mb-1">{medicine.name}</h3>
          <p className="text-sm text-gray-600 mb-2">{medicine.genericName}</p>
          <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor()}`}>
            {getStatusText()}
          </span>
        </div>
        <div className="flex space-x-1">
          <button
            onClick={() => onEdit(medicine)}
            className="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
          >
            <Edit className="h-4 w-4" />
          </button>
          <button
            onClick={() => onDelete(medicine.id)}
            className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
          >
            <Trash2 className="h-4 w-4" />
          </button>
        </div>
      </div>

      <div className="space-y-3">
        <div className="flex justify-between text-sm">
          <span className="text-gray-500">{t('category')}:</span>
          <span className="font-medium">{t(medicine.category.toLowerCase()) || medicine.category}</span>
        </div>
        
        <div className="flex justify-between text-sm">
          <span className="text-gray-500">{t('stockQuantity')}:</span>
          <span className={`font-medium ${isLowStock ? 'text-red-600' : ''}`}>
            {medicine.stockQuantity} {medicine.unit}
          </span>
        </div>
        
        <div className="flex justify-between text-sm">
          <span className="text-gray-500">{t('sellingPrice')}:</span>
          <span className="font-medium">₹{medicine.sellingPrice}</span>
        </div>
        
        <div className="flex justify-between text-sm">
          <span className="text-gray-500">{t('expiryDate')}:</span>
          <span className={`font-medium ${isExpired ? 'text-red-600' : isNearExpiry ? 'text-orange-600' : ''}`}>
            {new Date(medicine.expiryDate).toLocaleDateString()}
          </span>
        </div>
      </div>

      <div className="mt-6 flex space-x-2">
        <button
          onClick={() => onUpdateStock(medicine)}
          className="flex-1 flex items-center justify-center space-x-2 bg-gray-100 hover:bg-gray-200 text-gray-700 py-2 px-3 rounded-lg transition-colors text-sm font-medium"
        >
          <Package className="h-4 w-4" />
          <span>{t('updateStock')}</span>
        </button>
        <button
          onClick={() => onRecordSale(medicine)}
          className="flex-1 flex items-center justify-center space-x-2 bg-blue-600 hover:bg-blue-700 text-white py-2 px-3 rounded-lg transition-colors text-sm font-medium"
        >
          <ShoppingCart className="h-4 w-4" />
          <span>{t('recordSale')}</span>
        </button>
      </div>
    </div>
  );
};

export default MedicineCard;