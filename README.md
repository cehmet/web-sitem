# DevBlog — Yazılım Geliştirici Bloğu

React ve Vite ile oluşturulmuş modern bir blog sitesi.

## Başlangıç

### Gereksinimler
- Node.js 18+
- npm veya yarn

### Kurulum

```bash
npm install
```

### Geliştirme Sunucusu

```bash
npm run dev
```

Tarayıcıda [http://localhost:5173](http://localhost:5173) adresini açın.

### Production Build

```bash
npm run build
```

### Önizleme

```bash
npm run preview
```

## Özellikler
- React 18 + Vite
- React Router ile sayfa yönlendirme
- Modern, koyu temalı arayüz
- Responsive tasarım
- Blog listesi ve detay sayfaları
- Hakkımda sayfası

## Proje Yapısı

```
src/
├── components/   # Layout vb. bileşenler
├── data/         # Blog yazıları (posts.js)
├── pages/        # Ana sayfa, yazı detayı, hakkımda
├── App.jsx
├── main.jsx
└── index.css
```

Yeni blog yazısı eklemek için `src/data/posts.js` dosyasına bir nesne ekleyin.
