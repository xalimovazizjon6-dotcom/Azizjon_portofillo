# Azizjon Xalimov — Portfolio

Statik (build talab qilmaydigan) HTML/CSS/JavaScript portfolio sayti.

## Ochish
- Eng oddiy: `index.html` faylini brauzerda ikki marta bosib oching.
- Yoki lokal serverda: `python3 -m http.server 8000` → http://localhost:8000
- Deploy: butun papkani Netlify / Vercel / GitHub Pages ga yuklang (build kerak emas).

## Tuzilma
- `index.html` — sahifa tuzilmasi (semantik HTML, SEO teglar)
- `assets/css/style.css` — dizayn, dark/light, animatsiyalar, responsive
- `assets/js/config.js` — **markaziy kontakt konfiguratsiyasi** (Telegram, Instagram, telefon, email, manzil)
- `assets/js/data.js` — barcha matnlar (tarjimalar), loyihalar, ko'nikmalar, tech stack
- `assets/js/main.js` — interaktivlik (tema, menyu, modal, lightbox, zarrachalar, forma)
- `assets/images/` — `hero-portrait.jpg`, `about-workspace.jpg` (asl rasmlar, faqat web uchun o'lchami kichraytirilgan)

## Kontaktlarni o'zgartirish
Faqat `assets/js/config.js` ni tahrirlang — barcha tugmalar (navbar, hero, contact, footer) shu yerdan yangilanadi.
**Email haqida:** konfiguratsiyada `xalimovazizjon6@gmail.com` ishlatilgan. Agar to'g'ri email boshqacha yozilsa (masalan `xalimovazizjon6@gmail.com`), `config.js` dagi `email` qatorini tuzating.

## Til qo'shish
`assets/js/data.js` ichida `I18N.ru = {...}` yoki `I18N.en = {...}` qo'shing (`I18N.uz` bilan bir xil kalitlar), `main.js` dagi `LANG` ni o'zgartiring yoki til tugmasi qo'shing.

## Contact forma
Backend ulanmagan. Tugma Gmail yozish oynasini ochadi va "yuborildi" deb yolg'on aytmaydi. Haqiqiy yuborish uchun Formspree / Web3Forms kabi xizmatni `main.js` dagi submit handlerga ulang (API kalitni frontendga yashirin qo'ymang).

## React + Vite varianti
Loyiha tashqi paketlarsiz ishlaydi. Agar React/Vite kerak bo'lsa: `npm create vite@latest` → `npm install` → `npm run dev` → `npm run build`, va `data.js`/`config.js`/`style.css` ni qayta ishlatish mumkin.
