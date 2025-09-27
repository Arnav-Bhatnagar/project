import React, { useState } from 'react';
import { Search, Plus, Package, ShoppingBag, AlertTriangle, TrendingUp, Users } from 'lucide-react';
import LanguageSwitcher from './components/LanguageSwitcher';
import StatsCard from './components/StatsCard';
import MedicineCard from './components/MedicineCard';
import MedicineModal from './components/MedicineModal';
import StockModal from './components/StockModal';
import SaleModal from './components/SaleModal';
import PatientPortal from './components/PatientPortal';
import { Medicine, Sale } from './types';
import { translations } from './utils/translations';

function App() {
  const [currentLanguage, setCurrentLanguage] = useState<'en' | 'hi' | 'pa'>('en');
  const [currentView, setCurrentView] = useState<'pharmacy' | 'patient'>('pharmacy');
  const [searchTerm, setSearchTerm] = useState('');
  const [medicines, setMedicines] = useState<Medicine[]>([
    {
      id: '1',
      name: 'Paracetamol 500mg',
      genericName: 'Acetaminophen',
      category: 'tablet',
      manufacturer: 'ABC Pharma',
      batchNumber: 'PCM001',
      expiryDate: '2025-12-31',
      purchasePrice: 2.50,
      sellingPrice: 5.00,
      stockQuantity: 500,
      minStockLevel: 50,
      description: 'Pain relief and fever reducer',
      dosage: '500mg',
      unit: 'Tablets'
    },
    {
      id: '2',
      name: 'Amoxicillin 250mg',
      genericName: 'Amoxicillin',
      category: 'capsule',
      manufacturer: 'XYZ Labs',
      batchNumber: 'AMX025',
      expiryDate: '2025-06-30',
      purchasePrice: 15.00,
      sellingPrice: 25.00,
      stockQuantity: 15,
      minStockLevel: 20,
      description: 'Antibiotic for bacterial infections',
      dosage: '250mg',
      unit: 'Capsules'
    },
    {
      id: '3',
      name: 'Cough Syrup',
      genericName: 'Dextromethorphan',
      category: 'syrup',
      manufacturer: 'MediCorp',
      batchNumber: 'CS100',
      expiryDate: '2024-03-15',
      purchasePrice: 45.00,
      sellingPrice: 75.00,
      stockQuantity: 25,
      minStockLevel: 10,
      description: 'Cough suppressant syrup',
      dosage: '15ml',
      unit: 'Bottles'
    }
  ]);
  
  const [sales, setSales] = useState<Sale[]>([
    {
      id: '1',
      medicineId: '1',
      medicineName: 'Paracetamol 500mg',
      quantity: 10,
      unitPrice: 5.00,
      totalPrice: 50.00,
      saleDate: new Date().toISOString(),
      customerName: 'John Doe'
    }
  ]);
  
  const [isMedicineModalOpen, setIsMedicineModalOpen] = useState(false);
  const [isStockModalOpen, setIsStockModalOpen] = useState(false);
  const [isSaleModalOpen, setIsSaleModalOpen] = useState(false);
  const [editingMedicine, setEditingMedicine] = useState<Medicine | undefined>();
  const [selectedMedicine, setSelectedMedicine] = useState<Medicine | undefined>();

  const t = (key: string) => translations[key]?.[currentLanguage] || key;

  // Filter medicines based on search term
  const filteredMedicines = medicines.filter(medicine =>
    medicine.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    medicine.genericName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    medicine.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Calculate statistics
  const totalMedicines = medicines.length;
  const lowStockItems = medicines.filter(m => m.stockQuantity <= m.minStockLevel).length;
  const expiredMedicines = medicines.filter(m => new Date(m.expiryDate) < new Date()).length;
  const todaySales = sales.filter(s => 
    new Date(s.saleDate).toDateString() === new Date().toDateString()
  ).reduce((sum, sale) => sum + sale.totalPrice, 0);

  const handleAddMedicine = (medicineData: Omit<Medicine, 'id'>) => {
    const newMedicine: Medicine = {
      ...medicineData,
      id: Date.now().toString()
    };
    setMedicines([...medicines, newMedicine]);
  };

  const handleEditMedicine = (medicineData: Omit<Medicine, 'id'>) => {
    if (!editingMedicine) return;
    
    setMedicines(medicines.map(m => 
      m.id === editingMedicine.id 
        ? { ...medicineData, id: editingMedicine.id }
        : m
    ));
    setEditingMedicine(undefined);
  };

  const handleDeleteMedicine = (id: string) => {
    if (window.confirm('Are you sure you want to delete this medicine?')) {
      setMedicines(medicines.filter(m => m.id !== id));
    }
  };

  const handleUpdateStock = (medicineId: string, newQuantity: number) => {
    setMedicines(medicines.map(m => 
      m.id === medicineId 
        ? { ...m, stockQuantity: newQuantity }
        : m
    ));
  };

  const handleRecordSale = (saleData: Omit<Sale, 'id'>) => {
    const newSale: Sale = {
      ...saleData,
      id: Date.now().toString()
    };
    
    setSales([...sales, newSale]);
    
    // Update medicine stock
    setMedicines(medicines.map(m => 
      m.id === saleData.medicineId 
        ? { ...m, stockQuantity: m.stockQuantity - saleData.quantity }
        : m
    ));
  };

  const openEditModal = (medicine: Medicine) => {
    setEditingMedicine(medicine);
    setIsMedicineModalOpen(true);
  };

  const openStockModal = (medicine: Medicine) => {
    setSelectedMedicine(medicine);
    setIsStockModalOpen(true);
  };

  const openSaleModal = (medicine: Medicine) => {
    setSelectedMedicine(medicine);
    setIsSaleModalOpen(true);
  };

  // If patient portal is active, render it
  if (currentView === 'patient') {
    return (
      <PatientPortal
        medicines={medicines}
        currentLanguage={currentLanguage}
        onLanguageChange={setCurrentLanguage}
        onSwitchToPharmacy={() => setCurrentView('pharmacy')}
      />
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <Package className="h-8 w-8 text-blue-600" />
                <h1 className="text-xl font-bold text-gray-900">
                  {t('title')}
                </h1>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <button
                onClick={() => setCurrentView('patient')}
                className="flex items-center space-x-2 bg-blue-100 hover:bg-blue-200 text-blue-700 px-4 py-2 rounded-lg transition-colors font-medium"
              >
                <Users className="h-4 w-4" />
                <span>{t('switchToPatient')}</span>
              </button>
              <LanguageSwitcher 
                currentLanguage={currentLanguage}
                onLanguageChange={setCurrentLanguage}
              />
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Statistics Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <StatsCard
            title={t('totalMedicines')}
            value={totalMedicines}
            icon={Package}
            color="blue"
          />
          <StatsCard
            title={t('lowStock')}
            value={lowStockItems}
            icon={AlertTriangle}
            color="yellow"
          />
          <StatsCard
            title={t('expiredMedicines')}
            value={expiredMedicines}
            icon={AlertTriangle}
            color="red"
          />
          <StatsCard
            title={t('todaySales')}
            value={`₹${todaySales.toFixed(2)}`}
            icon={TrendingUp}
            color="green"
          />
        </div>

        {/* Actions Bar */}
        <div className="flex flex-col sm:flex-row gap-4 mb-8">
          <div className="flex-1">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
              <input
                type="text"
                placeholder={t('search')}
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
          </div>
          <button
            onClick={() => {
              setEditingMedicine(undefined);
              setIsMedicineModalOpen(true);
            }}
            className="flex items-center space-x-2 bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg transition-colors font-medium"
          >
            <Plus className="h-4 w-4" />
            <span>{t('addMedicine')}</span>
          </button>
        </div>

        {/* Medicines Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredMedicines.map((medicine) => (
            <MedicineCard
              key={medicine.id}
              medicine={medicine}
              currentLanguage={currentLanguage}
              onEdit={openEditModal}
              onDelete={handleDeleteMedicine}
              onRecordSale={openSaleModal}
              onUpdateStock={openStockModal}
            />
          ))}
        </div>

        {filteredMedicines.length === 0 && (
          <div className="text-center py-12">
            <Package className="h-16 w-16 text-gray-400 mx-auto mb-4" />
            <p className="text-gray-500 text-lg">
              {searchTerm ? 'No medicines found matching your search.' : 'No medicines in inventory.'}
            </p>
          </div>
        )}
      </main>

      {/* Modals */}
      <MedicineModal
        isOpen={isMedicineModalOpen}
        onClose={() => {
          setIsMedicineModalOpen(false);
          setEditingMedicine(undefined);
        }}
        onSave={editingMedicine ? handleEditMedicine : handleAddMedicine}
        medicine={editingMedicine}
        currentLanguage={currentLanguage}
      />

      <StockModal
        isOpen={isStockModalOpen}
        onClose={() => {
          setIsStockModalOpen(false);
          setSelectedMedicine(undefined);
        }}
        onUpdate={handleUpdateStock}
        medicine={selectedMedicine}
        currentLanguage={currentLanguage}
      />

      <SaleModal
        isOpen={isSaleModalOpen}
        onClose={() => {
          setIsSaleModalOpen(false);
          setSelectedMedicine(undefined);
        }}
        onSave={handleRecordSale}
        medicine={selectedMedicine}
        currentLanguage={currentLanguage}
      />
    </div>
  );
}

export default App;