import React, { useState, useEffect } from 'react';
import { Search, Package, Clock, ArrowLeft, RefreshCw } from 'lucide-react';
import { Medicine } from '../types';
import { translations } from '../utils/translations';
import PatientMedicineCard from './PatientMedicineCard';
import LanguageSwitcher from './LanguageSwitcher';

interface PatientPortalProps {
  medicines: Medicine[];
  currentLanguage: 'en' | 'hi' | 'pa';
  onLanguageChange: (language: 'en' | 'hi' | 'pa') => void;
  onSwitchToPharmacy: () => void;
}

const PatientPortal: React.FC<PatientPortalProps> = ({
  medicines,
  currentLanguage,
  onLanguageChange,
  onSwitchToPharmacy
}) => {
  const t = (key: string) => translations[key]?.[currentLanguage] || key;
  const [searchTerm, setSearchTerm] = useState('');
  const [lastUpdated, setLastUpdated] = useState(new Date());

  // Update timestamp when medicines change
  useEffect(() => {
    setLastUpdated(new Date());
  }, [medicines]);

  // Filter medicines based on search term
  const filteredMedicines = medicines.filter(medicine =>
    medicine.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    medicine.genericName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    medicine.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
    medicine.manufacturer.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Calculate statistics for patients
  const availableMedicines = medicines.filter(m => m.stockQuantity > 0).length;
  const outOfStockMedicines = medicines.filter(m => m.stockQuantity === 0).length;
  const lowStockMedicines = medicines.filter(m => m.stockQuantity > 0 && m.stockQuantity <= m.minStockLevel).length;

  const handleRefresh = () => {
    setLastUpdated(new Date());
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-4">
              <button
                onClick={onSwitchToPharmacy}
                className="flex items-center space-x-2 text-gray-600 hover:text-blue-600 transition-colors"
              >
                <ArrowLeft className="h-5 w-5" />
                <span className="text-sm font-medium">{t('switchToPharmacy')}</span>
              </button>
              <div className="h-6 w-px bg-gray-300"></div>
              <div className="flex items-center space-x-2">
                <Package className="h-8 w-8 text-blue-600" />
                <h1 className="text-xl font-bold text-gray-900">
                  {t('patientPortal')}
                </h1>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <button
                onClick={handleRefresh}
                className="flex items-center space-x-2 text-gray-600 hover:text-blue-600 transition-colors"
              >
                <RefreshCw className="h-4 w-4" />
                <span className="text-sm">{t('lastUpdated')}: {t('justNow')}</span>
              </button>
              <LanguageSwitcher 
                currentLanguage={currentLanguage}
                onLanguageChange={onLanguageChange}
              />
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Welcome Section */}
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-2">
            {t('welcomePatient')}
          </h2>
          <p className="text-lg text-gray-600 mb-6">
            {t('patientPortalDescription')}
          </p>
        </div>

        {/* Statistics Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 mb-1">{t('totalMedicines')}</p>
                <p className="text-3xl font-bold text-blue-600">{medicines.length}</p>
              </div>
              <div className="bg-blue-100 p-3 rounded-lg">
                <Package className="h-6 w-6 text-blue-600" />
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 mb-1">{t('available')}</p>
                <p className="text-3xl font-bold text-green-600">{availableMedicines}</p>
              </div>
              <div className="bg-green-100 p-3 rounded-lg">
                <Package className="h-6 w-6 text-green-600" />
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 mb-1">{t('outOfStock')}</p>
                <p className="text-3xl font-bold text-red-600">{outOfStockMedicines}</p>
              </div>
              <div className="bg-red-100 p-3 rounded-lg">
                <Package className="h-6 w-6 text-red-600" />
              </div>
            </div>
          </div>
        </div>

        {/* Search Bar */}
        <div className="mb-8">
          <div className="relative max-w-2xl mx-auto">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
            <input
              type="text"
              placeholder={t('searchMedicines')}
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-4 py-4 text-lg border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent shadow-sm"
            />
          </div>
        </div>

        {/* Medicines Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredMedicines.map((medicine) => (
            <PatientMedicineCard
              key={medicine.id}
              medicine={medicine}
              currentLanguage={currentLanguage}
            />
          ))}
        </div>

        {filteredMedicines.length === 0 && (
          <div className="text-center py-12">
            <Package className="h-16 w-16 text-gray-400 mx-auto mb-4" />
            <p className="text-gray-500 text-lg">
              {searchTerm ? t('noMedicinesFound') : 'No medicines available.'}
            </p>
          </div>
        )}

        {/* Real-time Update Indicator */}
        <div className="fixed bottom-6 right-6">
          <div className="bg-white rounded-full shadow-lg border border-gray-200 p-3">
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
              <span className="text-xs text-gray-600 font-medium">Live Updates</span>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default PatientPortal;