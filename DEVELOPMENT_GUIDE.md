# نظام المحاسبة - دليل الإعداد والتطوير الكامل

## 🎯 نظرة عامة

هذا هو نظام محاسبة وإدارة العمليات الكامل لعلامتي **سُمَّار** و **ڤوغ**. تم تطويره باستخدام أحدث التقنيات مع دعم كامل للغة العربية RTL.

## ✅ الحالة الحالية

تم إنشاء البنية الأساسية الكاملة للمشروع بما يشمل:

### ✔️ ما تم إنجازه:

1. **قاعدة البيانات (Prisma)**
   - Schema كامل مع جميع الجداول والعلاقات
   - نصوص Seed للبيانات التجريبية
   - دعم PostgreSQL

2. **المصادقة والصلاحيات**
   - NextAuth.js مع دعم 4 أدوار: Owner, Manager, Cashier, Accountant
   - صلاحيات على مستوى العلامة التجارية والفرع
   - حماية الصفحات والAPI

3. **الواجهة الأساسية**
   - تخطيط RTL كامل
   - نظام تصميم shadcn/ui
   - صفحة تسجيل الدخول
   - لوحة التحكم الأساسية
   - قائمة تنقل جانبية

4. **البنية التحتية**
   - Docker و Docker Compose
   - TypeScript مع تحقق صارم
   - Validation باستخدام Zod
   - دوال مساعدة للحسابات والتنسيق

## 📋 الخطوات المتبقية للإكمال

### المرحلة 1 - واجهات الإدخال (أولوية عالية)

يجب إنشاء الصفحات التالية في `src/app/(dashboard)/`:

1. **المبيعات (`/sales/page.tsx`)**
   ```typescript
   - نموذج إدخال مبيعات يومي
   - حقول: نقدي، بطاقة، توصيل، تحويل بنكي
   - حفظ في جدول `sales`
   - عرض قائمة المبيعات مع فلترة بالتاريخ
   ```

2. **المصروفات (`/expenses/page.tsx`)**
   ```typescript
   - نموذج إضافة مصروف
   - اختيار الفئة من `expense_categories`
   - رفع صورة الإيصال
   - قائمة المصروفات مع إجمالي
   ```

3. **المشتريات (`/purchases/page.tsx`)**
   ```typescript
   - نموذج فاتورة شراء
   - إضافة أصناف متعددة
   - تحديث المخزون تلقائياً
   - حساب متوسط التكلفة
   ```

4. **المخزون (`/inventory/page.tsx`)**
   ```typescript
   - عرض جميع الأصناف
   - الكمية الحالية والحد الأدنى
   - تنبيهات المخزون المنخفض
   - تحرير الأصناف
   ```

### المرحلة 2 - التقارير والتحليلات

5. **التقارير (`/reports/page.tsx`)**
   ```typescript
   - تقرير الأرباح والخسائر (P&L)
   - تقرير المصروفات حسب الفئة
   - مقارنة بين العلامات التجارية
   - تصدير CSV/Excel
   ```

6. **الرسوم البيانية**
   ```typescript
   - استخدام مكتبة recharts
   - رسم بياني للمبيعات اليومية
   - Pie chart للمصروفات
   - Bar chart لمقارنة الأرباح
   ```

### المرحلة 3 - API Routes

إنشاء API endpoints في `src/app/api/`:

```typescript
// src/app/api/sales/route.ts
POST /api/sales - إنشاء مبيعات
GET /api/sales - قائمة المبيعات
GET /api/sales/[id] - تفاصيل مبيعات
PUT /api/sales/[id] - تحديث
DELETE /api/sales/[id] - حذف

// src/app/api/expenses/route.ts
// src/app/api/purchases/route.ts
// src/app/api/inventory/route.ts
// نفس النمط لكل كيان
```

### المرحلة 4 - Server Actions

إنشاء Server Actions في `src/actions/`:

```typescript
// src/actions/sales.ts
export async function createSale(data: SaleInput)
export async function updateSale(id: string, data: SaleInput)
export async function deleteSale(id: string)
export async function getSales(filters: SaleFilters)

// وهكذا لكل كيان...
```

### المرحلة 5 - Components المتقدمة

إنشاء مكونات قابلة لإعادة الاستخدام:

```typescript
// src/components/forms/
- sale-form.tsx
- expense-form.tsx
- purchase-form.tsx
- inventory-form.tsx

// src/components/tables/
- sales-table.tsx
- expenses-table.tsx
- purchases-table.tsx

// src/components/charts/
- sales-chart.tsx
- expenses-pie-chart.tsx
- profit-trend-chart.tsx
```

## 🔧 كود مثال لصفحة المبيعات

```typescript
// src/app/(dashboard)/sales/page.tsx
"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/components/ui/use-toast";
import { formatCurrency } from "@/lib/utils";

export default function SalesPage() {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    cashAmount: 0,
    cardAmount: 0,
    deliveryAmount: 0,
    bankAmount: 0,
    saleDate: new Date().toISOString().split('T')[0],
  });

  const totalSales = 
    formData.cashAmount + 
    formData.cardAmount + 
    formData.deliveryAmount + 
    formData.bankAmount;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    try {
      const response = await fetch('/api/sales', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...formData,
          totalSales,
          saleDate: new Date(formData.saleDate),
        }),
      });

      if (!response.ok) throw new Error('فشل حفظ المبيعات');

      toast({
        title: "نجح الحفظ",
        description: "تم حفظ المبيعات بنجاح",
      });

      // Reset form
      setFormData({
        cashAmount: 0,
        cardAmount: 0,
        deliveryAmount: 0,
        bankAmount: 0,
        saleDate: new Date().toISOString().split('T')[0],
      });
    } catch (error) {
      toast({
        title: "خطأ",
        description: "حدث خطأ أثناء حفظ المبيعات",
        variant: "destructive",
      });
    }
  };

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">إدخال المبيعات اليومية</h1>

      <Card>
        <CardHeader>
          <CardTitle>مبيعات جديدة</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="saleDate">التاريخ</Label>
                <Input
                  id="saleDate"
                  type="date"
                  value={formData.saleDate}
                  onChange={(e) => setFormData({ ...formData, saleDate: e.target.value })}
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="cash">نقدي (ر.س)</Label>
                <Input
                  id="cash"
                  type="number"
                  step="0.01"
                  value={formData.cashAmount}
                  onChange={(e) => setFormData({ ...formData, cashAmount: parseFloat(e.target.value) || 0 })}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="card">بطاقة (ر.س)</Label>
                <Input
                  id="card"
                  type="number"
                  step="0.01"
                  value={formData.cardAmount}
                  onChange={(e) => setFormData({ ...formData, cardAmount: parseFloat(e.target.value) || 0 })}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="delivery">توصيل (ر.س)</Label>
                <Input
                  id="delivery"
                  type="number"
                  step="0.01"
                  value={formData.deliveryAmount}
                  onChange={(e) => setFormData({ ...formData, deliveryAmount: parseFloat(e.target.value) || 0 })}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="bank">تحويل بنكي (ر.س)</Label>
                <Input
                  id="bank"
                  type="number"
                  step="0.01"
                  value={formData.bankAmount}
                  onChange={(e) => setFormData({ ...formData, bankAmount: parseFloat(e.target.value) || 0 })}
                />
              </div>
            </div>

            <div className="pt-4 border-t">
              <div className="flex justify-between items-center text-lg font-bold">
                <span>الإجمالي:</span>
                <span className="text-2xl text-green-600">
                  {formatCurrency(totalSales)}
                </span>
              </div>
            </div>

            <Button type="submit" className="w-full" size="lg">
              حفظ المبيعات
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
```

## 📝 خطوات التطوير الموصى بها

### اليوم 1: إكمال نماذج الإدخال
1. إنشاء صفحة المبيعات (استخدم المثال أعلاه)
2. إنشاء API route للمبيعات
3. اختبار حفظ واسترجاع المبيعات

### اليوم 2: المصروفات والمشتريات
1. صفحة المصروفات مع رفع الصور
2. صفحة المشتريات مع تحديث المخزون
3. API routes المقابلة

### اليوم 3: المخزون والتقارير
1. صفحة عرض وإدارة المخزون
2. تقرير P&L الأساسي
3. تصدير البيانات إلى CSV

### اليوم 4: الرسوم البيانية والتحسينات
1. دمج recharts للرسوم البيانية
2. لوحة تحكم تفاعلية
3. تحسين UX

### اليوم 5: الاختبار والتوثيق
1. كتابة اختبارات الوحدة للحسابات
2. مراجعة الأمان
3. توثيق API

## 🔑 النقاط المهمة للتذكر

1. **الصلاحيات**: استخدم `hasPermission()` قبل أي عملية
2. **التحقق من الإدخال**: استخدم schemas من `validations.ts`
3. **الحسابات**: استخدم الدوال من `utils.ts`
4. **الرسائل**: استخدم `useToast()` لإشعار المستخدم
5. **Loading States**: أضف حالات التحميل دائماً

## 🐛 التعامل مع الأخطاء

```typescript
// نموذج error handling
try {
  const result = await someAction();
  toast({ title: "نجح", description: "تمت العملية" });
} catch (error) {
  console.error('Error:', error);
  toast({
    title: "خطأ",
    description: error.message || "حدث خطأ غير متوقع",
    variant: "destructive",
  });
}
```

## 🎨 تخصيص الألوان

العلامات التجارية لها ألوان محددة:

```typescript
// سُمَّار - برتقالي/بني
className="bg-sumar-500 text-white"

// ڤوغ - وردي/أرجواني
className="bg-vogue-500 text-white"
```

## 📱 الاستجابة للموبايل

جميع الصفحات يجب أن تكون responsive:

```typescript
// مثال على grid responsive
className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4"
```

## 🔐 الأمان

1. التحقق من الجلسة في كل صفحة
2. التحقق من صلاحيات الوصول للبراند/الفرع
3. Sanitize جميع المدخلات
4. استخدام Prepared Statements (Prisma يفعل هذا تلقائياً)

---

**ملاحظة**: هذا المشروع جاهز للبدء في التطوير. البنية الأساسية كاملة والتركيز الآن على إضافة الوظائف التفاعلية والواجهات.
