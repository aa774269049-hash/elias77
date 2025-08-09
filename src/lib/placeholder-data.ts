import { Code, Bot, ShoppingCart, PenTool, Megaphone, Banknote, LucideIcon } from 'lucide-react';

export type Job = {
  id: number;
  title: string;
  company: string;
  logo: string;
  location: string;
  type: 'دوام كامل' | 'دوام جزئي' | 'عن بعد';
  salary?: string;
  postedDate: string;
  description: string;
  dataAiHint?: string;
};

export type JobCategory = {
  name: string;
  icon: LucideIcon;
};

export const jobCategories: JobCategory[] = [
  { name: 'تكنولوجيا', icon: Code },
  { name: 'تسويق', icon: Megaphone },
  { name: 'تصميم', icon: PenTool },
  { name: 'ذكاء اصطناعي', icon: Bot },
  { name: 'مبيعات', icon: ShoppingCart },
  { name: 'مالية', icon: Banknote },
];

export const featuredJobs: Job[] = [
  {
    id: 1,
    title: 'مهندس برمجيات أول',
    company: 'شركة تقنية ناشئة',
    logo: 'https://placehold.co/100x100.png',
    dataAiHint: 'technology company',
    location: 'الرياض',
    type: 'دوام كامل',
    salary: '١٥,٠٠٠ - ٢٠,٠٠٠ ريال',
    postedDate: 'منذ يوم واحد',
    description: 'نبحث عن مهندس برمجيات ذو خبرة للانضمام إلى فريقنا الديناميكي.',
  },
  {
    id: 2,
    title: 'مصمم واجهات مستخدم',
    company: 'استوديو الإبداع',
    logo: 'https://placehold.co/100x100.png',
    dataAiHint: 'design studio',
    location: 'جدة',
    type: 'عن بعد',
    salary: '١٠,٠٠٠ - ١٤,٠٠٠ ريال',
    postedDate: 'منذ ٣ أيام',
    description: 'فرصة للمصممين المبدعين للمساهمة في مشاريع مثيرة.',
  },
  {
    id: 3,
    title: 'مدير تسويق رقمي',
    company: 'حلول تسويقية',
    logo: 'https://placehold.co/100x100.png',
    dataAiHint: 'marketing agency',
    location: 'الدمام',
    type: 'دوام كامل',
    postedDate: 'منذ أسبوع',
    description: 'قيادة استراتيجيات التسويق الرقمي لعملاء متنوعين.',
  },
];

export const allJobs: Job[] = [
  ...featuredJobs,
  {
    id: 4,
    title: 'محلل بيانات',
    company: 'بيانات كبيرة',
    logo: 'https://placehold.co/100x100.png',
    dataAiHint: 'data analytics',
    location: 'الرياض',
    type: 'دوام كامل',
    salary: '١٢,٠٠٠ - ١٦,٠٠٠ ريال',
    postedDate: 'منذ يومين',
    description: 'تحليل مجموعات البيانات الكبيرة لتقديم رؤى قابلة للتنفيذ.',
  },
  {
    id: 5,
    title: 'مهندس ذكاء اصطناعي',
    company: 'مستقبل الذكاء',
    logo: 'https://placehold.co/100x100.png',
    dataAiHint: 'AI technology',
    location: 'عن بعد',
    type: 'عن بعد',
    salary: '١٨,٠٠٠ - ٢٥,٠٠٠ ريال',
    postedDate: 'منذ ٤ أيام',
    description: 'بناء وتدريب نماذج تعلم الآلة المتقدمة.',
  },
  {
    id: 6,
    title: 'مندوب مبيعات',
    company: 'التجارة المتنامية',
    logo: 'https://placehold.co/100x100.png',
    dataAiHint: 'ecommerce company',
    location: 'جدة',
    type: 'دوام كامل',
    postedDate: 'منذ ٥ أيام',
    description: 'تحقيق أهداف المبيعات وتوسيع قاعدة العملاء.',
  },
  {
    id: 7,
    title: 'محاسب أول',
    company: 'الاستقرار المالي',
    logo: 'https://placehold.co/100x100.png',
    dataAiHint: 'financial services',
    location: 'الرياض',
    type: 'دوام كامل',
    salary: '٩,٠٠٠ - ١٢,٠٠٠ ريال',
    postedDate: 'منذ ٦ أيام',
    description: 'إدارة الحسابات المالية وإعداد التقارير.',
  },
  {
    id: 8,
    title: 'مطور الواجهة الأمامية',
    company: 'شركة تقنية ناشئة',
    logo: 'https://placehold.co/100x100.png',
    dataAiHint: 'tech startup',
    location: 'الرياض',
    type: 'دوام جزئي',
    postedDate: 'منذ ١٠ أيام',
    description: 'بناء واجهات مستخدم سريعة الاستجابة وتفاعلية.',
  },
];
