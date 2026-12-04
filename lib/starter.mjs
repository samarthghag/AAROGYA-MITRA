import { addDays } from './dashboard.mjs';

export const starterPhotos = {
  shampoo: '/products/gentle-shampoo.webp',
  moisturiser: '/products/unscented-moisturiser.webp',
  conditioner: '/products/beard-conditioner.webp',
};

const starterProducts = [
  { id:'d9db1434-18fa-4caa-940a-067df1747f21', image:'shampoo', category:'hair', status:'changed', duration:'hours', ago:12,
    en:['Gentle shampoo','Notice how my hair feels after washing','Hair felt softer after washing.'],
    mr:['सौम्य शाम्पू','धुतल्यानंतर केस कसे वाटतात ते पाहणे','धुतल्यानंतर केस अधिक मऊ वाटले.'] },
  { id:'6cb0eaa0-05e6-4e90-9e71-7e0c21755f2e', image:'moisturiser', category:'other', status:'unchanged', duration:'unknown', ago:4,
    en:['Unscented moisturiser','Track how my skin feels during the day','No clear difference so far.'],
    mr:['सुगंधरहित मॉइश्चरायझर','दिवसभर त्वचा कशी वाटते ते पाहणे','आत्तापर्यंत विशेष फरक जाणवला नाही.'] },
  { id:'6646f63e-40d4-425a-98ba-e0654948a7e5', image:'conditioner', category:'beard', status:'tracking', duration:'unknown', ago:2,
    en:['Beard conditioner','See if my beard feels easier to comb','Started tracking this week.'],
    mr:['दाढीचा कंडिशनर','दाढी विंचरणे सोपे होते का ते पाहणे','या आठवड्यात नोंद सुरू केली.'] },
];

const starterNotes = [
  { offset:0, energy:5, sleep:8, en:'Felt refreshed after an early walk and an unhurried breakfast.', mr:'सकाळी लवकर चालायला गेलो आणि निवांत नाश्ता केल्यावर ताजेतवाने वाटले.' },
  { offset:-1, energy:4, sleep:7, en:'Energy stayed steady through the afternoon. Took a short break between tasks.', mr:'दुपारपर्यंत ऊर्जा टिकून राहिली. कामांमध्ये थोडी विश्रांती घेतली.' },
  { offset:-2, energy:3, sleep:6, en:'A busy day. Took a ten-minute walk after lunch and felt more alert.', mr:'दिवस गडबडीचा होता. जेवणानंतर दहा मिनिटे चालल्यावर अधिक जागरूक वाटले.' },
  { offset:-4, energy:3, sleep:7, en:'Started the day slowly and felt steadier by mid-morning.', mr:'दिवसाची सुरुवात संथ झाली. सकाळ सरताना बरे वाटले.' },
  { offset:-6, energy:4, sleep:8, en:'Had a quiet evening and finished with a short stretch.', mr:'संध्याकाळ शांत होती. दिवसाच्या शेवटी थोडे स्ट्रेचिंग केले.' },
];

export function addStarterEntries(data, today, language) {
  if (data.starterSeeded) return data;
  const goal = data.goal ?? {
    focus:'other',
    weeklyTarget:5,
    text:language === 'mr' ? 'सकाळच्या नित्यक्रमानंतर नोंद करा' : 'Check in after my morning routine',
    starter:true,
  };
  const dates = new Set(data.entries.map(entry => entry.date));
  const entries = [...data.entries];
  for (const note of starterNotes) {
    let offset = note.offset;
    while (offset >= -13 && dates.has(addDays(today,offset))) offset--;
    if (offset < -13 || entries.length >= 500) continue;
    const date = addDays(today,offset);
    dates.add(date);
    entries.push({ date, energy:note.energy, sleep:note.sleep, note:note[language], starter:true });
  }

  const products = [...data.products];
  for (const { en, mr, ago, ...product } of starterProducts) {
    const [name, goal, experience] = language === 'mr' ? mr : en;
    if (products.length >= 50 || products.some(item => item.id === product.id)) continue;
    products.push({ ...product, name, goal, experience, started:addDays(today,-ago), starter:true });
  }

  return { ...data, goal, entries:entries.sort((a,b)=>b.date.localeCompare(a.date)), products, starterSeeded:true };
}

