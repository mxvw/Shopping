import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useStore } from "@/context/StoreContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { motion } from "framer-motion";
import { ArrowLeft, Store } from "lucide-react";

const SellerLogin = () => {
  const { sellers, setCurrentSeller, registerSeller, setRole } = useStore();
  const navigate = useNavigate();
  const [isRegister, setIsRegister] = useState(false);
  const [form, setForm] = useState({ name: "", phone: "", description: "" });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (isRegister) {
      if (!form.name || !form.phone) return;
      registerSeller(form);
      navigate("/seller/dashboard");
    } else {
      const found = sellers.find((s) => s.phone === form.phone);
      if (found) {
        setCurrentSeller(found);
        navigate("/seller/dashboard");
      } else {
        alert("Bunday telefon raqamli sotuvchi topilmadi!");
      }
    }
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center px-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="max-w-md w-full"
      >
        <button
          onClick={() => { setRole(null); navigate("/"); }}
          className="flex items-center gap-2 text-muted-foreground hover:text-foreground mb-10 font-body text-sm transition-colors"
        >
          <ArrowLeft className="w-4 h-4" /> Bosh sahifa
        </button>

        <div className="flex items-center gap-3 mb-2">
          <div className="w-10 h-10 rounded-xl bg-seller/10 flex items-center justify-center">
            <Store className="w-5 h-5 text-seller" />
          </div>
          <h1 className="font-display text-3xl font-bold text-foreground">
            {isRegister ? "Ro'yxatdan o'tish" : "Kirish"}
          </h1>
        </div>
        <p className="text-muted-foreground mb-8 font-body ml-[52px]">
          {isRegister
            ? "Yangi do'kon oching va savdoni boshlang"
            : "Telefon raqamingiz orqali kiring"}
        </p>

        <form onSubmit={handleSubmit} className="space-y-4">
          {isRegister && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              className="space-y-4"
            >
              <div>
                <label className="block text-xs font-medium text-muted-foreground mb-1.5 font-body uppercase tracking-wide">
                  Do'kon nomi
                </label>
                <Input
                  placeholder="Masalan: Silk Road Store"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="h-12 font-body rounded-xl"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-muted-foreground mb-1.5 font-body uppercase tracking-wide">
                  Tavsif
                </label>
                <Input
                  placeholder="Do'koningiz haqida qisqacha..."
                  value={form.description}
                  onChange={(e) => setForm({ ...form, description: e.target.value })}
                  className="h-12 font-body rounded-xl"
                />
              </div>
            </motion.div>
          )}
          <div>
            <label className="block text-xs font-medium text-muted-foreground mb-1.5 font-body uppercase tracking-wide">
              Telefon raqam
            </label>
            <Input
              placeholder="+998 90 123 45 67"
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
              className="h-12 font-body rounded-xl"
            />
          </div>
          <Button type="submit" className="w-full h-12 font-body font-semibold text-base rounded-xl mt-2">
            {isRegister ? "Do'kon ochish" : "Kirish"}
          </Button>
        </form>

        <div className="mt-8 pt-6 border-t border-border text-center">
          <p className="text-sm text-muted-foreground font-body">
            {isRegister ? "Allaqachon do'koningiz bormi?" : "Hali do'koningiz yo'qmi?"}{" "}
            <button
              onClick={() => setIsRegister(!isRegister)}
              className="text-primary font-semibold hover:underline"
            >
              {isRegister ? "Kirish" : "Do'kon ochish"}
            </button>
          </p>
        </div>
      </motion.div>
    </div>
  );
};

export default SellerLogin;
