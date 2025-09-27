import React from 'react';
import { Package, Phone, Clock, AlertCircle } from 'lucide-react';
import { Medicine } from '../types';
import { translations } from '../utils/translations';

interface PatientMedicineCardProps {
  medicine: Medicine;
  currentLanguage: 'en' | 'hi' | 'pa';
}

const PatientMedicineCard: React.FC<PatientMedicineCardProps> = ({
  medicine,
  currentLanguage
}) => {
  const t = (key: string) => translations[key]?.[currentLanguage] || key;
  
  const isExpired = new Date(medicine.expiryDate) < new Date();
  const isNearExpiry = new Date(medicine.expiryDate) < new Date(Date.now() + 30 * 24 * 60 * 60 * 1000);
  const isLowStock = medicine.stockQuantity <= medicine.minStockLevel;
  const isOutOfStock = medicine.stockQuantity === 0;

  const getAvailabilityStatus = () => {
    if (isOutOfStock) return { text: t('outOfStock'), color: 'text-red-600 bg-red-50' };
    if (isLowStock) return { text: `${medicine.stockQuantity} ${medicine.unit} ${t('available')}`, color: 'text-orange-600 bg-orange-50' };
    return { text: t('available'), color: 'text-green-600 bg-green-50' };
  };

  const status = getAvailabilityStatus();

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow">
      <div className="flex justify-between items-start mb-4">
        <div className="flex-1">
          <h3 className="text-lg font-semibold text-gray-900 mb-1">{medicine.name}</h3>
          <p className="text-sm text-gray-600 mb-2">{medicine.genericName}</p>
          <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${status.color}`}>
            {status.text}
          </span>
        </div>
        <div className="text-right">
          <p className="text-2xl font-bold text-blue-600">₹{medicine.sellingPrice}</p>
          <p className="text-xs text-gray-500">{t('price')}</p>
        </div>
      </div>

      <div className="space-y-3">
        <div className="flex justify-between text-sm">
          <span className="text-gray-500">{t('category')}:</span>
          <span className="font-medium">{t(medicine.category.toLowerCase()) || medicine.category}</span>
        </div>
        
        <div className="flex justify-between text-sm">
          <span className="text-gray-500">{t('manufacturer')}:</span>
          <span className="font-medium">{medicine.manufacturer}</span>
        </div>
        
        <div className="flex justify-between text-sm">
          <span className="text-gray-500">{t('dosage')}:</span>
          <span className="font-medium">{medicine.dosage}</span>
        </div>
        
        <div className="flex justify-between text-sm">
          <span className="text-gray-500">{t('availability')}:</span>
          <span className={`font-medium ${isOutOfStock ? 'text-red-600' : isLowStock ? 'text-orange-600' : 'text-green-600'}`}>
            {isOutOfStock ? t('outOfStock') : `${medicine.stockQuantity} ${medicine.unit}`}
          </span>
        </div>

        {medicine.description && (
          <div className="pt-2 border-t border-gray-100">
            <p className="text-sm text-gray-600">{medicine.description}</p>
          </div>
        )}
      </div>

      <div className="mt-6 flex space-x-2">
        <button
          disabled={isOutOfStock}
          className={`flex-1 flex items-center justify-center space-x-2 py-2 px-3 rounded-lg transition-colors text-sm font-medium ${
            isOutOfStock 
              ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
              : 'bg-blue-600 hover:bg-blue-700 text-white'
          }`}
        >
          <Package className="h-4 w-4" />
          <span>{t('reserveMedicine')}</span>
        </button>
        <button className="flex items-center justify-center space-x-2 bg-green-600 hover:bg-green-700 text-white py-2 px-3 rounded-lg transition-colors text-sm font-medium">
          <Phone className="h-4 w-4" />
          <span>{t('contactPharmacy')}</span>
        </button>
      </div>

      {(isExpired || isNearExpiry) && (
        <div className="mt-3 flex items-center space-x-2 text-xs text-orange-600 bg-orange-50 p-2 rounded-lg">
          <AlertCircle className="h-4 w-4" />
          <span>
            {isExpired ? t('expired') : t('nearExpiry')} - {new Date(medicine.expiryDate).toLocaleDateString()}
          </span>
        </div>
      )}
    </div>
  );
};

export default PatientMedicineCard;