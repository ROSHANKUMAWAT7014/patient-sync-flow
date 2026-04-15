import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Activity } from "lucide-react";

const ForgotPasswordPage = () => (
  <div className="min-h-screen flex items-center justify-center bg-background p-6">
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="w-full max-w-md">
      <div className="flex items-center gap-3 mb-8">
        <div className="w-10 h-10 rounded-lg stat-gradient-blue flex items-center justify-center">
          <Activity className="text-primary-foreground" size={22} />
        </div>
        <span className="font-bold text-xl text-foreground">MediCare+</span>
      </div>
      <h2 className="text-2xl font-bold text-foreground mb-1">Forgot password?</h2>
      <p className="text-muted-foreground mb-8">Enter your email and we'll send you a reset link</p>
      <form className="space-y-4">
        <div>
          <label className="text-sm font-medium text-foreground mb-1.5 block">Email</label>
          <input type="email" placeholder="doctor@medicare.com" className="w-full px-4 py-2.5 rounded-lg bg-muted/50 border border-border text-sm focus:outline-none focus:ring-2 focus:ring-ring/20 text-foreground placeholder:text-muted-foreground" />
        </div>
        <button type="button" className="w-full py-2.5 rounded-lg stat-gradient-blue text-primary-foreground font-medium text-sm hover:opacity-90 transition-opacity">
          Send Reset Link
        </button>
      </form>
      <p className="text-center text-sm text-muted-foreground mt-6">
        <Link to="/login" className="text-primary hover:underline">Back to sign in</Link>
      </p>
    </motion.div>
  </div>
);

export default ForgotPasswordPage;
