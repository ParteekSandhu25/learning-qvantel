import { motion } from "framer-motion";
import { User, Lock } from "lucide-react";

const HomePage = ({ formData }) => {
  const username =
    formData.username === ""
      ? sessionStorage.getItem("username")
      : formData.username;
  const password =
    formData.password === ""
      ? sessionStorage.getItem("password")
      : formData.password;

  return (
    <div className="min-h-[70vh] bg-gradient-to-br from-blue-100 via-purple-100 to-green-100 flex flex-col items-center justify-center p-8 rounded-xl">
      <motion.div
        className="bg-white text-4xl p-11 rounded-2xl shadow-xl flex flex-col gap-6 items-start"
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      >
        <div className="flex items-center gap-4 text-blue-600">
          <User className="w-8 h-8" />
          <p className="text-xl font-semibold">
            Username: <span className="text-black">{username}</span>
          </p>
        </div>

        <div className="flex items-center gap-4 text-purple-600">
          <Lock className="w-8 h-8" />
          <p className="text-xl font-semibold">
            Password: <span className="text-black">{password}</span>
          </p>
        </div>
      </motion.div>
    </div>
  );
};

export default HomePage;
