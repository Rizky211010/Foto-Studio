# 📸 PhotoStudio - Website Fotografi Profesional

Website fotografi modern dan responsif yang dibangun dengan Next.js, React, dan Tailwind CSS untuk layanan fotografi profesional di Manado, Sulawesi Utara.

![Next.js](https://img.shields.io/badge/Next.js-14-black)
![React](https://img.shields.io/badge/React-18-blue)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3-38bdf8)

## ✨ Fitur Utama

- 🎨 **Desain Modern & Responsif** - Tampilan yang menarik dan optimal di semua perangkat
- 📱 **Mobile-First Approach** - Dioptimalkan untuk pengalaman mobile yang sempurna
- 🖼️ **Portfolio Dinamis** - Galeri foto dengan filter kategori interaktif
- 📅 **Sistem Booking Online** - Form pemesanan dengan kalender terintegrasi
- � **Testimoni Klien** - Menampilkan ulasan dari klien yang puas
- ❓ **FAQ Interaktif** - Accordion untuk pertanyaan yang sering diajukan
- 🌙 **Theme Provider** - Dukungan untuk dark/light mode
- ⚡ **Animasi Smooth** - Transisi dan animasi menggunakan Framer Motion
- 🔐 **Sistem Login & Register** - Autentikasi pengguna sederhana
- � **Paket Layanan** - Pilihan paket fotografi dengan detail lengkap

## 🛠️ Teknologi yang Digunakan

| Technology | Purpose |
|---|---|
| **Next.js 14** | React framework dengan App Router |
| **TypeScript** | Type-safe JavaScript |
| **Tailwind CSS** | Utility-first CSS framework |
| **Framer Motion** | Advanced animations |
| **Shadcn/ui** | High-quality React components |
| **Lucide React** | Beautiful icons |

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ 
- pnpm (recommended) atau npm

### Installation

```bash
# Clone the repository
git clone https://github.com/yourusername/photography-studio.git
cd photography-studio

# Install dependencies
pnpm install
# or

```bash
# Clone repository
git clone https://github.com/username/photo-studio-manado.git
cd photo-studio-manado

# Install dependencies
pnpm install
# atau
npm install

# Run development server
pnpm dev
# atau
npm run dev
```

Buka [http://localhost:3000](http://localhost:3000) di browser Anda.

## 📁 Struktur Proyek

```
foto-studio/
├── app/
│   ├── globals.css          # Global styles
│   ├── layout.tsx           # Root layout
│   └── page.tsx             # Main page component
├── components/
│   ├── theme-provider.tsx   # Theme context provider
│   └── ui/                  # UI components (shadcn/ui)
│       ├── button.tsx
│       ├── card.tsx
│       ├── calendar.tsx
│       ├── dialog.tsx
│       └── ...
├── hooks/
│   ├── use-mobile.tsx       # Mobile detection hook
│   └── use-toast.ts         # Toast notification hook
├── lib/
│   └── utils.ts             # Utility functions
├── public/
│   ├── logo.png             # Logo studio
│   ├── begraund.png         # Hero background
│   └── ...
├── next.config.mjs          # Next.js configuration
├── tailwind.config.ts       # Tailwind CSS configuration
├── tsconfig.json            # TypeScript configuration
└── package.json             # Dependencies
```

## 🎯 Available Scripts

```bash
# Development server
pnpm dev

# Production build
pnpm build

# Start production server
pnpm start

# Run linting
pnpm lint
```

## 📦 Key Dependencies

- `framer-motion` - Animation library
- `@radix-ui/*` - Headless UI components
- `lucide-react` - Icon library
- `next-themes` - Theme management

## 🎨 Fitur Halaman

### 1. Beranda (Home)
- Hero section dengan background image
- Daftar layanan fotografi
- Preview portfolio (4 foto terbaru)
- Testimoni klien
- FAQ section

### 2. Portfolio
- Galeri foto lengkap dengan filter:
  - Semua
  - Pernikahan
  - Pra-Pernikahan
  - Potret
  - Produk
- Lightbox untuk melihat foto full-size

### 3. Booking
- Form pemesanan lengkap
- Kalender pemilihan tanggal
- Pilihan paket layanan
- Upload gambar referensi
- Informasi kontak studio

### 4. Login & Register
- Form login dan registrasi
- State management untuk user

## 🎨 Customization

### Mengubah Logo
Ganti file `public/logo.png` dengan logo Anda.

### Mengubah Background Hero
Ganti file `public/begraund.png` dengan gambar pilihan Anda.

### Edit Portfolio Images
Edit array `portfolioImages` di `app/page.tsx`:

```typescript
const portfolioImages = [
  {
    id: 1,
    category: "wedding",
    src: "URL_FOTO_ANDA",
    title: "Judul Foto",
  },
  // ...
]
```

## 🌐 Deployment

### Deploy ke Vercel (Recommended)

1. Push code Anda ke GitHub
2. Buka [Vercel](https://vercel.com) dan import repository
3. Vercel otomatis mendeteksi Next.js dan konfigurasi build
4. Deploy dengan satu klik!

```bash
# Atau gunakan Vercel CLI
npm i -g vercel
vercel
```

### Deploy ke Platform Lain

- **Netlify**: `netlify deploy`
- **Docker**: Buat Dockerfile untuk containerization

## 📝 Informasi Kontak

**PhotoStudio Manado**
- 📍 Alamat: Jl. Sam Ratulangi No. 88, Manado, Sulawesi Utara 95111
- 📧 Email: contact@photostudio-manado.com
- 📱 Telepon: +62 812 3456 7890
- ⏰ Jam Operasional: Senin - Sabtu (9 Pagi - 6 Sore)

## 🤝 Kontribusi

Kontribusi selalu diterima! Jika Anda ingin berkontribusi:

1. Fork repository ini
2. Buat branch fitur baru (`git checkout -b feature/AmazingFeature`)
3. Commit perubahan (`git commit -m 'Add some AmazingFeature'`)
4. Push ke branch (`git push origin feature/AmazingFeature`)
5. Buat Pull Request

## � Lisensi

This project is open source and available under the [MIT License](LICENSE).

## 👨‍� Developer

**Rizky Mema**
- GitHub: [@rizkymema](https://github.com/rizkymema)
- Email: contact@photostudio-manado.com

## 🙏 Acknowledgments

- [Next.js Documentation](https://nextjs.org/docs)
- [shadcn/ui](https://ui.shadcn.com/)
- [Tailwind CSS](https://tailwindcss.com/)
- [Unsplash](https://unsplash.com/) untuk foto-foto berkualitas tinggi
- [Lucide Icons](https://lucide.dev/)

## 📧 Support

Untuk support, email contact@photostudio-manado.com atau buka issue di GitHub.

---

⭐ **Jika Anda menyukai project ini, jangan lupa berikan star!**

**Dibuat dengan ❤️ untuk fotografer di Indonesia**
