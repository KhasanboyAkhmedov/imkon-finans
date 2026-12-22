import { HiOutlineBadgeCheck } from "react-icons/hi"
import './our-services.css';
import OurServicesTab from "../../components/our-services/ourServicesTab";
import { useTranslation } from "react-i18next";
import { useLanguage } from "../../hooks/useLanguage";
import { pick, useServicesPage } from "../../hooks/useServicesPage";

const OurServices = () => {
  const { t } = useTranslation('pages', { keyPrefix: 'services' });
  const { lang } = useLanguage();
  const page = useServicesPage();

  const title = page ? pick(page.title, lang) : t('title');
  const localizedWhatWeDo: string[] = page
    ? page.cards.map((c) => pick(c, lang)).filter(Boolean)
    : (t('what_we_do', { returnObjects: true }) as string[]);

  return (
    <section className="our-services-section container">
      <div className="our-services-container container">
        <h2 className="section-title">{title}</h2>
        <div className="our-services-grid">
          {Array.isArray(localizedWhatWeDo) && localizedWhatWeDo.map((item, index) => (
            <div key={index} className="our-service-card">
                <HiOutlineBadgeCheck className="our-service-icon-box" />
                <span className="our-service-text">{item}</span>
            </div>
          ))}
        </div>
      </div>

      <OurServicesTab page={page} />
    </section>
  )
}

export default OurServices
