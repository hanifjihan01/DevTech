import React, { useEffect } from "react";
import { motion } from "framer-motion";
import TemplateSection from "../../components/TemplateSection";
import { useI18n } from "../../i18n/I18nProvider";
import GlobalButton from "../../components/GlobalButton";
import GlobalSectionTitle from "../../components/GlobalSectionTitle";
import InfoSection from "./InfoSection";

export default function ContactPage() {
  const { t, lang } = useI18n();
  const c = t.contactPage;

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  return (
    <>
      <TemplateSection>
        {/* ========================= */}
        <GlobalSectionTitle
          title={lang === "id" ? "Kontak Kami" : "Our Contact"}
        />
        {/* ========================= */}

        {/* HERO SECTION */}
        <div className="max-w-4xl mx-auto text-center space-y-6">
          <motion.h1
            initial={{ opacity: 0, filter: "blur(8px)" }}
            animate={{ opacity: 1, filter: "blur(0px)" }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="text-xl sm:text-3xl font-calsans 
            text-gray-900 dark:text-white tracking-tight"
          >
            {c.title1}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, filter: "blur(6px)" }}
            animate={{ opacity: 1, filter: "blur(0px)" }}
            transition={{ delay: 0.1, duration: 0.5 }}
            viewport={{ once: true }}
            className="text-gray-600 dark:text-gray-300 
            text-sm max-w-2xl mx-auto leading-relaxed font-light"
          >
            {c.subtitle1}
          </motion.p>
        </div>

        {/* ========================= */}
        {/* SOLUTIONS SECTION */}
        <div className="max-w-4xl mx-auto mt-20 text-center">
          <motion.div
            initial={{ opacity: 0, filter: "blur(10px)" }}
            whileInView={{ opacity: 1, filter: "blur(0px)" }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <h2
              className="text-xl sm:text-3xl font-calsans 
              text-gray-900 dark:text-white leading-snug"
            >
              {c.title2}
            </h2>

            <p className="text-gray-600 dark:text-gray-300 text-sm leading-relaxed font-light">
              {c.subtitle2}
            </p>
          </motion.div>
        </div>

        <InfoSection />

        {/* ========================= */}
        {/* CONTACT FORM */}
        {/* ========================= */}
        <div
          className="
            max-w-4xl mx-auto mt-24
            bg-white dark:bg-neutral-900 
            shadow-xl rounded-3xl 
            p-12 sm:p-14 md:p-16
            border border-gray-200 dark:border-neutral-700
            backdrop-blur-xl
          "
        >
          <motion.form
            initial={{ opacity: 0, filter: "blur(10px)" }}
            whileInView={{ opacity: 1, filter: "blur(0px)" }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 gap-12"
          >
            {/* LEFT SIDE INPUTS */}
            <div className="space-y-10">
              <InputField label={c.form_name} type="text" />
              <InputField label={c.form_email} type="email" />
              <InputField label={c.form_company} type="text" />
            </div>

            {/* RIGHT — MESSAGE + BUTTON */}
            <div className="flex flex-col gap-10 h-full">
              <TextareaField label={c.form_message} />

              <GlobalButton>{c.form_send}</GlobalButton>
            </div>
          </motion.form>
        </div>
      </TemplateSection>
    </>
  );
}

/* ========================= */
/* Reusable Components */
/* ========================= */

function InputField({ label, type }) {
  return (
    <div className="flex flex-col gap-3">
      <label className="font-medium text-gray-800 dark:text-gray-200">
        {label}
      </label>
      <input
        type={type}
        className="
          w-full rounded-2xl px-5 py-4
          bg-gray-100 dark:bg-neutral-800
          text-gray-900 dark:text-white
          border border-transparent 
          focus:border-red-500 focus:ring-2 focus:ring-red-300
          outline-none transition-all
          shadow-inner
        "
      />
    </div>
  );
}

function TextareaField({ label }) {
  return (
    <div className="flex flex-col gap-3 flex-grow">
      <label className="font-medium text-gray-800 dark:text-gray-200">
        {label}
      </label>
      <textarea
        rows="9"
        className="
          w-full h-full rounded-2xl px-5 py-4 
          bg-gray-100 dark:bg-neutral-800
          text-gray-900 dark:text-white
          border border-transparent 
          focus:border-red-500 focus:ring-2 focus:ring-red-300
          outline-none transition-all
          shadow-inner
        "
      />
    </div>
  );
}
