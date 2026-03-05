export const calculateLivestockZakat = (type: 'camels' | 'cows' | 'sheep', count: number) => {
  if (type === 'camels') {
    if (count < 5) return "لا تجب الزكاة";
    if (count <= 9) return "شاة واحدة";
    if (count <= 14) return "شاتان";
    if (count <= 19) return "3 شياه";
    if (count <= 24) return "4 شياه";
    if (count <= 35) return "بنت مخاض";
    if (count <= 45) return "بنت لبون";
    if (count <= 60) return "حقة";
    if (count <= 75) return "جذعة";
    if (count <= 90) return "بنتا لبون";
    if (count <= 120) return "حقتان";
    const bintLabun = Math.floor(count / 40);
    const hiqqa = Math.floor((count % 40) / 50); // Simplified logic for large numbers
    return `في كل 40 بنت لبون وفي كل 50 حقة`;
  }
  if (type === 'cows') {
    if (count < 30) return "لا تجب الزكاة";
    if (count <= 39) return "تبيع";
    if (count <= 59) return "مسنّة";
    if (count <= 69) return "تبيعان";
    if (count <= 79) return "مسنّة وتبيع";
    if (count <= 89) return "مسنّتان";
    if (count <= 99) return "ثلاث تبيع";
    return `في كل 30 تبيع وفي كل 40 مسنّة`;
  }
  if (type === 'sheep') {
    if (count < 40) return "لا تجب الزكاة";
    if (count <= 120) return "شاة واحدة";
    if (count <= 200) return "شاتان";
    if (count <= 399) return "3 شياه";
    if (count <= 499) return "4 شياه";
    if (count <= 599) return "5 شياه";
    return `كلما زادت مائة زادت شاة واحدة`;
  }
  return "غير معروف";
};

export const calculateCropsZakat = (weightKg: number, irrigationType: 'rain' | 'machine' | 'mixed') => {
  const nisab = 653;
  if (weightKg < nisab) return { due: 0, isEligible: false };
  
  let rate = 0;
  if (irrigationType === 'rain') rate = 0.10;
  else if (irrigationType === 'machine') rate = 0.05;
  else rate = 0.075;

  return { due: weightKg * rate, isEligible: true };
};

export const calculateMoneyZakat = (amount: number, goldPricePerGram: number) => {
  const nisab = 85 * goldPricePerGram;
  if (amount < nisab) return { due: 0, isEligible: false, nisab };
  return { due: amount * 0.025, isEligible: true, nisab };
};

export const calculateMineralsZakat = (value: number) => {
  return { due: value * 0.20, isEligible: true };
};
