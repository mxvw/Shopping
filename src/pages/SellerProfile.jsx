import { useNavigate, useParams } from "react-router-dom";
import { useStore } from "@/context/StoreContext";
import ProductCard from "@/components/ProductCard";
import ProductDetailModal from "@/components/ProductDetailModal";
import { motion } from "framer-motion";
import { useState } from "react";
import { ArrowLeft, Phone, Store, Calendar, Package } from "lucide-react";

const SellerProfile = () => {
  const { sellerId } = useParams();
  const { currentSeller, sellers, products } = useStore();
  const navigate = useNavigate();
  const [selectedProduct, setSelectedProduct] = useState(null);

  const seller = sellerId
    ? sellers.find((s) => s.id === sellerId)
    : currentSeller;

  if (!seller) {
    navigate("/");
    return null;
  }

  const sellerProducts = products.filter((p) => p.sellerId === seller.id);
  const formatDate = (d) => {
    try {
      return new Date(d).toLocaleDateString("uz-UZ", { year: "numeric", month: "long" });
    } catch { return ""; }
  };

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border bg-card/80 backdrop-blur-xl sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center">
          <button
            onClick={() => navigate(-1)}
            className="flex items-center gap-2 text-muted-foreground hover:text-foreground font-body text-sm transition-colors"
          >
            <ArrowLeft className="w-4 h-4" /> Orqaga
          </button>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-8 md:py-12">
        {/* Seller Info */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass rounded-3xl p-8 md:p-10 mb-10"
        >
          <div className="flex flex-col sm:flex-row items-start gap-6">
            <div className="w-20 h-20 rounded-2xl bg-seller/10 flex items-center justify-center flex-shrink-0">
              <Store className="w-10 h-10 text-seller" />
            </div>
            <div className="flex-1">
              <h1 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-2">
                {seller.name}
              </h1>
              {seller.description && (
                <p className="text-muted-foreground font-body text-lg leading-relaxed mb-4">
                  {seller.description}
                </p>
              )}
              <div className="flex flex-wrap gap-4 text-sm text-muted-foreground font-body">
                <div className="flex items-center gap-1.5">
                  <Phone className="w-4 h-4" />
                  {seller.phone}
                </div>
                <div className="flex items-center gap-1.5">
                  <Package className="w-4 h-4" />
                  {sellerProducts.length} ta mahsulot
                </div>
                {seller.createdAt && (
                  <div className="flex items-center gap-1.5">
                    <Calendar className="w-4 h-4" />
                    {formatDate(seller.createdAt)} dan beri
                  </div>
                )}
              </div>
            </div>
          </div>
        </motion.div>

        {/* Products */}
        <h2 className="font-display text-2xl font-bold text-foreground mb-6">
          Mahsulotlar
        </h2>
        {sellerProducts.length === 0 ? (
          <div className="text-center py-20 glass rounded-2xl">
            <Package className="w-12 h-12 text-muted-foreground/30 mx-auto mb-4" />
            <p className="text-muted-foreground font-body text-lg">
              Hozircha mahsulotlar yo'q
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-6">
            {sellerProducts.map((product, i) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
              >
                <ProductCard
                  product={product}
                  onClick={() => setSelectedProduct(product)}
                />
              </motion.div>
            ))}
          </div>
        )}
      </main>

      <ProductDetailModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
      />
    </div>
  );
};

export default SellerProfile;
