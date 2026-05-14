export type OrderStatus = "yangi" | "jarayonda" | "yetkazildi" | "bekor";

export type OrderRow = {
  id: string;
  mijoz: string;
  summa: string;
  sana: string;
  holat: OrderStatus;
};

export const statCards = [
  { label: "Faol shartnomalar", value: "24", delta: "+3 bu oy" },
  { label: "Kutilayotgan buyurtmalar", value: "18", delta: "5 ta tezkor" },
  { label: "Oylik aylanma", value: "2,4 mlrd soʻm", delta: "+12% o‘tgan oyga" },
  { label: "Yetkazib beruvchilar", value: "56", delta: "4 ta yangi" },
] as const;

export const orders: OrderRow[] = [
  {
    id: "BZ-24091",
    mijoz: "Atlas Tex LLC",
    summa: "124 500 000",
    sana: "2026-05-12",
    holat: "jarayonda",
  },
  {
    id: "BZ-24088",
    mijoz: "Qog‘oz-sanoat AJ",
    summa: "48 200 000",
    sana: "2026-05-11",
    holat: "yangi",
  },
  {
    id: "BZ-24072",
    mijoz: "Logistika Pro MCHJ",
    summa: "312 000 000",
    sana: "2026-05-09",
    holat: "yetkazildi",
  },
  {
    id: "BZ-24065",
    mijoz: "Elektron komponentlar",
    summa: "19 750 000",
    sana: "2026-05-08",
    holat: "bekor",
  },
  {
    id: "BZ-24051",
    mijoz: "Oziq-ovqat distribyutor",
    summa: "86 400 000",
    sana: "2026-05-06",
    holat: "yetkazildi",
  },
];

export const catalogItems = [
  {
    nomi: "Sanoat nasosi IN-400",
    sku: "SKU-IN400",
    narx: "45 000 000",
    ombor: "120 dona",
    rasm: "/images/catalog-pump.svg",
  },
  {
    nomi: "PLC boshqaruv moduli",
    sku: "SKU-PLC88",
    narx: "8 900 000",
    ombor: "34 dona",
    rasm: "/images/catalog-plc.svg",
  },
  {
    nomi: "To‘qimachilik ipligi (40/1)",
    sku: "SKU-YARN401",
    narx: "3 200 000",
    ombor: "18 tonna",
    rasm: "/images/catalog-yarn.svg",
  },
  {
    nomi: "Konstruksiya profili 6m",
    sku: "SKU-PR606",
    narx: "1 150 000",
    ombor: "860 ta",
    rasm: "/images/catalog-profile.svg",
  },
] as const;
