import { Link } from 'react-router-dom';
import { formatPKR } from '../i18n/translations';
import { useStore } from '../context/StoreContext';
import type { PublicProduct } from '../types';
import { ProductVisual } from './ProductVisual';

interface ProductCardProps {
  product: PublicProduct;
}

export function ProductCard({ product }: ProductCardProps) {
  const { language, t } = useStore();
  const title = language === 'ur' ? product.nameUr : product.name;
  const categoryLabel =
    language === 'ur' ? product.categoryNameUr : product.categoryName;
  const isOutOfStock = product.totalStock <= 0;
  const hasDiscount = Boolean(product.oldPrice && product.oldPrice > product.sellingPrice);

  let statusTag: { label: string; tone: string } | null = null;
  if (isOutOfStock) {
    statusTag = {
      label: t('badgeOutOfStock'),
      tone: 'bg-[#1F2937] text-white',
    };
  } else if (hasDiscount) {
    statusTag = {
      label: t('badgeSale'),
      tone: 'bg-[#B8924A] text-[#0F1B2D]',
    };
  } else if (product.newArrival) {
    statusTag = {
      label: t('badgeNew'),
      tone: 'bg-[#0F1B2D] text-white',
    };
  }

  return (
    <Link
      to={`/product/${product.slug}`}
      className="group block bg-white rounded-[12px] border border-[#E5E1D8] overflow-hidden transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_6px_20px_rgba(15,27,45,0.08)]"
    >
      <div className="relative aspect-[4/3] bg-[#F4F1EA] overflow-hidden">
        <ProductVisual
          src={product.images[0]}
          visualKey={product.visualKey}
          alt={title}
          accentHex={product.colors[0]?.hex}
          className="transition-transform duration-300 group-hover:scale-[1.03]"
        />
        {statusTag && (
          <span
            className={`absolute top-3 start-3 px-2.5 py-0.5 rounded-full text-[11px] font-semibold tracking-wide ${statusTag.tone}`}
          >
            {statusTag.label}
          </span>
        )}
      </div>

      <div className="p-4 flex flex-col gap-2">
        <div className="text-[12px] text-[#6B7280] truncate">{categoryLabel}</div>
        <h3 className="text-[15px] font-semibold text-[#1F2937] leading-snug line-clamp-2 min-h-[2.6rem] group-hover:text-[#0F1B2D]">
          {title}
        </h3>

        <div className="flex items-center justify-between pt-1">
          <div className="flex items-baseline gap-2 tabular-nums">
            <span className="text-[15px] font-semibold text-[#0F1B2D]">
              {formatPKR(product.sellingPrice)}
            </span>
            {hasDiscount && product.oldPrice && (
              <span className="text-[12px] text-[#6B7280] line-through">
                {formatPKR(product.oldPrice)}
              </span>
            )}
          </div>

          <div className="flex items-center gap-1" aria-label="Available colors">
            {product.colors.slice(0, 3).map((c) => (
              <span
                key={c.name}
                title={language === 'ur' ? c.nameUr : c.name}
                className="w-3 h-3 rounded-full border border-[#E5E1D8]"
                style={{ backgroundColor: c.hex }}
              />
            ))}
          </div>
        </div>
      </div>
    </Link>
  );
}
