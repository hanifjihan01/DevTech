import React from 'react';
import { motion } from 'framer-motion';
import { useI18n } from '../../i18n/I18nProvider';
import GlobalSectionTitle from '../../components/GlobalSectionTitle';

export default function AboutSection() {
  const { lang, t } = useI18n();

  const items = [
    lang === 'en'
      ? 'To create, exploit, and deliver maximum values to our clients by leveraging the cutting edge technology solution through passion, dedication, and excellence.'
      : 'Untuk menciptakan, memanfaatkan, dan memberikan nilai maksimal kepada klien kami dengan memanfaatkan solusi teknologi mutakhir melalui gairah, dedikasi, dan keunggulan.',
    // lang === "en" ? "Innovate with AI & IoT" : "Berinovasi dengan AI & IoT",
    // lang === "en"
    //   ? "Support customer success"
    //   : "Mendukung keberhasilan pelanggan",
  ];

  return (
    <section
      className="
        relative overflow-hidden py-20 sm:py-28
        bg-gradient-to-br from-white via-red-50 to-rose-50
        dark:from-neutral-950 dark:via-neutral-900 dark:to-rose-950
        transition-colors duration-700
      "
    >
      {/* Background Accent Image */}
      <div className="absolute inset-0 flex items-center justify-center opacity-10 dark:opacity-20">
        <img
          src="/images/devtech-about.jpg"
          alt=""
          className="w-[800px] max-w-[80%] object-contain blur-sm select-none pointer-events-none"
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-10">
        <GlobalSectionTitle
          title={lang === 'en' ? 'About Us' : 'Tentang Kami'}
          subtitle={
            lang === 'en'
              ? 'DevTech is the leading provider of end-to-end information technology solution to business corporations in Indonesia. Our creative solution combines the leverage of cutting edge technology and business process reengineering expertise in exploiting opportunities to create values to maximize the profit of our clients.'
              : 'DevTech adalah penyedia solusi teknologi informasi terpadu terkemuka bagi perusahaan-perusahaan bisnis di Indonesia. Solusi kreatif kami menggabungkan pemanfaatan teknologi mutakhir dan keahlian rekayasa ulang proses bisnis dalam memanfaatkan peluang untuk menciptakan nilai guna memaksimalkan keuntungan klien kami.'
          }
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mt-10 items-center">
          {/* Left Side - Text */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <div className="pt-3">
              <h4
                className="
                  text-xl sm:text-2xl font-semibold mb-5 tracking-wide
                  text-red-700 dark:text-red-400 font-clash
                "
              >
                {lang === 'en' ? 'Vision & Mission' : 'Visi & Misi'}
              </h4>
              <ul className="space-y-3">
                {items.map((item, idx) => (
                  <li
                    key={idx}
                    className="
                      flex items-start gap-3 text-gray-900 dark:text-gray-200
                      text-sm sm:text-base leading-snug                     
                      transition-all duration-300 font-light
                    "
                  >
                    {/* <svg
                      className="w-5 h-5 text-rose-600 dark:text-rose-400 mt-[2px] flex-shrink-0"
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={3}
                    >
                      <pathp
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M5 13l4 4L19 7"
                      />
                    </svg> */}
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <h3
              className="
                 text-xl sm:text-2xl font-semibold
               text-red-700 dark:text-red-400
                bg-clip-text font-clash pt-3
              "
            >
              {t.company}
            </h3>

            <p className="text-gray-700 dark:text-gray-300 text-base leading-relaxed max-w-xl font-light">
              {t.footer_desc}
            </p>
          </motion.div>

          {/* Right Side - Decorative Image */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            viewport={{ once: true }}
            className="flex justify-center"
          >
            <div
              className="
                relative w-full max-w-sm sm:max-w-md p-6 sm:p-8
                rounded-3xl shadow-xl bg-white/60 dark:bg-neutral-800/50
                backdrop-blur-lg border border-gray-200 dark:border-gray-700
                transition-all duration-500
                hover:scale-[1.02] hover:shadow-2xl
              "
            >
              <img
                src="/images/devtech-about.jpg"
                alt={lang === 'id' ? 'Ilustrasi pemindai sidik jari dengan pencahayaan merah' : 'Illustration of a fingerprint reader with red lighting'}
                width={1254}
                height={1254}
                className="w-full object-contain opacity-90 drop-shadow-lg"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
