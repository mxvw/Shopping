import { motion, AnimatePresence } from "framer-motion";
import { X, Store, Calendar, Phone } from "lucide-react";
import { useStore } from "@/context/StoreContext";

const ProductDetailModal = ({ product, onClose, onSellerClick }) => {
  const { sellers } = useStore();

  if (!product) return null;

  const seller = sellers.find((s) => s.id === product.sellerId);
  const formatPrice = (price) =>
    new Intl.NumberFormat("uz-UZ").format(price) + " so'm";
  const formatDate = (dateStr) => {
    try {
      return new Date(dateStr).toLocaleDateString("uz-UZ", {
        year: "numeric", month: "long", day: "numeric",
      });
    } catch { return ""; }
  };

  return (
    <AnimatePresence>
      {product && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 bg-foreground/40 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            className="bg-card rounded-3xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Image */}
            {product.image && (
              <div className="relative aspect-video overflow-hidden bg-muted">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover"
                />
                <button
                  onClick={onClose}
                  className="absolute top-4 right-4 w-10 h-10 bg-foreground/20 backdrop-blur-xl text-primary-foreground rounded-full flex items-center justify-center hover:bg-foreground/40 transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
                {product.category && (
                  <span className="absolute bottom-4 left-4 text-xs font-body font-semibold text-accent-foreground bg-accent/90 backdrop-blur-sm px-3 py-1.5 rounded-full uppercase tracking-wide">
                    {product.category}
                  </span>
                )}
              </div>
            )}

            {/* Content */}
            <div className="p-6 md:p-8 overflow-y-auto max-h-[50vh]">
              <h2 className="font-display text-2xl md:text-3xl font-bold text-foreground mb-2">
                {product.name}
              </h2>
              <p className="text-primary font-display font-bold text-2xl mb-4">
                {formatPrice(product.price)}
              </p>

              {product.description && (
                <div className="mb-6">
                  <h4 className="text-xs font-body font-medium text-muted-foreground uppercase tracking-wide mb-2">
                    Tavsif
                  </h4>
                  <p className="text-foreground/80 font-body leading-relaxed">
                    {product.description}
                  </p>
                </div>
              )}

              {product.createdAt && (
                <div className="flex items-center gap-2 text-sm text-muted-foreground font-body mb-6">
                  <Calendar className="w-4 h-4" />
                  <span>Joylangan: {formatDate(product.createdAt)}</span>
                </div>
              )}

              {/* Seller Info */}
              {seller && (
                <div
                  className="border-t border-border pt-5 cursor-pointer group"
                  onClick={() => onSellerClick?.(seller.id)}
                >
                  <h4 className="text-xs font-body font-medium text-muted-foreground uppercase tracking-wide mb-3">
                    Sotuvchi
                  </h4>
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-seller/10 flex items-center justify-center group-hover:bg-seller/20 transition-colors">
                      <Store className="w-5 h-5 text-seller" />
                    </div>
                    <div>
                      <p className="font-body font-semibold text-foreground group-hover:text-seller transition-colors">
                        {seller.name}
                      </p>
                      <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
                        <Phone className="w-3.5 h-3.5" />
                        <span>{seller.phone}</span>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default ProductDetailModal;
