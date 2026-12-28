import React from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../../context/AppContext.jsx';
import { ScrollReveal } from '../../components/common/ScrollReveal.jsx';
import {
  CheckCircle,
  Target,
  Compass,
  ShieldCheck,
  HeartHandshake,
  Leaf,
  Layers,
  ShoppingBag,
  MapPin,
  Phone,
  Mail,
  Clock,
  ExternalLink,
  MessageCircle,
  Building,
} from 'lucide-react';

export const AboutPage = () => {
  const { openOrderModal, settings } = useApp();

  return (
    <div className="bg-white overflow-x-hidden">
      {/* 1. PAGE HEADER */}
      <section className="bg-[#F3F5F4] border-b border-[#D8DFDC] py-12 lg:py-16">
        <ScrollReveal direction="up" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <div className="w-10 h-0.5 bg-[#C58B2B]" />
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#123F2E] max-w-3xl leading-tight">
            Dedikasi Menghadirkan Ikan Lele Berkualitas & Terpercaya
          </h1>
          <p className="text-sm sm:text-base text-[#52605C] max-w-2xl leading-relaxed">
            Mengenal komitmen LeleQu dalam mengelola budidaya perikanan air tawar melalui
            standar perawatan kolam yang terencana, higienis, dan transparan.
          </p>
        </ScrollReveal>
      </section>

      {/* 2. COMPANY STORY */}
      <section className="py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <ScrollReveal direction="left" className="lg:col-span-6 space-y-5">
              <h2 className="text-2xl sm:text-3xl font-bold text-[#123F2E] tracking-tight">
                Berawal dari Kepedulian Terhadap Mutu dan Kesegaran Ikan Lele
              </h2>
              <div className="space-y-4 text-sm sm:text-base text-[#52605C] leading-relaxed">
                <p>
                  LeleQu hadir dengan misi sederhana namun mendasar: menyediakan ikan lele segar
                  yang terjamin kebersihannya, tidak berbau lumpur, dan memiliki bobot daging yang padat.
                  Kebutuhan pasar dan warung makan akan lele berkualitas menuntut pengelolaan kolam
                  yang cermat dari awal tebar hingga masa panen.
                </p>
                <p>
                  Melalui pengelolaan kolam yang terencana, kami mengontrol secara rutin parameter
                  air, kebersihan dasar kolam, dan asupan pakan bernutrisi tinggi. Ikan lele
                  yang dibesarkan di fasilitas kami mendapatkan ruang gerak yang cukup dan lingkungan yang sehat.
                </p>
                <div className="p-4 rounded-r-lg bg-[#FBF5E6] border-l-4 border-[#C58B2B] text-sm text-[#926411] leading-relaxed">
                  Kami melayani pelanggan secara langsung dengan sistem <strong>Pickup Only</strong> di lokasi kolam.
                  Pelanggan dapat menentukan jadwal kedatangan, melihat langsung kondisi ikan lele yang aktif,
                  dan menyaksikan proses penimbangan yang transparan.
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal direction="right" delay={0.08} className="lg:col-span-6 space-y-3">
              <div className="aspect-4/3 rounded-lg overflow-hidden border border-[#D8DFDC] bg-[#F3F5F4]">
                <img
                  src="/assets/foto/kolam_lele_tok_18245844.jpeg"
                  alt="Fasilitas Kolam LeleQu"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
              <p className="text-xs text-[#52605C]">
                Area kolam budidaya dan pemeliharaan ikan lele LeleQu di Bobotsari, Purbalingga.
              </p>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* 3. VISION & MISSION */}
      <section className="bg-[#F3F5F4] py-16 lg:py-20 border-y border-[#D8DFDC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Vision */}
            <ScrollReveal direction="left" className="p-8 rounded-lg bg-white border border-[#D8DFDC] space-y-4">
              <div className="flex items-center gap-2.5 text-[#123F2E]">
                <Target className="w-5 h-5 text-[#C58B2B]" />
                <h3 className="text-xl font-bold">Visi Perusahaan</h3>
              </div>
              <p className="text-sm sm:text-base text-[#52605C] leading-relaxed">
                Menjadi penyedia produk ikan lele air tawar terpercaya yang dikenal luas
                karena kualitas daging terbaik, kebersihan terjamin, dan pelayanan pemesanan
                langsung yang memuaskan pelanggan.
              </p>
            </ScrollReveal>

            {/* Mission */}
            <ScrollReveal direction="right" delay={0.08} className="p-8 rounded-lg bg-white border border-[#D8DFDC] space-y-4">
              <div className="flex items-center gap-2.5 text-[#123F2E]">
                <Compass className="w-5 h-5 text-[#C58B2B]" />
                <h3 className="text-xl font-bold">Misi Perusahaan</h3>
              </div>
              <ul className="space-y-3 text-sm text-[#52605C]">
                <li className="flex items-start gap-2.5">
                  <CheckCircle className="w-4 h-4 text-[#1B6044] shrink-0 mt-0.5" />
                  <span>Menerapkan standar perawatan kolam dan sanitasi air secara berkala.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle className="w-4 h-4 text-[#1B6044] shrink-0 mt-0.5" />
                  <span>Menyediakan ikan lele segar bebas bau lumpur melalui proses pembersihan yang higienis.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle className="w-4 h-4 text-[#1B6044] shrink-0 mt-0.5" />
                  <span>Memberikan pelayanan penimbangan jujur dan kemudahan pemesanan ambil langsung di kolam.</span>
                </li>
              </ul>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* 4. COMPANY VALUES */}
      <section className="py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <ScrollReveal direction="up" className="space-y-2 max-w-2xl">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#123F2E] tracking-tight">
              Nilai Utama Pelayanan LeleQu
            </h2>
            <p className="text-sm sm:text-base text-[#52605C]">
              Standar operasional yang kami pegang untuk setiap pesanan eceran maupun mitra kuliner.
            </p>
          </ScrollReveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 pt-6 border-t border-[#D8DFDC]">
            <ScrollReveal direction="up" delay={0} className="space-y-2">
              <div className="flex items-center gap-2 text-[#123F2E]">
                <ShieldCheck className="w-4 h-4 text-[#1B6044]" />
                <h4 className="text-sm font-bold">Kualitas Terjaga</h4>
              </div>
              <p className="text-sm text-[#52605C] leading-relaxed">
                Ikan lele sehat, lincah, berdaging padat, dan dipuasakan sebelum penimbangan.
              </p>
            </ScrollReveal>

            <ScrollReveal direction="up" delay={0.07} className="space-y-2">
              <div className="flex items-center gap-2 text-[#123F2E]">
                <HeartHandshake className="w-4 h-4 text-[#1B6044]" />
                <h4 className="text-sm font-bold">Kejujuran Timbangan</h4>
              </div>
              <p className="text-sm text-[#52605C] leading-relaxed">
                Proses timbang terbuka langsung di hadapan pelanggan saat pengambilan di kolam.
              </p>
            </ScrollReveal>

            <ScrollReveal direction="up" delay={0.14} className="space-y-2">
              <div className="flex items-center gap-2 text-[#123F2E]">
                <Leaf className="w-4 h-4 text-[#1B6044]" />
                <h4 className="text-sm font-bold">Alami & Bersih</h4>
              </div>
              <p className="text-sm text-[#52605C] leading-relaxed">
                Air kolam dirawat bersih tanpa menggunakan bahan kimia berbahaya.
              </p>
            </ScrollReveal>

            <ScrollReveal direction="up" delay={0.21} className="space-y-2">
              <div className="flex items-center gap-2 text-[#123F2E]">
                <Layers className="w-4 h-4 text-[#1B6044]" />
                <h4 className="text-sm font-bold">Pelayanan Terjadwal</h4>
              </div>
              <p className="text-sm text-[#52605C] leading-relaxed">
                Penyiapan pesanan sesuai waktu pengambilan yang Anda sepakati.
              </p>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* 5. LOKASI & PETA KOLAM */}
      <section id="lokasi" className="bg-[#F3F5F4] border-t border-[#D8DFDC] py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <ScrollReveal direction="up" className="space-y-3 max-w-2xl">
            <div className="w-10 h-0.5 bg-[#C58B2B]" />
            <h2 className="text-2xl sm:text-3xl font-bold text-[#123F2E] tracking-tight">
              Lokasi & Operasional Kolam
            </h2>
            <p className="text-sm sm:text-base text-[#52605C] leading-relaxed">
              Kunjungi langsung fasilitas budidaya LeleQu untuk pengambilan pesanan (Pickup Only) dan penimbangan terbuka.
            </p>
          </ScrollReveal>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            {/* Embedded Google Map */}
            <ScrollReveal
              direction="left"
              className="lg:col-span-7 bg-white rounded-lg border border-[#D8DFDC] overflow-hidden h-full flex"
            >
              <iframe
                title="Peta Lokasi Budidaya LeleQu"
                src="https://maps.google.com/maps?q=Bobotsari,+Purbalingga,+Jawa+Tengah&t=&z=14&ie=UTF8&iwloc=&output=embed"
                className="w-full h-80 lg:h-full min-h-[320px] border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </ScrollReveal>

            {/* Info Lokasi & Jam Operasional */}
            <ScrollReveal direction="right" delay={0.08} className="lg:col-span-5 space-y-6">
              <div className="bg-white rounded-lg p-6 border border-[#D8DFDC] space-y-4 text-xs">
                <div className="space-y-1 p-3.5 rounded-r-lg bg-[#FBF5E6] border border-[#C58B2B]/30 border-l-4 border-l-[#C58B2B]">
                  <span className="font-bold text-[#926411] flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-[#C58B2B]" />
                    Titik Pengambilan / Penimbangan (Pickup Only)
                  </span>
                  <p className="text-[#926411]/90 leading-relaxed pl-5">
                    {settings.pickup_address}
                  </p>
                </div>

                <div className="space-y-1 p-3.5 rounded-lg bg-[#F3F5F4] border border-[#D8DFDC]">
                  <span className="font-semibold text-[#123F2E] flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 text-[#1B6044]" />
                    Jadwal Operasional Kolam
                  </span>
                  <p className="text-[#18201E] font-medium pl-5">
                    Senin – Minggu: 06:00 – 18:00 WIB
                  </p>
                  <p className="text-[#52605C] pl-5">
                    Penimbangan & pengambilan sore mulai 15:30 WIB
                  </p>
                </div>
              </div>

              <div className="bg-[#123F2E] text-white rounded-lg p-6 space-y-4">
                <div className="space-y-1">
                  <h4 className="text-sm font-bold text-white flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-[#C58B2B]" />
                    <span>Peta Lokasi Budidaya LeleQu</span>
                  </h4>
                  <p className="text-xs text-white/75 pl-6">
                    Bobotsari, Purbalingga, Jawa Tengah
                  </p>
                </div>
                <a
                  href="https://maps.google.com/?q=Bobotsari+Purbalingga"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-2.5 px-4 rounded-lg bg-[#C58B2B] hover:bg-[#B07A22] text-xs font-bold text-[#123F2E] inline-flex items-center justify-center gap-1.5 transition-colors"
                >
                  <span>Buka Petunjuk Arah di Maps</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>  

      {/* 6. CALL TO ACTION */}
      <section className="bg-white border-t border-[#D8DFDC] py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal direction="up" className="rounded-lg bg-[#123F2E] text-white p-8 sm:p-10 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="space-y-2.5 max-w-2xl">
              <h3 className="text-2xl font-bold text-white tracking-tight">
                Ingin Memesan Ikan Lele Segar?
              </h3>
              <p className="text-sm sm:text-base text-white/80 leading-relaxed">
                Gunakan formulir pemesanan online kami dan jadwalkan pengambilan langsung di lokasi kolam LeleQu.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <button
                onClick={() => openOrderModal()}
                className="px-5 py-3 rounded-lg bg-[#C58B2B] hover:bg-[#B07A22] text-[#123F2E] font-bold text-sm transition-colors flex items-center gap-2"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>Formulir Pesan Lele</span>
              </button>
              <Link
                to="/products"
                className="px-5 py-3 rounded-lg bg-transparent hover:bg-white/10 text-white font-semibold text-sm border border-white/25 transition-colors"
              >
                Lihat Katalog Produk
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
};