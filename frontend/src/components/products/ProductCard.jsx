import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { useApp } from '../../context/AppContext.jsx';
import { Eye, ShoppingBag } from 'lucide-react';

export const ProductCard = ({ product }) => {
  const { setSelectedProduct } = useApp();
  const navigate = useNavigate();

  const formatRupiah = (val) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      maximumFractionDigits: 0,
    }).format(val);
  };

  const handleOrder = (e) => {
    e.stopPropagation();
    navigate('/order', { state: { product } });
  };

  return (
    <motion.div
      whileHover={{ y: -2 }}
      transition={{ duration: 0.18, ease: 'easeOut' }}
      onClick={() => setSelectedProduct(product)}
      className="group bg-white rounded-2xl border border-neutral-200 hover:border-[#78B98B] overflow-hidden shadow-xs hover:shadow-md transition-all flex flex-col cursor-pointer h-full"
    >
      {/* Image container */}
      <div className="relative aspect-16/10 overflow-hidden bg-[#F3F5F4] border-b border-[#D8DFDC]">
        <img
          src={product.image_url}
          alt={product.name}
          loading="lazy"
          decoding="async"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover object-center"
          onError={(e) => {
            e.target.src = '/assets/foto/Ikan_lele_segar_5b6a360e.jpg';
          }}
        />
      </div>
      <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
        <div className="space-y-2">
          <h3 className="text-base font-bold text-[#202923] group-hover:text-[#1B6044] transition-colors line-clamp-2 leading-snug">
            {product.name}
          </h3>

          <p className="text-sm text-[#52605C] line-clamp-2 leading-relaxed">
            {product.description}
          </p>

          {product.min_order && (
            <div className="pt-1">
              <span className="inline-block px-2 py-0.5 rounded bg-[#FBF5E6] border border-[#C58B2B]/30 text-xs font-medium text-[#926411]">
                Min. pemesanan: {product.min_order}
              </span>
            </div>
          )}
        </div>

        {/* Pricing & Actions */}
        <div className="pt-4 border-t border-[#D8DFDC] flex items-center justify-between gap-3">
          <div>
            <div className="text-base font-bold text-[#123F2E] font-mono tabular-nums">
              {formatRupiah(product.price_per_kg)}
              <span className="text-xs font-medium text-[#52605C]"> / kg</span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setSelectedProduct(product)}
              className="p-2 text-[#6B786F] hover:text-[#1B6044] hover:bg-[#E8F3E9] rounded-xl transition-colors border border-neutral-200"
              title="Lihat Detail Produk"
              aria-label="Lihat Detail Produk"
            >
              <Eye className="w-4 h-4" />
            </button>
            <button
              onClick={handleOrder}
              className="flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold bg-[#1B6044] text-white hover:bg-[#123F2E] rounded-xl transition-colors cursor-pointer"
            >
              <ShoppingBag className="w-3.5 h-3.5" />
              <span>Pesan</span>
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
};
