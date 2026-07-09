import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Eye,
  EyeOff,
  Lock,
  Mail,
  User,
  ArrowRight,
  ShieldCheck,
  Package,
  Factory,
  Wallet,
  Users,
  CheckCircle2,
} from "lucide-react";

export default function Login() {

  const navigate = useNavigate();

  const [email, setEmail] = useState("");

  const [password, setPassword] = useState("");

  const [role, setRole] = useState("Administrator");

  const [rememberMe, setRememberMe] = useState(false);

  const [showPassword, setShowPassword] = useState(false);

  const [error, setError] = useState("");

  const handleLogin = (e) => {

    e.preventDefault();

    setError("");

    if (
      role === "Administrator" &&
      email === "admin@3dmagic.com" &&
      password === "admin123"
    ) {
      navigate("/dashboard");
      return;
    }

    if (
      role === "Employee" &&
      email === "employee@3dmagic.com" &&
      password === "employee123"
    ) {
      navigate("/employee-dashboard");
      return;
    }

    setError("Invalid Employee ID / Email or Password.");

  };

  return (

    <div className="min-h-screen bg-gradient-to-br from-slate-100 via-gray-100 to-red-50 flex items-center justify-center p-6">

      <div className="w-full max-w-7xl bg-white rounded-3xl shadow-2xl overflow-hidden grid lg:grid-cols-2">

        {/* ===========================
            LEFT PANEL
        =========================== */}

        <div className="bg-[#6A0E0E] text-white relative overflow-hidden">

          {/* Background Decoration */}

          <div className="absolute -top-24 -right-24 w-72 h-72 bg-red-900/20 rounded-full" />

          <div className="absolute -bottom-32 -left-32 w-96 h-96 bg-red-800/20 rounded-full" />

          <div className="relative z-10 p-12 h-full flex flex-col">

            {/* Logo */}

            <div className="flex items-center gap-4">

              <img
                src="/logo.png"
                alt="3D Magic"
                className="w-16 h-16 object-contain"
              />

              <div>

<h1 className="text-3xl font-bold">
  3D Magic ERP
</h1>

<p className="text-red-200 text-sm">
  Manufacturing Suite
</p>

              </div>

            </div>

            {/* Welcome */}

            {/* <div className="mt-16">

              <h2 className="text-5xl font-bold leading-tight">

                Welcome to
                <br />
                the Future of
                <br />
                Manufacturing

              </h2>

              <p className="mt-8 text-lg text-red-100 leading-8">

                Manage every department from a single,
                intelligent ERP platform designed for
                modern manufacturing industries.

              </p>

            </div> */}
            <div className="mt-14">

  <h2 className="text-3xl font-bold">

    Manufacturing ERP

  </h2>

  <p className="text-red-200 mt-3">

    Smart production, inventory,
    quality and business operations
    from one unified platform.

  </p>

</div>

            {/* ERP Features */}

            <div className="mt-14 space-y-5">

              <div className="flex items-center gap-4">

                <Users size={24} />

                <span className="text-lg">

                  CRM

                </span>

              </div>

              <div className="flex items-center gap-4">

                <Package size={24} />

                <span className="text-lg">

                  Inventory

                </span>

              </div>

              <div className="flex items-center gap-4">

                <Factory size={24} />

                <span className="text-lg">

                  Manufacturing

                </span>

              </div>

              <div className="flex items-center gap-4">

                <ShieldCheck size={24} />

                <span className="text-lg">

                  Quality 

                </span>

              </div>

              <div className="flex items-center gap-4">

                <Wallet size={24} />

                <span className="text-lg">

                  Accounts

                </span>

              </div>

            </div>

            {/* Bottom */}

            {/* <div className="mt-auto pt-12"> */}

              <div className="border-t border-red-900 pt-8 mt-auto">

                <div className="flex items-center gap-3">

                  <CheckCircle2 className="text-green-300" />

                  <span className="text-red-100">

                    Trusted ERP Platform for Manufacturing Industries

                  </span>

                </div>

              </div>

            {/* </div> */}

          </div>

        </div>



        {/* ===========================
            RIGHT PANEL
        =========================== */}

        <div className="p-10 flex items-center">

          <div className="w-full">

                        <div className="mb-8">

<h2 className="text-3xl font-bold text-gray-900">

  Welcome Back

</h2>

<p className="text-gray-500 mt-2">

  Sign in to access the 3D Magic ERP system.

</p>

            </div>

            <form
              onSubmit={handleLogin}
              className="space-y-5"
            >

              {/* Email */}

              <div>

                <label className="block text-sm font-semibold text-gray-700 mb-2">

                  Employee ID / Email

                </label>

                <div className="relative">

                  <Mail
                    size={18}
                    className="absolute left-4 top-4 text-gray-400"
                  />

                  <input
                    type="email"
                    placeholder="Enter Employee ID or Email"
                    value={email}
                    onChange={(e) =>
                      setEmail(e.target.value)
                    }
                    className="w-full border rounded-xl pl-11 pr-4 py-3 focus:ring-2 focus:ring-[#6A0E0E] outline-none"
                  />

                </div>

              </div>

              {/* Password */}

              <div>

                <label className="block text-sm font-semibold text-gray-700 mb-2">

                  Password

                </label>

                <div className="relative">

                  <Lock
                    size={18}
                    className="absolute left-4 top-4 text-gray-400"
                  />

                  <input
                    type={
                      showPassword
                        ? "text"
                        : "password"
                    }
                    placeholder="Enter Password"
                    value={password}
                    onChange={(e) =>
                      setPassword(e.target.value)
                    }
                    className="w-full border rounded-xl pl-11 pr-12 py-3 focus:ring-2 focus:ring-[#6A0E0E] outline-none"
                  />

                  <button
                    type="button"
                    onClick={() =>
                      setShowPassword(
                        !showPassword
                      )
                    }
                    className="absolute right-4 top-3.5"
                  >

                    {showPassword ? (
                      <EyeOff size={20} />
                    ) : (
                      <Eye size={20} />
                    )}

                  </button>

                </div>

              </div>


              {/* Role */}

              {/* <div>

                <label className="block text-sm font-semibold text-gray-700 mb-2">

                  Login As

                </label>

                <div className="relative">

                  <User
                    size={18}
                    className="absolute left-4 top-4 text-gray-400"
                  />

                  <select
                    value={role}
                    onChange={(e) =>
                      setRole(e.target.value)
                    }
                    className="w-full border rounded-xl pl-11 pr-4 py-3 focus:ring-2 focus:ring-[#6A0E0E] outline-none"
                  >

                    <option>
                      Administrator
                    </option>

                    <option>
                      Employee
                    </option>

                  </select>

                </div>

              </div> */}

              {/* Login Role */}

<div>

  <label className="block text-sm font-semibold text-gray-700 mb-3">

    Login As

  </label>

  <div className="grid grid-cols-2 bg-gray-100 rounded-xl p-1">

    <button
      type="button"
      onClick={() => setRole("Administrator")}
      className={`py-3 rounded-lg font-medium transition ${
        role === "Administrator"
          ? "bg-[#6A0E0E] text-white"
          : "text-gray-600"
      }`}
    >
      Administrator
    </button>

    <button
      type="button"
      onClick={() => setRole("Employee")}
      className={`py-3 rounded-lg font-medium transition ${
        role === "Employee"
          ? "bg-[#6A0E0E] text-white"
          : "text-gray-600"
      }`}
    >
      Employee
    </button>

  </div>

</div>

              {/* Error */}

              {error && (

                <div className="bg-red-50 border border-red-200 text-red-700 rounded-xl px-4 py-3 text-sm">

                  {error}

                </div>

              )}

              {/* Remember */}

              <div className="flex justify-between items-center">

                <label className="flex items-center gap-2 text-sm">

                  <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={() =>
                      setRememberMe(
                        !rememberMe
                      )
                    }
                  />

                  Remember Me

                </label>

                <button
                  type="button"
                  className="text-[#6A0E0E] hover:underline text-sm font-medium"
                >

                  Forgot Password?

                </button>

              </div>

              {/* Login */}

              <button
                type="submit"
                className="w-full bg-[#6A0E0E] hover:bg-[#560b0b] text-white py-4 text-lg rounded-xl font-semibold flex justify-center items-center gap-2 transition duration-300 shadow-lg"
              >

                Sign In

                <ArrowRight size={18} />

              </button>

            </form>

            {/* Demo Accounts */}

            <div className="mt-10">

<h3 className="font-semibold text-gray-700 mb-3">

Demo Credentials (Development Only)

</h3>

              <div className="grid md:grid-cols-2 gap-4">

                <div className="border rounded-xl p-3 hover:shadow-md transition">

                  <h4 className="font-bold text-[#6A0E0E]">

                    Administrator

                  </h4>

                  <p className="text-sm text-gray-600 mt-2">

                    admin@3dmagic.com

                  </p>

                  <p className="text-sm text-gray-500">

                    Password • admin123

                  </p>

                </div>

                <div className="border rounded-xl p-3 hover:shadow-md transition">

                  <h4 className="font-bold text-[#6A0E0E]">

                    Employee

                  </h4>

                  <p className="text-sm text-gray-600 mt-2">

                    employee@3dmagic.com

                  </p>

                  <p className="text-sm text-gray-500">

                    Password: employee123

                  </p>

                </div>

              </div>

            </div>

          </div>

        </div>

      </div>

    </div>

  );

}