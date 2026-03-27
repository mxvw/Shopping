import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useStore } from "@/context/StoreContext";
import ProductCard from "@/components/ProductCard";
import ProductDetailModal from "@/components/ProductDetailModal";
import { Input } from "@/components/ui/input";
import { motion } from "framer-motion";
import { ArrowLeft, Search, ShoppingBag, SlidersHorizontal } from "lucide-react";

const BuyerHome = () => {
  const { products, setRole } = useStore();
  const navigate = useNavigate();
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("Barchasi");
  const [selectedProduct, setSelectedProduct] = useState(null);

  const categories = ["Barchasi", ...new Set(products.map((p) => p.category).filter(Boolean))];

  const filtered = products.filter((p) => {
    const matchSearch =
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.category?.toLowerCase().includes(search.toLowerCase()) ||
      p.sellerName?.toLowerCase().includes(search.toLowerCase());
    const matchCategory = selectedCategory === "Barchasi" || p.category === selectedCategory;
    return matchSearch && matchCategory;
  });

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card/80 backdrop-blur-xl sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <ShoppingBag className="w-6 h-6 text-primary" />
            <h1 className="font-display text-lg font-bold text-foreground">
              Online Do'kon
            </h1>
          </div>
          <button
            onClick={() => { setRole(null); navigate("/"); }}
            className="flex items-center gap-2 text-muted-foreground hover:text-foreground font-body text-sm transition-colors"
          >
            <ArrowLeft className="w-4 h-4" /> Chiqish
          </button>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-6 md:py-10">
        {/* Hero Text */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-2">
            Kashf eting
          </h2>
          <p className="text-muted-foreground font-body">
            {products.length} ta mahsulot — {new Set(products.map(p => p.sellerId)).size} ta sotuvchi
          </p>
        </motion.div>

        {/* Search + Filters */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mb-8 space-y-4"
        >
          <div className="relative max-w-lg">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <Input
              placeholder="Mahsulot, kategoriya yoki sotuvchi qidiring..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-12 h-12 font-body rounded-2xl bg-card border-border"
            />
          </div>

          {categories.length > 1 && (
            <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
              <SlidersHorizontal className="w-4 h-4 text-muted-foreground flex-shrink-0" />
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 py-1.5 rounded-full text-sm font-body font-medium whitespace-nowrap transition-all ${
                    selectedCategory === cat
                      ? "bg-foreground text-background"
                      : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          )}
        </motion.div>

        {/* Products Grid */}
        {filtered.length === 0 ? (
          <div className="text-center py-24">
            <ShoppingBag className="w-12 h-12 text-muted-foreground/30 mx-auto mb-4" />
            <p className="text-muted-foreground font-body text-lg">
              {search ? "Hech narsa topilmadi" : "Hozircha mahsulotlar yo'q"}
            </p>
            <p className="text-muted-foreground/60 font-body text-sm mt-1">
              {search ? "Boshqa kalit so'z bilan qidiring" : "Sotuvchilar tez orada mahsulot qo'shadilar"}
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-6">
            {filtered.map((product, i) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.04 }}
              >
                <ProductCard
                  product={product}
                  onClick={() => setSelectedProduct(product)}
                  showSeller
                />
              </motion.div>
            ))}
          </div>
        )}
      </main>

      <ProductDetailModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onSellerClick={(sellerId) => {
          setSelectedProduct(null);
          navigate(`/seller/${sellerId}`);
        }}
      />
    </div>
  );
};

export default BuyerHome;
