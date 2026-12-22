import React, { useState } from 'react';
import { Collapse } from 'antd';
import { InfoCircleOutlined } from '@ant-design/icons';

import {
  servicesData,
  ServiceContentType,
} from '../../pages/our-services/our-services.data';
import './ourServicesTab.css';
import { BiCheckDouble } from 'react-icons/bi';
import { useTranslation } from 'react-i18next';
import { useLanguage } from '../../hooks/useLanguage';
import { pick, type ServicesPageData } from '../../hooks/useServicesPage';

const { Panel } = Collapse;

interface TabView {
  id: string;
  title: string;
  type: 'list' | 'qa' | 'text';
  items: string[];
  qa: { id: string; question: string; answer: string }[];
  text: string;
  alert: string;
}

const ListRenderer: React.FC<{ view: TabView }> = ({ view }) => (
  <div>
    <h3 className="services-title">{view.title}</h3>
    <div className="service-list-container">
      {view.items.map((item, index) => (
        <div key={index} className="service-list-item">
          <BiCheckDouble className="service-check-icon" />
          <span className="service-list-text">{item}</span>
        </div>
      ))}
    </div>
  </div>
);

const AccordionRenderer: React.FC<{ view: TabView }> = ({ view }) => (
  <div>
    <h3 className="services-title">{view.title}</h3>
    <Collapse
      ghost
      expandIconPosition="end"
      defaultActiveKey={view.qa[0] ? [view.qa[0].id] : []}
      className="our-services-custom-collapse"
      expandIcon={({ isActive }) => (
        <span className={`custom-chevron ${isActive ? 'up' : 'down'}`} />
      )}
    >
      {view.qa.map((item, index) => (
        <Panel
          key={item.id}
          header={
            <div className="service-accordion-header">
              <span className="accordion-number">{index + 1}</span>
              <span>{item.question}</span>
            </div>
          }
        >
          <p>{item.answer}</p>
        </Panel>
      ))}
    </Collapse>
  </div>
);

const TextRenderer: React.FC<{ view: TabView }> = ({ view }) => (
  <div>
    <h3 className="services-title">{view.title}</h3>
    <p className="service-text-content">{view.text}</p>
  </div>
);

const OurServicesTab: React.FC<{ page: ServicesPageData | null }> = ({ page }) => {
  const { t } = useTranslation('pages', { keyPrefix: 'services.tabs' });
  const { lang } = useLanguage();
  const [activeIndex, setActiveIndex] = useState(0);

  // Server ma'lumoti bo'lsa o'shani, bo'lmasa eski til fayllaridagi matnni ko'rsatamiz.
  const views: TabView[] = page
    ? page.tabs.map((tab) => ({
        id: tab.key,
        title: pick(tab.name, lang),
        type: tab.type,
        items: tab.list.map((x) => pick(x, lang)).filter(Boolean),
        qa: tab.qa
          .map((x, i) => ({ id: `q${i + 1}`, question: pick(x.q, lang), answer: pick(x.a, lang) }))
          .filter((x) => x.question || x.answer),
        text: pick(tab.text, lang),
        alert: pick(tab.alert, lang),
      }))
    : servicesData.map((s) => {
        const loc = t(s.id, { returnObjects: true }) as any;
        const qa =
          s.type === ServiceContentType.Accordion
            ? Object.keys(loc)
                .filter((key) => key.startsWith('q'))
                .map((key) => ({ id: key, question: loc[key].q, answer: loc[key].a }))
            : [];
        return {
          id: s.id,
          title: loc.title,
          type: s.type === ServiceContentType.Accordion ? 'qa' : s.type,
          items: s.type === ServiceContentType.List ? loc.items || [] : [],
          qa,
          text: s.type === ServiceContentType.Text ? loc.content || '' : '',
          alert: loc.footerAlert || '',
        } as TabView;
      });

  const active = views[activeIndex] || views[0];
  if (!active) return null;

  return (
    <div className="services-container">
      <div className="services-tabs">
        {views.map((view, i) => (
          <button
            key={view.id}
            className={`services-tab-btn ${i === activeIndex ? 'active' : ''}`}
            onClick={() => setActiveIndex(i)}
          >
            {view.title}
          </button>
        ))}
      </div>

      <div className="services-content-card">
        {active.type === 'list' && <ListRenderer view={active} />}
        {active.type === 'qa' && <AccordionRenderer view={active} />}
        {active.type === 'text' && <TextRenderer view={active} />}

        {active.alert && (
          <div className="service-footer-alert">
            <InfoCircleOutlined className="alert-icon" />
            <span className="alert-text">{active.alert}</span>
          </div>
        )}
      </div>
    </div>
  );
};

export default OurServicesTab;
