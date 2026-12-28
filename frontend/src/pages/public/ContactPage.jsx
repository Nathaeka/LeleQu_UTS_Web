import React from 'react';
import { useApp } from '../../context/AppContext.jsx';
import { ScrollReveal } from '../../components/common/ScrollReveal.jsx';
import {
  Phone,
  Mail,
  ExternalLink,
  MessageCircle,
} from 'lucide-react';

export const ContactPage = () => {
  const { settings } = useApp();

  return (
    <div className="bg-white pb-20 overflow-x-hidden">
      {/* 1. PAGE HEADER */}
      <section className="bg-[#F3F5F4] border-b border-[#D8DFDC] py-12 lg:py-14">
        <ScrollReveal direction="up" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-3">
          <div className="w-10 h-0.5 bg-[#C58B2B]" />
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#123F2E]">
            Hubungi Kami
          </h1>
          <p className="text-sm sm:text-base text-[#52605C] max-w-2xl leading-relaxed">
            Punya pertanyaan mengenai ketersediaan lele segar atau pemesanan? Silakan hubungi tim LeleQu melalui nomor WhatsApp atau email resmi berikut.
          </p>
        </ScrollReveal>
      </section>

      {/* 2. KONTAK NOMOR HP & EMAIL */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* WhatsApp / Nomor HP */}
          <ScrollReveal direction="left" className="bg-white rounded-lg p-6 border border-[#D8DFDC] flex flex-col justify-between space-y-6">
            <div className="flex items-center gap-3.5">
              <div className="w-11 h-11 rounded-lg bg-[#123F2E] text-white flex items-center justify-center shrink-0">
                <MessageCircle className="w-5 h-5" />
              </div>
              <div>
                <span className="text-xs text-[#52605C] font-medium block">
                  Nomor HP / WhatsApp Resmi
                </span>
                <span className="text-lg font-bold text-[#123F2E] tabular-nums">
                  {settings.phone_display}
                </span>
              </div>
            </div>

            <a
              href={`https://wa.me/${settings.whatsapp}?text=${encodeURIComponent(
                'Halo LeleQu, saya ingin menanyakan informasi pemesanan dan ketersediaan ikan lele.'
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-2.5 px-4 rounded-lg bg-[#1B6044] hover:bg-[#123F2E] text-white text-sm font-semibold flex items-center justify-center gap-2 transition-colors"
            >
              <Phone className="w-4 h-4" />
              <span>Chat via WhatsApp</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </ScrollReveal>

          {/* Email */}
          <ScrollReveal direction="right" delay={0.08} className="bg-white rounded-lg p-6 border border-[#D8DFDC] flex flex-col justify-between space-y-6">
            <div className="flex items-center gap-3.5">
              <div className="w-11 h-11 rounded-lg bg-[#123F2E] text-white flex items-center justify-center shrink-0">
                <Mail className="w-5 h-5" />
              </div>
              <div>
                <span className="text-xs text-[#52605C] font-medium block">
                  Email Resmi
                </span>
                <span className="text-base font-bold text-[#123F2E] break-all">
                  {settings.email}
                </span>
              </div>
            </div>

            <a
              href={`mailto:${settings.email}`}
              className="w-full py-2.5 px-4 rounded-lg bg-[#F3F5F4] hover:bg-[#E8F3E9] text-[#123F2E] border border-[#D8DFDC] text-sm font-semibold flex items-center justify-center gap-2 transition-colors"
            >
              <Mail className="w-4 h-4 text-[#1B6044]" />
              <span>Kirim Email</span>
            </a>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
};