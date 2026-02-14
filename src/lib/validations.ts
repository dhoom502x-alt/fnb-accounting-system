import { z } from 'zod';

// ============================================
// Authentication
// ============================================

export const loginSchema = z.object({
  email: z.string().email('البريد الإلكتروني غير صالح'),
  password: z.string().min(6, 'كلمة المرور يجب أن تكون 6 أحرف على الأقل'),
});

export const userSchema = z.object({
  email: z.string().email('البريد الإلكتروني غير صالح'),
  name: z.string().min(2, 'الاسم يجب أن يكون حرفين على الأقل'),
  password: z.string().min(8, 'كلمة المرور يجب أن تكون 8 أحرف على الأقل'),
  role: z.enum(['OWNER', 'MANAGER', 'CASHIER', 'ACCOUNTANT']),
  brandIds: z.array(z.string()).min(1, 'يجب اختيار علامة تجارية واحدة على الأقل'),
  branchIds: z.array(z.string()).min(1, 'يجب اختيار فرع واحد على الأقل'),
});

// ============================================
// Sales
// ============================================

export const saleSchema = z.object({
  brandId: z.string().min(1, 'العلامة التجارية مطلوبة'),
  branchId: z.string().min(1, 'الفرع مطلوب'),
  saleDate: z.date(),
  cashAmount: z.number().min(0, 'المبلغ لا يمكن أن يكون سالب'),
  cardAmount: z.number().min(0, 'المبلغ لا يمكن أن يكون سالب'),
  deliveryAmount: z.number().min(0, 'المبلغ لا يمكن أن يكون سالب'),
  bankAmount: z.number().min(0, 'المبلغ لا يمكن أن يكون سالب'),
  notes: z.string().optional(),
}).refine(
  (data) => {
    const total = data.cashAmount + data.cardAmount + data.deliveryAmount + data.bankAmount;
    return total > 0;
  },
  {
    message: 'إجمالي المبيعات يجب أن يكون أكبر من صفر',
  }
);

export const saleItemSchema = z.object({
  productId: z.string(),
  quantity: z.number().int().positive('الكمية يجب أن تكون أكبر من صفر'),
  unitPrice: z.number().positive('السعر يجب أن يكون أكبر من صفر'),
});

// ============================================
// Expenses
// ============================================

export const expenseSchema = z.object({
  brandId: z.string().min(1, 'العلامة التجارية مطلوبة'),
  branchId: z.string().min(1, 'الفرع مطلوب'),
  categoryId: z.string().min(1, 'الفئة مطلوبة'),
  amount: z.number().positive('المبلغ يجب أن يكون أكبر من صفر'),
  expenseDate: z.date(),
  description: z.string().optional(),
  notes: z.string().optional(),
});

export const expenseCategorySchema = z.object({
  nameAr: z.string().min(2, 'الاسم بالعربي مطلوب'),
  nameEn: z.string().min(2, 'الاسم بالإنجليزي مطلوب'),
  code: z.string().min(2, 'الرمز مطلوب'),
});

// ============================================
// Purchases
// ============================================

export const purchaseSchema = z.object({
  brandId: z.string().min(1, 'العلامة التجارية مطلوبة'),
  branchId: z.string().min(1, 'الفرع مطلوب'),
  supplierId: z.string().optional(),
  invoiceNo: z.string().optional(),
  purchaseDate: z.date(),
  notes: z.string().optional(),
  items: z.array(
    z.object({
      inventoryItemId: z.string(),
      quantity: z.number().positive('الكمية يجب أن تكون أكبر من صفر'),
      unitCost: z.number().positive('السعر يجب أن يكون أكبر من صفر'),
    })
  ).min(1, 'يجب إضافة صنف واحد على الأقل'),
});

// ============================================
// Inventory
// ============================================

export const inventoryItemSchema = z.object({
  brandId: z.string().min(1, 'العلامة التجارية مطلوبة'),
  branchId: z.string().min(1, 'الفرع مطلوب'),
  nameAr: z.string().min(2, 'الاسم بالعربي مطلوب'),
  nameEn: z.string().min(2, 'الاسم بالإنجليزي مطلوب'),
  unit: z.string().min(1, 'الوحدة مطلوبة'),
  minQuantity: z.number().optional(),
});

// ============================================
// Daily Closing
// ============================================

export const dailyClosingSchema = z.object({
  branchId: z.string().min(1, 'الفرع مطلوب'),
  closingDate: z.date(),
  openingCash: z.number().min(0, 'المبلغ لا يمكن أن يكون سالب'),
  expectedCash: z.number().min(0, 'المبلغ لا يمكن أن يكون سالب'),
  countedCash: z.number().min(0, 'المبلغ لا يمكن أن يكون سالب'),
  cardTotal: z.number().min(0, 'المبلغ لا يمكن أن يكون سالب'),
  deliveryTotal: z.number().min(0, 'المبلغ لا يمكن أن يكون سالب'),
  bankTotal: z.number().min(0, 'المبلغ لا يمكن أن يكون سالب'),
  notes: z.string().optional(),
});

// ============================================
// Products
// ============================================

export const productSchema = z.object({
  brandId: z.string().min(1, 'العلامة التجارية مطلوبة'),
  sku: z.string().min(1, 'رمز المنتج مطلوب'),
  nameAr: z.string().min(2, 'الاسم بالعربي مطلوب'),
  nameEn: z.string().min(2, 'الاسم بالإنجليزي مطلوب'),
  category: z.string().min(1, 'الفئة مطلوبة'),
  sellingPrice: z.number().positive('سعر البيع يجب أن يكون أكبر من صفر'),
  costPrice: z.number().min(0, 'التكلفة لا يمكن أن تكون سالبة'),
});

// ============================================
// Brands & Branches
// ============================================

export const brandSchema = z.object({
  nameAr: z.string().min(2, 'الاسم بالعربي مطلوب'),
  nameEn: z.string().min(2, 'الاسم بالإنجليزي مطلوب'),
  code: z.string().min(2, 'الرمز مطلوب'),
});

export const branchSchema = z.object({
  brandId: z.string().min(1, 'العلامة التجارية مطلوبة'),
  nameAr: z.string().min(2, 'الاسم بالعربي مطلوب'),
  nameEn: z.string().min(2, 'الاسم بالإنجليزي مطلوب'),
  code: z.string().min(2, 'الرمز مطلوب'),
  address: z.string().optional(),
  phone: z.string().optional(),
});

// ============================================
// Suppliers
// ============================================

export const supplierSchema = z.object({
  nameAr: z.string().min(2, 'الاسم بالعربي مطلوب'),
  nameEn: z.string().min(2, 'الاسم بالإنجليزي مطلوب'),
  contactPerson: z.string().optional(),
  phone: z.string().optional(),
  email: z.string().email('البريد الإلكتروني غير صالح').optional().or(z.literal('')),
  address: z.string().optional(),
});

// ============================================
// Type exports
// ============================================

export type LoginInput = z.infer<typeof loginSchema>;
export type UserInput = z.infer<typeof userSchema>;
export type SaleInput = z.infer<typeof saleSchema>;
export type ExpenseInput = z.infer<typeof expenseSchema>;
export type PurchaseInput = z.infer<typeof purchaseSchema>;
export type InventoryItemInput = z.infer<typeof inventoryItemSchema>;
export type DailyClosingInput = z.infer<typeof dailyClosingSchema>;
export type ProductInput = z.infer<typeof productSchema>;
export type BrandInput = z.infer<typeof brandSchema>;
export type BranchInput = z.infer<typeof branchSchema>;
export type SupplierInput = z.infer<typeof supplierSchema>;
