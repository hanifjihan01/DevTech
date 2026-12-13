import GlobalSectionTitle from '../../components/GlobalSectionTitle';
import { useI18n } from '../../i18n/I18nProvider';
import GlobalSplitShowcase from '../../components/GlobalSplitShowcase';
import principle from '../../data/principle.json';
export const PrinsipleSection = () => {
  const { lang } = useI18n();
  const profile = principle[lang];

  return (
    <section
      className={`relative px-6                 
                  transition-colors duration-700 overflow-hidden mt-5`}
    >
      <GlobalSectionTitle
        title={lang == 'id' ? 'Prinsip Kami' : 'Our Principle'}
      />
      <GlobalSplitShowcase
        title={profile.about_title}
        paragraph={profile.about_description}
        image="/images/devtech-connected-city.jpg"
        reverse={false}
      />

      <GlobalSplitShowcase
        title={profile.identity_title}
        paragraph={profile.identity_description}
        image="/images/devtech-intelligent-vision.jpg"
        reverse={true}
      />
    </section>
  );
};
