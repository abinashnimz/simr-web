"use client";

import React, { useState, Suspense } from "react";
import Link from "next/link";
import { toast, Toaster } from "sonner";
import { useRouter, useSearchParams } from "next/navigation";
import { Eye, EyeOff } from "lucide-react";
import { ExButton, FloatingLabelInput, FloatingLabelSelect } from "@/app/(components)/ui";
import { authService } from "@/services/auth";
import countryList from "country-list";
import { countryCodes } from "@/app/(data)/countryCodes";

const allOriginalNames = countryList.getNames();
const cleanName = (name: string) => name.replace(/ \(the\)$/i, '');
const originalNameMap = new Map(allOriginalNames.map(name => [cleanName(name), name]));

const priorityCountries = [
  "United Arab Emirates",
  "Saudi Arabia",
  "Oman",
  "Qatar",
  "Kuwait",
  "Bahrain",
  "Yemen",
  "Jordan",
  "India",
  "Pakistan",
  "Bangladesh"
];

const allCleanNames = allOriginalNames.map(cleanName);
const topCountries = priorityCountries.filter(c => allCleanNames.includes(c));
const otherCountries = allCleanNames.filter(c => !priorityCountries.includes(c)).sort();

const countryOptions = [
  ...topCountries.map(c => ({ value: c, label: c })),
  ...otherCountries.map(c => ({ value: c, label: c }))
];

function SignupContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const redirectUrl = searchParams.get("redirect");

  const [email, setEmail] = useState("");
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [phone, setPhone] = useState("");
  const [phoneCode, setPhoneCode] = useState("");
  const [city, setCity] = useState("");
  const [country, setCountry] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [acceptTC, setAcceptTC] = useState(false);
  const [loading, setLoading] = useState(false);

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const [errors, setErrors] = useState({
    email: "",
    username: "",
    password: "",
    confirm: "",
    tc: "",
    firstName: "",
    lastName: "",
    phone: "",
    country: "",
  });

  const handleCountryChange = (value: string) => {
    setCountry(value);

    // Auto-select phone code based on country
    const originalName = originalNameMap.get(value) || value;
    const code = countryList.getCode(originalName);
    const found = countryCodes.find((c) => c.code === code);
    if (found) {
      setPhoneCode(found.dial_code);
    }
  };

  function localValidate() {
    const newErrors = { email: "", username: "", password: "", confirm: "", tc: "", firstName: "", lastName: "", phone: "", country: "" };
    let valid = true;

    if (!email || !username || !password || !confirm || !firstName || !lastName || !phone || !country) {
      if (!email) newErrors.email = "Email is required";
      if (!firstName) newErrors.firstName = "First Name is required";
      if (!lastName) newErrors.lastName = "Last Name is required";
      if (!phone) newErrors.phone = "Phone is required";
      if (!country) newErrors.country = "Country is required";
      if (!username) newErrors.username = "Username is required";
      if (!password) newErrors.password = "Password is required";
      if (!confirm) newErrors.confirm = "Confirm password is required";
      valid = false;
    }
    if (!acceptTC) {
      newErrors.tc = "You must accept the terms and conditions";
      valid = false;
    }
    if (email && !/^\S+@\S+\.\S+$/.test(email)) {
      newErrors.email = "Please enter a valid email address";
      valid = false;
    }
    if (username && (username.length < 4 || username.length > 20)) {
      newErrors.username = "Username must be 4–20 characters";
      valid = false;
    }
    if (username && !/^[A-Za-z0-9._]{4,20}$/.test(username)) {
      newErrors.username = "Only letters, digits, '.' and '_' allowed";
      valid = false;
    }
    if (password && password.length < 8) {
      newErrors.password = "Password must be at least 8 characters long";
      valid = false;
    }
    if (confirm && password !== confirm) {
      newErrors.confirm = "Passwords do not match";
      valid = false;
    }

    setErrors(newErrors);
    return valid;
  }

  async function handleSignup(e: React.FormEvent) {
    e.preventDefault();
    if (!localValidate()) return;

    setLoading(true);
    setErrors({ email: "", username: "", password: "", confirm: "", tc: "", firstName: "", lastName: "", phone: "", country: "" });

    try {

      const res = await authService.signup(
        username.trim(),
        email.trim(),
        password,
        firstName.trim(),
        lastName.trim(),
        phoneCode || "",
        phone.trim()
      );

      if (res.ok) {

        localStorage.setItem("email", email.trim());
        localStorage.setItem("fullName", `${firstName} ${lastName}`.trim());
        localStorage.setItem("country", country);

        toast.success("Registration successful 🎉");
        const loginUrl = redirectUrl
          ? `/login?redirect=${encodeURIComponent(redirectUrl)}`
          : "/login";
        setTimeout(() => router.push(loginUrl), 1500);
        return;
      }


      if (res.details && Array.isArray(res.details)) {
        const newErrors = { email: "", username: "", password: "", confirm: "", tc: "", firstName: "", lastName: "", phone: "", country: "" };

        res.details.forEach((err: any) => {
          const msg = err.message
            .replace(/["]/g, "")
            .replace("data.", "")
            .replace(/^./, (s: string) => s.toUpperCase());
          if (msg.toLowerCase().includes("username")) newErrors.username = msg;
          else if (msg.toLowerCase().includes("email")) newErrors.email = msg;
          else if (msg.toLowerCase().includes("password")) newErrors.password = msg;
          else toast.error(msg);
        });

        setErrors(newErrors);
        return;
      }

      if (res.message) toast.error(res.message);
      else toast.error("Signup failed. Please try again.");
    } catch (err: any) {
      console.error("Signup error:", err);
      toast.error(err?.message || "Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  const phoneCodeOptions = React.useMemo(() => {
    const priorityCodes = ["+971", "+966", "+974", "+965", "+973", "+968", "+91"];

    const uniqueCodes = Array.from(new Set(countryCodes.map(c => c.dial_code)))
      .map(code => {
        const country = countryCodes.find(c => c.dial_code === code);
        return {
          value: code,
          label: `${code}`,
          image: country?.code ? `https://flagcdn.com/w40/${country.code.toLowerCase()}.png` : undefined
        };
      });

    const topCodes = priorityCodes
      .map(code => uniqueCodes.find(c => c.value === code))
      .filter(Boolean) as { value: string; label: string; image?: string }[];

    const otherCodes = uniqueCodes
      .filter(c => !priorityCodes.includes(c.value))
      .sort((a, b) => parseInt(a.value.replace('+', '')) - parseInt(b.value.replace('+', '')));

    return [...topCodes, ...otherCodes];
  }, []);

  return (
    <>
      <Toaster position="top-right" />
      <section className="w-[95%] sm:w-[90%] max-w-2xl bg-transparent border border-crimson-500/40 p-6 md:p-8 rounded-xl backdrop-blur-sm shadow-lg my-8 mx-auto">
        <div className="flex items-center gap-3 mb-6 md:mb-8">
          <h2 className="text-xl md:text-2xl font-bold text-white">Create Account</h2>
        </div>

        <form onSubmit={handleSignup} className="flex flex-col gap-4 md:gap-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-5">
            <FloatingLabelInput
              id="firstName"
              type="text"
              label="First Name"
              value={firstName}
              onChange={(e) => setFirstName(e.target.value)}
              error={errors.firstName}
            />
            <FloatingLabelInput
              id="lastName"
              type="text"
              label="Last Name"
              value={lastName}
              onChange={(e) => setLastName(e.target.value)}
              error={errors.lastName}
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-5">
            <FloatingLabelInput
              id="email"
              type="email"
              label="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              error={errors.email}
            />
            <FloatingLabelInput
              id="username"
              type="text"
              label="Username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              error={errors.username}
            />
          </div>

          <FloatingLabelSelect
            id="country"
            label="Country"
            value={country}
            onChange={handleCountryChange}
            error={errors.country}
            options={countryOptions}
            placeholder="Select your country"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-5">
            <FloatingLabelSelect
              id="phoneCode"
              label="Country Code"
              value={phoneCode}
              onChange={(val) => setPhoneCode(val)}
              options={phoneCodeOptions}
              placeholder="+XX"
            />
            <FloatingLabelInput
              id="phone"
              type="tel"
              label="Phone Number"
              value={phone}
              onChange={(e) => setPhone(e.target.value.replace(/[^0-9]/g, ''))}
              error={errors.phone}
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-5">
            <FloatingLabelInput
              id="password"
              type={showPassword ? "text" : "password"}
              label="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              error={errors.password}
              endAdornment={
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-3 text-white/70 hover:text-white z-20"
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              }
            />
            <FloatingLabelInput
              id="confirm"
              type={showConfirm ? "text" : "password"}
              label="Confirm Password"
              value={confirm}
              onChange={(e) => setConfirm(e.target.value)}
              error={errors.confirm}
              endAdornment={
                <button
                  type="button"
                  onClick={() => setShowConfirm(!showConfirm)}
                  className="absolute right-3 top-3 text-white/70 hover:text-white z-20"
                >
                  {showConfirm ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              }
            />
          </div>

          <div className="space-y-4 pt-2">
            <div className="flex items-center gap-2 text-sm justify-center">
              <input
                id="tc"
                type="checkbox"
                checked={acceptTC}
                onChange={(e) => setAcceptTC(e.target.checked)}
                className="accent-crimson-500 w-4 h-4"
              />
              <label htmlFor="tc" className="text-white/80">
                <span className="align-[-2px]">
                  Accept{" "}
                  <Link href="/terms-conditions" className="underline text-crimson-500">
                    terms & conditions
                  </Link>{" "}
                  and{" "}
                  <Link href="/privacy-policy" className="underline text-crimson-500">
                    privacy policy
                  </Link>
                </span>
              </label>
            </div>
            {errors.tc && <p className="text-xs text-crimson-500 text-center mt-1">{errors.tc}</p>}

            <div className="flex place-content-center">
              <button
                type="submit"
                disabled={loading}
                className={`
                  my-2
                  py-2 px-8
                  bg-[#FE1801] hover:bg-[#FE3B26]
                  text-white text-sm uppercase tracking-widest font-black
                  transition-all active:scale-95 rounded-lg
                  shadow-[0_4px_14px_rgba(254,24,1,0.5)] hover:shadow-[0_6px_20px_rgba(254,24,1,0.7)]
                  disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer
                `}
              >
                {loading ? "Signing up..." : "SIGN UP"}
              </button>
            </div>

            <div className="border-t border-white/10 pt-4 text-sm text-center text-white/70">
              Already have an account?{" "}
              <Link
                href={redirectUrl ? `/login?redirect=${encodeURIComponent(redirectUrl)}` : "/login"}
                className="text-crimson-500 underline"
              >
                Log In!
              </Link>
            </div>
          </div>
        </form>
      </section>
    </>
  );
}

export default function SignupPage() {
  return (
    <Suspense fallback={null}>
      <SignupContent />
    </Suspense>
  );
}