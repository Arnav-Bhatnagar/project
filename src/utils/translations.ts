import { Translations } from '../types';

export const translations: Translations = {
  // Header & Navigation
  title: {
    en: 'Pharmacy Inventory Management',
    hi: 'फार्मेसी इन्वेंटरी प्रबंधन',
    pa: 'ਫਾਰਮੇਸੀ ਇਨਵੈਂਟਰੀ ਪ੍ਰਬੰਧਨ'
  },
  dashboard: {
    en: 'Dashboard',
    hi: 'डैशबोर्ड',
    pa: 'ਡੈਸ਼ਬੋਰਡ'
  },
  inventory: {
    en: 'Inventory',
    hi: 'इन्वेंटरी',
    pa: 'ਇਨਵੈਂਟਰੀ'
  },
  sales: {
    en: 'Sales',
    hi: 'बिक्री',
    pa: 'ਵੇਚਣ'
  },
  
  // Stats Cards
  totalMedicines: {
    en: 'Total Medicines',
    hi: 'कुल दवाएं',
    pa: 'ਕੁੱਲ ਦਵਾਈਆਂ'
  },
  lowStock: {
    en: 'Low Stock Items',
    hi: 'कम स्टॉक आइटम',
    pa: 'ਘੱਟ ਸਟਾਕ ਆਈਟਮ'
  },
  expiredMedicines: {
    en: 'Expired Medicines',
    hi: 'समाप्त हो चुकी दवाएं',
    pa: 'ਮਿਆਦ ਪੁੱਗੀ ਦਵਾਈਆਂ'
  },
  todaySales: {
    en: 'Today\'s Sales',
    hi: 'आज की बिक्री',
    pa: 'ਅੱਜ ਦੀ ਵਿਕਰੀ'
  },
  
  // Actions
  addMedicine: {
    en: 'Add Medicine',
    hi: 'दवा जोड़ें',
    pa: 'ਦਵਾਈ ਜੋੜੋ'
  },
  editMedicine: {
    en: 'Edit Medicine',
    hi: 'दवा संपादित करें',
    pa: 'ਦਵਾਈ ਸੰਪਾਦਿਤ ਕਰੋ'
  },
  updateStock: {
    en: 'Update Stock',
    hi: 'स्टॉक अपडेट करें',
    pa: 'ਸਟਾਕ ਅੱਪਡੇਟ ਕਰੋ'
  },
  recordSale: {
    en: 'Record Sale',
    hi: 'बिक्री रिकॉर्ड करें',
    pa: 'ਵਿਕਰੀ ਰਿਕਾਰਡ ਕਰੋ'
  },
  search: {
    en: 'Search medicines...',
    hi: 'दवाएं खोजें...',
    pa: 'ਦਵਾਈਆਂ ਖੋਜੋ...'
  },
  save: {
    en: 'Save',
    hi: 'सहेजें',
    pa: 'ਸੇਵ ਕਰੋ'
  },
  cancel: {
    en: 'Cancel',
    hi: 'रद्द करें',
    pa: 'ਰੱਦ ਕਰੋ'
  },
  delete: {
    en: 'Delete',
    hi: 'हटाएं',
    pa: 'ਮਿਟਾਓ'
  },
  
  // Form Fields
  medicineName: {
    en: 'Medicine Name',
    hi: 'दवा का नाम',
    pa: 'ਦਵਾਈ ਦਾ ਨਾਮ'
  },
  genericName: {
    en: 'Generic Name',
    hi: 'सामान्य नाम',
    pa: 'ਆਮ ਨਾਮ'
  },
  category: {
    en: 'Category',
    hi: 'श्रेणी',
    pa: 'ਸ਼੍ਰੇਣੀ'
  },
  manufacturer: {
    en: 'Manufacturer',
    hi: 'निर्माता',
    pa: 'ਬਣਾਉਣ ਵਾਲਾ'
  },
  batchNumber: {
    en: 'Batch Number',
    hi: 'बैच नंबर',
    pa: 'ਬੈਚ ਨੰਬਰ'
  },
  expiryDate: {
    en: 'Expiry Date',
    hi: 'समाप्ति तिथि',
    pa: 'ਮਿਆਦ ਖਤਮ ਹੋਣ ਦੀ ਤਾਰੀਖ'
  },
  purchasePrice: {
    en: 'Purchase Price',
    hi: 'खरीद मूल्य',
    pa: 'ਖਰੀਦ ਮੁੱਲ'
  },
  sellingPrice: {
    en: 'Selling Price',
    hi: 'विक्रय मूल्य',
    pa: 'ਵੇਚਣ ਵਾਲਾ ਮੁੱਲ'
  },
  stockQuantity: {
    en: 'Stock Quantity',
    hi: 'स्टॉक मात्रा',
    pa: 'ਸਟਾਕ ਦੀ ਮਾਤਰਾ'
  },
  minStockLevel: {
    en: 'Minimum Stock Level',
    hi: 'न्यूनतम स्टॉक स्तर',
    pa: 'ਘੱਟੋ ਘੱਟ ਸਟਾਕ ਪੱਧਰ'
  },
  dosage: {
    en: 'Dosage',
    hi: 'खुराक',
    pa: 'ਖੁਰਾਕ'
  },
  unit: {
    en: 'Unit',
    hi: 'इकाई',
    pa: 'ਇਕਾਈ'
  },
  description: {
    en: 'Description',
    hi: 'विवरण',
    pa: 'ਵੇਰਵਾ'
  },
  
  // Status Labels
  inStock: {
    en: 'In Stock',
    hi: 'स्टॉक में',
    pa: 'ਸਟਾਕ ਵਿੱਚ'
  },
  lowStockWarning: {
    en: 'Low Stock',
    hi: 'कम स्टॉक',
    pa: 'ਘੱਟ ਸਟਾਕ'
  },
  expired: {
    en: 'Expired',
    hi: 'समाप्त',
    pa: 'ਮਿਆਦ ਪੁੱਗੀ'
  },
  nearExpiry: {
    en: 'Near Expiry',
    hi: 'समाप्ति के पास',
    pa: 'ਮਿਆਦ ਨੇੜੇ'
  },
  
  // Categories
  tablet: {
    en: 'Tablet',
    hi: 'गोली',
    pa: 'ਗੋਲੀ'
  },
  capsule: {
    en: 'Capsule',
    hi: 'कैप्सूल',
    pa: 'ਕੈਪਸੂਲ'
  },
  syrup: {
    en: 'Syrup',
    hi: 'सिरप',
    pa: 'ਸ਼ਰਬਤ'
  },
  injection: {
    en: 'Injection',
    hi: 'इंजेक्शन',
    pa: 'ਟੀਕਾ'
  },
  cream: {
    en: 'Cream',
    hi: 'क्रीम',
    pa: 'ਕਰੀਮ'
  },
  drops: {
    en: 'Drops',
    hi: 'बूंदें',
    pa: 'ਬੂੰਦਾਂ'
  },
  
  // Patient Portal
  patientPortal: {
    en: 'Patient Portal',
    hi: 'रोगी पोर्टल',
    pa: 'ਮਰੀਜ਼ ਪੋਰਟਲ'
  },
  pharmacyPortal: {
    en: 'Pharmacy Portal',
    hi: 'फार्मेसी पोर्टल',
    pa: 'ਫਾਰਮੇਸੀ ਪੋਰਟਲ'
  },
  switchToPatient: {
    en: 'Switch to Patient Portal',
    hi: 'रोगी पोर्टल पर जाएं',
    pa: 'ਮਰੀਜ਼ ਪੋਰਟਲ ਵਿੱਚ ਜਾਓ'
  },
  switchToPharmacy: {
    en: 'Switch to Pharmacy Portal',
    hi: 'फार्मेसी पोर्टल पर जाएं',
    pa: 'ਫਾਰਮੇਸੀ ਪੋਰਟਲ ਵਿੱਚ ਜਾਓ'
  },
  medicineAvailability: {
    en: 'Medicine Availability',
    hi: 'दवा की उपलब्धता',
    pa: 'ਦਵਾਈ ਦੀ ਉਪਲਬਧਤਾ'
  },
  checkAvailability: {
    en: 'Check Availability',
    hi: 'उपलब्धता जांचें',
    pa: 'ਉਪਲਬਧਤਾ ਦੇਖੋ'
  },
  available: {
    en: 'Available',
    hi: 'उपलब्ध',
    pa: 'ਉਪਲਬਧ'
  },
  outOfStock: {
    en: 'Out of Stock',
    hi: 'स्टॉक में नहीं',
    pa: 'ਸਟਾਕ ਵਿੱਚ ਨਹੀਂ'
  },
  price: {
    en: 'Price',
    hi: 'मूल्य',
    pa: 'ਮੁੱਲ'
  },
  availability: {
    en: 'Availability',
    hi: 'उपलब्धता',
    pa: 'ਉਪਲਬਧਤਾ'
  },
  inStockQuantity: {
    en: 'In Stock',
    hi: 'स्टॉक में',
    pa: 'ਸਟਾਕ ਵਿੱਚ'
  },
  searchMedicines: {
    en: 'Search for medicines...',
    hi: 'दवाएं खोजें...',
    pa: 'ਦਵਾਈਆਂ ਖੋਜੋ...'
  },
  noMedicinesFound: {
    en: 'No medicines found matching your search.',
    hi: 'आपकी खोज से मेल खाने वाली कोई दवा नहीं मिली।',
    pa: 'ਤੁਹਾਡੀ ਖੋਜ ਨਾਲ ਮੇਲ ਖਾਂਦੀ ਕੋਈ ਦਵਾਈ ਨਹੀਂ ਮਿਲੀ।'
  },
  welcomePatient: {
    en: 'Welcome to Patient Portal',
    hi: 'रोगी पोर्टल में आपका स्वागत है',
    pa: 'ਮਰੀਜ਼ ਪੋਰਟਲ ਵਿੱਚ ਤੁਹਾਡਾ ਸਵਾਗਤ ਹੈ'
  },
  patientPortalDescription: {
    en: 'Check real-time medicine availability, prices, and stock levels',
    hi: 'वास्तविक समय में दवा की उपलब्धता, कीमतें और स्टॉक स्तर देखें',
    pa: 'ਰੀਅਲ-ਟਾਈਮ ਦਵਾਈ ਦੀ ਉਪਲਬਧਤਾ, ਕੀਮਤਾਂ ਅਤੇ ਸਟਾਕ ਪੱਧਰ ਦੇਖੋ'
  },
  lastUpdated: {
    en: 'Last updated',
    hi: 'अंतिम अपडेट',
    pa: 'ਆਖਰੀ ਅੱਪਡੇਟ'
  },
  justNow: {
    en: 'just now',
    hi: 'अभी',
    pa: 'ਹੁਣੇ'
  },
  contactPharmacy: {
    en: 'Contact Pharmacy',
    hi: 'फार्मेसी से संपर्क करें',
    pa: 'ਫਾਰਮੇਸੀ ਨਾਲ ਸੰਪਰਕ ਕਰੋ'
  },
  reserveMedicine: {
    en: 'Reserve Medicine',
    hi: 'दवा आरक्षित करें',
    pa: 'ਦਵਾਈ ਰਿਜ਼ਰਵ ਕਰੋ'
  }
};