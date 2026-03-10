import { supabase } from '@/db/supabase';

interface DemoTransaction {
  amount: number;
  type: 'income' | 'expense';
  category: string;
  description: string;
  is_cash: boolean;
  daysAgo: number;
}

export async function seedDemoData(userId: string) {
  const transactions: DemoTransaction[] = [
    // Recent transactions (last 7 days)
    { amount: 15000, type: 'income', category: 'Sales', description: 'Daily sales - Monday market', is_cash: false, daysAgo: 0 },
    { amount: 3500, type: 'expense', category: 'Supplies', description: 'Restocked vegetables', is_cash: true, daysAgo: 0 },
    { amount: 12000, type: 'income', category: 'Sales', description: 'Tuesday sales', is_cash: false, daysAgo: 1 },
    { amount: 2000, type: 'expense', category: 'Transport', description: 'Market transport', is_cash: true, daysAgo: 1 },
    { amount: 18000, type: 'income', category: 'Sales', description: 'Wednesday peak market', is_cash: false, daysAgo: 2 },
    { amount: 5000, type: 'expense', category: 'Rent', description: 'Shop rent payment', is_cash: false, daysAgo: 2 },
    { amount: 8000, type: 'income', category: 'Sales', description: 'Thursday sales', is_cash: true, daysAgo: 3 },
    { amount: 22000, type: 'income', category: 'Sales', description: 'Friday high traffic', is_cash: false, daysAgo: 4 },
    { amount: 4500, type: 'expense', category: 'Supplies', description: 'Stock purchase', is_cash: true, daysAgo: 4 },
    { amount: 25000, type: 'income', category: 'Sales', description: 'Saturday market day', is_cash: false, daysAgo: 5 },
    { amount: 3000, type: 'expense', category: 'Supplies', description: 'Packaging materials', is_cash: true, daysAgo: 5 },
    { amount: 9000, type: 'income', category: 'Sales', description: 'Sunday sales', is_cash: true, daysAgo: 6 },
    
    // Older transactions for patterns (last 30 days)
    { amount: 14000, type: 'income', category: 'Sales', description: 'Weekly sales', is_cash: false, daysAgo: 7 },
    { amount: 16000, type: 'income', category: 'Sales', description: 'Good market day', is_cash: false, daysAgo: 10 },
    { amount: 8000, type: 'income', category: 'Sales', description: 'Slow day', is_cash: true, daysAgo: 12 },
    { amount: 21000, type: 'income', category: 'Sales', description: 'Weekend peak', is_cash: false, daysAgo: 14 },
    { amount: 5000, type: 'expense', category: 'Other Expense', description: 'New weighing scale', is_cash: false, daysAgo: 15 },
    { amount: 13000, type: 'income', category: 'Sales', description: 'Regular day', is_cash: false, daysAgo: 18 },
    { amount: 19000, type: 'income', category: 'Sales', description: 'Festival season', is_cash: false, daysAgo: 21 },
    { amount: 6000, type: 'expense', category: 'Utilities', description: 'Electricity bill', is_cash: false, daysAgo: 22 },
    { amount: 11000, type: 'income', category: 'Sales', description: 'Mid-month sales', is_cash: true, daysAgo: 25 },
    { amount: 17000, type: 'income', category: 'Sales', description: 'Strong Thursday', is_cash: false, daysAgo: 28 },
    { amount: 20000, type: 'income', category: 'Sales', description: 'Month-end rush', is_cash: false, daysAgo: 30 },
    { amount: 7500, type: 'expense', category: 'Marketing', description: 'Social media ads', is_cash: false, daysAgo: 32 },
    { amount: 15500, type: 'income', category: 'Sales', description: 'Regular business', is_cash: false, daysAgo: 35 },
    { amount: 4000, type: 'expense', category: 'Transport', description: 'Delivery costs', is_cash: true, daysAgo: 38 },
    { amount: 23000, type: 'income', category: 'Sales', description: 'High demand day', is_cash: false, daysAgo: 42 },
    { amount: 10000, type: 'expense', category: 'Salaries', description: 'Staff payment', is_cash: false, daysAgo: 45 },
    { amount: 18500, type: 'income', category: 'Sales', description: 'Weekend market', is_cash: false, daysAgo: 49 },
    { amount: 5500, type: 'expense', category: 'Supplies', description: 'Inventory restock', is_cash: true, daysAgo: 52 },
    { amount: 16500, type: 'income', category: 'Sales', description: 'Steady sales', is_cash: false, daysAgo: 56 },
    { amount: 12500, type: 'income', category: 'Sales', description: 'Mid-week sales', is_cash: true, daysAgo: 60 },
  ];

  const insertPromises = transactions.map((t) => {
    const date = new Date();
    date.setDate(date.getDate() - t.daysAgo);
    
    return supabase.from('transactions').insert([{
      user_id: userId,
      amount: t.amount,
      type: t.type,
      category: t.category,
      description: t.description,
      is_cash: t.is_cash,
      created_at: date.toISOString(),
    }] as any);
  });

  await Promise.all(insertPromises);
  console.log('✅ Demo data seeded successfully!');
  return true;
}

export async function checkAndSeedDemoData(userId: string): Promise<boolean> {
  try {
    const { data: existing, error } = await supabase
      .from('transactions')
      .select('id')
      .eq('user_id', userId)
      .limit(1);

    if (error) {
      console.error('Error checking transactions:', error);
      return false;
    }

    if (!existing || existing.length === 0) {
      await seedDemoData(userId);
      return true;
    }

    return false;
  } catch (error) {
    console.error('Error in checkAndSeedDemoData:', error);
    return false;
  }
}
