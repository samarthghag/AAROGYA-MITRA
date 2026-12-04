'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { Activity, BookOpen, ChartNoAxesColumnIncreasing, Download, House, LockKeyhole, PackageCheck, Sparkles } from 'lucide-react';
import { Brand, Language } from '../brand';
import Overview, { ProductArt } from './overview';

const labels = {
  today: ['Overview','आढावा'], journal: ['Journal','दैनंदिनी'], products: ['Products','उत्पादने'],
  progress: ['Progress','प्रगती'], privacy: ['Privacy','गोपनीयता'], nav: ['Journal navigation','दैनंदिनी मेनू'],
  welcome: ['Your wellness journal','तुमची आरोग्य दैनंदिनी'],
  welcomeText: ['Start with a small goal or record how today is going.','एका छोट्या ध्येयाने सुरुवात करा किंवा आजचा अनुभव लिहा.'],
  goal: ['Current goal','सध्याचे ध्येय'], focus: ['Focus','लक्ष केंद्रित करा'], goalLabel: ['What would you like to work on?','तुम्हाला कशावर काम करायचे आहे?'],
  editGoal: ['Set your goal','तुमचे ध्येय ठरवा'],
  goalEmpty: ['Set a goal to give your check-ins some direction.','तुमच्या नोंदींना दिशा देण्यासाठी ध्येय ठरवा.'],
  weeklyTarget: ['Weekly check-in target','आठवड्याचे नोंदींचे लक्ष्य'],
  weekCheckins: ['Check-ins in 7 days','सात दिवसांतील नोंदी'],
  averageEnergy: ['Average energy','ऊर्जेची सरासरी'],
  targetMet: ['Weekly target reached','आठवड्याचे लक्ष्य पूर्ण'],
  targetOngoing: ['Based on the last seven days','मागील सात दिवसांवर आधारित'],
  lastSeven: ['Last 7 days','मागील ७ दिवस'],
  dayMissing: ['No check-in','नोंद नाही'],
  productProgress: ['Product progress','उत्पादनांचा आढावा'],
  viewProducts: ['View products','उत्पादने पाहा'],
  productGoal: ['What are you tracking? (optional)','तुम्ही कशाचे निरीक्षण करत आहात? (ऐच्छिक)'],
  productStatus: ['Progress','प्रगती'],
  tracking: ['Tracking','निरीक्षण सुरू'],
  changed: ['Change noticed','बदल जाणवला'],
  unchanged: ['No clear change','ठळक बदल नाही'],
  starterData: ['Starter data','सुरुवातीची माहिती'],
  starterInfo: ['The marked starter records are fictional and editable. They are included in your progress totals.','खूण केलेल्या सुरुवातीच्या नोंदी काल्पनिक आहेत आणि त्या बदलता येतात. त्या प्रगतीच्या आकडेवारीत समाविष्ट आहेत.'],
  illustration: ['Illustrative product image','उत्पादनाचे प्रातिनिधिक चित्र'],
  showJournal: ['Open journal','दैनंदिनी उघडा'],
  recentJournal: ['Recent journal entries','अलीकडील दैनंदिनी नोंदी'],
  writingPrompt: ['Journal writing prompt','दैनंदिनीसाठी लेखन प्रश्न'],
  promptHelp: ['Get a general writing prompt about energy, rest, or routines. The AI request contains no journal data.','ऊर्जा, विश्रांती किंवा दिनक्रमाविषयी एक सामान्य लेखन प्रश्न मिळवा. एआय विनंतीमध्ये दैनंदिनीची माहिती नसते.'],
  generatePrompt: ['Generate a prompt','प्रश्न तयार करा'],
  saveGoal: ['Save goal','ध्येय जतन करा'], entries: ['Check-ins','नोंदी'], tracked: ['Products tracked','उत्पादनांच्या नोंदी'],
  startCheck: ['Write a check-in','आजची नोंद करा'], viewProgress: ['See your progress','तुमची प्रगती पाहा'],
  journalIntro: ['Record your energy, sleep, and what stood out.','ऊर्जा, झोप आणि दिवसभरात काय जाणवले ते लिहा.'],
  date: ['Date','दिनांक'], energy: ['Energy level','ऊर्जेची पातळी'], choose: ['Choose a level','पातळी निवडा'],
  energy1: ['1 · Very low','१ · खूप कमी'], energy2: ['2 · Low','२ · कमी'], energy3: ['3 · Steady','३ · मध्यम'],
  energy4: ['4 · High','४ · जास्त'], energy5: ['5 · Very high','५ · खूप जास्त'], sleep: ['Sleep in hours (optional)','झोपेचे तास (ऐच्छिक)'],
  note: ['Observations (optional)','निरीक्षणे (ऐच्छिक)'], saveCheck: ['Save check-in','नोंद जतन करा'],
  history: ['Previous check-ins', 'मागील नोंदी'], noEntries: ['Your saved check-ins will appear here.','जतन केलेल्या नोंदी येथे दिसतील.'],
  edit: ['Edit','बदला'], remove: ['Remove','काढा'], cancel: ['Cancel edit','बदल रद्द करा'],
  productIntro: ['Record when you started a product and what you noticed.','उत्पादन कधी वापरायला सुरुवात केली आणि काय जाणवले ते लिहा.'],
  name: ['Product name','उत्पादनाचे नाव'], category: ['Category','प्रकार'], started: ['Started on','सुरुवातीचा दिनांक'],
  duration: ['How long the change lasted','जाणवलेला बदल किती टिकला'], unknown: ['Unsure or none','माहित नाही किंवा बदल नाही'],
  brief: ['Less than an hour','एका तासापेक्षा कमी'], hours: ['Several hours','काही तास'], day: ['A full day or longer','पूर्ण दिवस किंवा अधिक काळ'],
  hair: ['Hair care','केसांची निगा'], beard: ['Beard care','दाढीची निगा'], nutrition: ['Nutrition','पोषण'], other: ['Other','इतर'],
  saveProduct: ['Save product','उत्पादन जतन करा'], noProducts: ['Your saved products will appear here.','जतन केलेली उत्पादने येथे दिसतील.'],
  progressIntro: ['Review the energy scores from your seven most recent check-ins.','तुमच्या शेवटच्या सात नोंदींमधील ऊर्जेचे गुण पाहा.'],
  energyTrend: ['Energy over time','कालांतराने ऊर्जेतील बदल'], chartEmpty: ['Save a check-in to see your energy chart.','आलेख पाहण्यासाठी एक नोंद जतन करा.'],
  insights: ['AI reflection','एआय आढावा'], aiHelp: ['Generate a short reflection from energy scores and average sleep only. Dates, notes, goals, and product details stay private.','फक्त ऊर्जेचे गुण आणि झोपेची सरासरी वापरून छोटा सारांश तयार होतो. दिनांक, निरीक्षणे, ध्येय आणि उत्पादनांची माहिती खाजगी राहते.'],
  aiWaiting: ['AI reflection becomes available once the service is configured.','सेवेची जोडणी झाल्यावर एआय आढावा उपलब्ध होईल.'],
  personalAiWaiting: ['Personal AI summaries require a model that supports private processing. The overview has a general journal writing prompt.','वैयक्तिक एआय सारांशासाठी खाजगी प्रक्रिया समर्थित असणे आवश्यक आहे. मुख्य आढाव्यात दैनंदिनीसाठी एक सामान्य लेखन प्रश्न मिळतो.'],
  aiConsent: ['Share these numbers with the AI service for this request.','या विनंतीसाठी हे आकडे एआय सेवेला पाठवा.'],
  aiButton: ['Generate reflection','सारांश तयार करा'], aiWorking: ['Generating…','सारांश तयार होत आहे…'],
  aiTwo: ['Save at least two check-ins to use this feature.','या सुविधेसाठी किमान दोन नोंदी जतन करा.'],
  privacyIntro: ['Manage your records and choose what you share.','तुमच्या नोंदी व्यवस्थापित करा आणि काय शेअर करायचे ते ठरवा.'],
  data: ['Your journal data','तुमच्या दैनंदिनीची माहिती'],
  browser: ['This guest journal is tied to this browser. Download a copy before clearing your browser’s site data.','ही दैनंदिनी या ब्राउझरशी जोडलेली आहे. ब्राउझरमधील साइटची माहिती हटवण्यापूर्वी एक प्रत डाउनलोड करा.'],
  export: ['Download your data','तुमची माहिती डाउनलोड करा'], clear: ['Delete saved data','जतन केलेली माहिती हटवा'],
  cleared: ['Your saved records were deleted.','तुमच्या जतन केलेल्या नोंदी हटवल्या.'],
  confirmClear: ['Delete your goal, check-ins, products, and feedback? This cannot be undone.','ध्येय, नोंदी, उत्पादने आणि अभिप्राय हटवायचे का? ही क्रिया मागे घेता येणार नाही.'],
  confirmRemove: ['Remove this record?','ही नोंद हटवायची का?'],
  feedback: ['Share app feedback','ॲपबद्दल अभिप्राय द्या'],
  feedbackIntro: ['Help improve the journal. Leave out names, contact details, and personal health information.','दैनंदिनी सुधारण्यासाठी मदत करा. नावे, संपर्क तपशील आणि वैयक्तिक आरोग्य माहिती देऊ नका.'],
  topic: ['Topic','विषय'], ease: ['Ease of use','वापरण्याची सुलभता'], features: ['Features','सुविधा'], accessibility: ['Accessibility','प्रवेशयोग्यता'],
  feedbackNote: ['What could work better?','कशात सुधारणा करता येईल?'], feedbackConsent: ['I agree to save this feedback with my guest session.','हा अभिप्राय माझ्या सत्रासोबत जतन करण्यास मी सहमत आहे.'],
  send: ['Send feedback','अभिप्राय पाठवा'], sent: ['Feedback saved.','अभिप्राय जतन झाला.'],
  saved: ['Saved.','जतन झाले.'], removed: ['Record removed.','नोंद हटवली.'], working: ['Saving…','जतन होत आहे…'],
  loading: ['Loading your journal…','दैनंदिनी उघडत आहे…'], retry: ['Try again','पुन्हा प्रयत्न करा'],
  invalid_entry: ['Review the marked fields and try again.','फॉर्ममधील माहिती तपासा आणि पुन्हा प्रयत्न करा.'],
  storage_unavailable: ['Journal storage is unavailable. Try again once the connection is available.','दैनंदिनीचे संचयन उपलब्ध नाही. जोडणी झाल्यावर पुन्हा प्रयत्न करा.'],
  offline: ['Could not reach the server. Your unsaved text is still in the form.','सर्व्हरशी संपर्क झाला नाही. न जतन केलेला मजकूर फॉर्ममध्ये आहे.'],
  request_denied: ['This request was blocked. Reload the journal and try again.','ही विनंती थांबवण्यात आली. दैनंदिनी रीफ्रेश करून पुन्हा प्रयत्न करा.'],
  session_missing: ['Reload the journal to restore your browser session.','ब्राउझरचे सत्र पुन्हा सुरू करण्यासाठी दैनंदिनी रीफ्रेश करा.'],
  limit: ['You have reached the storage limit for these records.','या नोंदींसाठी संचयनाची मर्यादा गाठली आहे.'],
  ai_unavailable: ['The AI service is unavailable.','एआय सेवा उपलब्ध नाही.'],
  ai_failed: ['The AI service could not return a summary. Try again later.','एआय सेवेला सारांश तयार करता आला नाही. नंतर पुन्हा प्रयत्न करा.'],
  ai_limit: ['The daily AI request limit has been reached.','एआय विनंत्यांची रोजची मर्यादा गाठली आहे.'],
  insufficient_entries: ['Save at least two check-ins first.','आधी किमान दोन नोंदी जतन करा.'],
  skip: ['Skip to content','मुख्य मजकुराकडे जा'], home: ['Back to home','मुख्य पृष्ठावर जा'],
};

const views = [['today',House],['journal',BookOpen],['products',PackageCheck],['progress',ChartNoAxesColumnIncreasing],['privacy',LockKeyhole]];
const categories = ['hair','beard','nutrition','other'];

function localDate() {
  const now = new Date();
  return [now.getFullYear(), String(now.getMonth()+1).padStart(2,'0'), String(now.getDate()).padStart(2,'0')].join('-');
}

const request = async (payload, signal) => {
  const result = await fetch('/api/wellness', payload ? {
    method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload), signal,
  } : { cache: 'no-store', signal });
  return result.json();
};

export default function Workspace({ mr }) {
  const t = key => labels[key]?.[mr ? 1 : 0] ?? labels.offline[mr ? 1 : 0];
  const locale = mr ? 'mr-IN' : 'en-IN';
  const num = value => new Intl.NumberFormat(locale).format(value);
  const date = (value, full = true) => new Intl.DateTimeFormat(locale, {
    day: 'numeric', month: 'short', ...(full ? { year: 'numeric' } : {}),
  }).format(new Date(value + 'T12:00:00'));
  const [page, setPage] = useState('today');
  const [state, setState] = useState(null);
  const [loadIssue, setLoadIssue] = useState('');
  const [busy, setBusy] = useState(false);
  const [status, setStatus] = useState(null);
  const [draftEntry, setDraftEntry] = useState(null);
  const [draftProduct, setDraftProduct] = useState(null);
  const [entryFormKey, setEntryFormKey] = useState(0);
  const [productFormKey, setProductFormKey] = useState(0);
  const [aiConsent, setAiConsent] = useState(false);
  const [summary, setSummary] = useState('');
  const [prompt, setPrompt] = useState('');
  const [formDate, setFormDate] = useState('');
  const heading = useRef(null);
  const mutation = useRef(false);
  const navigate = view => {
    setStatus(null);
    setPage(view);
    requestAnimationFrame(() => heading.current?.focus());
  };

  async function load(signal) {
    setLoadIssue('');
    try {
      let result = await request(null, signal);
      if (result.needsStarter) {
        result = await request({ action:'starter', date:localDate(), language:mr ? 'mr' : 'en' }, signal);
      }
      if (result.error) setLoadIssue(result.error);
      else setState(result);
    } catch (error) {
      if (error.name !== 'AbortError') setLoadIssue('offline');
    }
  }

  useEffect(() => {
    const ongoing = new AbortController();
    setFormDate(localDate());
    load(ongoing.signal);
    return () => ongoing.abort();
  }, [mr]);

  async function mutate(payload, notice = 'saved') {
    if (mutation.current) return false;
    mutation.current = true;
    setBusy(true);
    setStatus(null);
    try {
      const result = await request(payload);
      if (result.error) { setStatus({ key: result.error, error: true }); return false; }
      if (payload.action === 'insight') {
        setSummary(result.summary);
        setAiConsent(false);
      } else if (payload.action === 'writing_prompt') {
        setPrompt(result.summary);
      } else {
        setState(result);
        if (['checkin','delete_checkin','clear'].includes(payload.action)) setSummary('');
        if (payload.action === 'clear') setAiConsent(false);
      }
      if (notice) setStatus({ key: notice, error: false });
      return true;
    } catch {
      setStatus({ key: 'offline', error: true });
      return false;
    } finally {
      mutation.current = false;
      setBusy(false);
    }
  }

  function chooseEntry(entry) {
    setDraftEntry(entry);
    setEntryFormKey(key => key + 1);
    if (entry) requestAnimationFrame(() => document.getElementById('energy')?.focus());
  }
  function chooseProduct(product) {
    setDraftProduct(product);
    setProductFormKey(key => key + 1);
    if (product) requestAnimationFrame(() => document.getElementById('product-name')?.focus());
  }
  async function submitEntry(event) {
    event.preventDefault();
    const values = new FormData(event.currentTarget);
    const sleep = values.get('sleep');
    if (await mutate({ action: 'checkin', date: values.get('date'), energy: Number(values.get('energy')), sleep: sleep === '' ? null : Number(sleep), note: values.get('note') })) chooseEntry(null);
  }
  async function submitProduct(event) {
    event.preventDefault();
    const values = new FormData(event.currentTarget);
    if (await mutate({ action: 'product', id: draftProduct?.id ?? crypto.randomUUID(), ...Object.fromEntries(values) })) chooseProduct(null);
  }
  async function submitFeedback(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const values = new FormData(form);
    if (await mutate({ action: 'feedback', id: crypto.randomUUID(), topic: values.get('topic'), message: values.get('message'), consent: values.has('consent') }, 'sent')) form.reset();
  }
  function download() {
    const file = new Blob([JSON.stringify(state.data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(file);
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.download = 'aarogya-mitra-' + formDate + '.json';
    anchor.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }
  const data = state?.data;
  const readOnly = !data || state.storage === 'unavailable';
  const saveText = key => busy ? t('working') : t(key);
  const categoryOptions = categories.map(key => <option key={key} value={key}>{t(key)}</option>);
  const recent = data?.entries.slice(0, 7).reverse() ?? [];

  return <div lang={mr ? 'mr' : 'en'} className="workspace">
    <a className="skip" href="#journal-main">{t('skip')}</a>
    <header className="workspace-header">
      <Brand href={mr ? '/?lang=mr' : '/'} />
      <div className="header-actions"><Link className="back-home" href={mr ? '/?lang=mr' : '/'}>{t('home')}</Link><Language mr={mr} path="/wellness" /></div>
    </header>
    <div className="workspace-grid">
      <nav className="workspace-nav" aria-label={t('nav')}>{views.map(([key, Icon]) => <button key={key} type="button" onClick={() => navigate(key)} aria-current={page === key ? 'page' : undefined}><Icon size={19} aria-hidden="true" />{t(key)}</button>)}</nav>
      <main className="workspace-main" id="journal-main" tabIndex={-1}>
        <h1 ref={heading} tabIndex={-1}>{t(page === 'today' ? 'welcome' : page)}</h1>
        <p className="workspace-intro">{t(({ today:'welcomeText',journal:'journalIntro',products:'productIntro',progress:'progressIntro',privacy:'privacyIntro' })[page])}</p>
        {loadIssue ? <div className="panel"><p role="alert">{t(loadIssue)}</p><button className="btn dark" type="button" onClick={() => load()}>{t('retry')}</button></div> : null}
        {!state && !loadIssue ? <p role="status">{t('loading')}</p> : null}
        {state?.storage === 'unavailable' ? <p className="notice problem" role="status">{t('storage_unavailable')}</p> : null}
        {status ? <p className={status.error ? 'notice problem' : 'notice'} role={status.error ? 'alert' : 'status'}>{t(status.key)}</p> : null}

        {data && formDate && page === 'today' ? <>
          <Overview data={data} today={formDate} t={t} date={date} num={num} navigate={navigate} />
          {state.promptReady && !readOnly ? <section className="panel form-panel insight">
            <div className="panel-title"><Sparkles size={22} aria-hidden="true" /><h2>{t('writingPrompt')}</h2><small lang="en">Powered by</small></div>
            <p>{t('promptHelp')}</p>
            <div><button className="btn dark" type="button" disabled={busy} onClick={() => mutate({ action:'writing_prompt', language:mr ? 'mr' : 'en' }, null)}>{t(busy ? 'aiWorking' : 'generatePrompt')}</button></div>
            {prompt ? <p className="summary" role="status">{prompt}</p> : null}
          </section> : null}
          <form className="panel form-panel" onSubmit={event => {
            event.preventDefault();
            const values = new FormData(event.currentTarget);
            mutate({ action: 'goal', focus: values.get('focus'), text: values.get('text'), weeklyTarget:Number(values.get('weeklyTarget')) });
          }}>
            <h2>{t('editGoal')}</h2>
            <div className="form-grid thirds"><label>{t('goalLabel')}<input name="text" minLength={2} maxLength={100} defaultValue={data.goal?.text ?? ''} required /></label><label>{t('focus')}<select name="focus" defaultValue={data.goal?.focus ?? 'other'}>{categoryOptions}</select></label><label>{t('weeklyTarget')}<input type="number" name="weeklyTarget" min={1} max={7} defaultValue={data.goal?.weeklyTarget ?? 4} required /></label></div>
            <div className="button-row"><button className="btn dark" disabled={readOnly || busy}>{saveText('saveGoal')}</button><button className="text-link" type="button" onClick={() => navigate('journal')}>{t('startCheck')}</button></div>
          </form>
        </> : null}

        {data && page === 'journal' ? <>
          <form key={entryFormKey} className="panel form-panel" onSubmit={submitEntry}>
            <div className="form-grid thirds">
              <label>{t('date')}<input type="date" name="date" min="1900-01-01" max={formDate} defaultValue={draftEntry?.date ?? formDate} readOnly={Boolean(draftEntry)} required onChange={event => {
                const entry = data.entries.find(item => item.date === event.target.value);
                if (entry) chooseEntry(entry);
              }} /></label>
              <label>{t('energy')}<select id="energy" name="energy" defaultValue={draftEntry?.energy ?? ''} required><option value="">{t('choose')}</option>{[1,2,3,4,5].map(i => <option key={i} value={i}>{t('energy'+i)}</option>)}</select></label>
              <label>{t('sleep')}<input name="sleep" type="number" inputMode="numeric" min={0} max={24} step={1} defaultValue={draftEntry?.sleep ?? ''} /></label>
            </div>
            <label>{t('note')}<textarea name="note" rows={4} maxLength={500} defaultValue={draftEntry?.note ?? ''} /></label>
            <div className="button-row"><button className="btn dark" disabled={readOnly || busy}>{saveText('saveCheck')}</button>{draftEntry ? <button className="text-link" type="button" onClick={() => chooseEntry(null)}>{t('cancel')}</button> : null}</div>
          </form>
          <h2 className="list-title">{t('history')}</h2>
          {data.entries.length ? <ul className="record-list">{data.entries.map(entry => <li key={entry.date} className="panel record">
            <div><h3>{date(entry.date)}</h3><p>{t('energy'+entry.energy)}{entry.sleep !== null ? ' / ' + num(entry.sleep) + (mr ? ' तास' : ' hours sleep') : ''}</p>{entry.note ? <p className="record-note">{entry.note}</p> : null}{entry.starter ? <small className="starter-tag">{t('starterData')}</small> : null}</div>
            <div className="record-actions"><button type="button" className="text-link" onClick={() => chooseEntry(entry)}>{t('edit')}</button><button type="button" className="text-link danger" disabled={busy} onClick={async () => {
              if (window.confirm(t('confirmRemove')) && await mutate({ action: 'delete_checkin', date: entry.date }, 'removed') && draftEntry?.date === entry.date) chooseEntry(null);
            }}>{t('remove')}</button></div></li>)}</ul> : <p>{t('noEntries')}</p>}
        </> : null}

        {data && page === 'products' ? <>
          <form key={productFormKey} className="panel form-panel" onSubmit={submitProduct}>
            <div className="form-grid">
              <label>{t('name')}<input id="product-name" name="name" minLength={2} maxLength={80} defaultValue={draftProduct?.name ?? ''} required /></label>
              <label>{t('category')}<select name="category" defaultValue={draftProduct?.category ?? 'other'}>{categoryOptions}</select></label>
              <label>{t('started')}<input name="started" type="date" min="1900-01-01" max={formDate} defaultValue={draftProduct?.started ?? formDate} required /></label>
              <label>{t('duration')}<select name="duration" defaultValue={draftProduct?.duration ?? 'unknown'}>{['unknown','brief','hours','day'].map(key => <option key={key} value={key}>{t(key)}</option>)}</select></label>
              <label>{t('productGoal')}<input name="goal" maxLength={120} defaultValue={draftProduct?.goal ?? ''} /></label>
              <label>{t('productStatus')}<select name="status" defaultValue={draftProduct?.status ?? 'tracking'}>{['tracking','changed','unchanged'].map(key => <option key={key} value={key}>{t(key)}</option>)}</select></label>
            </div>
            <label>{t('note')}<textarea name="experience" rows={3} maxLength={500} defaultValue={draftProduct?.experience ?? ''} /></label>
            <div className="button-row"><button className="btn dark" disabled={readOnly || busy}>{saveText('saveProduct')}</button>{draftProduct ? <button className="text-link" type="button" onClick={() => chooseProduct(null)}>{t('cancel')}</button> : null}</div>
          </form>
          <h2 className="list-title">{t('tracked')}</h2>
          {data.products.length ? <ul className="record-list">{data.products.map(product => <li key={product.id} className="panel record">
            <div className="product-record"><ProductArt product={product} t={t} /><div><h3>{product.name}</h3><p>{t(product.category)} / {date(product.started)} / {t(product.duration)}</p>{product.goal ? <p className="record-note">{product.goal}</p> : null}<p>{t(product.status ?? 'tracking')}</p>{product.experience ? <p className="record-note">{product.experience}</p> : null}{product.starter ? <small className="starter-tag">{t('starterData')}</small> : null}</div></div>
            <div className="record-actions"><button type="button" className="text-link" onClick={() => chooseProduct(product)}>{t('edit')}</button><button type="button" className="text-link danger" disabled={busy} onClick={async () => {
              if (window.confirm(t('confirmRemove')) && await mutate({ action: 'delete_product', id: product.id }, 'removed') && draftProduct?.id === product.id) chooseProduct(null);
            }}>{t('remove')}</button></div></li>)}</ul> : <p>{t('noProducts')}</p>}
        </> : null}

        {data && page === 'progress' ? <>
          <section className="panel trend"><div className="panel-title"><Activity size={23} aria-hidden="true" /><h2>{t('energyTrend')}</h2></div>
            {recent.length ? <ol className="chart">{recent.map(entry => <li key={entry.date}><strong aria-label={t('energy'+entry.energy)}>{num(entry.energy)}</strong><span aria-hidden="true" style={{ '--score': entry.energy }} /><time dateTime={entry.date}>{date(entry.date, false)}</time></li>)}</ol> : <p>{t('chartEmpty')}</p>}
          </section>
          <section className="panel form-panel insight"><div className="panel-title"><Sparkles size={22} aria-hidden="true" /><h2>{t('insights')}</h2><small lang="en">Powered by</small></div>
            <p>{t(state.aiReady ? 'aiHelp' : state.promptReady ? 'personalAiWaiting' : 'aiWaiting')}</p>
            {state.aiReady ? (data.entries.filter(entry=>!entry.starter).length >= 2 ? <>
              <label className="checkbox"><input type="checkbox" checked={aiConsent} onChange={event => setAiConsent(event.target.checked)} />{t('aiConsent')}</label>
              <div><button className="btn dark" type="button" disabled={!aiConsent || busy} onClick={() => mutate({ action: 'insight', consent: aiConsent, language: mr ? 'mr' : 'en' }, null)}>{t(busy ? 'aiWorking' : 'aiButton')}</button></div>
            </> : <p>{t('aiTwo')}</p>) : null}
            {summary ? <p className="summary" role="status">{summary}</p> : null}
          </section>
        </> : null}

        {data && page === 'privacy' ? <>
          <section className="panel form-panel"><h2>{t('data')}</h2><p>{t('browser')}</p>
            <div className="button-row"><button className="btn dark" type="button" disabled={readOnly} onClick={download}><Download size={18} aria-hidden="true" />{t('export')}</button>
              <button className="btn outline danger" type="button" disabled={readOnly || busy} onClick={async () => {
                if (window.confirm(t('confirmClear')) && await mutate({ action: 'clear' }, 'cleared')) {
                  chooseEntry(null);
                  chooseProduct(null);
                }
              }}>{t('clear')}</button></div>
          </section>
          <form className="panel form-panel" onSubmit={submitFeedback}>
            <h2>{t('feedback')}</h2><p>{t('feedbackIntro')}</p>
            <label>{t('topic')}<select name="topic">{['ease','features','accessibility','other'].map(key => <option key={key} value={key}>{t(key)}</option>)}</select></label>
            <label>{t('feedbackNote')}<textarea name="message" rows={3} minLength={3} maxLength={500} required /></label>
            <label className="checkbox"><input type="checkbox" name="consent" required />{t('feedbackConsent')}</label>
            <div><button className="btn dark" disabled={readOnly || busy}>{saveText('send')}</button></div>
          </form>
        </> : null}
      </main>
    </div>
  </div>;
}

