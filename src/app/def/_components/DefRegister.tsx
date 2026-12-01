"use client";

import React, { useState, useEffect } from "react";
import { toast } from "sonner";
import { Loader2, X, CheckCircle } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { FloatingLabelInput, FloatingLabelDatePicker, FloatingLabelTextarea } from "@/app/(components)/ui";
import { FloatingLabelAutocomplete } from "@/app/(components)/ui/FloatingLabelAutocomplete";
import { defService, DefRegistrationData } from "@/services/def";
import { FloatingLabelSelect } from "@/app/(components)/ui/FloatingLabelSelect";


const EVENT_START_DATE = "2026-04-01";
const EVENT_END_DATE = "2026-05-14";

const EMIRATES_OPTIONS = [
  { value: "Dubai", label: "Dubai" },
  { value: "Sharjah", label: "Sharjah" },
  { value: "Ras Al Khaimah", label: "Ras Al Khaimah" },
  { value: "Umm Al Quwain", label: "Umm Al Quwain" },
  { value: "Fujairah", label: "Fujairah" },
  { value: "Ajman", label: "Ajman" },
  { value: "Abu Dhabi", label: "Abu Dhabi" },
];



function getDatesInRange(startDate: string, endDate: string): string[] {
  const dates: string[] = [];
  const current = new Date(startDate);
  const end = new Date(endDate);

  while (current <= end) {
    dates.push(current.toISOString().split('T')[0]);
    current.setDate(current.getDate() + 1);
  }
  return dates;
}

const ALL_EVENT_DATES = getDatesInRange(EVENT_START_DATE, EVENT_END_DATE);

const EMIRATE_DATE_RANGES: Record<string, { start: string; end: string }> = {
  "Dubai": { start: "2026-04-01", end: "2026-04-16" },
  "Sharjah": { start: "2026-04-20", end: "2026-04-23" },
  "Ras Al Khaimah": { start: "2026-04-27", end: "2026-04-28" },
  "Umm Al Quwain": { start: "2026-04-29", end: "2026-04-30" },
  "Fujairah": { start: "2026-05-04", end: "2026-05-05" },
  "Ajman": { start: "2026-05-06", end: "2026-05-07" },
  "Abu Dhabi": { start: "2026-05-11", end: "2026-05-14" }
};

function getDatesForEmirate(emirate: string): string[] {
  const range = EMIRATE_DATE_RANGES[emirate];
  if (!range) return [];
  return getDatesInRange(range.start, range.end);
}

export default function DefRegister() {
  const [formData, setFormData] = useState<DefRegistrationData>({
    facultyName: "",
    facultyEmail: "",
    facultryContact: "",
    orgName: "",
    orgAddress: "",
    emirates: "",
    eventDate: "",
  });

  const [bookings, setBookings] = useState<Record<string, number>>({});
  const [loadingDates, setLoadingDates] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);



  const [errors, setErrors] = useState({
    facultyEmail: "",
    facultryContact: "",
  });


  useEffect(() => {
    const fetchTakenDates = async () => {
      try {
        setLoadingDates(true);
        const res = await defService.findAllOrganizations();

        if (res.ok && res.data && Array.isArray(res.data)) {
          const newBookings: Record<string, number> = {};

          res.data.forEach((org: any) => {
            const date = org.eventDate;

            if (date) {
              if (!newBookings[date]) {
                newBookings[date] = 0;
              }
              newBookings[date] += 1;
            }
          });

          setBookings(newBookings);
        } else {
          console.warn("Could not fetch existing registrations:", res.message);
        }
      } catch (err) {
        console.error("Failed to load registration data", err);
      } finally {
        setLoadingDates(false);
      }
    };

    fetchTakenDates();
  }, []);

  // Filter dates based on selected emirate
  const emirateAllowedDates = formData.emirates
    ? getDatesForEmirate(formData.emirates)
    : [];

  const dateOptions = emirateAllowedDates.map(date => {
    const dayBookings = bookings[date] || 0;
    const isDisabled = dayBookings >= 1;

    return {
      value: date,
      disabled: isDisabled
    };
  });

  const validateEmail = (email: string) => {

    const emailRegex = new RegExp(/^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/);
    return emailRegex.test(email);
  };

  const validatePhone = (phone: string) => {

    return /^[\+]?[(]?[0-9]{3}[)]?[-\s\.]?[0-9]{3}[-\s\.]?[0-9]{4,6}$/im.test(phone) || /^\+?[0-9\s-]{7,}$/.test(phone);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));


    if (name === "facultyEmail" || name === "facultryContact") {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const handleOrgNameChange = (val: string) => {
    setFormData((prev) => ({ ...prev, orgName: val }));
  };

  const handleEmiratesChange = (val: string) => {
    setFormData((prev) => ({ ...prev, emirates: val, eventDate: "" }));
  };




  const handleOrgSearch = async (query: string): Promise<string[]> => {
    if (!query) return [];

    const response = await defService.searchOrganizations(query);
    if (response.ok && response.data) {
      return response.data;
    }
    return [];
  };

  const handleDateChange = (val: string) => {
    setFormData(prev => ({ ...prev, eventDate: val }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();


    let valid = true;
    const newErrors = { facultyEmail: "", facultryContact: "" };

    if (!validateEmail(formData.facultyEmail)) {
      newErrors.facultyEmail = "Please enter a valid email address.";
      valid = false;
    }

    if (!validatePhone(formData.facultryContact)) {
      newErrors.facultryContact = "Please enter a valid phone number.";
      valid = false;
    }

    if (!valid) {
      setErrors(newErrors);
      toast.error("Please enter valid email address.");
      return;
    }

    if (!formData.eventDate) {
      toast.error("Please select an event date.");
      return;
    }

    setSubmitting(true);
    try {
      const res = await defService.createOrganization(formData);

      if (res.ok) {
        // toast.success("Registration Successful!"); // Replaced by modal
        setShowSuccessModal(true);

        setFormData({
          facultyName: "",
          facultyEmail: "",
          facultryContact: "",
          orgName: "",
          orgAddress: "",
          emirates: "",
          eventDate: "",
        });
        setErrors({ facultyEmail: "", facultryContact: "" });

        const newBookings = { ...bookings };
        const d = formData.eventDate;

        if (!newBookings[d]) {
          newBookings[d] = 0;
        }
        newBookings[d] += 1;

        setBookings(newBookings);
      } else {
        toast.error(res.message || "Registration failed.");
      }
    } catch (error) {
      console.error(error);
      toast.error("An unexpected error occurred.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="register-organization" className="py-16 px-4 md:px-8 bg-black/60 relative">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[hsl(var(--color-crimson-500))] opacity-5 blur-[120px] rounded-full" />
      </div>

      <div className="max-w-3xl mx-auto relative z-10">
        <div className="w-20 h-1.5 bg-[hsl(var(--color-crimson-500))] mx-auto mb-6 rounded-sm shadow-[0_0_15px_hsl(var(--color-crimson-500))]"></div>
        <h2 className="text-3xl md:text-4xl font-bold font-michroma mb-8 text-white text-center">
          REGISTER YOUR ORGANIZATION
        </h2>

        <form onSubmit={handleSubmit} className="space-y-6 md:w-1/2 mx-auto">

          <FloatingLabelInput
            id="facultyName"
            label="Faculty Name"
            name="facultyName"
            value={formData.facultyName}
            onChange={handleChange}
            required
          />
          <FloatingLabelInput
            id="facultyEmail"
            label="Faculty Email"
            name="facultyEmail"
            type="email"
            value={formData.facultyEmail}
            onChange={handleChange}
            error={errors.facultyEmail}
            required
          />

          <FloatingLabelInput
            id="facultryContact"
            label="Faculty Contact"
            name="facultryContact"
            type="tel"
            value={formData.facultryContact}
            onChange={handleChange}
            error={errors.facultryContact}
            required
          />



          <FloatingLabelSelect
            id="emirates"
            label="Select your Emirates"
            value={formData.emirates}
            onChange={handleEmiratesChange}
            options={EMIRATES_OPTIONS}
          />


          <FloatingLabelAutocomplete
            id="orgName"
            label="Organization Name"
            name="orgName"
            value={formData.orgName}
            onChange={handleOrgNameChange}
            onSearch={handleOrgSearch}
            required
          />

          <address className="not-italic">
            <FloatingLabelTextarea
              id="orgAddress"
              label="Organization Address"
              name="orgAddress"
              value={formData.orgAddress}
              onChange={(e) => handleChange(e as any)}
              required
            />
          </address>



          <FloatingLabelDatePicker
            id="eventDate"
            label={
              !formData.emirates
                ? "Select Emirates First"
                : "Select Event Date"
            }
            value={formData.eventDate}
            onChange={handleDateChange}
            options={dateOptions}
            loading={loadingDates}
            disabled={!formData.emirates || loadingDates}
            error={!formData.eventDate && submitting ? "Date is required" : undefined}
          />

          <div className="pt-8 flex justify-center">
            <button
              type="submit"
              disabled={submitting || loadingDates}
              className="w-full md:w-auto px-12 py-4 bg-[hsl(var(--color-crimson-600))] hover:bg-[hsl(var(--color-crimson-500))] disabled:opacity-50 disabled:cursor-not-allowed text-white font-michroma uppercase tracking-widest rounded-sm border border-[hsl(var(--color-crimson-400))] shadow-[0_0_20px_hsl(var(--color-crimson-600)/0.3)] transition-all hover:scale-[1.02]"
            >
              {submitting ? (
                <span className="flex items-center gap-2 justify-center">
                  <Loader2 className="animate-spin" /> Registering...
                </span>
              ) : "Register Now"}
            </button>
          </div>
        </form>
      </div>

      <AnimatePresence>
        {showSuccessModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 20 }}
              className="bg-[#111] border border-white/10 rounded-2xl w-full max-w-4xl shadow-2xl relative"
            >
              {/* Close Button */}
              <button
                onClick={() => setShowSuccessModal(false)}
                className="absolute top-4 right-4 p-2 bg-white/5 hover:bg-white/10 rounded-full text-white/60 hover:text-white transition-colors z-10"
              >
                <X size={20} />
              </button>

              <div className="p-6 md:p-8">
                {/* Header - Compact */}
                <div className="text-center mb-6">
                  <div className="flex items-center justify-center gap-3 mb-2">
                    <CheckCircle className="w-8 h-8 text-[#00ff41] drop-shadow-[0_0_10px_rgba(0,255,65,0.5)]" strokeWidth={2.5} />
                    <h3 className="text-xl md:text-2xl font-black font-michroma text-white uppercase tracking-tight italic">
                      Registration Successful!
                    </h3>
                  </div>
                  <p className="text-white/60 font-exo text-sm border-b border-white/10 pb-4 mx-auto max-w-lg">
                    SIMR Rig Installation – Space & Power Requirements
                  </p>
                </div>

                <div className="flex flex-col md:flex-row gap-6 items-stretch">

                  {/* Left Column: Image */}
                  <div className="w-full md:w-1/2 flex flex-col gap-2">
                    <div className="relative w-full flex-grow bg-black rounded-lg overflow-hidden border border-white/10 flex items-center justify-center px-4 py-4 min-h-[200px]">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src="/images/def/rig-requirements.jpg"
                        alt="SIMR Rig Requirements"
                        className="w-full h-full object-contain"
                      />
                    </div>
                    <p className="text-[10px] text-white/40 italic text-center">
                      Reference layout of the SIMR Rig setup.
                    </p>
                  </div>

                  {/* Right Column: Requirements */}
                  <div className="w-full md:w-1/2 space-y-4">
                    <p className="text-white/80 leading-tight font-exo text-sm">
                      Thank you for registering! Please ensure the following requirements are met for installation.
                    </p>

                    <div className="bg-black/40 border border-white/10 rounded-xl p-3">
                      <h4 className="flex items-center gap-2 text-crimson-500 font-bold uppercase text-xs tracking-wider mb-2">
                        <span>📏</span> Space Requirement
                      </h4>
                      <ul className="space-y-1 text-xs text-white/70 font-exo">
                        <li>• Minimum: <strong className="text-white">5m × 2m</strong></li>
                        <li>• Flat, clear, and accessible area</li>
                      </ul>
                    </div>

                    <div className="bg-black/40 border border-white/10 rounded-xl p-3">
                      <h4 className="flex items-center gap-2 text-crimson-500 font-bold uppercase text-xs tracking-wider mb-2">
                        <span>⚡</span> Power Requirement
                      </h4>
                      <ul className="space-y-1 text-xs text-white/70 font-exo">
                        <li>• Socket: <strong className="text-white">13/16 Amp</strong> / <strong className="text-white">220V</strong></li>
                        <li>• Dedicated power point recommended</li>
                      </ul>
                    </div>

                    <div className="pt-2">
                      <p className="text-sm font-black font-michroma text-white italic mb-3">
                        🏁 Get ready to race!
                      </p>
                      <button
                        onClick={() => setShowSuccessModal(false)}
                        className="w-full px-6 py-2.5 bg-white text-black hover:bg-white/90 font-bold uppercase tracking-wider rounded-sm transition-colors text-sm"
                      >
                        Close
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section >
  );
}