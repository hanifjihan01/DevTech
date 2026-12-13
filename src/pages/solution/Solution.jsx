import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { robotCategories } from '../../data/robotCatalog';
import { useI18n } from '../../i18n/I18nProvider';
import GlobalSectionTitle from '../../components/GlobalSectionTitle';
import './solution.css';

const solutions = [
  {
    categoryId: 'industrial',
    productId: 'devtech-forge',
    en: 'Automate repeatable production tasks so your team can spend more time on setup, quality checks, and process improvements.',
    id: 'Otomatiskan tugas produksi berulang agar tim punya lebih banyak waktu untuk penyiapan mesin, pemeriksaan kualitas, dan perbaikan proses.',
  },
  {
    categoryId: 'service',
    productId: 'devtech-guide',
    en: 'Guide visitors to their destinations and give your staff more time to handle requests that need personal attention.',
    id: 'Bantu pengunjung menemukan tujuan dan beri staf lebih banyak waktu untuk menangani kebutuhan yang memerlukan bantuan langsung.',
  },
  {
    categoryId: 'inspection',
    productId: 'devtech-vista',
    en: 'Use a mobile robot to check facility conditions and give your team a clearer view of areas that are difficult to inspect routinely.',
    id: 'Gunakan robot bergerak untuk memantau kondisi fasilitas dan membantu tim melihat area yang sulit diperiksa secara rutin.',
  },
];

export default function Solution() {
  const { lang } = useI18n();
  const isIndonesian = lang === 'id';

  return (
    <main className="solution-page">
      <section className="solution-hero">
        <div>
          <h1 className="font-clash">
            {isIndonesian ? 'Robotika untuk operasional Anda' : 'Robotics for your operations'}
          </h1>
          <p>
            {isIndonesian
              ? 'Pilih robot DevTech sesuai tugas yang ingin Anda otomasi, mulai dari proses produksi dan layanan pengunjung hingga pemantauan fasilitas.'
              : 'Choose a DevTech robot for the task you want to automate, from production and visitor assistance to facility monitoring.'}
          </p>
          <Link to="/product" className="solution-button">
            {isIndonesian ? 'Lihat katalog robot' : 'Explore the robot catalog'}
            <ArrowRight size={18} aria-hidden="true" />
          </Link>
        </div>
        <img
          src="/images/devtech-partnership.jpg"
          alt={isIndonesian ? 'Dua teknisi bekerja dengan robot bergerak' : 'Two engineers working on a mobile robot'}
        />
      </section>

      <section className="solution-benefits">
        <GlobalSectionTitle title={isIndonesian ? 'Mengapa memilih DevTech?' : 'Why choose DevTech?'} />
        <div className="solution-grid">
          {solutions.map((solution) => {
            const category = robotCategories.find(({ id }) => id === solution.categoryId);
            const robot = category.sub_categories.flatMap(({ products }) => products)
              .find(({ id }) => id === solution.productId);

            return (
              <article key={robot.id} className="solution-card">
                <img src={robot.image} alt={robot[`name_${lang}`]} loading="lazy" />
                <div className="solution-card-copy">
                  <h3 className="text-xl font-bold">{category[`name_${lang}`]}</h3>
                  <p>{solution[lang]}</p>
                  <Link to={`/product/${robot.id}`} className="solution-product-link">
                    {robot[`name_${lang}`]}
                    <ArrowRight size={16} className="shrink-0" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <section className="solution-contact">
        <h2 className="text-xl font-semibold">
          {isIndonesian ? 'Robot mana yang cocok untuk operasional Anda?' : 'Which robot fits your operation?'}
        </h2>
        <Link to="/contact" className="solution-button">
          {isIndonesian ? 'Hubungi DevTech' : 'Contact DevTech'}
          <ArrowRight size={16} aria-hidden="true" />
        </Link>
      </section>
    </main>
  );
}
