import { PrismaClient, UserRole } from '@prisma/client';
import * as bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Starting database seed...');

  // Clear existing data (development only)
  if (process.env.NODE_ENV !== 'production') {
    await prisma.auditLog.deleteMany();
    await prisma.dailyClosing.deleteMany();
    await prisma.purchaseItem.deleteMany();
    await prisma.purchase.deleteMany();
    await prisma.expense.deleteMany();
    await prisma.saleItem.deleteMany();
    await prisma.sale.deleteMany();
    await prisma.inventoryItem.deleteMany();
    await prisma.product.deleteMany();
    await prisma.userBranchAccess.deleteMany();
    await prisma.userBrandAccess.deleteMany();
    await prisma.user.deleteMany();
    await prisma.branch.deleteMany();
    await prisma.brand.deleteMany();
    await prisma.expenseCategory.deleteMany();
    await prisma.supplier.deleteMany();
  }

  // 1. Create Brands
  console.log('📦 Creating brands...');
  const sumar = await prisma.brand.create({
    data: {
      nameAr: 'سُمَّار',
      nameEn: 'Sumar',
      code: 'SUMAR',
      isActive: true,
    },
  });

  const vogue = await prisma.brand.create({
    data: {
      nameAr: 'ڤوغ',
      nameEn: 'Vogue',
      code: 'VOGUE',
      isActive: true,
    },
  });

  console.log(`✅ Created brands: ${sumar.nameAr}, ${vogue.nameAr}`);

  // 2. Create Branches
  console.log('🏢 Creating branches...');
  const sumarMain = await prisma.branch.create({
    data: {
      brandId: sumar.id,
      nameAr: 'سُمَّار - الفرع الرئيسي',
      nameEn: 'Sumar - Main Branch',
      code: 'MAIN',
      address: 'الرياض، حي النخيل',
      phone: '+966 11 234 5678',
      isActive: true,
    },
  });

  const vogueMain = await prisma.branch.create({
    data: {
      brandId: vogue.id,
      nameAr: 'ڤوغ - الفرع الرئيسي',
      nameEn: 'Vogue - Main Branch',
      code: 'MAIN',
      address: 'جدة، حي الحمراء',
      phone: '+966 12 345 6789',
      isActive: true,
    },
  });

  console.log(`✅ Created branches: ${sumarMain.nameAr}, ${vogueMain.nameAr}`);

  // 3. Create Expense Categories
  console.log('📋 Creating expense categories...');
  const categories = [
    { nameAr: 'الإيجار', nameEn: 'Rent', code: 'RENT' },
    { nameAr: 'الرواتب', nameEn: 'Salaries', code: 'SALARIES' },
    { nameAr: 'المرافق', nameEn: 'Utilities', code: 'UTILITIES' },
    { nameAr: 'التسويق', nameEn: 'Marketing', code: 'MARKETING' },
    { nameAr: 'اللوازم', nameEn: 'Supplies', code: 'SUPPLIES' },
    { nameAr: 'الصيانة', nameEn: 'Maintenance', code: 'MAINTENANCE' },
    { nameAr: 'متنوعة', nameEn: 'Miscellaneous', code: 'MISC' },
  ];

  for (const cat of categories) {
    await prisma.expenseCategory.create({ data: cat });
  }

  console.log(`✅ Created ${categories.length} expense categories`);

  // 4. Create Users
  console.log('👤 Creating users...');
  const hashedPassword = await bcrypt.hash('Admin@123', 10);

  const owner = await prisma.user.create({
    data: {
      email: 'admin@sumar.sa',
      name: 'أحمد المالك',
      password: hashedPassword,
      role: UserRole.OWNER,
      isActive: true,
    },
  });

  const manager = await prisma.user.create({
    data: {
      email: 'manager@sumar.sa',
      name: 'محمد المدير',
      password: await bcrypt.hash('Manager@123', 10),
      role: UserRole.MANAGER,
      isActive: true,
    },
  });

  const cashier = await prisma.user.create({
    data: {
      email: 'cashier@sumar.sa',
      name: 'فاطمة الصراف',
      password: await bcrypt.hash('Cashier@123', 10),
      role: UserRole.CASHIER,
      isActive: true,
    },
  });

  const accountant = await prisma.user.create({
    data: {
      email: 'accountant@sumar.sa',
      name: 'خالد المحاسب',
      password: await bcrypt.hash('Accountant@123', 10),
      role: UserRole.ACCOUNTANT,
      isActive: true,
    },
  });

  console.log('✅ Created 4 users with different roles');

  // 5. Grant Access to Brands and Branches
  console.log('🔑 Setting up user access...');
  
  // Owner has access to all brands and branches
  await prisma.userBrandAccess.createMany({
    data: [
      { userId: owner.id, brandId: sumar.id },
      { userId: owner.id, brandId: vogue.id },
    ],
  });

  await prisma.userBranchAccess.createMany({
    data: [
      { userId: owner.id, branchId: sumarMain.id },
      { userId: owner.id, branchId: vogueMain.id },
    ],
  });

  // Manager has access to Sumar only
  await prisma.userBrandAccess.create({
    data: { userId: manager.id, brandId: sumar.id },
  });

  await prisma.userBranchAccess.create({
    data: { userId: manager.id, branchId: sumarMain.id },
  });

  // Cashier has access to Sumar Main
  await prisma.userBrandAccess.create({
    data: { userId: cashier.id, brandId: sumar.id },
  });

  await prisma.userBranchAccess.create({
    data: { userId: cashier.id, branchId: sumarMain.id },
  });

  // Accountant has access to both brands
  await prisma.userBrandAccess.createMany({
    data: [
      { userId: accountant.id, brandId: sumar.id },
      { userId: accountant.id, brandId: vogue.id },
    ],
  });

  await prisma.userBranchAccess.createMany({
    data: [
      { userId: accountant.id, branchId: sumarMain.id },
      { userId: accountant.id, branchId: vogueMain.id },
    ],
  });

  console.log('✅ User access configured');

  // 6. Create Products
  console.log('☕ Creating products...');
  
  // Sumar products (coffee shop)
  const sumarProducts = [
    { nameAr: 'إسبريسو', nameEn: 'Espresso', category: 'قهوة', sellingPrice: 15, costPrice: 5 },
    { nameAr: 'كابتشينو', nameEn: 'Cappuccino', category: 'قهوة', sellingPrice: 20, costPrice: 7 },
    { nameAr: 'لاتيه', nameEn: 'Latte', category: 'قهوة', sellingPrice: 22, costPrice: 8 },
    { nameAr: 'شاي أخضر', nameEn: 'Green Tea', category: 'شاي', sellingPrice: 12, costPrice: 4 },
    { nameAr: 'كرواسون', nameEn: 'Croissant', category: 'معجنات', sellingPrice: 18, costPrice: 6 },
  ];

  for (let i = 0; i < sumarProducts.length; i++) {
    await prisma.product.create({
      data: {
        brandId: sumar.id,
        sku: `SUMAR-${String(i + 1).padStart(3, '0')}`,
        ...sumarProducts[i],
        sellingPrice: sumarProducts[i].sellingPrice,
        costPrice: sumarProducts[i].costPrice,
      },
    });
  }

  // Vogue products (bakery/cafe)
  const vogueProducts = [
    { nameAr: 'بيتزا مارغريتا', nameEn: 'Pizza Margherita', category: 'بيتزا', sellingPrice: 45, costPrice: 15 },
    { nameAr: 'معجنات بالجبن', nameEn: 'Cheese Pastry', category: 'معجنات', sellingPrice: 25, costPrice: 10 },
    { nameAr: 'كيك شوكولاتة', nameEn: 'Chocolate Cake', category: 'حلويات', sellingPrice: 35, costPrice: 12 },
    { nameAr: 'عصير برتقال', nameEn: 'Orange Juice', category: 'مشروبات', sellingPrice: 18, costPrice: 6 },
  ];

  for (let i = 0; i < vogueProducts.length; i++) {
    await prisma.product.create({
      data: {
        brandId: vogue.id,
        sku: `VOGUE-${String(i + 1).padStart(3, '0')}`,
        ...vogueProducts[i],
        sellingPrice: vogueProducts[i].sellingPrice,
        costPrice: vogueProducts[i].costPrice,
      },
    });
  }

  console.log(`✅ Created ${sumarProducts.length + vogueProducts.length} products`);

  // 7. Create Inventory Items
  console.log('📦 Creating inventory items...');
  
  const inventoryItems = [
    { nameAr: 'حبوب قهوة عربية', nameEn: 'Arabic Coffee Beans', unit: 'kg' },
    { nameAr: 'حليب طازج', nameEn: 'Fresh Milk', unit: 'liter' },
    { nameAr: 'سكر', nameEn: 'Sugar', unit: 'kg' },
    { nameAr: 'دقيق', nameEn: 'Flour', unit: 'kg' },
    { nameAr: 'جبن موزاريلا', nameEn: 'Mozzarella Cheese', unit: 'kg' },
  ];

  for (const item of inventoryItems) {
    await prisma.inventoryItem.create({
      data: {
        brandId: sumar.id,
        branchId: sumarMain.id,
        ...item,
        quantity: 50,
        avgCost: 25,
        minQuantity: 10,
      },
    });
  }

  console.log(`✅ Created ${inventoryItems.length} inventory items`);

  // 8. Create Sample Suppliers
  console.log('🚚 Creating suppliers...');
  
  await prisma.supplier.createMany({
    data: [
      {
        nameAr: 'شركة المشروبات المتحدة',
        nameEn: 'United Beverages Company',
        contactPerson: 'سعيد أحمد',
        phone: '+966 55 123 4567',
        email: 'sales@ubc.sa',
      },
      {
        nameAr: 'مخابز النخبة',
        nameEn: 'Elite Bakery',
        contactPerson: 'محمود حسن',
        phone: '+966 56 234 5678',
        email: 'info@elitebakery.sa',
      },
    ],
  });

  console.log('✅ Created 2 suppliers');

  console.log('\n✨ Database seeding completed successfully!\n');
  console.log('📧 Login credentials:');
  console.log('─'.repeat(50));
  console.log('Owner:      admin@sumar.sa / Admin@123');
  console.log('Manager:    manager@sumar.sa / Manager@123');
  console.log('Cashier:    cashier@sumar.sa / Cashier@123');
  console.log('Accountant: accountant@sumar.sa / Accountant@123');
  console.log('─'.repeat(50));
}

main()
  .catch((e) => {
    console.error('❌ Error seeding database:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
