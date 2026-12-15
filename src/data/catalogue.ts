import { Lang } from '../utils/whatsapp';

export type CategoryId =
  | 'earthmoving'
  | 'transport'
  | 'lifting'
  | 'concrete'
  | 'road'
  | 'drilling'
  | 'demolition'
  | 'power'
  | 'water'
  | 'tools'
  | 'scaffolding'
  | 'survey'
  | 'land'
  | 'special';

export interface MachineCategory {
  id: CategoryId;
  accent: string;
  name: Record<Lang, string>;
  summary: Record<Lang, string>;
}

export interface MachineItem {
  slug: string;
  category: CategoryId;
  featured?: boolean;
  featuredOrder?: number;
  name: Record<Lang, string>;
  use: Record<Lang, string>;
  keywords: string;
}

export const CATEGORIES: MachineCategory[] = [
  {
    id: 'earthmoving',
    accent: '#F5B800',
    name: {
      ml: 'മണ്ണെടുപ്പും കുഴിയെടുപ്പും',
      en: 'Earthmoving & excavation',
      hi: 'खुदाई और अर्थमूविंग',
    },
    summary: {
      ml: 'JCB, ഹിറ്റാച്ചി, മിനി എക്സ്കവേറ്റർ, ഡോസർ',
      en: 'JCB, Hitachi, mini excavators, dozers',
      hi: 'JCB, पोकलेन, मिनी एक्सकेवेटर, बुलडोजर',
    },
  },
  {
    id: 'transport',
    accent: '#B5502D',
    name: {
      ml: 'ടിപ്പറും ചരക്ക് നീക്കവും',
      en: 'Transport & hauling',
      hi: 'टिपर और ढुलाई',
    },
    summary: {
      ml: 'ടിപ്പർ, ടോറസ്, ട്രാക്ടർ, ലോ-ബെഡ് ട്രെയിലർ, ടാങ്കർ',
      en: 'Tippers, Taurus, tractors, trailers, tankers',
      hi: 'टिपर, टॉरस, ट्रैक्टर ट्रॉली, ट्रेलर, टैंकर',
    },
  },
  {
    id: 'lifting',
    accent: '#D99B00',
    name: {
      ml: 'ക്രെയിനും ലിഫ്റ്റിംഗും',
      en: 'Lifting & cranes',
      hi: 'क्रेन और लिफ्टिंग',
    },
    summary: {
      ml: 'ഹൈഡ്ര ക്രെയിൻ, മൊബൈൽ ക്രെയിൻ, ബൂം ലിഫ്റ്റ്, ഫോർക്ക്‌ലിഫ്റ്റ്',
      en: 'Hydra cranes, mobile cranes, boom lifts, forklifts',
      hi: 'हाइड्रा क्रेन, मोबाइल क्रेन, बूम लिफ्ट, फोर्कलिफ्ट',
    },
  },
  {
    id: 'concrete',
    accent: '#1F5E45',
    name: {
      ml: 'കോൺക്രീറ്റ് മെഷീനുകൾ',
      en: 'Concrete',
      hi: 'कंक्रीट मशीनें',
    },
    summary: {
      ml: 'അജാക്സ് മിക്സർ, ട്രാൻസിറ്റ് മിക്സർ, ബൂം പമ്പ്, വൈബ്രേറ്റർ',
      en: 'Self-loading mixers, transit mixers, boom pumps',
      hi: 'अजैक्स मिक्सर, ट्रांजिट मिक्सर, बूम पंप, वाइब्रेटर',
    },
  },
  {
    id: 'road',
    accent: '#9C4426',
    name: {
      ml: 'റോഡ് പണിയും കോംപാക്ഷനും',
      en: 'Compaction & road works',
      hi: 'रोड वर्क और कॉम्पैक्शन',
    },
    summary: {
      ml: 'റോഡ് റോളർ, പേവർ, ടാർ സ്പ്രേയർ, കോംപാക്ടർ',
      en: 'Road rollers, pavers, bitumen sprayers, compactors',
      hi: 'रोड रोलर, पेवर, बिटुमेन स्प्रेयर, कॉम्पैक्टर',
    },
  },
  {
    id: 'drilling',
    accent: '#3F6B54',
    name: {
      ml: 'ബോർവെൽ, പൈലിംഗ് & ഫൗണ്ടേഷൻ',
      en: 'Drilling, piling & foundation',
      hi: 'बोरवेल, पाइलिंग और फाउंडेशन',
    },
    summary: {
      ml: 'ബോർവെൽ റിഗ്, പൈലിംഗ് റിഗ്, എർത്ത് ഓഗർ, റോക്ക് ഡ്രിൽ',
      en: 'Borewell rigs, piling rigs, augers, rock drills',
      hi: 'बोरवेल रिग, पाइलिंग रिग, ऑगर, रॉक ड्रिल',
    },
  },
  {
    id: 'demolition',
    accent: '#B5502D',
    name: {
      ml: 'പൊളിക്കലും കട്ടിംഗും',
      en: 'Demolition & cutting',
      hi: 'तोड़फोड़ और कटिंग',
    },
    summary: {
      ml: 'ബ്രേക്കർ, വാൾ സോ, ക്രഷർ, മരം മുറിക്കൽ',
      en: 'Hydraulic breakers, concrete saws, crushers, chainsaws',
      hi: 'हाइड्रोलिक ब्रेकर, वॉल सॉ, क्रशर, चेनसॉ',
    },
  },
  {
    id: 'power',
    accent: '#F5B800',
    name: {
      ml: 'ജനറേറ്ററും കംപ്രസ്സറും',
      en: 'Power & air',
      hi: 'जनरेटर और एयर कंप्रेसर',
    },
    summary: {
      ml: 'സൈലന്റ് DG സെറ്റ്, എയർ കംപ്രസ്സർ, ലൈറ്റ് ടവർ',
      en: 'DG sets, air compressors, light towers',
      hi: 'साइलेंट जनरेटर, कंप्रेसर, लाइट टावर',
    },
  },
  {
    id: 'water',
    accent: '#1F5E45',
    name: {
      ml: 'വെള്ളം പമ്പിംഗും കിണർ പണിയും',
      en: 'Water & pumping',
      hi: 'पानी पंपिंग और कुआँ काम',
    },
    summary: {
      ml: 'ഡീവാട്ടറിംഗ് പമ്പ്, സബ്മേഴ്സിബിൾ, കിണർ വൃത്തിയാക്കൽ',
      en: 'Dewatering pumps, submersible pumps, well cleaning',
      hi: 'डीवाटरिंग पंप, सबमर्सिबल पंप, कुआँ सफाई',
    },
  },
  {
    id: 'tools',
    accent: '#C48F00',
    name: {
      ml: 'സൈറ്റ് ടൂളുകളും ചെറിയ മെഷീനുകളും',
      en: 'Site tools & small equipment',
      hi: 'साइट टूल्स और छोटी मशीनें',
    },
    summary: {
      ml: 'വെൽഡിംഗ്, ടൈൽ കട്ടർ, ചെങ്കല്ല് കട്ടിംഗ്, പ്ലാസ്റ്ററിംഗ്',
      en: 'Welders, tile cutters, laterite cutters, mortar mixers',
      hi: 'वेल्डिंग, टाइल कटर, पत्थर कटिंग, प्लास्टर मशीन',
    },
  },
  {
    id: 'scaffolding',
    accent: '#7D4B2A',
    name: {
      ml: 'സ്കാഫോൾഡിംഗും ഷട്ടറിംഗും',
      en: 'Scaffolding, shuttering & access',
      hi: 'स्कैफोल्डिंग और शटरिंग',
    },
    summary: {
      ml: 'കപ്പ്-ലോക്ക് സ്കാഫോൾഡിംഗ്, സെന്ററിംഗ് ഷീറ്റ്, ജാക്കികൾ',
      en: 'Scaffolding, centering sheets, steel props, spans',
      hi: 'स्कैफोल्डिंग, सेंटरिंग शीट, जैक और प्रॉप्स',
    },
  },
  {
    id: 'survey',
    accent: '#2B5B4A',
    name: {
      ml: 'സർവേയും ക്വാളിറ്റി ടെസ്റ്റിംഗും',
      en: 'Survey & testing',
      hi: 'सर्वे और टेस्टिंग',
    },
    summary: {
      ml: 'ടോട്ടൽ സ്റ്റേഷൻ, ഓട്ടോ ലെവൽ, DGPS, ഡ്രോൺ സർവേ',
      en: 'Total station, auto level, DGPS, drone survey',
      hi: 'टोटल स्टेशन, ऑटो लेवल, DGPS, ड्रोन सर्वे',
    },
  },
  {
    id: 'land',
    accent: '#1F5E45',
    name: {
      ml: 'ഭൂമി ഒരുക്കലും കൃഷിപ്പണിയും',
      en: 'Land, agriculture & clearing',
      hi: 'जमीन समतल और खेती काम',
    },
    summary: {
      ml: 'റോട്ടവേറ്റർ ട്രാക്ടർ, പാടം കുഴിക്കൽ, കുളം വൃത്തിയാക്കൽ, റബ്ബർ പ്ലാന്റിംഗ്',
      en: 'Rotavator, land clearing, pond desilting, rubber replanting',
      hi: 'रोटावेटर ट्रैक्टर, जमीन सफाई, तालाब खुदाई',
    },
  },
  {
    id: 'special',
    accent: '#B5502D',
    name: {
      ml: 'സ്പെഷ്യൽ / ഹെവി മെഷീനുകൾ',
      en: 'Special / heavy (on request)',
      hi: 'स्पेशल / हैवी मशीनें',
    },
    summary: {
      ml: 'HDD ഡ്രിൽ, ഡ്രെഡ്ജർ, ബാർജ് ക്രെയിൻ, ടണൽ ഉപകരണങ്ങൾ',
      en: 'HDD drill, dredger, barge crane, pipe-laying',
      hi: 'HDD ड्रिल, ड्रेजर, बार्ज क्रेन, पाइप लेइंग',
    },
  },
];

export const MACHINES: MachineItem[] = [
  // =========================================================================
  // 1. EARTHMOVING & EXCAVATION
  // =========================================================================
  {
    slug: 'backhoe-loader',
    category: 'earthmoving',
    featured: true,
    featuredOrder: 1,
    name: {
      ml: 'JCB / ബാക്ക്ഹോ ലോഡർ',
      en: 'JCB / Backhoe Loader',
      hi: 'JCB / बैकहो लोडर',
    },
    use: {
      ml: 'ഫൗണ്ടേഷൻ കുഴിക്കൽ, മണ്ണ് നീക്കൽ, പ്ലോട്ട് ലെവലിംഗ്',
      en: 'Foundation trenches, soil loading & plot levelling',
      hi: 'नींव खुदाई, मिट्टी भराई और प्लॉट समतल करना',
    },
    keywords: 'jcb backhoe loader ജെസിബി ബാക്ക്ഹോ ലോഡർ जेसीबी बैकहो earthmoving excavation foundation trench 3dx',
  },
  {
    slug: 'crawler-excavator',
    category: 'earthmoving',
    featured: true,
    featuredOrder: 2,
    name: {
      ml: 'ഹിറ്റാച്ചി / ക്രൗളർ എക്സ്കവേറ്റർ (7–30+ ടൺ)',
      en: 'Hitachi / Crawler Excavator (7–30+ ton)',
      hi: 'हिटाची / पोकलेन क्रॉलर एक्सकेवेटर (7–30+ टन)',
    },
    use: {
      ml: 'വലിയ കുഴിയെടുപ്പ്, ടിപ്പറിൽ മണ്ണ് കയറ്റൽ, കുന്നിടിക്കൽ',
      en: 'Deep excavation, loading tippers & bulk earthwork',
      hi: 'गहरी खुदाई, टिपर लोडिंग और बड़े साइट काम',
    },
    keywords: 'hitachi poclain crawler excavator chain 7 14 20 30 ton ഹിറ്റാച്ചി പൊക്ലൈൻ എക്സ്കവേറ്റർ പोकलेन हिटाची एक्सकेवेटर',
  },
  {
    slug: 'mini-excavator',
    category: 'earthmoving',
    featured: true,
    featuredOrder: 3,
    name: {
      ml: 'മിനി എക്സ്കവേറ്റർ',
      en: 'Mini Excavator',
      hi: 'मिनी एक्सकेवेटर',
    },
    use: {
      ml: 'ചെറിയ വഴികളിലും വീടിന്റെ മതിലിനരികിലും കുഴിക്കാൻ',
      en: 'Tight lanes, compound walls & residential footings',
      hi: 'संकरी गली और घर की बाउंड्री के पास खुदाई',
    },
    keywords: 'mini excavator small hitachi mini jcb മിനി എക്സ്കവേറ്റർ ചെറിയ ഹിറ്റാച്ചി मिनी पोकलेन मिनी एक्सकेवेटर',
  },
  {
    slug: 'micro-excavator',
    category: 'earthmoving',
    name: {
      ml: 'മൈക്രോ എക്സ്കവേറ്റർ',
      en: 'Micro Excavator',
      hi: 'माइक्रो एक्सकेवेटर',
    },
    use: {
      ml: 'അതിസങ്കീർണ്ണമായ ചെറിയ ഇടങ്ങളിലെ കുഴിയെടുപ്പ്',
      en: 'Ultra-narrow access & indoor drainage trenches',
      hi: 'बेहद संकरी जगहों और नाली खुदाई के लिए',
    },
    keywords: 'micro excavator tiny mini digger മൈക്രോ എക്സ്കവേറ്റർ माइक्रो एक्सकेवेटर',
  },
  {
    slug: 'wheel-excavator',
    category: 'earthmoving',
    name: {
      ml: 'വീൽ എക്സ്കവേറ്റർ',
      en: 'Wheel Excavator',
      hi: 'व्हील एक्सकेवेटर',
    },
    use: {
      ml: 'ടാർ റോഡിൽ കേടുപാടില്ലാതെ ഓടിച്ച് പണിയെടുക്കാൻ',
      en: 'Fast road-side trenching without damaging tar surfaces',
      hi: 'पक्की सड़क पर बिना नुकसान तेजी से खुदाई',
    },
    keywords: 'wheel excavator tyre poclain വീൽ എക്സ്കവേറ്റർ ടയർ ഹിറ്റാച്ചി व्हील एक्सकेवेटर',
  },
  {
    slug: 'long-reach-excavator',
    category: 'earthmoving',
    name: {
      ml: 'ലോംഗ്-റീച്ച് എക്സ്കവേറ്റർ',
      en: 'Long-Reach Excavator',
      hi: 'लॉन्ग-रीच एक्सकेवेटर',
    },
    use: {
      ml: 'ആഴമുള്ള കുളങ്ങൾ, തോട്, കനാൽ വൃത്തിയാക്കൽ',
      en: 'Deep pond desilting, canal & riverbank work',
      hi: 'गहरे तालाब, नहर और नदी किनारे की खुदाई',
    },
    keywords: 'long reach boom excavator pond canal ലോംഗ് റീച്ച് എക്സ്കവേറ്റർ लॉन्ग रीच एक्सकेवेटर',
  },
  {
    slug: 'amphibious-excavator',
    category: 'earthmoving',
    name: {
      ml: 'ആംഫിബിയസ് എക്സ്കവേറ്റർ (കായൽ / പാടം)',
      en: 'Amphibious Excavator (Backwaters / Paddy)',
      hi: 'एम्फीबियस एक्सकेवेटर (दलदल / बैकवॉटर)',
    },
    use: {
      ml: 'കുട്ടനാട്, കായൽ, ചതുപ്പ്, നെൽപ്പാടം എന്നിവയിലെ പണികൾ',
      en: 'Kuttanad wetlands, backwaters, marsh & paddy fields',
      hi: 'दलदली जमीन, बैकवॉटर और धान के खेतों में खुदाई',
    },
    keywords: 'amphibious pontoon excavator backwaters paddy kuttanad ആംഫിബിയസ് എക്സ്കവേറ്റർ കായൽ പാടം एम्फीबियस पोकलेन',
  },
  {
    slug: 'wheel-loader',
    category: 'earthmoving',
    name: {
      ml: 'വീൽ ലോഡർ',
      en: 'Wheel Loader',
      hi: 'व्हील लोडर',
    },
    use: {
      ml: 'മെറ്റൽ, മണൽ, മണ്ണ് വലിയ ലോറികളിൽ വേഗത്തിൽ കയറ്റാൻ',
      en: 'High-volume aggregate, sand & soil loading',
      hi: 'गिट्टी, रेत और मिट्टी की तेज लोडिंग',
    },
    keywords: 'wheel loader front end shovel വീൽ ലോഡർ व्हील लोडर लोडर',
  },
  {
    slug: 'skid-steer-loader',
    category: 'earthmoving',
    name: {
      ml: 'സ്കിഡ് സ്റ്റിയർ ലോഡർ (ബോബ്‌ക്യാറ്റ്)',
      en: 'Skid Steer Loader (Bobcat)',
      hi: 'स्किड स्टीयर लोडर (बॉबकैट)',
    },
    use: {
      ml: 'ചെറിയ സൈറ്റുകളിലും ബേസ്മെന്റുകളിലും മാലിന്യവും മണ്ണും നീക്കാൻ',
      en: 'Compact site clearing, basement & narrow yard loading',
      hi: 'छोटे साइट और बेसमेंट की सफाई व लोडिंग',
    },
    keywords: 'skid steer bobcat compact loader ബോബ്‌ക്യാറ്റ് സ്കിഡ് സ്റ്റിയർ बॉबकैट स्किड स्टीयर',
  },
  {
    slug: 'compact-track-loader',
    category: 'earthmoving',
    name: {
      ml: 'കോംപാക്റ്റ് ട്രാക്ക് ലോഡർ',
      en: 'Compact Track Loader',
      hi: 'कॉम्पैक्ट ट्रैक लोडर',
    },
    use: {
      ml: 'ചളി നിറഞ്ഞതും മൃദുവായതുമായ നിലത്ത് മണ്ണ് നീക്കൽ',
      en: 'Muddy monsoon terrain & soft-soil grading',
      hi: 'कीचड़ और नरम मिट्टी पर आसान लोडिंग',
    },
    keywords: 'compact track loader rubber track കോംപാക്റ്റ് ട്രാക്ക് ലോഡർ ट्रैक लोडर',
  },
  {
    slug: 'bulldozer',
    category: 'earthmoving',
    name: {
      ml: 'ബുൾഡോസർ',
      en: 'Bulldozer',
      hi: 'बुलडोजर',
    },
    use: {
      ml: 'വലിയ പ്ലോട്ടുകളും റോഡ് അലൈൻമെന്റും നിരപ്പാക്കൽ',
      en: 'Heavy bulk earth pushing & large site levelling',
      hi: 'बड़ी जमीन समतल करने और मिट्टी धकेलने के लिए',
    },
    keywords: 'bulldozer dozer earth pusher ബുൾഡോസർ ഡോസർ बुलडोजर डोजर',
  },
  {
    slug: 'motor-grader',
    category: 'earthmoving',
    name: {
      ml: 'മോട്ടോർ ഗ്രേഡർ',
      en: 'Motor Grader',
      hi: 'मोटर ग्रेडर',
    },
    use: {
      ml: 'ഹൈവേ, വലിയ റോഡുകളുടെ ഉപരിതലം കൃത്യമായി ലെവൽ ചെയ്യാൻ',
      en: 'Precision road sub-base grading & highway levelling',
      hi: 'रोड और हाईवे की सटीक लेवलिंग',
    },
    keywords: 'motor grader road grader levelling മോട്ടോർ ഗ്രേഡർ मोटर ग्रेडर',
  },
  {
    slug: 'scraper',
    category: 'earthmoving',
    name: {
      ml: 'സ്ക്രേപ്പർ',
      en: 'Scraper',
      hi: 'स्क्रैपर',
    },
    use: {
      ml: 'വലിയ വിസ്തൃതിയിൽ മേൽമണ്ണ് ചെത്തി മാറ്റാൻ',
      en: 'Large-area topsoil stripping & bulk earth haul',
      hi: 'बड़े क्षेत्र से ऊपरी मिट्टी हटाना',
    },
    keywords: 'scraper earthmoving land strip സ്ക്രേപ്പർ स्क्रैपर',
  },
  {
    slug: 'trencher',
    category: 'earthmoving',
    name: {
      ml: 'ട്രെഞ്ചർ',
      en: 'Trencher',
      hi: 'ट्रेंचर',
    },
    use: {
      ml: 'കേബിൾ, പൈപ്പ് ലൈൻ ഇടാനുള്ള നീളൻ ചാലുകൾ കുഴിക്കാൻ',
      en: 'Clean narrow trenches for cables & water pipelines',
      hi: 'केबल और पाइपलाइन के लिए सीधी नाली खुदाई',
    },
    keywords: 'trencher cable pipe line digging ട്രെഞ്ചർ ചാല് കുഴിക്കൽ ट्रेंचर',
  },
  {
    slug: 'excavator-rock-breaker',
    category: 'earthmoving',
    name: {
      ml: 'എക്സ്കവേറ്റർ റോക്ക് ബ്രേക്കർ',
      en: 'Excavator Rock Breaker',
      hi: 'एक्सकेवेटर रॉक ब्रेकर',
    },
    use: {
      ml: 'പാറയും കട്ടിയുള്ള വെട്ടുകല്ലും പൊട്ടിച്ചു മാറ്റാൻ',
      en: 'Breaking hard granite rock & laterite boulders',
      hi: 'कठोर चट्टान और बड़े पत्थर तोड़ने के लिए',
    },
    keywords: 'excavator rock breaker hydraulic hammer പാറ പൊട്ടിക്കൽ ബ്രേക്കർ रॉक ब्रेकर हथौड़ा',
  },
  {
    slug: 'excavator-attachments',
    category: 'earthmoving',
    name: {
      ml: 'എക്സ്കവേറ്റർ അറ്റാച്ച്മെന്റുകൾ (റിപ്പർ, ഓഗർ, ഗ്രാപ്പിൾ, ക്ലാംഷെൽ)',
      en: 'Excavator Attachments (Ripper, Auger, Grapple, Clamshell, Tilt Bucket)',
      hi: 'एक्सकेवेटर अटैचमेंट (रिपर, ऑगर, ग्रैपल, क्लैमशेल)',
    },
    use: {
      ml: 'പ്രത്യേക പണികൾക്കുള്ള റിപ്പർ, ഓഗർ, ഗ്രാപ്പിൾ, ക്ലാംഷെൽ, ടിൽറ്റ് ബക്കറ്റ്',
      en: 'Ripper, auger, grapple, clamshell & tilt bucket jobs',
      hi: 'विशेष कामों के लिए रिपर, ऑगर, ग्रैपल और क्लैमशेल',
    },
    keywords: 'excavator attachments ripper auger grapple clamshell tilt bucket റിപ്പർ ഓഗർ ഗ്രാപ്പിൾ ക്ലാംഷെൽ अटैचमेंट',
  },

  // =========================================================================
  // 2. TRANSPORT & HAULING
  // =========================================================================
  {
    slug: 'tipper-taurus',
    category: 'transport',
    featured: true,
    featuredOrder: 4,
    name: {
      ml: 'ടിപ്പർ / ടോറസ് (6 / 10 / 12 വീൽ)',
      en: 'Tipper / Taurus (6 / 10 / 12 wheel)',
      hi: 'टिपर / टॉरस (6 / 10 / 12 चक्का)',
    },
    use: {
      ml: 'മണ്ണ്, മെറ്റൽ, എം-സാൻഡ് സൈറ്റിൽ എത്തിക്കാനും മാറ്റാനും',
      en: 'Hauling red soil, aggregates, M-sand & site debris',
      hi: 'मिट्टी, गिट्टी और रेत की भारी ढुलाई',
    },
    keywords: 'tipper taurus heavy tipper 6 10 12 wheel truck lorry ടിപ്പർ ടോറസ് ലോറി टिपर टॉरस डंपर',
  },
  {
    slug: 'taurus-heavy-tipper',
    category: 'transport',
    name: {
      ml: 'ടോറസ് / ഹെവി ടിപ്പർ',
      en: 'Taurus / Heavy Tipper',
      hi: 'टॉरस / हैवी टिपर',
    },
    use: {
      ml: 'ക്വാറിയിൽ നിന്നും വലിയ ലോഡ് മെറ്റലും മണ്ണും എത്തിക്കാൻ',
      en: 'Bulk quarry aggregate & long-distance soil hauling',
      hi: 'खदान से बड़ी मात्रा में गिट्टी व मिट्टी परिवहन',
    },
    keywords: 'taurus heavy tipper 10 12 wheeler hyva ടോറസ് ഹെവി ടിപ്പർ टॉरस हाईवा',
  },
  {
    slug: 'dumper',
    category: 'transport',
    name: {
      ml: 'ഡമ്പർ',
      en: 'Dumper',
      hi: 'डंपर',
    },
    use: {
      ml: 'സൈറ്റിനുള്ളിൽ മണ്ണും നിർമ്മാണ സാമഗ്രികളും നീക്കാൻ',
      en: 'Heavy-duty on-site earth & rock dumping',
      hi: 'साइट के अंदर मिट्टी और पत्थर की ढुलाई',
    },
    keywords: 'dumper site dump truck ഡമ്പർ डंपर',
  },
  {
    slug: 'mini-dumper',
    category: 'transport',
    name: {
      ml: 'മിനി ഡമ്പർ',
      en: 'Mini Dumper',
      hi: 'मिनी डंपर',
    },
    use: {
      ml: 'വീതി കുറഞ്ഞ വഴികളിൽ മെറ്റലും മണലും കൊണ്ടുപോകാൻ',
      en: 'Compact hauling through narrow Kerala lanes',
      hi: 'संकरी गलियों में सामग्री पहुंचाने के लिए',
    },
    keywords: 'mini dumper compact tipper മിനി ഡമ്പർ मिनी डंपर',
  },
  {
    slug: 'articulated-dump-truck',
    category: 'transport',
    name: {
      ml: 'ആർട്ടിക്കുലേറ്റഡ് ഡമ്പ് ട്രക്ക് (ADT)',
      en: 'Articulated Dump Truck',
      hi: 'आर्टिकुलेटेड डंप ट्रक',
    },
    use: {
      ml: 'ചെളിയിലും മലയോര പ്രദേശങ്ങളിലും ഓഫ്-റോഡ് ഹോളിംഗ്',
      en: 'Off-road heavy earth haul in hills & quarry sites',
      hi: 'पहाड़ी और कच्चे रास्तों पर भारी मिट्टी ढुलाई',
    },
    keywords: 'articulated dump truck adt offroad ഡമ്പ് ട്രക്ക് आर्टिकुलेटेड डंप ट्रक',
  },
  {
    slug: 'lorry',
    category: 'transport',
    name: {
      ml: 'ലോറി',
      en: 'Lorry',
      hi: 'लॉरी / ट्रक',
    },
    use: {
      ml: 'കമ്പി, സിമന്റ്, കട്ട, തടി എന്നിവ എത്തിക്കാൻ',
      en: 'Transporting steel bars, cement, bricks & timber',
      hi: 'सरिया, सीमेंट, ईंट और लकड़ी की ढुलाई',
    },
    keywords: 'lorry truck goods carrier ലോറി ട്രക്ക് लॉरी ट्रक',
  },
  {
    slug: 'mini-lorry-pickup',
    category: 'transport',
    name: {
      ml: 'മിനി ലോറി / പിക്കപ്പ്',
      en: 'Mini Lorry / Pickup',
      hi: 'मिनी लॉरी / पिकअप',
    },
    use: {
      ml: 'ചെറിയ സൈറ്റുകളിലേക്ക് സാമഗ്രികൾ വേഗത്തിൽ എത്തിക്കാൻ',
      en: 'Quick delivery of site materials & small tools',
      hi: 'छोटे साइटों पर तुरंत सामान पहुंचाना',
    },
    keywords: 'mini lorry pickup dost bolero ace മിനി ലോറി പിക്കപ്പ് पिकअप मिनी ट्रक',
  },
  {
    slug: 'tractor-trolley',
    category: 'transport',
    featured: true,
    featuredOrder: 10,
    name: {
      ml: 'ട്രാക്ടർ & ട്രോളി',
      en: 'Tractor with Trolley',
      hi: 'ट्रैक्टर और ट्रॉली',
    },
    use: {
      ml: 'മണൽ, ചെങ്കല്ല്, മണ്ണ് എന്നിവ ഗ്രാമീണ വഴികളിൽ എത്തിക്കാൻ',
      en: 'Hauling sand, laterite stones & soil on rural roads',
      hi: 'गांव की सड़कों पर रेत, पत्थर और मिट्टी ढुलाई',
    },
    keywords: 'tractor trolley trailer sand soil ട്രാക്ടർ ട്രോളി ट्रैक्टर ट्रॉली',
  },
  {
    slug: 'low-bed-trailer',
    category: 'transport',
    name: {
      ml: 'ലോ-ബെഡ് ട്രെയിലർ (മെഷീൻ ഷിഫ്റ്റിംഗ്)',
      en: 'Low-Bed Trailer (Machine Shifting)',
      hi: 'लो-बेड ट्रेलर (मशीन शिफ्टिंग)',
    },
    use: {
      ml: 'ഹിറ്റാച്ചി, റോളർ, ക്രെയിൻ എന്നിവ സൈറ്റിലേക്ക് എത്തിക്കാൻ',
      en: 'Shifting excavators, rollers & heavy machinery',
      hi: 'पोकलेन, रोलर और भारी मशीनों की शिफ्टिंग',
    },
    keywords: 'low bed trailer machine shifting transport ലോ-ബെഡ് ട്രെയിലർ മെഷീൻ ഷിഫ്റ്റിംഗ് लो बेड ट्रेलर',
  },
  {
    slug: 'flatbed-trailer',
    category: 'transport',
    name: {
      ml: 'ഫ്ലാറ്റ്ബെഡ് ട്രെയിലർ',
      en: 'Flatbed Trailer',
      hi: 'फ्लैटबेड ट्रेलर',
    },
    use: {
      ml: 'നീളമുള്ള സ്റ്റീൽ ബീമുകൾ, പ്രീകാസ്റ്റ് സ്ലാബുകൾ നീക്കാൻ',
      en: 'Long steel beams, trusses & precast concrete slabs',
      hi: 'लंबे स्टील बीम और प्रीकास्ट स्लैब परिवहन',
    },
    keywords: 'flatbed trailer long beam precast ഫ്ലാറ്റ്ബെഡ് ട്രെയിലർ फ्लैटबेड ट्रेलर',
  },
  {
    slug: 'water-tanker',
    category: 'transport',
    name: {
      ml: 'വാട്ടർ ടാങ്കർ',
      en: 'Water Tanker',
      hi: 'पानी का टैंकर',
    },
    use: {
      ml: 'കോൺക്രീറ്റ് ക്യൂറിംഗ്, റോഡ് പണി, സൈറ്റ് ആവശ്യങ്ങൾക്ക് വെള്ളം',
      en: 'Site water supply for curing, road work & dust control',
      hi: 'क्योरिंग और साइट के लिए पानी की सप्लाई',
    },
    keywords: 'water tanker lorry curing site water വാട്ടർ ടാങ്കർ വെള്ളം ടാങ്കർ पानी टैंकर',
  },
  {
    slug: 'diesel-bowser',
    category: 'transport',
    name: {
      ml: 'ഡീസൽ ബൗസർ',
      en: 'Diesel Bowser',
      hi: 'डीजल बाउज़र',
    },
    use: {
      ml: 'വലിയ പ്രോജക്ട് സൈറ്റുകളിൽ മെഷീനുകൾക്ക് ഡീസൽ എത്തിക്കാൻ',
      en: 'Mobile diesel refuelling for on-site heavy fleet',
      hi: 'साइट पर मशीनों के लिए मोबाइल डीजल सप्लाई',
    },
    keywords: 'diesel bowser fuel tanker ഡീസൽ ബൗസർ डीजल टैंकर',
  },
  {
    slug: 'mini-tipper',
    category: 'transport',
    name: {
      ml: 'മിനി ടിപ്പർ',
      en: 'Mini Tipper',
      hi: 'मिनी टिपर',
    },
    use: {
      ml: 'ഇടവഴികളിലെ വീടുപണികൾക്ക് മണ്ണും മെറ്റലും ഇറക്കാൻ',
      en: 'Tipping sand & metal inside compact residential plots',
      hi: 'छोटे प्लॉट और गलियों में माल उतारने के लिए',
    },
    keywords: 'mini tipper small tipper 407 മിനി ടിപ്പർ मिनी टिपर',
  },

  // =========================================================================
  // 3. LIFTING & CRANES
  // =========================================================================
  {
    slug: 'hydra-crane',
    category: 'lifting',
    featured: true,
    featuredOrder: 6,
    name: {
      ml: 'ഹൈഡ്ര ക്രെയിൻ',
      en: 'Hydra Crane',
      hi: 'हाइड्रा क्रेन',
    },
    use: {
      ml: 'സ്റ്റീൽ ട്രസ്സ്, ഭാരമുള്ള ബീമുകൾ, പൈപ്പുകൾ ഉയർത്താൻ',
      en: 'Lifting steel beams, roof trusses & heavy loads',
      hi: 'स्टील बीम, ट्रस और भारी सामान उठाने के लिए',
    },
    keywords: 'hydra crane farana pick and carry ഹൈഡ്ര ക്രെയിൻ ഫറാന हाइड्रा क्रेन फराना',
  },
  {
    slug: 'truck-mounted-crane',
    category: 'lifting',
    name: {
      ml: 'ട്രക്ക്-മൗണ്ടഡ് ക്രെയിൻ',
      en: 'Truck-Mounted Crane',
      hi: 'ट्रक-माउंटेड क्रेन',
    },
    use: {
      ml: 'വേഗത്തിൽ സൈറ്റിലെത്തി ഭാരം കയറ്റിയിറക്കാൻ',
      en: 'Fast highway-ready lifting & loading across sites',
      hi: 'तेज पहुंच के साथ भारी सामान लोड-अनलोड करना',
    },
    keywords: 'truck mounted crane lorry crane ട്രക്ക് ക്രെയിൻ ट्रक क्रेन',
  },
  {
    slug: 'mobile-crane',
    category: 'lifting',
    name: {
      ml: 'മൊബൈൽ ക്രെയിൻ',
      en: 'Mobile Crane',
      hi: 'मोबाइल क्रेन',
    },
    use: {
      ml: 'ബഹുനില കെട്ടിടങ്ങളിലും പാലങ്ങളിലും വലിയ ഭാരം ഉയർത്താൻ',
      en: 'Heavy high-reach lifting for bridges & commercial builds',
      hi: 'बहुमंजिला इमारतों और पुलों के भारी लिफ्टिंग काम',
    },
    keywords: 'mobile crane telescopic crane 20 50 100 ton മൊബൈൽ ക്രെയിൻ मोबाइल क्रेन',
  },
  {
    slug: 'crawler-crane',
    category: 'lifting',
    name: {
      ml: 'ക്രൗളർ ക്രെയിൻ',
      en: 'Crawler Crane',
      hi: 'क्रॉलर क्रेन',
    },
    use: {
      ml: 'വലിയ ഇൻഫ്രാസ്ട്രക്ചർ പ്രോജക്ടുകളിലും പാലം പണിയിലും',
      en: 'Heavy infrastructure, viaducts & soft-ground lifting',
      hi: 'बड़े प्रोजेक्ट और ब्रिज निर्माण में हैवी लिफ्टिंग',
    },
    keywords: 'crawler crane heavy lattice boom ക്രൗളർ ക്രെയിൻ क्रॉलर क्रेन',
  },
  {
    slug: 'tower-crane',
    category: 'lifting',
    name: {
      ml: 'ടവർ ക്രെയിൻ',
      en: 'Tower Crane',
      hi: 'टावर क्रेन',
    },
    use: {
      ml: 'ഫ്ലാറ്റുകൾക്കും ഹൈ-റൈസ് കെട്ടിടങ്ങൾക്കും',
      en: 'High-rise apartments & commercial tower construction',
      hi: 'ऊंची इमारतों और अपार्टमेंट निर्माण के लिए',
    },
    keywords: 'tower crane high rise building ടവർ ക്രെയിൻ टावर क्रेन',
  },
  {
    slug: 'self-erecting-tower-crane',
    category: 'lifting',
    name: {
      ml: 'സെൽഫ്-ഇറക്റ്റിംഗ് ടവർ ക്രെയിൻ',
      en: 'Self-Erecting Tower Crane',
      hi: 'सेल्फ-इरेक्टिंग टावर क्रेन',
    },
    use: {
      ml: 'ഇടത്തരം കെട്ടിടങ്ങളിൽ വേഗത്തിൽ സ്ഥാപിക്കാൻ കഴിയുന്ന ടവർ ക്രെയിൻ',
      en: 'Quick-setup crane for mid-rise urban building sites',
      hi: 'मध्यम इमारतों के लिए जल्दी लगने वाली टावर क्रेन',
    },
    keywords: 'self erecting tower crane സെൽഫ് ഇറക്റ്റിംഗ് ടവർ ക്രെയിൻ सेल्फ इरेक्टिंग टावर क्रेन',
  },
  {
    slug: 'rough-terrain-crane',
    category: 'lifting',
    name: {
      ml: 'റഫ്-ടെറൈൻ ക്രെയിൻ',
      en: 'Rough-Terrain Crane',
      hi: 'रफ-टेरेन क्रेन',
    },
    use: {
      ml: 'നിരപ്പില്ലാത്തതും മലയോരവുമായ സൈറ്റുകളിൽ ഭാരം ഉയർത്താൻ',
      en: 'Off-road heavy lifting on uneven & hilly plots',
      hi: 'ऊबड़-खाबड़ और पहाड़ी साइट पर लिफ्टिंग',
    },
    keywords: 'rough terrain crane rt crane റഫ് ടെറൈൻ ക്രെയിൻ रफ टेरेन क्रेन',
  },
  {
    slug: 'telehandler',
    category: 'lifting',
    name: {
      ml: 'ടെലിഹാൻഡ്‌ലർ',
      en: 'Telehandler',
      hi: 'टेलीहैंडलर',
    },
    use: {
      ml: 'മുകളിലെ നിലകളിലേക്ക് പാലറ്റുകളും സാധനങ്ങളും ഉയർത്താൻ',
      en: 'Telescopic boom forklift for multi-floor material reach',
      hi: 'ऊपरी मंजिल तक माल पहुंचाने के लिए टेलीहैंडलर',
    },
    keywords: 'telehandler telescopic handler boom forklift ടെലിഹാൻഡ്‌ലർ टेलीहैंडलर',
  },
  {
    slug: 'boom-lift',
    category: 'lifting',
    name: {
      ml: 'ബൂം ലിഫ്റ്റ് / മാൻ ലിഫ്റ്റ്',
      en: 'Boom Lift / Man Lift',
      hi: 'बूम लिफ्ट / मैन लिफ्ट',
    },
    use: {
      ml: 'ഉയരത്തിലുള്ള പെയിന്റിംഗ്, ഇലക്ട്രിക്കൽ, ഗ്ലാസ് പണികൾക്ക്',
      en: 'Safe high-altitude facade, electrical & signage work',
      hi: 'ऊंचाई पर पेंटिंग, बिजली और ग्लास के काम के लिए',
    },
    keywords: 'boom lift man lift cherry picker aerial ബൂം ലിഫ്റ്റ് മാൻ ലിഫ്റ്റ് बूम लिफ्ट मैन लिफ्ट',
  },
  {
    slug: 'scissor-lift',
    category: 'lifting',
    name: {
      ml: 'സിസർ ലിഫ്റ്റ്',
      en: 'Scissor Lift',
      hi: 'सिजर लिफ्ट',
    },
    use: {
      ml: 'വെയർഹൗസിലും മാളുകളിലും സീലിംഗ് പണികൾക്ക്',
      en: 'Vertical elevated work platform for indoor ceilings',
      hi: 'गोदाम और हॉल में सीलिंग व मेंटेनेंस काम',
    },
    keywords: 'scissor lift platform indoor lift സിസർ ലിഫ്റ്റ് सिजर लिफ्ट',
  },
  {
    slug: 'aerial-work-platform',
    category: 'lifting',
    name: {
      ml: 'ഏരിയൽ വർക്ക് പ്ലാറ്റ്‌ഫോം',
      en: 'Aerial Work Platform',
      hi: 'एरियल वर्क प्लेटफॉर्म',
    },
    use: {
      ml: 'സുരക്ഷിതമായി ഉയരത്തിൽ ജോലി ചെയ്യാനുള്ള പ്ലാറ്റ്‌ഫോം',
      en: 'Compact elevated access platform for maintenance',
      hi: 'ऊंचाई पर सुरक्षित काम करने का प्लेटफॉर्म',
    },
    keywords: 'aerial work platform awp lift ഏരിയൽ വർക്ക് പ്ലാറ്റ്‌ഫോം एरियल वर्क प्लेटफॉर्म',
  },
  {
    slug: 'forklift',
    category: 'lifting',
    name: {
      ml: 'ഫോർക്ക്‌ലിഫ്റ്റ്',
      en: 'Forklift',
      hi: 'फोर्कलिफ्ट',
    },
    use: {
      ml: 'യാർഡിലും ഫാക്ടറിയിലും ലോഡ് കയറ്റാനും ഇറക്കാനും',
      en: 'Pallet handling, warehouse & factory yard loading',
      hi: 'गोदाम और फैक्ट्री में पैलेट व माल लोडिंग',
    },
    keywords: 'forklift pallet lifter 3 5 10 ton ഫോർക്ക്‌ലിഫ്റ്റ് फोर्कलिफ्ट',
  },
  {
    slug: 'chain-pulley-block',
    category: 'lifting',
    name: {
      ml: 'ചെയിൻ പുള്ളി ബ്ലോക്ക്',
      en: 'Chain Pulley Block',
      hi: 'चेन पुली ब्लॉक',
    },
    use: {
      ml: 'ചെറിയ ഇടങ്ങളിൽ ഭാരമുള്ള മോട്ടോറും മെഷീനും ഉയർത്താൻ',
      en: 'Manual heavy lifting in confined spaces & shafts',
      hi: 'सीमित जगह में भारी मशीन या मोटर उठाने के लिए',
    },
    keywords: 'chain pulley block hoist manual lift ചെയിൻ പുള്ളി ബ്ലോക്ക് चेन पुली ब्लॉक',
  },
  {
    slug: 'winch-material-hoist',
    category: 'lifting',
    name: {
      ml: 'വിഞ്ച് / മെറ്റീരിയൽ ഹോയിസ്റ്റ്',
      en: 'Winch / Material Hoist',
      hi: 'विंच / मटेरियल होइस्ट',
    },
    use: {
      ml: 'കോൺക്രീറ്റും കട്ടയും മുകളിലെ നിലകളിലേക്ക് കയറ്റാൻ',
      en: 'Lifting concrete buckets, bricks & mortar to upper floors',
      hi: 'ऊपरी मंजिल पर कंक्रीट, ईंट और मसाला चढ़ाना',
    },
    keywords: 'winch material hoist monkey hoist വിഞ്ച് ഹോയിസ്റ്റ് विंच होइस्ट',
  },
  {
    slug: 'builders-goods-lift',
    category: 'lifting',
    name: {
      ml: 'ബിൽഡേഴ്സ് ഗുഡ്‌സ് ലിഫ്റ്റ്',
      en: "Builder's Goods Lift",
      hi: 'बिल्डर्स गुड्स लिफ्ट',
    },
    use: {
      ml: 'ബഹുനില കെട്ടിടങ്ങളിലേക്ക് സാമഗ്രികൾ എത്തിക്കാൻ',
      en: 'Rack-and-pinion construction goods hoist for towers',
      hi: 'बहुमंजिला साइट पर निर्माण सामग्री लिफ्ट',
    },
    keywords: 'builders goods lift construction elevator ഗുഡ്‌സ് ലിഫ്റ്റ് गुड्स लिफ्ट',
  },
  {
    slug: 'gantry-crane',
    category: 'lifting',
    name: {
      ml: 'ഗാൻട്രി ക്രെയിൻ',
      en: 'Gantry Crane',
      hi: 'गैंट्री क्रेन',
    },
    use: {
      ml: 'പ്രീകാസ്റ്റ് യാർഡിലും വലിയ പൈപ്പ് ലൈൻ പണികളിലും',
      en: 'Precast yard & heavy workshop overhead lifting',
      hi: 'प्रीकास्ट यार्ड और वर्कशॉप में भारी लिफ्टिंग',
    },
    keywords: 'gantry crane overhead crane ഗാൻട്രി ക്രെയിൻ गैंट्री क्रेन',
  },
  {
    slug: 'glass-vacuum-lifter',
    category: 'lifting',
    name: {
      ml: 'ഗ്ലാസ് / വാക്വം ലിഫ്റ്റർ',
      en: 'Glass / Vacuum Lifter',
      hi: 'ग्लास / वैक्यूम लिफ्टर',
    },
    use: {
      ml: 'വലിയ ടഫൻഡ് ഗ്ലാസുകളും ഫസാഡ് പാനലുകളും സ്ഥാപിക്കാൻ',
      en: 'Safe suction lifting for large facade glass panels',
      hi: 'बड़े ग्लास और फसाड पैनल सुरक्षित लगाने के लिए',
    },
    keywords: 'glass vacuum lifter suction facade ഗ്ലാസ് ലിഫ്റ്റർ വാക്വം ലിഫ്റ്റർ ग्लास लिफ्टर',
  },

  // =========================================================================
  // 4. CONCRETE
  // =========================================================================
  {
    slug: 'self-loading-concrete-mixer',
    category: 'concrete',
    featured: true,
    featuredOrder: 7,
    name: {
      ml: 'സെൽഫ്-ലോഡിംഗ് കോൺക്രീറ്റ് മിക്സർ (അജാക്സ്)',
      en: 'Self-Loading Concrete Mixer (Ajax type)',
      hi: 'सेल्फ-लोडिंग कंक्रीट मिक्सर (अजैक्स)',
    },
    use: {
      ml: 'സൈറ്റിൽ തന്നെ കോൺക്രീറ്റ് മിക്സ് ചെയ്ത് ഒഴിക്കാൻ',
      en: 'On-site concrete batching & pouring for houses & roads',
      hi: 'साइट पर ही कंक्रीट बनाकर तुरंत ढलाई करना',
    },
    keywords: 'self loading concrete mixer ajax fiori argo അജാക്സ് കോൺക്രീറ്റ് മിക്സർ अजैक्स कंक्रीट मिक्सर',
  },
  {
    slug: 'transit-mixer',
    category: 'concrete',
    featured: true,
    featuredOrder: 8,
    name: {
      ml: 'ട്രാൻസിറ്റ് മിക്സർ (RMC മില്ലർ)',
      en: 'Transit Mixer',
      hi: 'ट्रांजिट मिक्सर (RMC)',
    },
    use: {
      ml: 'ബാച്ചിംഗ് പ്ലാന്റിൽ നിന്നും റെഡി-മിക്സ് കോൺക്രീറ്റ് എത്തിക്കാൻ',
      en: 'Delivering ready-mix concrete directly to site',
      hi: 'रेडी-मिक्स कंक्रीट सीधे साइट तक पहुंचाना',
    },
    keywords: 'transit mixer rmc concrete truck miller ട്രാൻസിറ്റ് മിക്സർ മില്ലർ ट्रांजिट मिक्सर मिलर',
  },
  {
    slug: 'concrete-mixer-machine',
    category: 'concrete',
    name: {
      ml: 'കോൺക്രീറ്റ് മിക്സർ മെഷീൻ (അര / ഒരു ബാഗ്)',
      en: 'Concrete Mixer Machine (Half Bag / One Bag)',
      hi: 'कंक्रीट मिक्सर मशीन (आधा / एक बैग)',
    },
    use: {
      ml: 'വീടുപണി, പില്ലർ, ലിന്റൽ കോൺക്രീറ്റ് മിക്സിംഗ്',
      en: 'Standard half-bag & one-bag drum mixer for house builds',
      hi: 'घर की ढलाई, पिलर और लिंटल के लिए मिक्सर',
    },
    keywords: 'concrete mixer half bag one bag hopper drum കോൺക്രീറ്റ് മിക്സർ മെഷീൻ कंक्रीट मिक्सर मशीन',
  },
  {
    slug: 'boom-concrete-pump',
    category: 'concrete',
    featured: true,
    featuredOrder: 9,
    name: {
      ml: 'ബൂം പ്ലേസർ / കോൺക്രീറ്റ് പമ്പ്',
      en: 'Boom Placer / Concrete Pump',
      hi: 'बूम प्लेसर / कंक्रीट पंप',
    },
    use: {
      ml: 'മുകളിലെ സ്ലാബുകളിലേക്ക് വേഗത്തിൽ കോൺക്രീറ്റ് പമ്പ് ചെയ്യാൻ',
      en: 'High-speed overhead concrete pumping to roof slabs',
      hi: 'ऊपरी छत और स्लैब पर तेजी से कंक्रीट पंपिंग',
    },
    keywords: 'boom placer concrete pump slab pouring ബൂം പ്ലേസർ കോൺക്രീറ്റ് പമ്പ് बूम पंप कंक्रीट पंप',
  },
  {
    slug: 'line-stationary-pump',
    category: 'concrete',
    name: {
      ml: 'ലൈൻ / സ്റ്റേഷണറി കോൺക്രീറ്റ് പമ്പ്',
      en: 'Line / Stationary Concrete Pump',
      hi: 'लाइन / स्टेशनरी कंक्रीट पंप',
    },
    use: {
      ml: 'പൈപ്പ് വഴി ദൂരെയുള്ള സ്ലാബുകളിലേക്കും ഫൗണ്ടേഷനിലേക്കും പമ്പ് ചെയ്യാൻ',
      en: 'Pipeline concrete pumping into narrow or distant plots',
      hi: 'पाइपलाइन द्वारा दूर या संकरे प्लॉट में कंक्रीट पंपिंग',
    },
    keywords: 'line pump stationary concrete pump pipeline ലൈൻ പമ്പ് കോൺക്രീറ്റ് പമ്പ് लाइन पंप',
  },
  {
    slug: 'boom-placer',
    category: 'concrete',
    name: {
      ml: 'ബൂം പ്ലേസർ (ഹൈ-റൈസ്)',
      en: 'Boom Placer (High-Rise)',
      hi: 'बूम प्लेसर (हाई-राइज)',
    },
    use: {
      ml: 'ഉയരമുള്ള കെട്ടിടങ്ങളിലെ വലിയ സ്ലാബ് കോൺക്രീറ്റിംഗ്',
      en: 'Dedicated spider/tower boom placing for multi-storey slabs',
      hi: 'ऊंची इमारतों के बड़े स्लैब की ढलाई',
    },
    keywords: 'boom placer spider boom high rise ബൂം പ്ലേസർ बूम प्लेसर',
  },
  {
    slug: 'mini-batching-plant',
    category: 'concrete',
    name: {
      ml: 'മിനി ബാച്ചിംഗ് പ്ലാന്റ്',
      en: 'Mini Batching Plant',
      hi: 'मिनी बैचिंग प्लांट',
    },
    use: {
      ml: 'ഇടത്തരം പ്രോജക്ടുകളിൽ കൃത്യമായ അളവിൽ കോൺക്രീറ്റ് നിർമ്മാണം',
      en: 'Compact on-site concrete batching for medium projects',
      hi: 'मध्यम प्रोजेक्ट के लिए साइट पर कंक्रीट बैचिंग',
    },
    keywords: 'mini batching plant concrete rmc മിനി ബാച്ചിംഗ് പ്ലാന്റ് मिनी बैचिंग प्लांट',
  },
  {
    slug: 'batching-plant',
    category: 'concrete',
    name: {
      ml: 'ബാച്ചിംഗ് പ്ലാന്റ്',
      en: 'Batching Plant',
      hi: 'बैचिंग प्लांट',
    },
    use: {
      ml: 'വലിയ റോഡ്, പാലം, ടവർ പ്രോജക്ടുകൾക്കുള്ള RMC പ്ലാന്റ്',
      en: 'High-output commercial concrete batching plant',
      hi: 'बड़े प्रोजेक्ट और हाईवे के लिए बैचिंग प्लांट',
    },
    keywords: 'batching plant rmc concrete plant ബാച്ചിംഗ് പ്ലാന്റ് बैचिंग प्लांट',
  },
  {
    slug: 'needle-vibrator',
    category: 'concrete',
    name: {
      ml: 'നീഡിൽ വൈബ്രേറ്റർ',
      en: 'Needle Vibrator',
      hi: 'नीडल वाइब्रेटर',
    },
    use: {
      ml: 'പില്ലറുകളിലും ബീമുകളിലും എയർ ബബിൾ ഒഴിവാക്കി കോൺക്രീറ്റ് ഉറപ്പിക്കാൻ',
      en: 'Compacting poured concrete in columns, beams & slabs',
      hi: 'कॉलम, बीम और छत में कंक्रीट की सही भराई',
    },
    keywords: 'needle vibrator concrete poker vibrator നീഡിൽ വൈബ്രേറ്റർ വൈബ്രേറ്റർ नीडल वाइब्रेटर',
  },
  {
    slug: 'screed-vibrator',
    category: 'concrete',
    name: {
      ml: 'സ്ക്രീഡ് വൈബ്രേറ്റർ',
      en: 'Screed Vibrator',
      hi: 'स्क्रीड वाइब्रेटर',
    },
    use: {
      ml: 'കോൺക്രീറ്റ് റോഡും ഫ്ലോറും നിരപ്പാക്കി ഉറപ്പിക്കാൻ',
      en: 'Levelling & consolidating wide concrete floors & roads',
      hi: 'कंक्रीट रोड और बड़े फर्श की समतल फिनिशिंग',
    },
    keywords: 'screed vibrator truss screed concrete floor സ്ക്രീഡ് വൈബ്രേറ്റർ स्क्रीड वाइब्रेटर',
  },
  {
    slug: 'power-trowel',
    category: 'concrete',
    name: {
      ml: 'പവർ ട്രോവൽ (ഹെലികോപ്റ്റർ മെഷീൻ)',
      en: 'Power Trowel',
      hi: 'पावर ट्रॉवेल (फ्लोर फिनिशर)',
    },
    use: {
      ml: 'വെയർഹൗസിലും പാർക്കിംഗിലും മിനുസമുള്ള ഫ്ലോർ ഫിനിഷിംഗ്',
      en: 'Smooth industrial concrete floor finishing (VDF)',
      hi: 'गोदाम और पार्किंग के चिकने फर्श की फिनिशिंग',
    },
    keywords: 'power trowel floater helicopter vdf floor പവർ ട്രോവൽ ഫ്ലോട്ടിംഗ് മെഷീൻ पावर ट्रॉवेल',
  },
  {
    slug: 'concrete-cutter',
    category: 'concrete',
    name: {
      ml: 'കോൺക്രീറ്റ് കട്ടർ',
      en: 'Concrete Cutter',
      hi: 'कंक्रीट कटर',
    },
    use: {
      ml: 'കോൺക്രീറ്റ് റോഡിലും സ്ലാബിലും ജോയിന്റ് കട്ടിംഗ്',
      en: 'Groove cutting & expansion joints on concrete slabs',
      hi: 'कंक्रीट रोड और स्लैब में सीधी कटिंग',
    },
    keywords: 'concrete cutter road groove saw കോൺക്രീറ്റ് കട്ടർ कंक्रीट कटर',
  },
  {
    slug: 'core-cutting-machine',
    category: 'concrete',
    name: {
      ml: 'കോർ കട്ടിംഗ് മെഷീൻ',
      en: 'Core Cutting Machine',
      hi: 'कोर कटिंग मशीन',
    },
    use: {
      ml: 'പ്ലംബിംഗ്, AC പൈപ്പുകൾക്കായി കോൺക്രീറ്റിൽ കൃത്യമായ ദ്വാരമിടാൻ',
      en: 'Clean circular holes in RCC slabs & walls for plumbing/AC',
      hi: 'प्लंबिंग और AC पाइप के लिए RCC में साफ छेद करना',
    },
    keywords: 'core cutting machine diamond core drill rcc hole കോർ കട്ടിംഗ് മെഷീൻ कोर कटिंग मशीन',
  },
  {
    slug: 'shotcrete-machine',
    category: 'concrete',
    name: {
      ml: 'ഷോട്ട്ക്രീറ്റ് മെഷീൻ',
      en: 'Shotcrete Machine',
      hi: 'शॉटक्रीट मशीन',
    },
    use: {
      ml: 'ചരിഞ്ഞ പ്രതലങ്ങളിലും റീട്ടെയിനിംഗ് ഭിത്തികളിലും കോൺക്രീറ്റ് സ്പ്രേ ചെയ്യാൻ',
      en: 'Slope stabilization, retaining walls & tunnel lining',
      hi: 'ढलान और रिटेनिंग वॉल पर कंक्रीट स्प्रे करना',
    },
    keywords: 'shotcrete guniting concrete spray machine ഷോട്ട്ക്രീറ്റ് മെഷീൻ शॉटक्रीट मशीन',
  },
  {
    slug: 'bar-bending-machine',
    category: 'concrete',
    name: {
      ml: 'ബാർ ബെൻഡിംഗ് മെഷീൻ',
      en: 'Bar Bending Machine',
      hi: 'बार बेंडिंग मशीन',
    },
    use: {
      ml: 'TMT കമ്പികൾ വേഗത്തിലും കൃത്യതയിലും വളയ്ക്കാൻ',
      en: 'Fast accurate bending of TMT reinforcement steel bars',
      hi: 'TMT सरिया को तेज और सही आकार में मोड़ना',
    },
    keywords: 'bar bending machine rebar bender tmt steel ബാർ ബെൻഡിംഗ് കമ്പി വളയ്ക്കൽ बार बेंडिंग मशीन',
  },
  {
    slug: 'bar-cutting-machine',
    category: 'concrete',
    name: {
      ml: 'ബാർ കട്ടിംഗ് മെഷീൻ',
      en: 'Bar Cutting Machine',
      hi: 'बार कटिंग मशीन',
    },
    use: {
      ml: 'കനമുള്ള TMT സ്റ്റീൽ കമ്പികൾ വേഗത്തിൽ മുറിക്കാൻ',
      en: 'Heavy-duty electric rebar cutting on building sites',
      hi: 'मोटे TMT सरिया को तेजी से काटना',
    },
    keywords: 'bar cutting machine rebar cutter tmt ബാർ കട്ടിംഗ് കമ്പി മുറിക്കൽ बार कटिंग मशीन',
  },
  {
    slug: 'grouting-pump',
    category: 'concrete',
    name: {
      ml: 'ഗ്രൗട്ടിംഗ് പമ്പ്',
      en: 'Grouting Pump',
      hi: 'ग्राउटिंग पंप',
    },
    use: {
      ml: 'വാട്ടർപ്രൂഫിംഗ്, വിള്ളലുകൾ അടയ്ക്കൽ, പ്രീ-സ്ട്രെസ്സ് ഗ്രൗട്ടിംഗ്',
      en: 'Cement & epoxy pressure grouting for waterproofing',
      hi: 'वॉटरप्रूफिंग और दरार भराई के लिए ग्राउटिंग पंप',
    },
    keywords: 'grouting pump waterproofing injection cement ഗ്രൗട്ടിംഗ് പമ്പ് ग्राउटिंग पंप',
  },

  // =========================================================================
  // 5. COMPACTION & ROAD WORKS
  // =========================================================================
  {
    slug: 'vibratory-road-roller',
    category: 'road',
    featured: true,
    featuredOrder: 5,
    name: {
      ml: 'റോഡ് റോളർ (വൈബ്രേറ്ററി)',
      en: 'Vibratory Road Roller',
      hi: 'रोड रोलर (वाइब्रेटरी)',
    },
    use: {
      ml: 'പുതിയ റോഡ്, മണ്ണ്, മെറ്റൽ ഉറപ്പിക്കാൻ',
      en: 'Soil, GSB & road-base compaction for highways & plots',
      hi: 'सड़क, मिट्टी और गिट्टी की मजबूत दबाई',
    },
    keywords: 'vibratory road roller soil compactor hamm dynapac റോഡ് റോളർ റോളർ रोड रोलर',
  },
  {
    slug: 'tandem-roller',
    category: 'road',
    name: {
      ml: 'ടാൻഡം റോളർ (ഡബിൾ ഡ്രം)',
      en: 'Tandem Roller',
      hi: 'टैंडम रोलर (डबल ड्रम)',
    },
    use: {
      ml: 'ടാറിംഗ് (BM/BC) റോഡുകൾ മിനുസമായി ഉറപ്പിക്കാൻ',
      en: 'Smooth asphalt & bitumen tar road finishing',
      hi: 'डामर रोड की चिकनी फिनिशिंग और दबाई',
    },
    keywords: 'tandem roller double drum asphalt tar road ടാൻഡം റോളർ ഡബിൾ ഡ്രം टैंडम रोलर',
  },
  {
    slug: 'pneumatic-tyre-roller',
    category: 'road',
    name: {
      ml: 'ന്യൂമാറ്റിക് ടയർ റോളർ (PTR)',
      en: 'Pneumatic Tyre Roller',
      hi: 'न्यूमैटिक टायर रोलर (PTR)',
    },
    use: {
      ml: 'ഹൈവേ ടാറിംഗ് സീലിംഗിനും ഉയർന്ന ഡെൻസിറ്റിക്കും',
      en: 'Asphalt surface sealing & highway kneading compaction',
      hi: 'हाईवे डामर सीलिंग के लिए टायर रोलर',
    },
    keywords: 'pneumatic tyre roller ptr road roller ടയർ റോളർ टायर रोलर',
  },
  {
    slug: 'mini-walk-behind-roller',
    category: 'road',
    name: {
      ml: 'മിനി / വാക്ക്-ബിഹൈൻഡ് റോളർ (ബേബി റോളർ)',
      en: 'Mini / Walk-Behind Roller',
      hi: 'मिनी / बेबी रोलर',
    },
    use: {
      ml: 'ഇടവഴികൾ, മുറ്റം, ഇന്റർലോക്ക് അടിത്തറ ഉറപ്പിക്കാൻ',
      en: 'Compacting courtyards, interlock bases & narrow lanes',
      hi: 'आंगन, इंटरलॉक और संकरी गली की दबाई',
    },
    keywords: 'mini roller baby roller walk behind compactor മിനി റോളർ ബേബി റോളർ बेबी रोलर मिनी रोलर',
  },
  {
    slug: 'plate-compactor',
    category: 'road',
    name: {
      ml: 'പ്ലേറ്റ് കോംപാക്ടർ',
      en: 'Plate Compactor',
      hi: 'प्लेट कॉम्पैक्टर',
    },
    use: {
      ml: 'ഇന്റർലോക്ക് കട്ട വിരിക്കലും ഫൗണ്ടേഷൻ മണ്ണ് ഉറപ്പിക്കലും',
      en: 'Interlock paving compaction & residential floor fill',
      hi: 'इंटरलॉक टाइल्स और फर्श की मिट्टी दबाना',
    },
    keywords: 'plate compactor earth rammer interlock പ്ലേറ്റ് കോംപാക്ടർ प्लेट कॉम्पैक्टर',
  },
  {
    slug: 'rammer',
    category: 'road',
    name: {
      ml: 'റാമർ (ജമ്പിംഗ് ജാക്ക്)',
      en: 'Rammer (Jumping Jack)',
      hi: 'रैमर (जंपिंग जैक)',
    },
    use: {
      ml: 'ഫൗണ്ടേഷൻ ചാലുകളിലും പില്ലർ വശങ്ങളിലും മണ്ണ് ഉറപ്പിക്കാൻ',
      en: 'Narrow trench & footing backfill soil compaction',
      hi: 'संकरी नाली और कॉलम के पास मिट्टी दबाना',
    },
    keywords: 'rammer jumping jack tamping compactor റാമർ ജമ്പിംഗ് ജാക്ക് रैमर जंपिंग जैक',
  },
  {
    slug: 'asphalt-paver',
    category: 'road',
    name: {
      ml: 'ആസ്ഫാൾട്ട് പേവർ (ടാർ പേവർ)',
      en: 'Asphalt Paver',
      hi: 'एस्फाल्ट पेवर',
    },
    use: {
      ml: 'ടാർ മിക്സ് ഒരേ കനത്തിൽ റോഡിൽ വിരിക്കാൻ',
      en: 'Even bitumen asphalt laying for roads & highways',
      hi: 'सड़कों पर एकसमान डामर बिछाने की मशीन',
    },
    keywords: 'asphalt paver bitumen tar finisher പേവർ ടാർ റോഡ് पेवर मशीन',
  },
  {
    slug: 'wet-mix-paver',
    category: 'road',
    name: {
      ml: 'വെറ്റ്-മിക്സ് പേവർ (WMM)',
      en: 'Wet-Mix Paver',
      hi: 'वेट-मिक्स पेवर (WMM)',
    },
    use: {
      ml: 'റോഡ് നിർമ്മാണത്തിലെ WMM മെറ്റൽ ലെയർ വിരിക്കാൻ',
      en: 'Laying wet-mix macadam base layers evenly',
      hi: 'रोड के वेट-मिक्स बेस लेयर बिछाने के लिए',
    },
    keywords: 'wet mix paver wmm road base വെറ്റ് മിക്സ് പേവർ वेट मिक्स पेवर',
  },
  {
    slug: 'sensor-paver',
    category: 'road',
    name: {
      ml: 'സെൻസർ പേവർ',
      en: 'Sensor Paver',
      hi: 'सेंसर पेवर',
    },
    use: {
      ml: 'ഓട്ടോമാറ്റിക് ലെവൽ സെൻസറോടെ ഹൈവേ ടാറിംഗ്',
      en: 'Precision electronic-grade highway asphalt paving',
      hi: 'हाईवे पर सटीक लेवल के साथ डामर बिछाना',
    },
    keywords: 'sensor paver electronic highway paver സെൻസർ പേവർ सेंसर पेवर',
  },
  {
    slug: 'bitumen-sprayer',
    category: 'road',
    name: {
      ml: 'ബിറ്റുമെൻ സ്പ്രേയർ (ടാർ സ്പ്രേയർ)',
      en: 'Bitumen Sprayer',
      hi: 'बिटुमेन स्प्रेयर',
    },
    use: {
      ml: 'ടാറിംഗിന് മുൻപ് ടാക്ക് കോട്ട് / പ്രൈം കോട്ട് തളിക്കാൻ',
      en: 'Even tack coat & prime coat bitumen spraying',
      hi: 'डामर बिछाने से पहले बिटुमेन छिड़काव',
    },
    keywords: 'bitumen sprayer tar distributor tack coat ടാർ സ്പ്രേയർ ബിറ്റുമെൻ സ്പ്രേयर',
  },
  {
    slug: 'road-sweeper',
    category: 'road',
    name: {
      ml: 'റോഡ് സ്വീപ്പർ',
      en: 'Road Sweeper',
      hi: 'रोड स्वीपर',
    },
    use: {
      ml: 'ടാറിംഗിന് മുൻപ് റോഡിലെ പൊടിയും ചരലും വൃത്തിയാക്കാൻ',
      en: 'Mechanical broom cleaning of roads prior to paving',
      hi: 'डामर से पहले सड़क की धूल और सफाई',
    },
    keywords: 'road sweeper hydraulic broom cleaning റോഡ് സ്വീപ്പർ रोड स्वीपर',
  },
  {
    slug: 'milling-machine',
    category: 'road',
    name: {
      ml: 'റോഡ് മില്ലിംഗ് മെഷീൻ',
      en: 'Road Milling Machine',
      hi: 'रोड मिलिंग मशीन',
    },
    use: {
      ml: 'പഴയ ടാർ റോഡ് ചെത്തി നീക്കി റീ-ടാറിംഗിന് ഒരുക്കാൻ',
      en: 'Stripping worn asphalt layers before resurfacing',
      hi: 'पुरानी डामर सड़क को खुरच कर नई परत के लिए तैयार करना',
    },
    keywords: 'milling machine cold planer road stripping മില്ലിംഗ് മെഷീൻ मिलिंग मशीन',
  },
  {
    slug: 'kerb-laying-machine',
    category: 'road',
    name: {
      ml: 'കെർബ്-ലേയിംഗ് മെഷീൻ',
      en: 'Kerb-Laying Machine',
      hi: 'कर्ब-लेइंग मशीन',
    },
    use: {
      ml: 'റോഡരികിൽ കോൺക്രീറ്റ് കെർബ് സ്റ്റോൺ തുടർച്ചയായി വാർക്കാൻ',
      en: 'Continuous slip-form concrete road kerb casting',
      hi: 'सड़क किनारे कंक्रीट कर्ब बनाने की मशीन',
    },
    keywords: 'kerb laying machine curb stone paver കെർബ് മെഷീൻ कर्ब मशीन',
  },
  {
    slug: 'line-marking-machine',
    category: 'road',
    name: {
      ml: 'റോഡ് ലൈൻ-മാർക്കിംഗ് മെഷീൻ',
      en: 'Line-Marking Machine',
      hi: 'रोड लाइन-मार्किंग मशीन',
    },
    use: {
      ml: 'റോഡിൽ തെർമോപ്ലാസ്റ്റിക് പെയിന്റ് ലൈനുകളും സീബ്രാ ക്രോസിംഗും',
      en: 'Thermoplastic reflective lane & zebra crossing marking',
      hi: 'सड़क पर रिफ्लेक्टिव पट्टी और जेब्रा क्रॉसिंग मार्किंग',
    },
    keywords: 'line marking thermoplastic road paint ലൈൻ മാർക്കിംഗ് रोड मार्किंग',
  },
  {
    slug: 'hot-mix-plant',
    category: 'road',
    name: {
      ml: 'ഹോട്ട്-മിക്സ് പ്ലാന്റ്',
      en: 'Hot-Mix Plant',
      hi: 'हॉट-मिक्स प्लांट',
    },
    use: {
      ml: 'വലിയ റോഡ് പ്രോജക്ടുകൾക്കുള്ള ടാർ മിക്സ് ഉൽപ്പാദനം',
      en: 'Asphalt hot-mix production for major road contracts',
      hi: 'बड़े रोड प्रोजेक्ट के लिए डामर हॉट-मिक्स प्लांट',
    },
    keywords: 'hot mix plant asphalt plant ഹോട്ട് മിക്സ് പ്ലാന്റ് हॉट मिक्स प्लांट',
  },

  // =========================================================================
  // 6. DRILLING, PILING & FOUNDATION
  // =========================================================================
  {
    slug: 'borewell-rig',
    category: 'drilling',
    name: {
      ml: 'ബോർവെൽ റിഗ് (കുഴൽക്കിണർ)',
      en: 'Borewell Rig',
      hi: 'बोरवेल रिग मशीन',
    },
    use: {
      ml: 'വീടുകളിലും കൃഷിയിടങ്ങളിലും കുഴൽക്കിണർ കുഴിക്കാൻ',
      en: 'High-pressure water borewell drilling in rock & soil',
      hi: 'घर और खेत में गहरे बोरवेल की ड्रिलिंग',
    },
    keywords: 'borewell rig tube well drilling water bore ബോർവെൽ കുഴൽക്കിണർ बोरवेल मशीन',
  },
  {
    slug: 'rotary-piling-rig',
    category: 'drilling',
    name: {
      ml: 'റോട്ടറി പൈലിംഗ് റിഗ്',
      en: 'Rotary Piling Rig',
      hi: 'रोटरी पाइलिंग रिग',
    },
    use: {
      ml: 'വലിയ കെട്ടിടങ്ങൾക്കും പാലങ്ങൾക്കും ആഴമുള്ള പൈൽ ഫൗണ്ടേഷൻ',
      en: 'Deep bored cast-in-situ piling for towers & bridges',
      hi: 'ऊंची इमारतों और पुलों की गहरी पाइलिंग',
    },
    keywords: 'rotary piling rig foundation pile driver പൈലിംഗ് റിഗ് റോട്ടറി पाइलिंग रिग',
  },
  {
    slug: 'hydraulic-piling-rig',
    category: 'drilling',
    name: {
      ml: 'ഹൈഡ്രോളിക് പൈലിംഗ് റിഗ്',
      en: 'Hydraulic Piling Rig',
      hi: 'हाइड्रोलिक पाइलिंग रिग',
    },
    use: {
      ml: 'ഉയർന്ന വേഗത്തിലും കൃത്യതയിലും പൈലിംഗ് ജോലികൾക്ക്',
      en: 'High-torque hydraulic piling for commercial foundations',
      hi: 'तेज और मजबूत कमर्शियल फाउंडेशन पाइलिंग',
    },
    keywords: 'hydraulic piling rig deep foundation ഹൈഡ്രോളിക് പൈലിംഗ് हाइड्रोलिक पाइलिंग',
  },
  {
    slug: 'tripod-dmc-piling-rig',
    category: 'drilling',
    name: {
      ml: 'ട്രൈപോഡ് / DMC പൈലിംഗ് റിഗ്',
      en: 'Tripod / DMC Piling Rig',
      hi: 'ट्राइपॉड / DMC पाइलिंग रिग',
    },
    use: {
      ml: 'ചതുപ്പ് നിലങ്ങളിലും ചെറിയ വീടുപണി പ്ലോട്ടുകളിലും പൈലിംഗ്',
      en: 'Cost-effective piling for house plots & soft coastal soil',
      hi: 'घर के प्लॉट और नरम मिट्टी के लिए किफायती पाइलिंग',
    },
    keywords: 'tripod dmc piling rig house plot piling ട്രൈപോഡ് പൈലിംഗ് വീട് പൈലിംഗ് डीएमसी पाइलिंग',
  },
  {
    slug: 'earth-auger',
    category: 'drilling',
    name: {
      ml: 'എർത്ത് ഓഗർ',
      en: 'Earth Auger',
      hi: 'अर्थ ऑगर',
    },
    use: {
      ml: 'വേലി പോസ്റ്റ്, സോളാർ പോൾ, മരം നടീൽ കുഴികൾക്ക്',
      en: 'Fast vertical holes for fencing posts, poles & trees',
      hi: 'बाड़ के खंभे, पोल और पौधारोपण के लिए छेद',
    },
    keywords: 'earth auger post hole digger pole drill എർത്ത് ഓഗർ പോസ്റ്റ് കുഴി अर्थ ऑगर',
  },
  {
    slug: 'dth-drill',
    category: 'drilling',
    name: {
      ml: 'DTH ഡ്രിൽ',
      en: 'DTH Drill',
      hi: 'DTH ड्रिल',
    },
    use: {
      ml: 'പാറകളിൽ ആഴമുള്ള ഡ്രില്ലിംഗിനും ക്വാറി പണികൾക്കും',
      en: 'Down-the-hole deep rock drilling & quarry work',
      hi: 'कठोर चट्टानों और खदान में गहरी ड्रिलिंग',
    },
    keywords: 'dth drill down the hole rock drilling ഡിടിഎച്ച് ഡ്രിൽ डीटीएच ड्रिल',
  },
  {
    slug: 'rock-drill-jack-hammer',
    category: 'drilling',
    name: {
      ml: 'റോക്ക് ഡ്രിൽ / ജാക്ക് ഹാമർ',
      en: 'Rock Drill / Jack Hammer',
      hi: 'रॉक ड्रिल / जैक हैमर',
    },
    use: {
      ml: 'പാറ തുരക്കാനും കെമിക്കൽ പൊട്ടിക്കൽ കുഴികൾക്കും',
      en: 'Handheld pneumatic rock drilling & boulder splitting',
      hi: 'पत्थर में छेद करने और तोड़ने के लिए जैक हैमर',
    },
    keywords: 'rock drill jack hammer pneumatic drill റോക്ക് ഡ്രിൽ ജാക്ക് ഹാമർ जैक हैमर',
  },
  {
    slug: 'wagon-drill',
    category: 'drilling',
    name: {
      ml: 'വാഗൺ ഡ്രിൽ',
      en: 'Wagon Drill',
      hi: 'वैगन ड्रिल',
    },
    use: {
      ml: 'കുന്നിടിക്കലിനും വലിയ റോഡ് കട്ടിംഗിലും പാറ തുരക്കാൻ',
      en: 'Pneumatic blast-hole drilling on rock cuts & quarries',
      hi: 'बड़ी चट्टान कटिंग और रोड प्रोजेक्ट में ड्रिलिंग',
    },
    keywords: 'wagon drill rock blast hole വാഗൺ ഡ്രിൽ वैगन ड्रिल',
  },
  {
    slug: 'sheet-piling-machine',
    category: 'drilling',
    name: {
      ml: 'ഷീറ്റ് പൈലിംഗ് മെഷീൻ',
      en: 'Sheet Piling Machine',
      hi: 'शीट पाइलिंग मशीन',
    },
    use: {
      ml: 'ബേസ്മെന്റ്, കായൽ തീരം എന്നിവ ഇടിയാതെ സംരക്ഷിക്കാൻ',
      en: 'Deep basement shoring & waterfront earth retention',
      hi: 'बेसमेंट और किनारे की मिट्टी धंसने से रोकने के लिए',
    },
    keywords: 'sheet piling vibro hammer shoring ഷീറ്റ് പൈലിംഗ് शीट पाइलिंग',
  },
  {
    slug: 'micro-piling-rig',
    category: 'drilling',
    name: {
      ml: 'മൈക്രോ-പൈലിംഗ് റിഗ്',
      en: 'Micro-Piling Rig',
      hi: 'माइक्रो-पाइलिंग रिग',
    },
    use: {
      ml: 'ഇടുങ്ങിയ ഇടങ്ങളിലും പഴയ കെട്ടിടങ്ങൾ ബലപ്പെടുത്താനും',
      en: 'Underpinning existing buildings & tight-access piling',
      hi: 'संकरी जगहों और पुरानी इमारतों की नींव मजबूती',
    },
    keywords: 'micro piling rig underpinning foundation മൈക്രോ പൈലിംഗ് माइक्रो पाइलिंग',
  },
  {
    slug: 'soil-testing-rig',
    category: 'drilling',
    name: {
      ml: 'സോയിൽ ടെസ്റ്റിംഗ് റിഗ്',
      en: 'Soil Testing Rig',
      hi: 'सॉइल टेस्टिंग रिग',
    },
    use: {
      ml: 'കെട്ടിടം പണിയുന്നതിന് മുൻപ് മണ്ണിന്റെ ബലം പരിശോധിക്കാൻ',
      en: 'Geotechnical borehole soil investigation & SPT testing',
      hi: 'निर्माण से पहले मिट्टी की मजबूती की जांच',
    },
    keywords: 'soil testing rig spt geotechnical bore സോയിൽ ടെസ്റ്റിംഗ് മണ്ണ് പരിശോധന सॉइल टेस्टिंग',
  },

  // =========================================================================
  // 7. DEMOLITION & CUTTING
  // =========================================================================
  {
    slug: 'hydraulic-breaker',
    category: 'demolition',
    name: {
      ml: 'ഹൈഡ്രോളിക് ബ്രേക്കർ',
      en: 'Hydraulic Breaker',
      hi: 'हाइड्रोलिक ब्रेकर',
    },
    use: {
      ml: 'പഴയ കോൺക്രീറ്റ് കെട്ടിടങ്ങളും പാറകളും പൊളിക്കാൻ',
      en: 'Breaking reinforced concrete slabs, beams & rock',
      hi: 'पुराने कंक्रीट ढांचे और चट्टान तोड़ना',
    },
    keywords: 'hydraulic breaker demolition hammer rock concrete ഹൈഡ്രോളിക് ബ്രേക്കർ हाइड्रोलिक ब्रेकर',
  },
  {
    slug: 'demolition-chipping-hammer',
    category: 'demolition',
    name: {
      ml: 'ഡെമോളിഷൻ / ചിപ്പിംഗ് ഹാമർ',
      en: 'Demolition / Chipping Hammer',
      hi: 'डेमोलिशन / चिपिंग हैमर',
    },
    use: {
      ml: 'ഭിത്തിയും ടൈലും കോൺക്രീറ്റ് ഭാഗങ്ങളും പൊളിച്ചു മാറ്റാൻ',
      en: 'Electric handheld breaker for walls, floors & renovations',
      hi: 'दीवार, टाइल और फर्श तोड़ने का इलेक्ट्रिक ब्रेकर',
    },
    keywords: 'demolition chipping hammer electric breaker hilti ചിപ്പിംഗ് ഹാമർ ബ്രേക്കർ चिपिंग हैमर',
  },
  {
    slug: 'demolition-robot',
    category: 'demolition',
    name: {
      ml: 'ഡെമോളിഷൻ റോബോട്ട്',
      en: 'Demolition Robot',
      hi: 'डेमोलिशन रोबोट',
    },
    use: {
      ml: 'കെട്ടിടത്തിനുള്ളിൽ സുരക്ഷിതമായി റിമോട്ട് വഴി പൊളിക്കാൻ',
      en: 'Remote-controlled precision indoor concrete demolition',
      hi: 'इमारत के अंदर सुरक्षित रिमोट से तोड़फोड़',
    },
    keywords: 'demolition robot brokk remote breaker ഡെമോളിഷൻ റോബോട്ട് डेमोलिशन रोबोट',
  },
  {
    slug: 'wall-saw',
    category: 'demolition',
    name: {
      ml: 'വാൾ സോ (RCC ഭിത്തി കട്ടിംഗ്)',
      en: 'Wall Saw',
      hi: 'वॉल सॉ (RCC दीवार कटर)',
    },
    use: {
      ml: 'കോൺക്രീറ്റ് ഭിത്തിയിൽ വാതിലിനും ജനലിനും വൃത്തിയായി മുറിക്കാൻ',
      en: 'Clean diamond-blade cuts in RCC walls for doors & openings',
      hi: 'RCC दीवार में दरवाजे या खिड़की की साफ कटिंग',
    },
    keywords: 'wall saw rcc wall cutting diamond saw വാൾ സോ ഭിത്തി കട്ടിംഗ് वॉल सॉ',
  },
  {
    slug: 'floor-saw',
    category: 'demolition',
    name: {
      ml: 'ഫ്ലോർ സോ',
      en: 'Floor Saw',
      hi: 'फ्लोर सॉ',
    },
    use: {
      ml: 'കോൺക്രീറ്റ് ഫ്ലോറും ടാർ റോഡും കൃത്യമായി മുറിക്കാൻ',
      en: 'Deep straight cutting on concrete floors & asphalt roads',
      hi: 'कंक्रीट फर्श और डामर रोड की गहरी कटिंग',
    },
    keywords: 'floor saw road concrete saw cutting ഫ്ലോർ സോ फ्लोर सॉ',
  },
  {
    slug: 'wire-saw',
    category: 'demolition',
    name: {
      ml: 'വയർ സോ',
      en: 'Wire Saw',
      hi: 'वायर सॉ',
    },
    use: {
      ml: 'കനമുള്ള പാലം തൂണുകളും വലിയ കോൺക്രീറ്റ് ബ്ലോക്കുകളും മുറിക്കാൻ',
      en: 'Diamond wire cutting for thick RCC piers & heavy structures',
      hi: 'मोटे कंक्रीट पिलर और पुल के हिस्सों की कटिंग',
    },
    keywords: 'wire saw diamond cutting heavy rcc വയർ സോ वायर सॉ',
  },
  {
    slug: 'concrete-crusher',
    category: 'demolition',
    name: {
      ml: 'കോൺക്രീറ്റ് ക്രഷർ',
      en: 'Concrete Crusher',
      hi: 'कंक्रीट क्रशर',
    },
    use: {
      ml: 'പൊളിച്ച കോൺക്രീറ്റ് അവശിഷ്ടങ്ങൾ പൊടിച്ച് പുനരുപയോഗിക്കാൻ',
      en: 'Crushing demolished concrete rubble on site',
      hi: 'तोड़े गए कंक्रीट मलबे को पीसकर दोबारा उपयोग लायक बनाना',
    },
    keywords: 'concrete crusher pulverizer demolition കോൺക്രീറ്റ് ക്രഷർ कंक्रीट क्रशर',
  },
  {
    slug: 'mobile-stone-crusher',
    category: 'demolition',
    name: {
      ml: 'മൊബൈൽ സ്റ്റോൺ ക്രഷർ',
      en: 'Mobile Stone Crusher',
      hi: 'मोबाइल स्टोन क्रशर',
    },
    use: {
      ml: 'സൈറ്റിലെ പാറക്കല്ലുകൾ അവിടെവെച്ച് തന്നെ മെറ്റലാക്കാൻ',
      en: 'Track-mounted on-site rock crushing into aggregates',
      hi: 'साइट पर ही पत्थर पीसकर गिट्टी बनाना',
    },
    keywords: 'mobile stone crusher jaw cone quarry മൊബൈൽ ക്രഷർ മെറ്റൽ ക്രഷർ स्टोन क्रशर',
  },
  {
    slug: 'tree-cutter-chainsaw',
    category: 'demolition',
    name: {
      ml: 'ട്രീ കട്ടർ / ചെയിൻസോ',
      en: 'Tree Cutter / Chainsaw',
      hi: 'ट्री कटर / चेनसॉ',
    },
    use: {
      ml: 'പ്ലോട്ടിലെ വലിയ മരങ്ങളും ശിഖരങ്ങളും സുരക്ഷിതമായി മുറിക്കാൻ',
      en: 'Plot tree felling, rubber wood & heavy branch cutting',
      hi: 'प्लॉट से पेड़ और मोटी टहनियां काटने के लिए',
    },
    keywords: 'tree cutter chainsaw wood cutting മരം മുറിക്കൽ ചെയിൻസോ चेनसॉ पेड़ कटर',
  },
  {
    slug: 'stump-grinder',
    category: 'demolition',
    name: {
      ml: 'സ്റ്റമ്പ് ഗ്രൈൻഡർ (മരക്കുറ്റി നീക്കൽ)',
      en: 'Stump Grinder',
      hi: 'स्टंप ग्राइंडर',
    },
    use: {
      ml: 'മുറിച്ച മരങ്ങളുടെ വേരും കുറ്റിയും പൊടിച്ചു നീക്കാൻ',
      en: 'Grinding away leftover tree stumps cleanly',
      hi: 'कटे पेड़ों के ठूंठ और जड़ हटाने के लिए',
    },
    keywords: 'stump grinder tree root removal സ്റ്റമ്പ് ഗ്രൈൻഡർ മരക്കുറ്റി स्टंप ग्राइंडर',
  },

  // =========================================================================
  // 8. POWER & AIR
  // =========================================================================
  {
    slug: 'generator-dg-set',
    category: 'power',
    featured: true,
    featuredOrder: 12,
    name: {
      ml: 'ജനറേറ്റർ / DG സെറ്റ് (5–500 kVA)',
      en: 'Generator / DG Set (5–500 kVA)',
      hi: 'जनरेटर / DG सेट (5–500 kVA)',
    },
    use: {
      ml: 'സൈറ്റിലെ മെഷീനുകൾക്കും വെൽഡിംഗിനും തടസ്സമില്ലാത്ത വൈദ്യുതി',
      en: 'Reliable backup power for sites, hoists & welding',
      hi: 'साइट मशीनों और वेल्डिंग के लिए लगातार बिजली',
    },
    keywords: 'generator dg set diesel genset 5 15 30 62 125 250 500 kva ജനറേറ്റർ ഡിജി സെറ്റ് जनरेटर डीजी सेट',
  },
  {
    slug: 'silent-dg-set',
    category: 'power',
    name: {
      ml: 'സൈലന്റ് DG സെറ്റ്',
      en: 'Silent DG Set',
      hi: 'साइलेंट DG सेट',
    },
    use: {
      ml: 'ജനവാസ മേഖലകളിൽ ശബ്ദമില്ലാതെ പ്രവർത്തിക്കുന്ന ജനറേറ്റർ',
      en: 'Acoustic soundproof diesel generator for residential areas',
      hi: 'रिहायशी इलाकों के लिए कम शोर वाला जनरेटर',
    },
    keywords: 'silent dg set soundproof generator സൈലന്റ് ജനറേറ്റർ साइलेंट जनरेटर',
  },
  {
    slug: 'portable-air-compressor',
    category: 'power',
    featured: true,
    featuredOrder: 11,
    name: {
      ml: 'കംപ്രസ്സർ / ബ്രേക്കർ',
      en: 'Compressor / Pneumatic Breaker',
      hi: 'एयर कंप्रेसर / ब्रेकर',
    },
    use: {
      ml: 'പാറ പൊട്ടിക്കൽ, ജാക്ക് ഹാമർ, റോഡ് വൃത്തിയാക്കൽ',
      en: 'High-pressure air for rock breaking & road blowing',
      hi: 'पत्थर तोड़ने, जैक हैमर और रोड सफाई के लिए',
    },
    keywords: 'portable air compressor pneumatic rock breaker കംപ്രസ്സർ ബ്രേക്കർ कंप्रेसर ब्रेकर',
  },
  {
    slug: 'tractor-compressor',
    category: 'power',
    name: {
      ml: 'ട്രാക്ടർ കംപ്രസ്സർ',
      en: 'Tractor Compressor',
      hi: 'ट्रैक्टर कंप्रेसर',
    },
    use: {
      ml: 'വീടുപണി സൈറ്റുകളിലും മലയോരങ്ങളിലും പാറ പൊട്ടിക്കാൻ',
      en: 'Mobile tractor-mounted air compressor for rural rock jobs',
      hi: 'गांव और पहाड़ी साइट पर पत्थर तोड़ने का ट्रैक्टर कंप्रेसर',
    },
    keywords: 'tractor compressor rock breaking rural ട്രാക്ടർ കംപ്രസ്സർ ट्रैक्टर कंप्रेसर',
  },
  {
    slug: 'welding-generator',
    category: 'power',
    name: {
      ml: 'വെൽഡിംഗ് ജനറേറ്റർ',
      en: 'Welding Generator',
      hi: 'वेल्डिंग जनरेटर',
    },
    use: {
      ml: 'വൈദ്യുതിയില്ലാത്ത സൈറ്റുകളിൽ ഹെവി സ്റ്റീൽ വെൽഡിംഗിന്',
      en: 'Engine-driven heavy welding for off-grid structural sites',
      hi: 'बिना बिजली वाले साइट पर हैवी स्टील वेल्डिंग',
    },
    keywords: 'welding generator diesel welder വെൽഡിംഗ് ജനറേറ്റർ वेल्डिंग जनरेटर',
  },
  {
    slug: 'light-tower',
    category: 'power',
    name: {
      ml: 'ലൈറ്റ് ടവർ',
      en: 'Light Tower',
      hi: 'लाइट टावर',
    },
    use: {
      ml: 'രാത്രികാല കോൺക്രീറ്റിംഗിനും ഹൈവേ പണികൾക്കും പ്രകാശം',
      en: 'High-mast LED floodlighting for night concrete & road jobs',
      hi: 'रात में ढलाई और रोड काम के लिए हाई-मास्ट लाइट',
    },
    keywords: 'light tower floodlight night work mast ലൈറ്റ് ടവർ लाइट टावर',
  },
  {
    slug: 'solar-light-tower',
    category: 'power',
    name: {
      ml: 'സോളാർ ലൈറ്റ് ടവർ',
      en: 'Solar Light Tower',
      hi: 'सोलर लाइट टावर',
    },
    use: {
      ml: 'ഡീസലും ശബ്ദവുമില്ലാതെ രാത്രി വെളിച്ചം നൽകുന്ന ടവർ',
      en: 'Zero-fuel silent solar floodlight tower for sites',
      hi: 'बिना डीजल और शोर के रात भर रोशनी',
    },
    keywords: 'solar light tower silent night lamp സോളാർ ലൈറ്റ് ടവർ सोलर लाइट टावर',
  },

  // =========================================================================
  // 9. WATER & PUMPING
  // =========================================================================
  {
    slug: 'dewatering-pump',
    category: 'water',
    name: {
      ml: 'ഡീവാട്ടറിംഗ് പമ്പ്',
      en: 'Dewatering Pump',
      hi: 'डीवाटरिंग पंप',
    },
    use: {
      ml: 'മഴക്കാലത്ത് ഫൗണ്ടേഷൻ കുഴികളിൽ നിന്നും വെള്ളം വറ്റിക്കാൻ',
      en: 'Fast water removal from flooded trenches & basements',
      hi: 'बारिश में नींव और बेसमेंट से पानी निकालना',
    },
    keywords: 'dewatering pump monsoon flood water drain ഡീവാട്ടറിംഗ് പമ്പ് വെള്ളം വറ്റിക്കൽ डीवाटरिंग पंप',
  },
  {
    slug: 'submersible-pump',
    category: 'water',
    name: {
      ml: 'സബ്മേഴ്സിബിൾ പമ്പ്',
      en: 'Submersible Pump',
      hi: 'सबमर्सिबल पंप',
    },
    use: {
      ml: 'ആഴമുള്ള കിണറുകളിൽ നിന്നും കുഴികളിൽ നിന്നും വെള്ളം പമ്പ് ചെയ്യാൻ',
      en: 'High-head submersible pumping for deep pits & wells',
      hi: 'गहरे गड्ढों और कुएं से पानी निकालने के लिए',
    },
    keywords: 'submersible pump water motor സബ്മേഴ്സിബിൾ പമ്പ് सबमर्सिबल पंप',
  },
  {
    slug: 'diesel-water-pump',
    category: 'water',
    name: {
      ml: 'ഡീസൽ വാട്ടർ പമ്പ്',
      en: 'Diesel Water Pump',
      hi: 'डीजल वाटर पंप',
    },
    use: {
      ml: 'വൈദ്യുതിയില്ലാത്ത പ്ലോട്ടുകളിലും പാടത്തും വെള്ളം പമ്പ് ചെയ്യാൻ',
      en: 'Portable engine water pump for off-grid dewatering',
      hi: 'बिना बिजली वाले खेत और साइट पर पानी पंपिंग',
    },
    keywords: 'diesel water pump kirloskar honda motor ഡീസൽ പമ്പ് മോട്ടോർ डीजल पंप',
  },
  {
    slug: 'sludge-pump',
    category: 'water',
    name: {
      ml: 'സ്ലഡ്ജ് / മഡ് പമ്പ്',
      en: 'Sludge / Mud Pump',
      hi: 'स्लज / मड पंप',
    },
    use: {
      ml: 'ചളിവെള്ളവും പൈലിംഗ് ബെന്റോണൈറ്റും വലിച്ചു മാറ്റാൻ',
      en: 'Pumping thick muddy water, silt & piling slurry',
      hi: 'कीचड़ वाला पानी और पाइलिंग स्लरी निकालना',
    },
    keywords: 'sludge pump mud slurry dewatering ചളി പമ്പ് മഡ് പമ്പ് मड पंप स्लज पंप',
  },
  {
    slug: 'well-cleaning-digging-machine',
    category: 'water',
    name: {
      ml: 'കിണർ വൃത്തിയാക്കൽ / കിണർ കുഴിക്കൽ മെഷീൻ',
      en: 'Well Cleaning / Well Digging Machine',
      hi: 'कुआँ सफाई / कुआँ खुदाई मशीन',
    },
    use: {
      ml: 'കിണറിലെ ചളിയും മണ്ണും കോരി വൃത്തിയാക്കാനും റിംഗ് ഇറക്കാനും',
      en: 'Open-well desilting, ring lowering & deep well digging',
      hi: 'कुएं की सफाई, गाद निकालने और रिंग लगाने के लिए',
    },
    keywords: 'well cleaning digging machine ring kinar കിണർ വൃത്തിയാക്കൽ കിണർ പണി कुआँ सफाई',
  },
  {
    slug: 'pressure-washer',
    category: 'water',
    name: {
      ml: 'പ്രഷർ വാഷർ',
      en: 'Pressure Washer',
      hi: 'प्रेशर वॉशर',
    },
    use: {
      ml: 'മുറ്റത്തെ പായലും ചുമരുകളും ഷട്ടറിംഗ് ഷീറ്റും വൃത്തിയാക്കാൻ',
      en: 'High-pressure cleaning for interlocks, walls & sites',
      hi: 'इंटरलॉक, दीवार और साइट की हाई-प्रेशर सफाई',
    },
    keywords: 'pressure washer high pressure cleaning moss പ്രഷർ വാഷർ പായൽ കഴുകൽ प्रेशर वॉशर',
  },
  {
    slug: 'water-jetting-machine',
    category: 'water',
    name: {
      ml: 'വാട്ടർ ജെറ്റിംഗ് മെഷീൻ',
      en: 'Water Jetting Machine',
      hi: 'वाटर जेटिंग मशीन',
    },
    use: {
      ml: 'ഡ്രെയിനേജ് ബ്ലോക്കുകളും ഹെവി ഇൻഡസ്ട്രിയൽ ക്ലീനിംഗിനും',
      en: 'Ultra-high-pressure hydro-jetting for drains & tanks',
      hi: 'ड्रेनेज लाइन और इंडस्ट्रियल टैंक की जेट सफाई',
    },
    keywords: 'water jetting hydro jetting drain cleaning വാട്ടർ ജെറ്റിംഗ് वाटर जेटिंग',
  },

  // =========================================================================
  // 10. SITE TOOLS & SMALL EQUIPMENT
  // =========================================================================
  {
    slug: 'welding-machine',
    category: 'tools',
    name: {
      ml: 'വെൽഡിംഗ് മെഷീൻ',
      en: 'Welding Machine',
      hi: 'वेल्डिंग मशीन',
    },
    use: {
      ml: 'ഗേറ്റ്, ട്രസ്സ്, ഗ്രിൽ, സ്റ്റീൽ ഫാബ്രിക്കേഷൻ ജോലികൾ',
      en: 'Arc & inverter welding for trusses, gates & fabrication',
      hi: 'गेट, ट्रस, ग्रिल और स्टील फैब्रिकेशन काम',
    },
    keywords: 'welding machine inverter arc truss വെൽഡിംഗ് മെഷീൻ वेल्डिंग मशीन',
  },
  {
    slug: 'gas-cutting-set',
    category: 'tools',
    name: {
      ml: 'ഗ്യാസ് കട്ടിംഗ് സെറ്റ്',
      en: 'Gas Cutting Set',
      hi: 'गैस कटिंग सेट',
    },
    use: {
      ml: 'കനമുള്ള ഇരുമ്പ് പ്ലേറ്റുകളും ബീമുകളും മുറിക്കാൻ',
      en: 'Oxy-fuel cutting for heavy steel girders & scrap',
      hi: 'मोटे लोहे के बीम और प्लेट काटने के लिए',
    },
    keywords: 'gas cutting set oxy acetylene torch steel ഗ്യാസ് കട്ടിംഗ് गैस कटिंग सेट',
  },
  {
    slug: 'heavy-angle-grinder',
    category: 'tools',
    name: {
      ml: 'ഹെവി ആംഗിൾ ഗ്രൈൻഡർ',
      en: 'Heavy Angle Grinder',
      hi: 'हैवी एंगल ग्राइंडर',
    },
    use: {
      ml: 'സ്റ്റീൽ, കല്ല്, കോൺക്രീറ്റ് കട്ടിംഗും ഗ്രൈൻഡിംഗും',
      en: 'Heavy-duty cutting & grinding of steel & masonry',
      hi: 'स्टील, पत्थर और कंक्रीट की कटिंग व घिसाई',
    },
    keywords: 'heavy angle grinder cutting grinding ഗ്രൈൻഡർ ग्राइंडर',
  },
  {
    slug: 'tile-cutter',
    category: 'tools',
    name: {
      ml: 'ടൈൽ കട്ടർ',
      en: 'Tile Cutter',
      hi: 'टाइल कटर',
    },
    use: {
      ml: 'വലിയ വിട്രിഫൈഡ് ടൈലുകൾ പൊട്ടാതെ കൃത്യമായി മുറിക്കാൻ',
      en: 'Clean precision cutting for large vitrified & ceramic tiles',
      hi: 'बड़े टाइल्स की साफ और सटीक कटिंग',
    },
    keywords: 'tile cutter floor ceramic vitrified ടൈൽ കട്ടർ टाइल कटर',
  },
  {
    slug: 'marble-stone-cutting-machine',
    category: 'tools',
    name: {
      ml: 'മാർബിൾ / ഗ്രാനൈറ്റ് കട്ടിംഗ് മെഷീൻ',
      en: 'Marble / Stone Cutting Machine',
      hi: 'मार्बल / ग्रेनाइट कटिंग मशीन',
    },
    use: {
      ml: 'മാർബിൾ, ഗ്രാനൈറ്റ്, കിച്ചൻ സ്ലാബ് കട്ടിംഗ് & പോളിഷിംഗ്',
      en: 'Precision cutting for granite, marble & natural stone',
      hi: 'ग्रेनाइट और मार्बल की सटीक कटिंग',
    },
    keywords: 'marble granite stone cutting machine മാർബിൾ കട്ടർ ഗ്രാനൈറ്റ് मार्बल कटर',
  },
  {
    slug: 'wall-chasing-machine',
    category: 'tools',
    name: {
      ml: 'വാൾ ചേസിംഗ് മെഷീൻ (വയറിംഗ് കട്ടർ)',
      en: 'Wall Chasing Machine',
      hi: 'वॉल चेसिंग मशीन (वायरिंग कटर)',
    },
    use: {
      ml: 'ഇലക്ട്രിക്കൽ, പ്ലംബിംഗ് പൈപ്പുകൾക്കായി ഭിത്തിയിൽ ചാല് വെട്ടാൻ',
      en: 'Dust-controlled double-blade wall slotting for conduits',
      hi: 'बिजली और प्लंबिंग पाइप के लिए दीवार में झिरी काटना',
    },
    keywords: 'wall chasing chaser wiring groove cutter വാൾ ചേസിംഗ് വയറിംഗ് കട്ടർ वॉल चेसिंग',
  },
  {
    slug: 'rotary-hammer-drill',
    category: 'tools',
    name: {
      ml: 'റോട്ടറി ഹാമർ ഡ്രിൽ',
      en: 'Rotary Hammer Drill',
      hi: 'रोटरी हैमर ड्रिल',
    },
    use: {
      ml: 'കോൺക്രീറ്റിലും ഭിത്തിയിലും വേഗത്തിൽ ഡ്രിൽ ചെയ്യാൻ',
      en: 'SDS hammer drilling into RCC & brick masonry',
      hi: 'RCC और पक्की दीवार में तेज ड्रिलिंग',
    },
    keywords: 'rotary hammer drill sds concrete drill ഹാമർ ഡ്രിൽ हैमर ड्रिल',
  },
  {
    slug: 'anchor-drill',
    category: 'tools',
    name: {
      ml: 'ആങ്കർ ഡ്രിൽ',
      en: 'Anchor Drill',
      hi: 'एंकर ड्रिल',
    },
    use: {
      ml: 'കെമിക്കൽ ആങ്കർ ബോൾട്ടുകളും റീബാർ ഫിക്സിംഗിനും',
      en: 'Precision holes for structural & chemical anchor bolts',
      hi: 'स्ट्रक्चरल और केमिकल एंकर बोल्ट के लिए ड्रिलिंग',
    },
    keywords: 'anchor drill rebar fixing fastener ആങ്കർ ഡ്രിൽ एंकर ड्रिल',
  },
  {
    slug: 'spray-painting-machine',
    category: 'tools',
    name: {
      ml: 'സ്പ്രേ പെയിന്റിംഗ് മെഷീൻ (എയർലെസ്സ്)',
      en: 'Spray Painting Machine',
      hi: 'स्प्रे पेंटिंग मशीन',
    },
    use: {
      ml: 'വലിയ ഭിത്തികളിലും കെട്ടിടങ്ങളിലും വേഗത്തിൽ പെയിന്റടിക്കാൻ',
      en: 'Fast uniform airless painting for interiors & exteriors',
      hi: 'बड़ी दीवारों और इमारतों पर तेज एकसमान पेंटिंग',
    },
    keywords: 'spray painting machine airless putty painter സ്പ്രേ പെയിന്റിംഗ് स्प्रे पेंटिंग',
  },
  {
    slug: 'sand-sieving-machine',
    category: 'tools',
    name: {
      ml: 'മണൽ അരിപ്പ മെഷീൻ (സാൻഡ് സീവിംഗ്)',
      en: 'Sand Sieving Machine',
      hi: 'रेत छानने की मशीन',
    },
    use: {
      ml: 'പ്ലാസ്റ്ററിംഗിനുള്ള മണലും പി-സാൻഡും വേഗത്തിൽ അരിക്കാൻ',
      en: 'Motorized vibrating screen for plastering sand',
      hi: 'प्लास्टर के लिए रेत जल्दी छानने की मशीन',
    },
    keywords: 'sand sieving machine screening psand മണൽ അരിപ്പ മെഷീൻ रेत छानने की मशीन',
  },
  {
    slug: 'plastering-machine',
    category: 'tools',
    name: {
      ml: 'പ്ലാസ്റ്ററിംഗ് മെഷീൻ',
      en: 'Plastering Machine',
      hi: 'प्लास्टरिंग मशीन',
    },
    use: {
      ml: 'വലിയ കെട്ടിടങ്ങളുടെ ചുമരുകൾ വേഗത്തിൽ തേക്കാൻ',
      en: 'Mechanized mortar spraying for fast wall plastering',
      hi: 'दीवारों पर तेजी से प्लास्टर करने की मशीन',
    },
    keywords: 'plastering machine wall render spray പ്ലാസ്റ്ററിംഗ് മെഷീൻ തേപ്പ് प्लास्टरिंग मशीन',
  },
  {
    slug: 'mortar-mixer',
    category: 'tools',
    name: {
      ml: 'മോർട്ടാർ മിക്സർ (ചാന്തു കുഴയ്ക്കൽ)',
      en: 'Mortar Mixer',
      hi: 'मोर्टार मिक्सर (मसाला मिक्सर)',
    },
    use: {
      ml: 'തേപ്പിനും കട്ടകെട്ടിനുമുള്ള ചാന്തു ഒരേ അളവിൽ കുഴയ്ക്കാൻ',
      en: 'Uniform bricklaying & plastering mortar mixing',
      hi: 'चुनाई और प्लास्टर के लिए मसाला मिलाना',
    },
    keywords: 'mortar mixer pan mixer plastering ചാന്തു മിക്സർ मोर्टार मिक्सर',
  },
  {
    slug: 'brick-block-making-machine',
    category: 'tools',
    name: {
      ml: 'ഹോളോ ബ്രിക്സ് / ബ്ലോക്ക് മേക്കിംഗ് മെഷീൻ',
      en: 'Brick / Block Making Machine',
      hi: 'ईंट / ब्लॉक बनाने की मशीन',
    },
    use: {
      ml: 'സോളിഡ് ബ്ലോക്ക്, ഹോളോ ബ്രിക്സ് നിർമ്മാണത്തിന്',
      en: 'On-site hollow & solid concrete block production',
      hi: 'साइट पर सीमेंट ब्लॉक और ईंट बनाने की मशीन',
    },
    keywords: 'brick block making hollow solid concrete കട്ട മെഷീൻ ഹോളോ ബ്രിക്സ് ब्लॉक मशीन',
  },
  {
    slug: 'interlock-paving-block-machine',
    category: 'tools',
    name: {
      ml: 'ഇന്റർലോക്ക് പേവിംഗ് ബ്ലോക്ക് മെഷീൻ',
      en: 'Interlock Paving Block Machine',
      hi: 'इंटरलॉक पेवर ब्लॉक मशीन',
    },
    use: {
      ml: 'മുറ്റം വിരിക്കാനുള്ള ഇന്റർലോക്ക് ടൈലുകൾ നിർമ്മിക്കാൻ',
      en: 'Vibro-compacted interlock paver block making',
      hi: 'आंगन और सड़क के इंटरलॉक पेवर ब्लॉक बनाना',
    },
    keywords: 'interlock paving block paver machine ഇന്റർലോക്ക് മെഷീൻ इंटरलॉक मशीन',
  },
  {
    slug: 'laterite-stone-cutting-machine',
    category: 'tools',
    name: {
      ml: 'ചെങ്കല്ല് വെട്ടൽ മെഷീൻ (ലാറ്ററൈറ്റ് കട്ടർ)',
      en: 'Laterite Stone Cutting Machine',
      hi: 'लेटेराइट पत्थर कटिंग मशीन',
    },
    use: {
      ml: 'കേരളത്തിലെ പണികൾക്കായി വെട്ടുകല്ല് / ചെങ്കല്ല് വെട്ടിയെടുക്കാൻ',
      en: 'Kerala laterite quarry stone cutting & dressing',
      hi: 'लाल लेटेराइट पत्थर काटने की मशीन',
    },
    keywords: 'laterite stone cutting machine chenkallu vettukallu ചെങ്കല്ല് വെട്ടുകല്ല് മെഷീൻ लेटेराइट पत्थर कटर',
  },

  // =========================================================================
  // 11. SCAFFOLDING, SHUTTERING & ACCESS
  // =========================================================================
  {
    slug: 'cuplock-hframe-scaffolding',
    category: 'scaffolding',
    name: {
      ml: 'കപ്പ്-ലോക്ക് / H-ഫ്രെയിം സ്കാഫോൾഡിംഗ്',
      en: 'Cup-Lock / H-Frame Scaffolding',
      hi: 'कप-लॉक / H-फ्रेम स्कैफोल्डिंग',
    },
    use: {
      ml: 'തേപ്പ്, പെയിന്റിംഗ്, കോൺക്രീറ്റ് താങ്ങ് എന്നിവയ്ക്ക് സുരക്ഷിതമായ ചട്ടം',
      en: 'Heavy-duty steel scaffolding for plastering & slab support',
      hi: 'प्लास्टर, पेंटिंग और छत सपोर्ट के लिए मजबूत स्कैफोल्डिंग',
    },
    keywords: 'cuplock hframe scaffolding steel staging ചട്ടം സ്കാഫോൾഡിംഗ് स्कैफोल्डिंग',
  },
  {
    slug: 'centering-sheets-shuttering-plates',
    category: 'scaffolding',
    name: {
      ml: 'സെന്ററിംഗ് ഷീറ്റുകൾ / ഷട്ടറിംഗ് പ്ലേറ്റുകൾ',
      en: 'Centering Sheets / Shuttering Plates',
      hi: 'सेंटरिंग शीट / शटरिंग प्लेट',
    },
    use: {
      ml: 'സ്ലാബ്, ബീം, പില്ലർ കോൺക്രീറ്റിംഗിനുള്ള സ്റ്റീൽ ഷീറ്റുകൾ',
      en: 'MS centering sheets & column boxes for RCC slabs',
      hi: 'छत, बीम और कॉलम की ढलाई के लिए शटरिंग प्लेट',
    },
    keywords: 'centering sheets shuttering plates slab formwork സെന്ററിംഗ് ഷീറ്റ് ഷട്ടറിംഗ് सेंटरिंग शीट शटरिंग',
  },
  {
    slug: 'steel-props-jacks',
    category: 'scaffolding',
    name: {
      ml: 'സ്റ്റീൽ പ്രോപ്സ് / ജാക്കികൾ',
      en: 'Steel Props / Jacks',
      hi: 'स्टील प्रॉप्स / जैक',
    },
    use: {
      ml: 'കോൺക്രീറ്റ് തട്ട് താങ്ങിനിർത്താൻ അഡ്ജസ്റ്റബിൾ സ്റ്റീൽ ജാക്കികൾ',
      en: 'Adjustable telescopic steel slab support jacks',
      hi: 'छत की शटरिंग को सहारा देने वाले एडजस्टेबल जैक',
    },
    keywords: 'steel props telescopic jacks acro support സ്റ്റീൽ ജാക്കി പ്രോപ്സ് स्टील जैक प्रॉप्स',
  },
  {
    slug: 'ms-spans',
    category: 'scaffolding',
    name: {
      ml: 'MS സ്പാനുകൾ',
      en: 'MS Spans',
      hi: 'MS स्पैन',
    },
    use: {
      ml: 'വിശാലമായ ഹാളുകളിലും ബീമുകളിലും സെന്ററിംഗ് താങ്ങാൻ',
      en: 'Adjustable mild-steel spans for wide slab formwork',
      hi: 'बड़े हॉल की छत ढलाई के लिए MS स्पैन',
    },
    keywords: 'ms spans shuttering beam support സ്പാൻ എംഎസ് स्पैन',
  },
  {
    slug: 'aluminium-formwork',
    category: 'scaffolding',
    name: {
      ml: 'അലുമിനിയം ഫോംവർക്ക് (മൈവാൻ)',
      en: 'Aluminium Formwork (Mivan)',
      hi: 'एल्युमीनियम फॉर्मवर्क (माइवन)',
    },
    use: {
      ml: 'ഫ്ലാറ്റുകളിലും വലിയ പ്രോജക്ടുകളിലും അതിവേഗ കോൺക്രീറ്റ് വാർക്കൽ',
      en: 'Monolithic fast-cycle aluminium formwork for towers',
      hi: 'बहुमंजिला इमारतों में तेज ढलाई के लिए एल्युमीनियम फॉर्मवर्क',
    },
    keywords: 'aluminium formwork mivan shuttering അലുമിനിയം ഫോംവർക്ക് മൈവാൻ एल्युमीनियम फॉर्मवर्क',
  },
  {
    slug: 'ladder-platforms',
    category: 'scaffolding',
    name: {
      ml: 'ലേഡർ പ്ലാറ്റ്‌ഫോമുകൾ (മൊബൈൽ ടവർ)',
      en: 'Ladder Platforms',
      hi: 'लैडर प्लेटफॉर्म (मोबाइल टावर)',
    },
    use: {
      ml: 'ഇലക്ട്രിക്കൽ, സീലിംഗ്, പെയിന്റിംഗ് ജോലികൾക്ക് വീലുള്ള ടവർ',
      en: 'Aluminium mobile scaffold towers & extension ladders',
      hi: 'इलेक्ट्रिकल और सीलिंग काम के लिए मोबाइल टावर',
    },
    keywords: 'ladder platforms aluminium tower mobile scaffold ലേഡർ ഏണി ടവർ लैडर टावर',
  },
  {
    slug: 'safety-nets',
    category: 'scaffolding',
    name: {
      ml: 'സേഫ്റ്റി നെറ്റുകൾ',
      en: 'Safety Nets',
      hi: 'सेफ्टी नेट',
    },
    use: {
      ml: 'കെട്ടിടത്തിന് ചുറ്റും തൊഴിലാളികളുടെയും വഴിയാത്രക്കാരുടെയും സുരക്ഷയ്ക്ക്',
      en: 'Fall-arrest & debris containment site safety nets',
      hi: 'इमारत के चारों ओर सुरक्षा और मलबा रोकने का जाल',
    },
    keywords: 'safety nets green shade construction protection സേഫ്റ്റി നെറ്റ് സുരക്ഷാ വല सेफ्टी नेट',
  },

  // =========================================================================
  // 12. SURVEY & TESTING
  // =========================================================================
  {
    slug: 'total-station',
    category: 'survey',
    name: {
      ml: 'ടോട്ടൽ സ്റ്റേഷൻ സർവേ',
      en: 'Total Station',
      hi: 'टोटल स्टेशन सर्वे',
    },
    use: {
      ml: 'പ്ലോട്ട് അളക്കൽ, കോണ്ടൂർ മാപ്പ്, ബിൽഡിംഗ് ലേഔട്ട് മാർക്കിംഗ്',
      en: 'High-accuracy land boundary, contour & layout survey',
      hi: 'जमीन की सटीक नाप, बाउंड्री और लेआउट मार्किंग',
    },
    keywords: 'total station land survey boundary layout ടോട്ടൽ സ്റ്റേഷൻ സർവേ टोटल स्टेशन सर्वे',
  },
  {
    slug: 'auto-level',
    category: 'survey',
    name: {
      ml: 'ഓട്ടോ ലെവൽ',
      en: 'Auto Level',
      hi: 'ऑटो लेवल',
    },
    use: {
      ml: 'റോഡ്, ഡ്രെയിനേജ്, ഫൗണ്ടേഷൻ ലെവൽ കൃത്യമായി പരിശോധിക്കാൻ',
      en: 'Site elevation, plinth level & slope checking',
      hi: 'रोड, नाली और नींव के सही लेवल की जांच',
    },
    keywords: 'auto level dumpy level elevation survey ഓട്ടോ ലെവൽ ऑटो लेवल',
  },
  {
    slug: 'theodolite',
    category: 'survey',
    name: {
      ml: 'തിയോഡോലൈറ്റ്',
      en: 'Theodolite',
      hi: 'थियोडोलाइट',
    },
    use: {
      ml: 'കെട്ടിടത്തിന്റെയും പാലങ്ങളുടെയും കൃത്യമായ ആംഗിൾ അളക്കാൻ',
      en: 'Precision horizontal & vertical angle alignment',
      hi: 'इमारत और पुल के सटीक कोण की माप',
    },
    keywords: 'theodolite angle alignment survey തിയോഡോലൈറ്റ് थियोडोलाइट',
  },
  {
    slug: 'dgps',
    category: 'survey',
    name: {
      ml: 'DGPS സർവേ',
      en: 'DGPS',
      hi: 'DGPS सर्वे',
    },
    use: {
      ml: 'വലിയ എസ്റ്റേറ്റുകളും ഹൈവേ അലൈൻമെന്റും കൃത്യമായി മാപ്പ് ചെയ്യാൻ',
      en: 'Centimetre-accurate satellite survey for large estates',
      hi: 'बड़ी जमीन और हाईवे के लिए सैटेलाइट DGPS सर्वे',
    },
    keywords: 'dgps rtk gps land survey satellite ഡിജിപിഎസ് സർവേ डीजीपीएस सर्वे',
  },
  {
    slug: 'drone-survey',
    category: 'survey',
    name: {
      ml: 'ഡ്രോൺ സർവേ',
      en: 'Drone Survey',
      hi: 'ड्रोन सर्वे',
    },
    use: {
      ml: 'ഏരിയൽ മാപ്പിംഗ്, ക്വാറി വോളിയം അളവ്, പ്രോജക്ട് പുരോഗതി',
      en: 'Aerial topographic mapping, quarry volume & site progress',
      hi: 'हवाई मैपिंग, खदान माप और प्रोजेक्ट निगरानी',
    },
    keywords: 'drone survey aerial uav mapping lidar ഡ്രോൺ സർവേ ड्रोन सर्वे',
  },
  {
    slug: 'rebound-hammer',
    category: 'survey',
    name: {
      ml: 'റീബൗണ്ട് ഹാമർ (NDT ടെസ്റ്റ്)',
      en: 'Rebound Hammer',
      hi: 'रिबाउंड हैमर (NDT टेस्ट)',
    },
    use: {
      ml: 'പൊളിക്കാതെ തന്നെ കോൺക്രീറ്റിന്റെ ബലം പരിശോധിക്കാൻ',
      en: 'Non-destructive concrete compressive strength testing',
      hi: 'बिना तोड़े कंक्रीट की मजबूती की जांच',
    },
    keywords: 'rebound hammer schmidt ndt concrete strength റീബൗണ്ട് ഹാമർ रिबाउंड हैमर',
  },
  {
    slug: 'concrete-cube-testing',
    category: 'survey',
    name: {
      ml: 'കോൺക്രീറ്റ് ക്യൂബ് ടെസ്റ്റിംഗ് മെഷീൻ (CTM)',
      en: 'Concrete Cube Testing',
      hi: 'कंक्रीट क्यूब टेस्टिंग',
    },
    use: {
      ml: 'വാർത്ത കോൺക്രീറ്റ് ക്യൂബുകളുടെ 7 / 28 ദിവസത്തെ ക്വാളിറ്റി ടെസ്റ്റ്',
      en: 'Certified compressive strength testing of site concrete cubes',
      hi: 'कंक्रीट क्यूब की लैब और साइट मजबूती जांच',
    },
    keywords: 'concrete cube testing ctm lab strength ക്യൂബ് ടെസ്റ്റിംഗ് क्यूब टेस्टिंग',
  },

  // =========================================================================
  // 13. LAND, AGRICULTURE & CLEARING
  // =========================================================================
  {
    slug: 'tractor-rotavator',
    category: 'land',
    name: {
      ml: 'റോട്ടവേറ്റർ ട്രാക്ടർ',
      en: 'Tractor with Rotavator',
      hi: 'रोटावेटर ट्रैक्टर',
    },
    use: {
      ml: 'കൃഷിഭൂമി ഉഴാനും കളകൾ നീക്കി നിലമൊരുക്കാനും',
      en: 'Tilling farmland, mixing soil & weed clearing',
      hi: 'खेत की जुताई और मिट्टी तैयार करने के लिए',
    },
    keywords: 'tractor rotavator ploughing farming agriculture റോട്ടവേറ്റർ ട്രാക്ടർ ഉഴവ് रोटावेटर ट्रैक्टर',
  },
  {
    slug: 'power-tiller',
    category: 'land',
    name: {
      ml: 'പവർ ടില്ലർ',
      en: 'Power Tiller',
      hi: 'पावर टिलर',
    },
    use: {
      ml: 'ചെറിയ കൃഷിയിടങ്ങളിലും തെങ്ങിൻ തോപ്പുകളിലും ഇടയിളക്കാൻ',
      en: 'Compact soil tilling for coconut groves & small plots',
      hi: 'छोटे खेतों और बागानों की जुताई',
    },
    keywords: 'power tiller kubota vst farming പവർ ടില്ലർ കൃഷി पावर टिलर',
  },
  {
    slug: 'land-levelling-tractor',
    category: 'land',
    name: {
      ml: 'ലാൻഡ് ലെവലിംഗ് ട്രാക്ടർ',
      en: 'Land Levelling Tractor',
      hi: 'लैंड लेवलिंग ट्रैक्टर',
    },
    use: {
      ml: 'പറമ്പും കൃഷിഭൂമിയും നിരപ്പാക്കി ഒരുക്കാൻ',
      en: 'Levelling house plots, rubber estates & paddy lands',
      hi: 'प्लॉट और खेती की जमीन को समतल करना',
    },
    keywords: 'land levelling tractor blade scraper ലാൻഡ് ലെവലിംഗ് ട്രാക്ടർ जमीन समतल ट्रैक्टर',
  },
  {
    slug: 'paddy-field-excavator',
    category: 'land',
    name: {
      ml: 'പാടം എക്സ്കവേറ്റർ (വൈഡ് ട്രാക്ക്)',
      en: 'Paddy Field Excavator',
      hi: 'धान खेत एक्सकेवेटर (वाइड ट्रैक)',
    },
    use: {
      ml: 'നെൽപ്പാടങ്ങളിലും ബണ്ടുകളിലും താഴ്ന്നുപോകാതെ പണിയെടുക്കാൻ',
      en: 'Wide-shoe swamp excavator for paddy bunds & canals',
      hi: 'गीले खेतों और मेड़ बनाने के लिए चौड़े ट्रैक वाली पोकलेन',
    },
    keywords: 'paddy field excavator swamp wide track bund പാടം ഹിറ്റാച്ചി ബണ്ട് धान खेत एक्सकेवेटर',
  },
  {
    slug: 'clamshell-well-pond-digging',
    category: 'land',
    name: {
      ml: 'ക്ലാംഷെൽ കിണർ & കുളം കുഴിക്കൽ',
      en: 'Clamshell Well & Pond Digging',
      hi: 'क्लैमशेल कुआँ व तालाब खुदाई',
    },
    use: {
      ml: 'ആഴമുള്ള കിണറുകളും കുളങ്ങളും വേഗത്തിൽ കുഴിച്ചെടുക്കാൻ',
      en: 'Vertical clamshell excavation for farm ponds & open wells',
      hi: 'गहरे कुएं और तालाब की सीधी खुदाई',
    },
    keywords: 'clamshell well pond digging excavation ക്ലാംഷെൽ കിണർ കുളം क्लैमशेल तालाब खुदाई',
  },
  {
    slug: 'land-clearing-tree-uprooting',
    category: 'land',
    name: {
      ml: 'കാട് വെട്ടലും മരക്കുറ്റി പിഴുതെടുക്കലും',
      en: 'Land Clearing / Tree Uprooting',
      hi: 'जमीन सफाई / पेड़ उखाड़ना',
    },
    use: {
      ml: 'കാടുപിടിച്ച പറമ്പുകൾ തെളിച്ച് വീടുപണിക്ക് ഒരുക്കാൻ',
      en: 'Clearing overgrown plots, bush & uprooting roots',
      hi: 'झाड़ी साफ करना और पेड़ों की जड़ें उखाड़ना',
    },
    keywords: 'land clearing tree uprooting bush plot cleaning കാട് വെട്ടൽ പറമ്പ് തെളിക്കൽ जमीन सफाई',
  },
  {
    slug: 'rubber-replanting-land-prep',
    category: 'land',
    name: {
      ml: 'റബ്ബർ റീപ്ലാന്റിംഗ് നിലമൊരുക്കൽ',
      en: 'Rubber Replanting Land Preparation',
      hi: 'रबर बागान जमीन तैयारी',
    },
    use: {
      ml: 'പഴയ റബ്ബർ മരങ്ങളുടെ കുറ്റി നീക്കി പ്ലാറ്റ്‌ഫോമും കുഴിയും ഒരുക്കാൻ',
      en: 'Terracing, stump removal & pitting for rubber replanting',
      hi: 'रबर बागान की सफाई, ठूंठ हटाना और गड्ढे बनाना',
    },
    keywords: 'rubber replanting land preparation pit terrace റബ്ബർ റീപ്ലാന്റിംഗ് തോട്ടം रबर बागान',
  },
  {
    slug: 'pond-tank-desilting',
    category: 'land',
    name: {
      ml: 'കുളം / ടാങ്ക് ചളി നീക്കൽ (ഡീസിൽറ്റിംഗ്)',
      en: 'Pond / Tank Desilting',
      hi: 'तालाब / टैंक की गाद सफाई',
    },
    use: {
      ml: 'പഴയ കുളങ്ങളും ജലാശയങ്ങളും ആഴം കൂട്ടി വൃത്തിയാക്കാൻ',
      en: 'Removing silt & deepening ponds and temple tanks',
      hi: 'तालाबों से गाद निकालकर गहरा करना',
    },
    keywords: 'pond tank desilting cleaning silt removal കുളം വൃത്തിയാക്കൽ ചളി നീക്കൽ तालाब सफाई',
  },

  // =========================================================================
  // 14. SPECIAL / HEAVY (ON REQUEST)
  // =========================================================================
  {
    slug: 'pipe-laying-machine',
    category: 'special',
    name: {
      ml: 'പൈപ്പ്-ലേയിംഗ് മെഷീൻ (സൈഡ് ബൂം)',
      en: 'Pipe-Laying Machine',
      hi: 'पाइप-लेइंग मशीन',
    },
    use: {
      ml: 'വലിയ കുടിവെള്ള-ഗ്യാസ് പൈപ്പ് ലൈനുകൾ ചാലിലേക്ക് ഇറക്കാൻ',
      en: 'Side-boom lowering for heavy utility & gas pipelines',
      hi: 'बड़ी पानी और गैस पाइपलाइन बिछाने की मशीन',
    },
    keywords: 'pipe laying sideboom pipeline gail water പൈപ്പ് ലേയിംഗ് पाइप लेइंग',
  },
  {
    slug: 'horizontal-directional-drill',
    category: 'special',
    name: {
      ml: 'ഹൊറിസോണ്ടൽ ഡയറക്ഷണൽ ഡ്രിൽ (HDD)',
      en: 'Horizontal Directional Drill (HDD)',
      hi: 'हॉरिजॉन्टल डायरेक्शनल ड्रिल (HDD)',
    },
    use: {
      ml: 'റോഡ് കുഴിക്കാതെ അടിയിലൂടെ കേബിളും പൈപ്പും കടത്തിവിടാൻ',
      en: 'Trenchless underground road-crossing boring for pipes/cables',
      hi: 'सड़क खोदे बिना नीचे से पाइप और केबल डालना',
    },
    keywords: 'horizontal directional drill hdd trenchless road crossing എച്ച്ഡിഡി ഡ്രിൽ एचडीडी ड्रिल',
  },
  {
    slug: 'dredger',
    category: 'special',
    name: {
      ml: 'ഡ്രെഡ്ജർ',
      en: 'Dredger',
      hi: 'ड्रेजर',
    },
    use: {
      ml: 'കായലുകളിലും തുറമുഖങ്ങളിലും ആഴം കൂട്ടാനും മണൽ നീക്കാനും',
      en: 'Backwater, river & harbour channel deepening',
      hi: 'नदी, बैकवॉटर और बंदरगाह को गहरा करने के लिए',
    },
    keywords: 'dredger cutter suction backwater harbour ഡ്രെഡ്ജർ ड्रेजर',
  },
  {
    slug: 'barge-pontoon-crane',
    category: 'special',
    name: {
      ml: 'ബാർജ് / പോണ്ടൂൺ ക്രെയിൻ',
      en: 'Barge / Pontoon Crane',
      hi: 'बार्ज / पोंटून क्रेन',
    },
    use: {
      ml: 'വെള്ളത്തിന് മുകളിൽ നിന്നുകൊണ്ട് പാലം പണിയും ലിഫ്റ്റിംഗും',
      en: 'Marine lifting & bridge piling on backwaters & rivers',
      hi: 'पानी के ऊपर से पुल निर्माण और हैवी लिफ्टिंग',
    },
    keywords: 'barge pontoon floating crane marine bridge ബാർജ് ക്രെയിൻ പോണ്ടൂൺ बार्ज क्रेन',
  },
  {
    slug: 'sand-dredging-pump',
    category: 'special',
    name: {
      ml: 'സാൻഡ് ഡ്രെഡ്ജിംഗ് പമ്പ്',
      en: 'Sand Dredging Pump',
      hi: 'सैंड ड्रेजिंग पंप',
    },
    use: {
      ml: 'പുഴകളിൽ നിന്നും ഡാമുകളിൽ നിന്നും മണലും ചെളിയും പമ്പ് ചെയ്യാൻ',
      en: 'Heavy-duty slurry & sand pumping from reservoirs',
      hi: 'नदी और डैम से रेत व गाद निकालने का पंप',
    },
    keywords: 'sand dredging pump slurry river dam സാൻഡ് ഡ്രെഡ്ജിംഗ് പമ്പ് सैंड ड्रेजिंग पंप',
  },
  {
    slug: 'tunnel-support-equipment',
    category: 'special',
    name: {
      ml: 'ടണൽ സപ്പോർട്ട് ഉപകരണങ്ങൾ',
      en: 'Tunnel Support Equipment',
      hi: 'टनल सपोर्ट उपकरण',
    },
    use: {
      ml: 'തുരങ്ക നിർമ്മാണത്തിനുള്ള റോക്ക് ബോൾട്ടിംഗും സപ്പോർട്ട് മെഷീനുകളും',
      en: 'Specialized underground tunnelling & rock support machinery',
      hi: 'सुरंग निर्माण के लिए विशेष रॉक सपोर्ट मशीनें',
    },
    keywords: 'tunnel support equipment jumbo shotcrete underground ടണൽ മെഷീൻ टनल उपकरण',
  },
];

export const FEATURED_MACHINES: MachineItem[] = MACHINES.filter((m) => m.featured).sort(
  (a, b) => (a.featuredOrder ?? 99) - (b.featuredOrder ?? 99)
);
