import { useEffect, useMemo, useState } from 'react';
import alley from './assets/alley.jpg';
import starry from './assets/starry.jpg';
import windmill from './assets/windmill.jpg';
import boat from './assets/boat.jpg';
import harbor from './assets/harbor.jpg';
import rooftop from './assets/rooftop.jpg';
import seafront from './assets/seafront.jpg';
import hands from './assets/hands.jpg';
import people from './assets/people.jpg';
import portrait from './assets/portrait.jpg';

const IMG = { alley, starry, windmill, boat, harbor, rooftop, seafront, hands, people };

const works = [
  { i: 'alley', cats: ['alger'], price: 85000, size: '60 × 80', ar: 'حايك في الزقاق', en: 'The Haik in the Alley' },
  { i: 'starry', cats: ['boat'], price: 120000, size: '50 × 70', ar: 'ليلة على البحر', en: 'Night at Sea' },
  { i: 'windmill', cats: [], price: 70000, size: '60 × 80', ar: 'حقل اللافندر', en: 'Lavender Field' },
  { i: 'boat', cats: ['boat'], price: 65000, size: '80 × 60', ar: 'صيّادان عند الفجر', en: 'Two Fishermen at Dawn' },
  { i: 'harbor', cats: ['boat'], price: 75000, size: '50 × 50', ar: 'قارب أمام السفينة', en: 'Boat Before the Ship' },
  { i: 'rooftop', cats: ['alger'], price: 90000, size: '70 × 50', ar: 'سطح مطل على البحر', en: 'Rooftop Above the Sea' },
  { i: 'seafront', cats: ['alger'], price: 95000, size: '80 × 60', ar: 'عمارات الواجهة البحرية', en: 'Seafront Buildings' },
  { i: 'hands', cats: ['histoire'], price: null, size: '80 × 60', ar: 'الخلق (عن مايكل أنجلو)', en: 'Creation (after Michelangelo)' },
  { i: 'people', cats: ['histoire'], price: null, size: '100 × 75', ar: 'نحو الضوء', en: 'Toward the Light' },
];
const cats = ['all', 'alger', 'histoire', 'boat'];
const T = {
  ar: {
    demo: 'نسخة تجريبية: الأسماء والأحجام والأسعار أمثلة فقط', logo: 'طالب محمد صادق', n1: 'المعرض', n2: 'حكاية لوحة', n3: 'الفنان', n4: 'الأسعار', n5: 'تواصل',
    eyebrow: 'فنان تشكيلي جزائري · الجزائر العاصمة', h1: 'كل لوحة تحمل حكاية', hd: 'لوحات أصلية مرسومة باليد، تحمل روح الجزائر وناسها وأرضها. تعرّف على الأعمال، اقرأ قصة كل لوحة، واختر ما يليق ببيتك أو مكتبك أو فندقك.',
    b1: 'شاهد المعرض', b2: 'اطلب لوحة', g1: 'مجموعات الأعمال', g2: 'اختر مجموعة لترى لوحاتها.', all: 'الكل', alger: 'الجزائر العاصمة', histoire: 'التاريخ', boat: 'القوارب',
    size: 'الحجم', medium: 'الخامة', mediumv: 'زيت على قماش', year: 'السنة', price: 'السعر', ask: 'اسأل عن هذه اللوحة',
    name: 'طالب محمد صادق', bio: 'طالب محمد صادق فنان تشكيلي جزائري موهوب، يقيم في الجزائر العاصمة. هنا نكتب بصوته متى بدأ الرسم، وما الذي يلهمه، وماذا يريد أن يقوله بلوحاته.',
    p1: 'أسعار رسمية وواضحة', p2: 'كل لوحة لها سعرها المعلن، وللأعمال الخاصة يُحدَّد السعر بعد الاتفاق.',
    s1t: '1. اختر', s1d: 'تصفّح المعرض واقرأ حكاية اللوحة وسعرها.', s2t: '2. اسأل', s2d: 'راسلنا عبر واتساب لأي سؤال أو لطلب صور إضافية.', s3t: '3. استلم', s3d: 'نرتّب الدفع والتوصيل داخل الجزائر وخارجها.',
    c1: 'هل أعجبتك لوحة؟', c2: 'راسلنا مباشرة وسنرد عليك بالتفاصيل. يمكنك أيضًا طلب لوحة خاصة بمقاس ومزاج يناسبان مكانك.', wa: 'راسلنا على واتساب', wab: 'واتساب', tt: 'شاهد فيديوهاتنا على تيك توك',
    foot: '© 2026 طالب محمد صادق · جميع الحقوق محفوظة', inq: 'اسأل عن السعر', cur: 'د.ج', cm: 'سم', oil: 'زيت على قماش',
    story: 'هنا تُكتب قصة اللوحة بصوت الفنان: من أين جاءت الفكرة، وأي مكان أو شخص أو ذكرى وراءها.', msg: 'سلام، أريد الاستفسار عن لوحة', btn: 'English',
  },
  en: {
    demo: 'Preview version: names, sizes and prices are examples only', logo: 'Taleb Mohammad Saddek', n1: 'Gallery', n2: 'Painting story', n3: 'The artist', n4: 'Prices', n5: 'Contact',
    eyebrow: 'Algerian painter · Algiers', h1: 'Every painting tells a story', hd: 'Original hand-painted works that carry the spirit of Algeria, its people and its land. Explore the paintings, read the story behind each one, and choose what suits your home, office or hotel.',
    b1: 'View the gallery', b2: 'Request a painting', g1: 'Collections', g2: 'Choose a collection to see its paintings.', all: 'All', alger: 'Algiers', histoire: 'History', boat: 'Boats',
    size: 'Size', medium: 'Medium', mediumv: 'Oil on canvas', year: 'Year', price: 'Price', ask: 'Ask about this painting',
    name: 'Taleb Mohammad Saddek', bio: 'Taleb Mohammad Saddek is a talented Algerian painter based in Algiers. Here we will write, in his own voice, when he started painting, what inspires him, and what he wants his paintings to say.',
    p1: 'Official, clear prices', p2: 'Every painting has its listed price. For special works, the price is agreed after a conversation.',
    s1t: '1. Choose', s1d: 'Browse the gallery and read each painting story and price.', s2t: '2. Ask', s2d: 'Message us on WhatsApp with any question or to request more photos.', s3t: '3. Receive', s3d: 'We arrange payment and delivery within Algeria and abroad.',
    c1: 'Did a painting speak to you?', c2: 'Message us directly and we will reply with details. You can also request a custom painting in the size and mood that fits your space.', wa: 'Message us on WhatsApp', wab: 'WhatsApp', tt: 'Watch our videos on TikTok',
    foot: '© 2026 Taleb Mohammad Saddek · All rights reserved by the artist', inq: 'Inquire for price', cur: 'DZD', cm: 'cm', oil: 'Oil on canvas',
    story: 'The story of this painting will be written here in the artist’s own voice: where the idea came from, and which place, person or memory is behind it.', msg: 'Hello, I would like to ask about a painting', btn: 'عربي',
  },
};

const WHATSAPP_URL = 'https://wa.me/213000000000'; // Replace with the artist's real WhatsApp number.
const TIKTOK_URL = 'https://www.tiktok.com/';

export default function App() {
  const [language, setLanguage] = useState(() => {
    try { const saved = localStorage.getItem('lang'); return saved === 'en' || saved === 'ar' ? saved : 'ar'; }
    catch { return 'ar'; }
  });
  const [filter, setFilter] = useState('all');
  const [selectedWork, setSelectedWork] = useState(0);
  const t = T[language];
  const selected = works[selectedWork];
  const visibleWorks = useMemo(() => works.map((work, index) => ({ work, index }))
    .filter(({ work }) => filter === 'all' || work.cats.includes(filter)), [filter]);
  const formatPrice = (work) => work.price ? `${work.price.toLocaleString('en-US')} ${t.cur}` : t.inq;

  useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
    document.title = t.name;
    try { localStorage.setItem('lang', language); } catch { /* Storage can be unavailable. */ }
  }, [language, t.name]);

  const switchLanguage = () => setLanguage((current) => current === 'ar' ? 'en' : 'ar');

  return (
    <>
      <div className="demo">{t.demo}</div>
      <header><div className="bar">
        <a className="logo" href="#top">{t.logo}</a>
        <nav aria-label={language === 'ar' ? 'التنقل الرئيسي' : 'Main navigation'}>
          <a href="#gallery">{t.n1}</a><a href="#story">{t.n2}</a><a href="#about">{t.n3}</a><a href="#prices">{t.n4}</a><a href="#contact">{t.n5}</a>
        </nav>
        <button className="lang" type="button" onClick={switchLanguage} aria-label={language === 'ar' ? 'Switch to English' : 'التبديل إلى العربية'}>{t.btn}</button>
      </div></header>

      <main id="top">
        <section className="hero">
          <div>
            <p className="eyebrow">{t.eyebrow}</p><h1>{t.h1}</h1><p className="d">{t.hd}</p>
            <div className="btns"><a className="btn main" href="#gallery">{t.b1}</a><a className="btn" href="#contact">{t.b2}</a></div>
          </div>
          <img className="pic" src={IMG.alley} alt={works[0][language]} />
        </section>

        <section id="gallery">
          <p className="eyebrow">{t.n1}</p><h2>{t.g1}</h2><p className="lead">{t.g2}</p>
          <div className="tabs" aria-label={t.g1}>
            {cats.map((category) => <button key={category} className="chip" type="button" aria-pressed={category === filter} onClick={() => setFilter(category)}>{t[category]}</button>)}
          </div>
          <div className="grid">
            {visibleWorks.map(({ work, index }) => (
              <a className="card" href="#story" key={work.i} data-k={index} onClick={() => setSelectedWork(index)}>
                <img src={IMG[work.i]} alt={work[language]} loading="lazy" />
                <div className="info"><h3>{work[language]}</h3><div className="meta">{work.size} {t.cm} · {t.oil}</div><div className="price">{formatPrice(work)}</div></div>
              </a>
            ))}
          </div>
        </section>

        <div className="band"><section id="story"><div className="story">
          <img className="pic" src={IMG[selected.i]} alt={selected[language]} />
          <div><p className="eyebrow">{t.n2}</p><h2>{selected[language]}</h2><blockquote>{t.story}</blockquote>
            <dl><dt>{t.size}</dt><dd>{selected.size} {t.cm}</dd><dt>{t.medium}</dt><dd>{t.mediumv}</dd><dt>{t.year}</dt><dd>2026</dd><dt>{t.price}</dt><dd className="price">{formatPrice(selected)}</dd></dl>
            <a className="btn main" href="#contact">{t.ask}</a>
          </div>
        </div></section></div>

        <section id="about"><div className="about">
          <img src={portrait} alt={t.name} loading="lazy" />
          <div><p className="eyebrow">{t.n3}</p><h2>{t.name}</h2><p className="lead" style={{ margin: '10px 0 0' }}>{t.bio}</p></div>
        </div></section>

        <div className="band"><section id="prices">
          <p className="eyebrow">{t.n4}</p><h2>{t.p1}</h2><p className="lead">{t.p2}</p>
          <ul className="steps"><li><b>{t.s1t}</b><span>{t.s1d}</span></li><li><b>{t.s2t}</b><span>{t.s2d}</span></li><li><b>{t.s3t}</b><span>{t.s3d}</span></li></ul>
        </section></div>

        <section id="contact" className="contact">
          <p className="eyebrow">{t.n5}</p><h2>{t.c1}</h2><p>{t.c2}</p>
          <a className="btn main" href={`${WHATSAPP_URL}?text=${encodeURIComponent(t.msg)}`} target="_blank" rel="noopener noreferrer">{t.wa}</a>
          <p style={{ margin: '22px 0 0' }}><a href={TIKTOK_URL} target="_blank" rel="noopener noreferrer" style={{ color: 'var(--accent)' }}>{t.tt}</a></p>
        </section>
      </main>
      <footer>{t.foot}</footer>
      <a className="wa" href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">{t.wab}</a>
    </>
  );
}
