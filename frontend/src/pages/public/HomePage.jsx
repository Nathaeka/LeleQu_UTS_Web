// Assisted-by: Antigravity:gemini-4-argon (2026-12-27)
import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { useApp } from '../../context/AppContext.jsx';
import { ProductCard } from '../../components/products/ProductCard.jsx';
import { ArticleCard } from '../../components/articles/ArticleCard.jsx';
import { ScrollReveal } from '../../components/common/ScrollReveal.jsx';
import { FallingCatfishAnimation } from '../../components/animations/FallingCatfishAnimation.jsx';
import RouletteNumber from '../../components/common/RouletteNumber.jsx';
import {
  ArrowRight,
  ShieldCheck,
  Droplets,
  Activity,
  CheckCircle2,
  Fish,
  ShoppingBag,
  MapPin,
  Clock,
} from 'lucide-react';

const parseStatParts = (rawValue, fallbackNum, fallbackSuffix) => {
  const match = String(rawValue || '').trim().match(/^(\d+)\s*(.*)$/);
  if (!match) {
    return { value: fallbackNum, suffix: fallbackSuffix };
  }
  return { value: Number(match[1]), suffix: match[2] || '' };
};

export const HomePage = () => {
  const { products, articles, settings, openOrderModal } = useApp();
  const navigate = useNavigate();

  // Featured 3 products
  const featuredProducts = products.slice(0, 3);
  // Latest 3 published articles
  const latestArticles = articles.filter((a) => a.status === 'published').slice(0, 3);

  const handleSelectArticle = (art) => {
    navigate(`/articles/${art.slug}`);
  };

  const statItems = [
    {
      ...parseStatParts(settings.stat_ponds, 9, '+ Kolam'),
      duration: 1500,
      label: 'Kolam Pengelolaan Aktif',
      desc: 'Pengawasan kualitas air dan kebersihan rutin',
    },
    {
      ...parseStatParts(settings.stat_harvest, 1, '+ Ton/Bulan'),
      duration: 1800,
      label: 'Kapasitas Panen Bulanan',
      desc: 'Pasokan konsisten untuk rumah makan dan keluarga',
    },
    {
      ...parseStatParts(settings.stat_orders, 150, '+ Pesanan'),
      duration: 2100,
      label: 'Pesanan Terlayani',
      desc: 'Mitra warung pecel lele dan usaha katering',
    },
    {
      ...parseStatParts(settings.stat_quality, 100, '% Higienis'),
      duration: 1600,
      label: 'Higienis & Segar',
      desc: 'Ikan hidup bugar ditimbang langsung di depan pemesan',
    },
  ];

  return (
    <div className="bg-white">
      {/* 1. HERO SECTION */}
      <section className="relative min-h-[580px] lg:min-h-[640px] flex items-center bg-[#123F2E] text-white overflow-hidden">
        {/* Background Image with Scrim */}
        <div className="absolute inset-0 z-0">
          <img
            src="/assets/foto/kolam_lele_8e878a5c.jpeg"
            alt="Kolam Budidaya LeleQu"
            fetchPriority="high"
            decoding="async"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover object-center scale-105 opacity-35"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#123F2E] via-[#123F2E]/90 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#123F2E] via-transparent to-black/20" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 w-full">
          <div className="max-w-2xl space-y-6">
            {/* Editorial Kicker */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 backdrop-blur-md text-xs font-semibold text-[#78B98B] border border-white/15">
              <span className="w-2 h-2 rounded-full bg-[#78B98B]" />
              <span>Budidaya & Pengelolaan Kolam Ikan Lele Segar</span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white leading-tight">
              Dibudidayakan dengan Baik, <br className="hidden sm:inline" />
              Dihadirkan dengan Kualitas.
            </h1>

            <p className="text-base sm:text-lg text-neutral-200 leading-relaxed max-w-xl">
              LeleQu menghadirkan produk ikan lele berkualitas melalui pengelolaan
              budidaya kolam yang terencana, standar kualitas yang terjaga, serta pembersihan
              higienis sebelum penimbangan langsung di kolam.
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                onClick={() => openOrderModal()}
                className="px-6 py-3.5 rounded-xl bg-[#78B98B] hover:bg-[#78B98B]/90 text-[#123F2E] font-bold text-sm flex items-center gap-2 shadow-lg transition-all active:scale-[0.98] cursor-pointer"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>Pesan Lele (Pickup Only)</span>
              </button>
              <Link
                to="/products"
                className="px-6 py-3.5 rounded-xl bg-white/10 hover:bg-white/20 text-white font-semibold text-sm border border-white/20 backdrop-blur-xs transition-colors"
              >
                Jelajahi Produk
              </Link>
            </div>

            {/* Highlights bullet tags */}
            <div className="pt-4 flex flex-wrap items-center gap-y-2 gap-x-6 text-xs text-neutral-300 font-medium">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#78B98B]" />
                <span>Bebas Bau Lumpur & Daging Padat</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#78B98B]" />
                <span>Pemberokan Air Mengalir 24 Jam</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#78B98B]" />
                <span>Ambil Langsung di Lokasi Kolam</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. FEATURED PRODUCTS SECTION */}
      <section className="bg-white py-16 lg:py-20 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal direction="up" className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div className="space-y-2 max-w-2xl">
              <span className="text-xs font-bold tracking-wider uppercase text-[#1B6044]">
                Katalog Pilihan
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#123F2E] tracking-tight">
                Produk Ikan Lele Segar & Olahan
              </h2>
              <p className="text-sm sm:text-base text-[#6B786F]">
                Pilihan ukuran sortir untuk kebutuhan konsumsi harian, kemasan frozen vacuum, hingga fillet tanpa duri.
              </p>
            </div>

            <Link
              to="/products"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1B6044] hover:text-[#123F2E] transition-colors shrink-0"
            >
              <span>Lihat semua produk</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredProducts.map((prod, idx) => (
              <ScrollReveal key={prod.id} direction="up" delay={idx * 0.08}>
                <ProductCard product={prod} />
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 3. OPERATIONAL METRICS (ROULETTE) & FALLING CATFISH SECTION */}
      <section className="bg-[#123F2E] text-white border-y border-[#1B6044]/40 py-16 lg:py-24 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            {/* Left: Falling Catfish into Woven Basket Animation */}
            <div className="lg:col-span-7">
              <FallingCatfishAnimation className="shadow-lg" />
            </div>

            {/* Right: Vertical Metrics Stack with RouletteNumber */}
            <div className="lg:col-span-5 divide-y divide-white/15">
              {statItems.map((stat, idx) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, x: -32 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.55, delay: idx * 0.08, ease: 'easeOut' }}
                  className="py-5 first:pt-0 space-y-1"
                >
                  <div className="w-6 h-0.5 bg-[#78B98B] mb-2" />
                  <div className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
                    <RouletteNumber
                      value={stat.value}
                      duration={stat.duration}
                      suffix={stat.suffix}
                      suffixClassName="text-xl sm:text-2xl font-sans font-bold text-[#78B98B]"
                    />
                  </div>
                  <div className="text-sm font-semibold text-[#E8F3E9]">
                    {stat.label}
                  </div>
                  <p className="text-xs text-white/75 leading-relaxed">
                    {stat.desc}
                  </p>
                </motion.div>
              ))}

              <motion.div
                initial={{ opacity: 0, x: -32 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.55, delay: 0.35, ease: 'easeOut' }}
                className="pt-6"
              >
                <Link
                  to="/about"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl border border-white/25 hover:bg-white/10 text-white text-xs sm:text-sm font-semibold transition-colors"
                >
                  <span>Pelajari Profil LeleQu</span>
                  <ArrowRight className="w-4 h-4 text-[#78B98B]" />
                </Link>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. PICKUP ONLY FLOW SECTION */}
      <section className="bg-[#F8FAF6] border-b border-neutral-200 py-16 lg:py-20 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            <ScrollReveal direction="left" className="lg:col-span-4 space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-[#1B6044] text-white text-xs font-bold">
                <MapPin className="w-3.5 h-3.5" />
                <span>Ketentuan Pemesanan: Pickup Only</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#123F2E] tracking-tight">
                Pengambilan Ikan Lele Langsung di Tempat
              </h2>
              <div className="p-3.5 rounded-r-xl bg-[#E8F3E9] border-l-4 border-[#1B6044] text-sm text-[#123F2E] leading-relaxed">
                Seluruh pesanan LeleQu diambil langsung di lokasi kolam kami. Saat ini kami belum menyediakan layanan pengantaran guna memastikan kondisi ikan tetap segar dan timbangan transparan.
              </div>
              <div className="pt-2">
                <button
                  onClick={() => openOrderModal()}
                  className="px-5 py-2.5 bg-[#1B6044] hover:bg-[#123F2E] text-white text-sm font-semibold rounded-xl inline-flex items-center gap-2 transition-colors cursor-pointer"
                >
                  <ShoppingBag className="w-4 h-4" />
                  <span>Buat Pesanan Sekarang</span>
                </button>
              </div>
            </ScrollReveal>

            <ScrollReveal
              direction="right"
              delay={0.08}
              className="lg:col-span-8 bg-white rounded-2xl border border-neutral-200 grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-neutral-200 shadow-xs"
            >
              <div className="p-6 space-y-2.5">
                <div className="flex items-center gap-2 text-sm font-bold text-[#123F2E]">
                  <Clock className="w-4 h-4 text-[#1B6044]" />
                  <span>1. Tentukan Jadwal</span>
                </div>
                <p className="text-sm text-[#6B786F] leading-relaxed">
                  Pilih produk, jumlah kilogram, serta tanggal dan perkiraan jam pengambilan melalui formulir pemesanan.
                </p>
              </div>

              <div className="p-6 space-y-2.5">
                <div className="flex items-center gap-2 text-sm font-bold text-[#123F2E]">
                  <ShieldCheck className="w-4 h-4 text-[#1B6044]" />
                  <span>2. Persiapan di Kolam</span>
                </div>
                <p className="text-sm text-[#6B786F] leading-relaxed">
                  Tim kolam menyiapkan ikan segar hidup dari bak pemberokan atau kemasan frozen sesuai pesanan Anda.
                </p>
              </div>

              <div className="p-6 space-y-2.5">
                <div className="flex items-center gap-2 text-sm font-bold text-[#123F2E]">
                  <MapPin className="w-4 h-4 text-[#1B6044]" />
                  <span>3. Timbang & Ambil</span>
                </div>
                <p className="text-sm text-[#6B786F] leading-relaxed">
                  Proses penimbangan dilakukan langsung di hadapan Anda di area kolam LeleQu Bobotsari.
                </p>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* 5. ABOUT & QUALITY STANDARDS SECTION */}
      <section className="bg-white py-16 lg:py-20 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <ScrollReveal direction="left" className="lg:col-span-5">
              <div className="aspect-4/3 rounded-2xl overflow-hidden border border-neutral-200 bg-[#F8FAF6] shadow-sm">
                <img
                  src="/assets/foto/kolam_lele_tok_18245844.jpeg"
                  alt="Fasilitas Kolam LeleQu"
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
            </ScrollReveal>

            <ScrollReveal direction="right" delay={0.08} className="lg:col-span-7 space-y-5">
              <span className="text-xs font-bold tracking-wider uppercase text-[#1B6044]">
                Mengenal LeleQu
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#123F2E] tracking-tight">
                Pengelolaan Budidaya Terukur untuk Kepastian Mutu
              </h2>

              <p className="text-sm sm:text-base text-[#6B786F] leading-relaxed">
                LeleQu hadir untuk memberikan kepastian pasokan bagi pelaku usaha kuliner dan
                konsumen rumah tangga. Kami menerapkan pemilahan ukuran secara berkala agar laju
                pertumbuhan ikan seragam, daya tahan terjaga, dan daging tetap padat saat diolah.
              </p>

              <p className="text-sm sm:text-base text-[#6B786F] leading-relaxed">
                Sebelum diserahkan kepada pembeli, seluruh ikan melalui tahapan karantina dan
                pemberokan dengan air bersih mengalir. Langkah ini memastikan rasa daging gurih
                alami dan bebas dari aroma lumpur.
              </p>

              <div className="pt-2">
                <Link
                  to="/about"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1B6044] hover:text-[#123F2E] transition-colors"
                >
                  <span>Pelajari profil lengkap LeleQu</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </ScrollReveal>
          </div>

          {/* Quality Specifications Grid */}
          <div className="mt-14 pt-12 border-t border-neutral-200 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            <ScrollReveal direction="up" delay={0} className="space-y-2">
              <div className="flex items-center gap-2 text-[#123F2E]">
                <Droplets className="w-4 h-4 text-[#1B6044]" />
                <h3 className="text-sm font-bold">Bebas Bau Lumpur</h3>
              </div>
              <p className="text-sm text-[#6B786F] leading-relaxed">
                Pemberokan air bersih mengalir membersihkan saluran pencernaan lele sebelum penimbangan.
              </p>
            </ScrollReveal>

            <ScrollReveal direction="up" delay={0.07} className="space-y-2">
              <div className="flex items-center gap-2 text-[#123F2E]">
                <Activity className="w-4 h-4 text-[#1B6044]" />
                <h3 className="text-sm font-bold">Pakan Bernutrisi</h3>
              </div>
              <p className="text-sm text-[#6B786F] leading-relaxed">
                Pemberian pelet berprotein tinggi secara terjadwal menghasilkan daging padat dan tidak lembek.
              </p>
            </ScrollReveal>

            <ScrollReveal direction="up" delay={0.14} className="space-y-2">
              <div className="flex items-center gap-2 text-[#123F2E]">
                <Fish className="w-4 h-4 text-[#1B6044]" />
                <h3 className="text-sm font-bold">Ukuran Seragam</h3>
              </div>
              <p className="text-sm text-[#6B786F] leading-relaxed">
                Sortir ukuran presisi memudahkan perhitungan porsi bagi warung pecel lele dan usaha kuliner.
              </p>
            </ScrollReveal>

            <ScrollReveal direction="up" delay={0.21} className="space-y-2">
              <div className="flex items-center gap-2 text-[#123F2E]">
                <MapPin className="w-4 h-4 text-[#1B6044]" />
                <h3 className="text-sm font-bold">Timbang Transparan</h3>
              </div>
              <p className="text-sm text-[#6B786F] leading-relaxed">
                Pengambilan langsung di lokasi memungkinkan Anda memeriksa kondisi ikan saat ditimbang.
              </p>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* 6. ARTICLES PREVIEW SECTION */}
      <section className="bg-[#F8FAF6] border-t border-neutral-200 py-16 lg:py-20 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal direction="up" className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div className="space-y-2 max-w-2xl">
              <span className="text-xs font-bold tracking-wider uppercase text-[#1B6044]">
                Edukasi & Wawasan
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#123F2E] tracking-tight">
                Artikel Perikanan Air Tawar
              </h2>
              <p className="text-sm sm:text-base text-[#6B786F]">
                Catatan praktis seputar pengelolaan kolam, kualitas air, manajemen pakan, dan penanganan panen.
              </p>
            </div>

            <Link
              to="/articles"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1B6044] hover:text-[#123F2E] transition-colors shrink-0"
            >
              <span>Lihat semua artikel</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {latestArticles.map((art, idx) => (
              <ScrollReveal key={art.id} direction="up" delay={idx * 0.08}>
                <ArticleCard
                  article={art}
                  onSelect={handleSelectArticle}
                />
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 7. ORDER CTA BAND */}
      <section className="bg-white border-t border-neutral-200 py-16 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal
            direction="up"
            className="rounded-3xl bg-[#123F2E] text-white p-8 sm:p-10 flex flex-col lg:flex-row lg:items-center justify-between gap-8 shadow-lg"
          >
            <div className="space-y-3 max-w-2xl">
              <span className="inline-block text-xs font-bold tracking-wider uppercase text-[#78B98B]">
                Layanan Pemesanan Lele
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
                Pesan Ikan Lele Segar & Siap Ambil di Kolam
              </h2>
              <p className="text-sm sm:text-base text-white/80 leading-relaxed">
                Jadwalkan pengambilan Anda sekarang dan timbang ikan lele segar langsung di kolam LeleQu Bobotsari.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <button
                onClick={() => openOrderModal()}
                className="px-6 py-3.5 rounded-xl bg-[#78B98B] hover:bg-[#78B98B]/90 text-[#123F2E] font-bold text-sm flex items-center gap-2 transition-colors cursor-pointer"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>Formulir Pesan Lele</span>
              </button>
              <Link
                to="/contact"
                className="px-6 py-3.5 rounded-xl bg-white/10 hover:bg-white/20 text-white font-semibold text-sm border border-white/20 transition-colors"
              >
                Lokasi & Kontak
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
};
