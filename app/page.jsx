import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight, BookOpen, ChartNoAxesColumnIncreasing, LockKeyhole, MoveRight, PackageCheck } from 'lucide-react';
import { Brand, Language } from './brand';

const landing = {
  en: {
    how: 'How it works', questions: 'Questions', open: 'Open journal', start: 'Open your dashboard', try: 'See how it works',
    title: 'Make time to notice how you feel.',
    intro: 'A personal wellness journal for your energy, sleep, and the routines you try. Take a minute today, then see what changes over time.',
    private: 'Private by default. No account required.',
    features: 'From check-in to reflection',
    steps: [
      ['Check in with yourself', 'Record a daily energy score, add sleep if you want, and write down what stood out.'],
      ['Track what you try', 'Keep a timeline of hair, beard, and nutrition products and how long any changes seemed to last.'],
      ['See your progress', 'Compare your recent check-ins and request an optional summary of your energy patterns.'],
    ],
    faq: 'Good to know',
    answers: [
      ['Can I use this in Marathi?', 'Yes. Use the language switch at the top of the page. Your written entries stay in the language you used to write them.'],
      ['Who can see my journal?', 'Your guest journal is tied to this browser. Use the privacy controls to download or delete your records. Sharing a summary with AI is optional.'],
      ['What does the AI writing prompt use?', 'A general question about energy, rest, or routines. The request contains no journal entries or personal data.'],
    ],
    bottom: 'One minute is enough to begin.',
    skip: 'Skip to content',
  },
  mr: {
    how: 'कसे वापरावे', questions: 'प्रश्न', open: 'दैनंदिनी उघडा', start: 'तुमचा आढावा उघडा', try: 'कसे वापरावे ते पाहा',
    title: 'तुम्हाला कसे वाटते, हे जाणून घ्यायला वेळ द्या.',
    intro: 'ऊर्जा, झोप आणि तुम्ही आजमावत असलेल्या सवयींची वैयक्तिक दैनंदिनी. आज एक मिनिट द्या आणि कालांतराने झालेले बदल पाहा.',
    private: 'तुमच्या नोंदी खाजगी राहतात. खाते आवश्यक नाही.',
    features: 'रोजच्या नोंदींपासून स्वतःच्या आढाव्यापर्यंत',
    steps: [
      ['स्वतःची रोजची नोंद करा', 'ऊर्जेचा गुण द्या, हवे असल्यास झोपेची नोंद करा आणि काय जाणवले ते लिहा.'],
      ['वापरलेल्या उत्पादनांची नोंद ठेवा', 'केस, दाढी आणि पोषणासाठी वापरलेली उत्पादने आणि जाणवलेला बदल किती वेळ टिकला ते लिहा.'],
      ['तुमची प्रगती पाहा', 'अलीकडील नोंदींची तुलना करा आणि हवे असल्यास ऊर्जेतील बदलांचा सारांश मिळवा.'],
    ],
    faq: 'काही सामान्य प्रश्न',
    answers: [
      ['हे मराठीत वापरता येईल का?', 'होय. पृष्ठाच्या वरून भाषा बदला. तुम्ही लिहिलेल्या नोंदी मूळ भाषेतच राहतात.'],
      ['माझी दैनंदिनी कोण पाहू शकते?', 'तुमची दैनंदिनी या ब्राउझरशी जोडलेली आहे. गोपनीयता विभागातून तुमची माहिती डाउनलोड करा किंवा हटवा. एआय सारांश ऐच्छिक आहे.'],
      ['एआय लेखन प्रश्नासाठी कोणती माहिती वापरली जाते?', 'ऊर्जा, विश्रांती किंवा दिनक्रमाविषयी एक सामान्य प्रश्न. विनंतीमध्ये दैनंदिनीच्या नोंदी किंवा वैयक्तिक माहिती नसते.'],
    ],
    bottom: 'सुरुवात करण्यासाठी एक मिनिट पुरेसे आहे.',
    skip: 'मुख्य मजकुराकडे जा',
  },
};

const stepIcons = [BookOpen, PackageCheck, ChartNoAxesColumnIncreasing];

export default async function Home({ searchParams }) {
  const mr = (await searchParams).lang === 'mr';
  const copy = landing[mr ? 'mr' : 'en'];
  const app = mr ? '/wellness?lang=mr' : '/wellness';
  return <div lang={mr ? 'mr' : 'en'} className="landing">
    <a className="skip" href="#main-content">{copy.skip}</a>
    <header className="site-header wrap">
      <Brand href={mr ? '/?lang=mr' : '/'} />
      <nav aria-label={mr ? 'मुख्य मेनू' : 'Main navigation'} className="site-nav"><a href="#how">{copy.how}</a><a href="#faq">{copy.questions}</a></nav>
      <div className="header-actions"><Language mr={mr} /><Link href={app} className="btn small dark">{copy.open}<ArrowUpRight size={16} aria-hidden="true" /></Link></div>
    </header>
    <main id="main-content" tabIndex={-1}>
      <div className="hero wrap">
        <div className="hero-copy">
          <h1>{copy.title}</h1>
          <p>{copy.intro}</p>
          <div className="button-row"><Link className="btn dark" href={app}>{copy.start}<MoveRight size={19} aria-hidden="true" /></Link><a className="text-link" href="#how">{copy.try}</a></div>
          <p className="privacy-line"><LockKeyhole size={16} aria-hidden="true" />{copy.private}</p>
        </div>
        <div className="hero-visual">
          <Image className="hero-image" src="/journal-window.webp" alt="" fill preload sizes="(max-width: 760px) 100vw, 51vw" />
        </div>
      </div>
      <section className="wrap how-section" id="how">
        <h2>{copy.features}</h2>
        <ol className="steps">{copy.steps.map(([title, text], index) => {
          const Icon = stepIcons[index];
          return <li key={title}><span className="step-icon"><Icon size={23} aria-hidden="true" /></span><h3>{title}</h3><p>{text}</p></li>;
        })}</ol>
      </section>
      <section className="wrap faq-section" id="faq">
        <h2>{copy.faq}</h2>
        <div>{copy.answers.map(([question, answer]) => <details key={question}><summary>{question}</summary><p>{answer}</p></details>)}</div>
      </section>
      <section className="bottom-cta"><div className="wrap">
        <h2>{copy.bottom}</h2><Link className="btn lime" href={app}>{copy.start}<MoveRight size={19} aria-hidden="true" /></Link>
      </div></section>
    </main>
    <footer className="site-footer wrap"><Brand href={mr ? '/?lang=mr' : '/'} /><Link href={app}>{copy.open}</Link></footer>
  </div>;
}

