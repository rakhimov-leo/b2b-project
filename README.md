# UzTrade B2B

GitHub portfolio uchun tayyorlangan **B2B korporativ savdo** interfeysi: bosh sahifa, mahsulot katalogi, kirish (UI) va boshqaruv paneli. Ma’lumotlar hozircha statik demo; keyinroq o‘z backend-ingizni (REST, GraphQL) ulashingiz mumkin.

## Texnologiyalar

- [Next.js](https://nextjs.org) (App Router)
- TypeScript
- Tailwind CSS v4

## O‘rnatish

```bash
npm install
npm run dev
```

Brauzerda oching: [http://localhost:3031](http://localhost:3031)

## Skriptlar

| Buyruq        | Ma’nosi              |
| ------------- | -------------------- |
| `npm run dev` | rivojlantirish serveri |
| `npm run build` | production build   |
| `npm run start` | builddan keyin ishga tushirish |
| `npm run lint`  | ESLint               |

## Loyiha tuzilishi

- `src/app/(site)/` — marketing qismi (bosh sahifa, katalog, kirish)
- `src/app/dashboard/` — B2B kabinet (sidebar, KPI kartochkalar, buyurtmalar jadvali)
- `src/lib/demo-data.ts` — namuna ma’lumotlar
- `src/components/` — header, footer, holat pill

## GitHubga yuklash

```bash
git init
git add .
git commit -m "Initial commit: UzTrade B2B demo"
git branch -M main
git remote add origin <sizning-repo-URL>
git push -u origin main
```

Keyin GitHubda yangi repository yaratib, yuqoridagi `origin` manzilini o‘z repoyingiz bilan almashtiring.

## Eslatma

Autentifikatsiya va ma’lumotlar bazasi **yo‘q** — bu faqat UI va yo‘nalishlar namunasi.

## Muammo: `npm install` va sertifikat

Agar `UNABLE_TO_VERIFY_LEAF_SIGNATURE` xatosi chiqsa, odatda korporativ proxy yoki TLS tekshiruvi sabab bo‘ladi. Boshqa tarmoqda urinib ko‘ring yoki tarmoq/admin sozlamalariga mos SSL sertifikatini tizimga qo‘shing (`NODE_EXTRA_CA_CERTS` yoki korporativ root CA).
