import { useNavigate } from "react-router-dom";
import { useStore } from "@/context/StoreContext";
import { motion } from "framer-motion";
import { ShoppingBag, Store, ArrowRight, Sparkles } from "lucide-react";
import heroBanner from "@/assets/hero-banner.jpg";

const RoleSelect = () => {
  const { setRole } = useStore();
  const navigate = useNavigate();

  const handleRole = (role) => {
    setRole(role);
    if (role === "seller") navigate("/seller/login");
    else navigate("/shop");
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <div className="relative h-[60vh] min-h-[420px] overflow-hidden">
        <img
          src={heroBanner}
          alt="Online Do'kon"
          className="absolute inset-0 w-full h-full object-cover"
          width={1920}
          height={800}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-foreground/60 via-foreground/40 to-background" />
        
        <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <div className="flex items-center gap-2 justify-center mb-4">
              <Sparkles className="w-5 h-5 text-gold" />
              <span className="text-gold font-body text-sm font-medium tracking-widest uppercase">
                Premium Marketplace
              </span>
              <Sparkles className="w-5 h-5 text-gold" />
            </div>
            <h1 className="font-display text-5xl md:text-7xl font-bold text-primary-foreground mb-4 leading-tight">
              Online Do'kon
            </h1>
            <p className="text-primary-foreground/80 font-body text-lg md:text-xl max-w-xl mx-auto">
              Sifatli mahsulotlar, ishonchli sotuvchilar — barchasi bir joyda
            </p>
          </motion.div>
        </div>
      </div>

      {/* Role Selection */}
      <div className="max-w-4xl mx-auto px-4 -mt-16 relative z-20 pb-20">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="grid grid-cols-1 md:grid-cols-2 gap-6"
        >
          {/* Seller Card */}
          <button
            onClick={() => handleRole("seller")}
            className="group glass rounded-3xl p-8 md:p-10 text-left hover:shadow-2xl hover:shadow-seller/10 transition-all duration-500 hover:-translate-y-1"
          >
            <div className="w-14 h-14 rounded-2xl bg-seller/10 flex items-center justify-center mb-6 group-hover:bg-seller/20 group-hover:scale-110 transition-all duration-300">
              <Store className="w-7 h-7 text-seller" />
            </div>
            <h2 className="font-display text-2xl md:text-3xl font-bold text-foreground mb-2">
              Sotuvchi
            </h2>
            <p className="text-muted-foreground font-body leading-relaxed mb-6">
              O'z do'koningizni oching, mahsulotlaringizni joylashtiring va minglab haridorlarga yetkazing
            </p>
            <div className="flex items-center gap-2 text-seller font-body font-medium text-sm group-hover:gap-3 transition-all">
              <span>Do'kon ochish</span>
              <ArrowRight className="w-4 h-4" />
            </div>
          </button>

          {/* Buyer Card */}
          <button
            onClick={() => handleRole("buyer")}
            className="group glass rounded-3xl p-8 md:p-10 text-left hover:shadow-2xl hover:shadow-primary/10 transition-all duration-500 hover:-translate-y-1"
          >
            <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary/20 group-hover:scale-110 transition-all duration-300">
              <ShoppingBag className="w-7 h-7 text-primary" />
            </div>
            <h2 className="font-display text-2xl md:text-3xl font-bold text-foreground mb-2">
              Haridor
            </h2>
            <p className="text-muted-foreground font-body leading-relaxed mb-6">
              Eng yaxshi mahsulotlarni toping, narxlarni solishtiring va qulay xarid qiling
            </p>
            <div className="flex items-center gap-2 text-primary font-body font-medium text-sm group-hover:gap-3 transition-all">
              <span>Xarid qilish</span>
              <ArrowRight className="w-4 h-4" />
            </div>
          </button>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6, duration: 0.5 }}
          className="mt-16 grid grid-cols-3 gap-4 max-w-lg mx-auto"
        >
          {[
            { label: "Sotuvchilar", value: "100+" },
            { label: "Mahsulotlar", value: "5,000+" },
            { label: "Haridorlar", value: "10,000+" },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <p className="font-display text-2xl md:text-3xl font-bold text-foreground">{stat.value}</p>
              <p className="text-muted-foreground font-body text-xs mt-1">{stat.label}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </div>
  );
};

export default RoleSelect;
