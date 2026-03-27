import { Trash2, Store } from "lucide-react";

const ProductCard = ({ product, onDelete, showDelete, showSeller, onClick }) => {
  const formatPrice = (price) =>
    new Intl.NumberFormat("uz-UZ").format(price) + " so'm";

  return (
    <div
      className="group bg-card rounded-2xl overflow-hidden border border-border hover:shadow-xl hover:shadow-foreground/5 transition-all duration-500 cursor-pointer hover:-translate-y-0.5"
      onClick={onClick}
    >
      {product.image && (
        <div className="aspect-[4/5] overflow-hidden bg-muted relative">
          <img
            src={product.image}
            alt={product.name}
            loading="lazy"
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
          />
          {product.category && (
            <span className="absolute top-3 left-3 text-[10px] font-body font-semibold text-accent-foreground bg-accent/90 backdrop-blur-sm px-2.5 py-1 rounded-full uppercase tracking-wide">
              {product.category}
            </span>
          )}
          {showDelete && (
            <button
              onClick={(e) => {
                e.stopPropagation();
                onDelete?.();
              }}
              className="absolute top-3 right-3 w-8 h-8 bg-destructive/90 backdrop-blur-sm text-destructive-foreground rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity hover:bg-destructive"
            >
              <Trash2 className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      )}
      <div className="p-4">
        <h3 className="font-body font-semibold text-foreground text-sm leading-snug line-clamp-1">
          {product.name}
        </h3>
        <p className="text-primary font-display font-bold text-lg mt-1">
          {formatPrice(product.price)}
        </p>
        {showSeller && product.sellerName && (
          <div className="flex items-center gap-1.5 mt-2 text-xs text-muted-foreground font-body">
            <Store className="w-3 h-3" />
            <span className="line-clamp-1">{product.sellerName}</span>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProductCard;
