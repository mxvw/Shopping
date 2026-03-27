import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useStore } from "@/context/StoreContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import ProductCard from "@/components/ProductCard";
import ProductDetailModal from "@/components/ProductDetailModal";
import { motion, AnimatePresence } from "framer-motion";
import { LogOut, Plus, User, X, Package, TrendingUp, Eye } from "lucide-react";

const SellerDashboard = () => {
  const { currentSeller, products, addProduct, deleteProduct, logout } = useStore();
  const navigate = useNavigate();
  const [showForm, setShowForm] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [form, setForm] = useState({ name: "", price: "", description: "", category: "" });
  const [imagePreview, setImagePreview] = useState(null);
  const [imageData, setImageData] = useState(null);

  if (!currentSeller) {
    navigate("/seller/login");
    return null;
  }

  const myProducts = products.filter((p) => p.sellerId === currentSeller.id);
  const totalValue = myProducts.reduce((sum, p) => sum + (p.price || 0), 0);

  const handleImageChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.includes("jpeg") && !file.type.includes("jpg")) {
      alert("Faqat JPG formatdagi rasmlar qabul qilinadi!");
      return;
    }
    const reader = new FileReader();
    reader.onload = (ev) => {
      setImagePreview(ev.target.result);
      setImageData(ev.target.result);
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.price || !imageData) {
      alert("Iltimos, barcha maydonlarni to'ldiring va rasm yuklang!");
      return;
    }
    addProduct({ ...form, price: Number(form.price), image: imageData });
    setForm({ name: "", price: "", description: "", category: "" });
    setImagePreview(null);
    setImageData(null);
    setShowForm(false);
  };

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  const formatPrice = (price) => new Intl.NumberFormat("uz-UZ").format(price);

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card/80 backdrop-blur-xl sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-seller/10 flex items-center justify-center">
              <Package className="w-4 h-4 text-seller" />
            </div>
            <span className="font-display text-lg font-bold text-foreground hidden sm:block">
              {currentSeller.name}
            </span>
          </div>
          <div className="flex items-center gap-1">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => navigate("/seller/profile")}
              className="font-body text-muted-foreground hover:text-foreground"
            >
              <User className="w-4 h-4 sm:mr-1.5" />
              <span className="hidden sm:inline">Profil</span>
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={handleLogout}
              className="font-body text-muted-foreground hover:text-foreground"
            >
              <LogOut className="w-4 h-4 sm:mr-1.5" />
              <span className="hidden sm:inline">Chiqish</span>
            </Button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-6 md:py-10">
        {/* Stats Cards */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="grid grid-cols-2 lg:grid-cols-3 gap-4 mb-8"
        >
          <div className="glass rounded-2xl p-5">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-9 h-9 rounded-xl bg-primary/10 flex items-center justify-center">
                <Package className="w-4 h-4 text-primary" />
              </div>
              <span className="text-xs text-muted-foreground font-body uppercase tracking-wide">Mahsulotlar</span>
            </div>
            <p className="font-display text-3xl font-bold text-foreground">{myProducts.length}</p>
          </div>
          <div className="glass rounded-2xl p-5">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-9 h-9 rounded-xl bg-seller/10 flex items-center justify-center">
                <TrendingUp className="w-4 h-4 text-seller" />
              </div>
              <span className="text-xs text-muted-foreground font-body uppercase tracking-wide">Umumiy qiymat</span>
            </div>
            <p className="font-display text-3xl font-bold text-foreground">{formatPrice(totalValue)}</p>
          </div>
          <div className="glass rounded-2xl p-5 hidden lg:block">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-9 h-9 rounded-xl bg-gold/20 flex items-center justify-center">
                <Eye className="w-4 h-4 text-gold" />
              </div>
              <span className="text-xs text-muted-foreground font-body uppercase tracking-wide">Ko'rishlar</span>
            </div>
            <p className="font-display text-3xl font-bold text-foreground">{myProducts.length * 24}</p>
          </div>
        </motion.div>

        {/* Actions */}
        <div className="flex items-center justify-between mb-6">
          <h2 className="font-display text-2xl font-bold text-foreground">Mahsulotlarim</h2>
          <Button
            onClick={() => setShowForm(!showForm)}
            className="font-body rounded-xl h-10"
            variant={showForm ? "outline" : "default"}
          >
            {showForm ? <X className="w-4 h-4 mr-1.5" /> : <Plus className="w-4 h-4 mr-1.5" />}
            {showForm ? "Bekor qilish" : "Qo'shish"}
          </Button>
        </div>

        {/* Upload Form */}
        <AnimatePresence>
          {showForm && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="overflow-hidden"
            >
              <div className="glass rounded-2xl p-6 md:p-8 mb-8">
                <h3 className="font-display text-xl font-semibold mb-6">Yangi mahsulot</h3>
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-medium text-muted-foreground mb-1.5 font-body uppercase tracking-wide">
                        Mahsulot nomi *
                      </label>
                      <Input
                        placeholder="Masalan: Ipak ko'ylak"
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        className="h-11 font-body rounded-xl"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-muted-foreground mb-1.5 font-body uppercase tracking-wide">
                        Narxi (so'm) *
                      </label>
                      <Input
                        type="number"
                        placeholder="150000"
                        value={form.price}
                        onChange={(e) => setForm({ ...form, price: e.target.value })}
                        className="h-11 font-body rounded-xl"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-muted-foreground mb-1.5 font-body uppercase tracking-wide">
                      Kategoriya
                    </label>
                    <Input
                      placeholder="Masalan: Kiyim-kechak"
                      value={form.category}
                      onChange={(e) => setForm({ ...form, category: e.target.value })}
                      className="h-11 font-body rounded-xl"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-muted-foreground mb-1.5 font-body uppercase tracking-wide">
                      Tavsif
                    </label>
                    <Textarea
                      placeholder="Mahsulot haqida batafsil yozing..."
                      value={form.description}
                      onChange={(e) => setForm({ ...form, description: e.target.value })}
                      rows={3}
                      className="font-body rounded-xl resize-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-muted-foreground mb-1.5 font-body uppercase tracking-wide">
                      Rasm (faqat JPG) *
                    </label>
                    <div className="flex items-start gap-4">
                      <label className="flex-1 cursor-pointer">
                        <div className="border-2 border-dashed border-border rounded-xl p-6 text-center hover:border-primary/50 transition-colors">
                          <Plus className="w-8 h-8 text-muted-foreground mx-auto mb-2" />
                          <p className="text-sm text-muted-foreground font-body">Rasm tanlang</p>
                          <p className="text-xs text-muted-foreground/60 font-body mt-1">.jpg yoki .jpeg</p>
                        </div>
                        <input
                          type="file"
                          accept=".jpg,.jpeg"
                          onChange={handleImageChange}
                          className="hidden"
                        />
                      </label>
                      {imagePreview && (
                        <div className="relative">
                          <img
                            src={imagePreview}
                            alt="Preview"
                            className="w-28 h-28 object-cover rounded-xl border border-border"
                          />
                          <button
                            type="button"
                            onClick={() => { setImagePreview(null); setImageData(null); }}
                            className="absolute -top-2 -right-2 w-6 h-6 bg-destructive text-destructive-foreground rounded-full flex items-center justify-center text-xs"
                          >
                            ✕
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                  <Button type="submit" className="font-body rounded-xl h-11 px-8">
                    Mahsulotni qo'shish
                  </Button>
                </form>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Product Grid */}
        {myProducts.length === 0 ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-20 glass rounded-2xl"
          >
            <Package className="w-12 h-12 text-muted-foreground/30 mx-auto mb-4" />
            <p className="text-muted-foreground font-body text-lg">
              Hozircha mahsulotlar yo'q
            </p>
            <p className="text-muted-foreground/60 font-body text-sm mt-1">
              Yuqoridagi "Qo'shish" tugmasini bosing
            </p>
          </motion.div>
        ) : (
          <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-6">
            {myProducts.map((product, i) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
              >
                <ProductCard
                  product={product}
                  onDelete={() => deleteProduct(product.id)}
                  onClick={() => setSelectedProduct(product)}
                  showDelete
                />
              </motion.div>
            ))}
          </div>
        )}
      </main>

      {/* Product Detail Modal */}
      <ProductDetailModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
      />
    </div>
  );
};

export default SellerDashboard;
