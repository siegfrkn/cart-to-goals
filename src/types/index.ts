export type GoalType = 'emergency' | 'education' | 'vacation' | 'home' | 'retirement';

export interface Product {
  id: string;
  name: string;
  brand: string;
  category: string;
  subcategory: string;
  unitSize: number;
  unitType: string;
  currentPrice: number;
  regularPrice: number;
  pricePerUnit: number;
  isOrganic: boolean;
  isGlutenFree: boolean;
  isVegan: boolean;
  equivalenceGroup: string;
  qualityTier: number;
}

export interface ShoppingListItem {
  id: string;
  productId: string;
  product: Product;
  quantity: number;
  price: number;
}

export interface OptimizedItem {
  id: string;
  originalProductId?: string;
  suggestedProductId: string;
  suggestedProduct: Product;
  quantity: number;
  originalPrice: number;
  newPrice: number;
  savings: number;
  reason: 'substitution' | 'pack_size' | 'timing';
  accepted: boolean;
}

export interface ShoppingList {
  id: string;
  name: string;
  status: 'draft' | 'optimized' | 'completed';
  originalTotal: number;
  optimizedTotal: number;
  totalSavings: number;
  items: ShoppingListItem[];
  optimizedItems: OptimizedItem[];
}

export interface SavingsVault {
  id: string;
  name: string;
  goalType: GoalType;
  targetAmount: number;
  currentAmount: number;
  allocationPercent: number;
  color: string;
  icon: string;
  linkedProductId?: string;
  transactions: VaultTransaction[];
}

export interface VaultTransaction {
  id: string;
  vaultId: string;
  amount: number;
  date: string;
  sourceType: 'shopping_savings' | 'manual';
  description: string;
}

export interface GoalRecommendation {
  id: string;
  goalType: GoalType;
  productName: string;
  productType: string;
  provider: string;
  description: string;
  benefits: string[];
  minimumDeposit: number;
  fees: string;
  link: string;
  priority: number;
}

export interface UserPreferences {
  dietaryRestrictions: string[];
  preferredBrands: string[];
  avoidedBrands: string[];
  priceFlexibility: number;
  qualityPriority: number;
  organicPreference: boolean;
}
