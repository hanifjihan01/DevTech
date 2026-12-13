import React from 'react';
import { motion } from 'framer-motion';
import { useI18n } from '../../i18n/I18nProvider';
import GlobalSectionTitle from '../../components/GlobalSectionTitle';

const partners = [
  {
    name: 'Google',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/2/2f/Google_2015_logo.svg',
    url: 'https://www.google.com',
  },
  {
    name: 'Microsoft',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/4/44/Microsoft_logo.svg',
    url: 'https://www.microsoft.com',
  },
  {
    name: 'Apple',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/f/fa/Apple_logo_black.svg',
    url: 'https://www.apple.com',
  },
  {
    name: 'Amazon',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/a/a9/Amazon_logo.svg',
    url: 'https://www.amazon.com',
  },
  {
    name: 'IBM',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/5/51/IBM_logo.svg',
    url: 'https://www.ibm.com',
  },
  {
    name: 'NVIDIA',
    logo: 'https://upload.wikimedia.org/wikipedia/sco/2/21/Nvidia_logo.svg',
    url: 'https://www.nvidia.com',
  },
];

const duplicatedPartners = [...partners, ...partners, ...partners];

export default function PartnerSection() {
  const { lang } = useI18n();

  const titleText = lang === 'id' ? 'Mitra Kami' : 'Our Partners';
  const subtitleText =
    lang === 'id'
      ? 'Kami bangga berkolaborasi dengan lembaga dan organisasi terkemuka'
      : 'We are proud to collaborate with leading institutions and organizations';

  return (
    <section className="relative mx-auto overflow-hidden bg-gradient-to-b from-white to-gray-50 px-6 pb-12 transition-colors duration-500 sm:pb-20 dark:from-[#10080b] dark:via-[#2a0c16] dark:via-[70%] dark:to-neutral-950">
      <div className="max-w-6xl mx-auto px-6 text-center">
        <GlobalSectionTitle title={titleText} subtitle={subtitleText} />
      </div>

      {/* Partner marquee */}
      <div className="relative mt-12 px-6 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
        <motion.div
          className="flex gap-6 sm:gap-10"
          animate={{ x: ['0%', '-50%'] }}
          transition={{
            duration: 35,
            ease: 'linear',
            repeat: Infinity,
          }}
        >
          {duplicatedPartners.map((partner, index) => (
            <motion.a
              key={`bottom-${partner.name}-${index}`}
              href={partner.url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-shrink-0 w-28 h-20 sm:w-44 sm:h-32
                         bg-white dark:bg-gradient-to-br dark:from-[#3b1521] dark:to-[#1c0b12]
                         rounded-2xl shadow-md hover:shadow-lg dark:hover:shadow-red-900/30
                         flex items-center justify-center
                         border border-gray-100 dark:border-rose-900/50
                         hover:-translate-y-1 transition-all duration-300 group"
            >
              <span className="grid h-14 w-24 place-items-center rounded-xl bg-white p-2 sm:h-24 sm:w-36 sm:p-3">
                <img
                  src={partner.logo}
                  alt={partner.name}
                  loading="lazy"
                  className="h-full w-full min-h-0 object-contain"
                />
              </span>
            </motion.a>
          ))}
        </motion.div>

      </div>
    </section>
  );
}
