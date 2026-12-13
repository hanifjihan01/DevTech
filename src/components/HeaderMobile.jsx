import { useState } from "react";
import { Link } from "react-router-dom";
import SearchModal from "./SearchModal";
import { IconMoon, IconSearch, IconSun } from "./icons/InlineIcons";
import { getMenuItems } from "./utils/dataObject";
import { useApp } from "../context/AppContext";
import { useI18n } from "../i18n/I18nProvider";

export default function HeaderMobile() {
  const { darkMode, toggleTheme } = useApp();
  const { lang, setLang, t } = useI18n();
  const [openMenu, setOpenMenu] = useState(false);
  const [openSearch, setOpenSearch] = useState(false);
  const { mainMenu, extraMenu } = getMenuItems();

  return (
    <>
      {/* === HEADER MOBILE === */}
      <header
        className="mt-3 mx-auto fixed top-0 left-0 w-full z-50 px-5 py-3 flex justify-between items-center
        bg-white/80 dark:bg-gradient-to-r dark:from-[#10090b] dark:via-[#2c0d17] dark:to-[#10090b]
        backdrop-blur-md rounded-2xl shadow-sm border border-white/20 dark:border-rose-900/45
        font-satoshi transition-all duration-300"
      >
        {/* Company Name */}

        {/* === LOGO === */}
        <Link to="/" className="w-32 h-auto select-none">
          <img
            src={
              darkMode
                ? "/images/logo/logodark.png"
                : "/images/logo/logolight.png"
            }
            alt={t.company}
            className="w-full h-auto object-contain cursor-pointer hover:opacity-90 transition-all duration-200"
            draggable={false}
          />
        </Link>

        {/* Right Icons */}
        <div className="flex items-center space-x-4">
          <button
            onClick={() => setOpenSearch(true)}
            className="text-gray-700 dark:text-gray-200 hover:text-red-600 transition-all duration-200 text-[18px]"
          >
            <IconSearch />
          </button>
          <button
            onClick={toggleTheme}
            className="text-gray-700 dark:text-gray-200 hover:text-red-600 transition-all duration-200 text-[18px]"
          >
            {!darkMode ? <IconSun /> : <IconMoon />}
          </button>
          <button
            onClick={() => setOpenMenu(true)}
            className="text-gray-700 dark:text-gray-200 hover:text-red-600 transition-all duration-200 text-[22px] font-semibold"
          >
            ☰
          </button>
        </div>
      </header>

      {/* === FULLSCREEN MENU (Burger Open) === */}
      <div
        className={`fixed inset-0 z-[60] bg-white dark:bg-gray-950 transform transition-transform duration-500 ease-in-out ${
          openMenu ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex flex-col h-full font-[Inter]">
          {/* Header / Close & Language */}
          <div className="flex justify-between items-center px-5 py-4 border-b border-gray-100 dark:border-gray-800">
            <button
              onClick={() => setOpenMenu(false)}
              className="bg-gradient-to-r from-red-600 to-rose-500 hover:opacity-90 text-white px-4 py-2 rounded-lg text-sm font-medium tracking-wide shadow-sm transition-all duration-200"
            >
              ✕
            </button>

            <select
              value={lang}
              onChange={(e) => setLang(e.target.value)}
              className="bg-gray-100 dark:bg-gray-800 text-gray-900 dark:text-gray-100 px-3 py-2 rounded-lg text-sm font-medium tracking-wide border-none focus:ring-2 focus:ring-red-500 outline-none transition"
            >
              <option value="en">English</option>
              <option value="id">Indonesia</option>
            </select>
          </div>

          {/* Navigation Menu */}
          <nav className="flex-1 flex flex-col justify-start mt-6 space-y-1">
            {[...mainMenu, ...extraMenu].map((item) => (
              <Link
                key={item.path}
                to={item.path}
                onClick={() => setOpenMenu(false)}
                className="px-7 py-5 text-[17px] font-medium text-gray-800 dark:text-gray-200 border-b border-gray-100 dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-all duration-200 tracking-wide"
              >
                {item.name}
              </Link>
            ))}
          </nav>

          {/* Footer */}
          <div className="p-6 border-t border-gray-100 dark:border-gray-800 text-center">
            <p className="text-sm text-gray-500 dark:text-gray-400 tracking-wide">
              © 2025 {t.company}. All rights reserved.
            </p>
          </div>
        </div>
      </div>

      {/* Search Modal */}
      {openSearch && <SearchModal onClose={() => setOpenSearch(false)} />}
    </>
  );
}
