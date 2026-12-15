import { Lang } from '../utils/whatsapp';

export interface HomeTranslation {
  meta: {
    title: string;
    description: string;
    ogLocale: string;
  };
  skipToContent: string;
  langPicker: {
    title: string;
    subtitle: string;
    continueHint: string;
  };
  nav: {
    machines: string;
    howItWorks: string;
    owners: string;
    kerala: string;
    faq: string;
    bookCta: string;
    menuOpen: string;
    menuClose: string;
    backHome: string;
  };
  hero: {
    headline: string;
    subline: string;
    needMachineCta: string;
    ownMachineCta: string;
    callCta: string;
    coverageNote: string;
    imageAlt: string;
  };
  featured: {
    eyebrow: string;
    title: string;
    subtitle: string;
    tapToBook: string;
    viewAllTitle: string;
    viewAllSubtitle: string;
    viewAllCta: string;
  };
  catalogue: {
    metaTitle: string;
    metaDescription: string;
    eyebrow: string;
    title: string;
    subtitle: string;
    searchPlaceholder: string;
    searchClear: string;
    allCategories: string;
    machineCountSuffix: string;
    otherCardTitle: string;
    otherCardSubtitle: string;
    otherCardCta: string;
    noResultsTitle: string;
    noResultsHint: string;
    bookMachineAction: string;
  };
  howItWorks: {
    eyebrow: string;
    title: string;
    subtitle: string;
    imageAlt: string;
    steps: Array<{
      number: string;
      title: string;
      description: string;
    }>;
    phone: {
      headerName: string;
      headerStatus: string;
      step1User: string;
      step1Bot: string;
      step2PinTitle: string;
      step2PinSub: string;
      step2Bot: string;
      step3Header: string;
      step3Offers: Array<{
        machine: string;
        distance: string;
        rate: string;
        note: string;
      }>;
      step4ConfirmedTitle: string;
      step4ConfirmedBody: string;
      step4BillNote: string;
      inputPlaceholder: string;
    };
  };
  owners: {
    eyebrow: string;
    transitionLabel: string;
    title: string;
    subtitle: string;
    cta: string;
    nightAlt: string;
    dayAlt: string;
    benefits: Array<{
      title: string;
      description: string;
    }>;
  };
  why: {
    eyebrow: string;
    title: string;
    subtitle: string;
    imageAlt: string;
    pillars: Array<{
      title: string;
      description: string;
    }>;
  };
  keralaMap: {
    eyebrow: string;
    title: string;
    subtitle: string;
    tapHint: string;
    bookInDistrict: string;
    imageAlt: string;
    listHeading: string;
  };
  faq: {
    eyebrow: string;
    title: string;
    subtitle: string;
    items: Array<{
      q: string;
      a: string;
    }>;
  };
  finalCta: {
    title: string;
    subtitle: string;
    needMachineCta: string;
    ownMachineCta: string;
    callCta: string;
    qrCustomerLabel: string;
    qrOwnerLabel: string;
    qrHint: string;
    imageAlt: string;
  };
  footer: {
    tagline: string;
    servingKerala: string;
    contactHeading: string;
    linksHeading: string;
    legalHeading: string;
    privacy: string;
    terms: string;
    dataDeletion: string;
    poweredBy: string;
    copyright: string;
    addressLabel: string;
  };
  floatingWa: {
    label: string;
    ariaLabel: string;
  };
}

export const T: Record<Lang, HomeTranslation> = {
  ml: {
    meta: {
      title: 'യന്ത്രം (Yanthram) — ഏത് മെഷീനും, കേരളത്തിൽ എവിടെയും വാട്സാപ്പിൽ ബുക്ക് ചെയ്യൂ',
      description:
        'കേരളത്തിലെ 14 ജില്ലകളിലും JCB, ഹിറ്റാച്ചി, ടിപ്പർ, ക്രെയിൻ, കോൺക്രീറ്റ് മിക്സർ തുടങ്ങി ഏത് കൺസ്ട്രക്ഷൻ മെഷീനും വാട്സാപ്പിൽ ബുക്ക് ചെയ്യാം.',
      ogLocale: 'ml_IN',
    },
    skipToContent: 'പ്രധാന ഭാഗത്തേക്ക് പോകുക',
    langPicker: {
      title: 'നിങ്ങളുടെ ഭാഷ തിരഞ്ഞെടുക്കൂ',
      subtitle: 'കേരളത്തിലെ 14 ജില്ലകളിലും കൺസ്ട്രക്ഷൻ മെഷീൻ ബുക്കിംഗ്',
      continueHint: 'ഭാഷ തിരഞ്ഞെടുത്ത് തുടരാം',
    },
    nav: {
      machines: 'മെഷീനുകൾ',
      howItWorks: 'എങ്ങനെ ബുക്ക് ചെയ്യാം',
      owners: 'മെഷീൻ ഉടമകൾക്ക്',
      kerala: '14 ജില്ലകൾ',
      faq: 'സംശയങ്ങൾ',
      bookCta: 'വാട്സാപ്പിൽ ബുക്ക് ചെയ്യൂ',
      menuOpen: 'മെനു തുറക്കുക',
      menuClose: 'മെനു അടയ്ക്കുക',
      backHome: 'ഹോം പേജിലേക്ക് മടങ്ങുക',
    },
    hero: {
      headline: 'ഏത് മെഷീനും, കേരളത്തിൽ എവിടെയും — വാട്സാപ്പിൽ ബുക്ക് ചെയ്യൂ',
      subline:
        'JCB, ഹിറ്റാച്ചി, ടിപ്പർ, ക്രെയിൻ മുതൽ ചെറിയ സൈറ്റ് ടൂളുകൾ വരെ. നിങ്ങളുടെ സൈറ്റിന് അടുത്തുള്ള വെരിഫൈഡ് ഉടമകളിൽ നിന്ന് ഏകദേശം 20 മിനിറ്റിൽ ഓഫറുകൾ നേടാം.',
      needMachineCta: 'എനിക്ക് ഒരു മെഷീൻ വേണം',
      ownMachineCta: 'എന്റെ മെഷീൻ രജിസ്റ്റർ ചെയ്യണം',
      callCta: 'വിളിക്കുക: +91 93602 41903',
      coverageNote: 'കേരളത്തിലെ 14 ജില്ലകളിലും · ഉടമയ്ക്ക് നേരിട്ട് പണം നൽകാം · 20 മിനിറ്റിൽ ഓഫറുകൾ',
      imageAlt: 'കേരളത്തിലെ ചുവന്ന മണ്ണുള്ള വീടുപണി സൈറ്റിൽ തെങ്ങുകൾക്ക് നടുവിൽ മണ്ണെടുക്കുന്ന മഞ്ഞ JCB ബാക്ക്ഹോ ലോഡർ',
    },
    featured: {
      eyebrow: 'കൂടുതൽ ആവശ്യമുള്ള മെഷീനുകൾ',
      title: 'ഏറ്റവും കൂടുതൽ ബുക്ക് ചെയ്യുന്ന 12 മെഷീനുകൾ',
      subtitle: 'ആവശ്യമുള്ള മെഷീനിൽ ടാപ്പ് ചെയ്താൽ ഉടൻ വാട്സാപ്പിൽ ബുക്കിംഗ് തുടങ്ങാം.',
      tapToBook: 'വാട്സാപ്പിൽ ചോദിക്കൂ',
      viewAllTitle: 'മറ്റേതെങ്കിലും മെഷീൻ വേണോ? 14 വിഭാഗങ്ങളിലായി 110+ മെഷീനുകൾ',
      viewAllSubtitle: 'ബോർവെൽ റിഗ്, പൈലിംഗ്, സ്കാഫോൾഡിംഗ്, സർവേ, ക്രെയിനുകൾ, ചെറിയ ടൂളുകൾ വരെ സമ്പൂർണ്ണ കാറ്റലോഗിൽ കാണാം.',
      viewAllCta: 'എല്ലാ മെഷീനുകളും കാണൂ',
    },
    catalogue: {
      metaTitle: 'എല്ലാ മെഷീനുകളും — യന്ത്രം (Yanthram)',
      metaDescription: '14 വിഭാഗങ്ങളിലായി കേരളത്തിലെ എല്ലാ കൺസ്ട്രക്ഷൻ മെഷീനുകളും തിരഞ്ഞ് വാട്സാപ്പിൽ ബുക്ക് ചെയ്യാം.',
      eyebrow: 'സമ്പൂർണ്ണ കാറ്റലോഗ്',
      title: 'എല്ലാ കൺസ്ട്രക്ഷൻ മെഷീനുകളും ഒരിടത്ത്',
      subtitle: 'മലയാളത്തിലോ ഇംഗ്ലീഷിലോ ഹിന്ദിയിലോ മെഷീന്റെ പേര് ടൈപ്പ് ചെയ്ത് തിരയാം — JCB, ഹിറ്റാച്ചി, ടോറസ്, അജാക്സ്, ഹൈഡ്ര...',
      searchPlaceholder: 'മെഷീൻ തിരയൂ... (ഉദാ: JCB, ഹിറ്റാച്ചി, ടിപ്പർ, അജാക്സ്)',
      searchClear: 'തിരയൽ മായ്ക്കുക',
      allCategories: 'എല്ലാ വിഭാഗങ്ങളും',
      machineCountSuffix: 'മെഷീനുകൾ',
      otherCardTitle: 'മറ്റേതെങ്കിലും മെഷീൻ വേണോ?',
      otherCardSubtitle: 'ലിസ്റ്റിൽ കാണാത്ത ഏത് മെഷീനും ഞങ്ങളോട് വാട്സാപ്പിൽ ചോദിക്കാം.',
      otherCardCta: 'വാട്സാപ്പിൽ ചോദിക്കൂ',
      noResultsTitle: 'ഈ പേരിൽ മെഷീൻ ലിസ്റ്റിൽ കണ്ടില്ല',
      noResultsHint: 'സാരമില്ല — ആവശ്യമുള്ള മെഷീന്റെ പേര് വാട്സാപ്പിൽ അയച്ചാൽ അടുത്തുള്ള ഉടമയെ കണ്ടെത്തി തരാം.',
      bookMachineAction: 'ബുക്ക് ചെയ്യൂ',
    },
    howItWorks: {
      eyebrow: 'വളരെ എളുപ്പം',
      title: 'വാട്സാപ്പിൽ 4 സ്റ്റെപ്പിൽ മെഷീൻ സൈറ്റിലെത്തും',
      subtitle: 'ആപ്പ് ഡൗൺലോഡ് ചെയ്യേണ്ട, നീളൻ ഫോമുകൾ പൂരിപ്പിക്കേണ്ട. സാധാരണ വാട്സാപ്പ് ചാറ്റ് മതി.',
      imageAlt: 'കേരളത്തിലെ ഇരുനില വീടുപണി സൈറ്റിൽ ഹിറ്റാച്ചിയും അജാക്സ് കോൺക്രീറ്റ് മിക്സറും ഒരുമിച്ച് പണിയെടുക്കുന്നു',
      steps: [
        {
          number: '01',
          title: 'എന്താണ് പണി എന്ന് പറയൂ',
          description: 'ഏത് മെഷീൻ വേണം, എത്ര മണിക്കൂർ അല്ലെങ്കിൽ എത്ര ദിവസത്തേക്ക് വേണം എന്ന് വാട്സാപ്പിൽ അയക്കുക.',
        },
        {
          number: '02',
          title: 'സൈറ്റ് ലൊക്കേഷൻ പിൻ അയക്കൂ',
          description: 'വാട്സാപ്പിൽ സൈറ്റിന്റെ ലൊക്കേഷൻ പിൻ ഷെയർ ചെയ്യുക — തൊട്ടടുത്തുള്ള ഉടമകളെ ഞങ്ങൾ ഉടൻ ബന്ധപ്പെടും.',
        },
        {
          number: '03',
          title: '20 മിനിറ്റിൽ ഓഫറുകൾ താരതമ്യം ചെയ്യൂ',
          description: 'അടുത്തുള്ള വെരിഫൈഡ് മെഷീൻ ഉടമകൾ നിരക്കും ലഭ്യതയും അയക്കും. നിങ്ങൾക്ക് ഏറ്റവും അനുയോജ്യമായത് തിരഞ്ഞെടുക്കാം.',
        },
        {
          number: '04',
          title: 'മെഷീൻ എത്തും — ഉടമയ്ക്ക് നേരിട്ട് പണം നൽകാം',
          description: 'ഓപ്പറേറ്ററോടെയോ അല്ലാതെയോ മെഷീൻ സൈറ്റിലെത്തും. പണി കഴിഞ്ഞാൽ ലോഗ്ഷീറ്റോടെ വ്യക്തമായ ബിൽ ലഭിക്കും; പണം ഉടമയ്ക്ക് നേരിട്ട് നൽകാം.',
        },
      ],
      phone: {
        headerName: 'യന്ത്രം (Yanthram)',
        headerStatus: 'വാട്സാപ്പ് ബുക്കിംഗ്',
        step1User: 'നാളെ രാവിലെ 8 മണിക്ക് ഒരു JCB വേണം, ഫൗണ്ടേഷൻ കുഴിക്കാനാണ്.',
        step1Bot: 'ശരി! സൈറ്റിന്റെ വാട്സാപ്പ് ലൊക്കേഷൻ പിൻ അയക്കാമോ?',
        step2PinTitle: 'സൈറ്റ് ലൊക്കേഷൻ ഷെയർ ചെയ്തു',
        step2PinSub: 'കാക്കനാട്, എറണാകുളം',
        step2Bot: 'അടുത്തുള്ള വെരിഫൈഡ് JCB ഉടമകളിലേക്ക് അയച്ചിട്ടുണ്ട്. 20 മിനിറ്റിനുള്ളിൽ ഓഫറുകൾ വരും.',
        step3Header: 'നിങ്ങളുടെ സൈറ്റിന് അടുത്ത് നിന്ന് 3 ഓഫറുകൾ:',
        step3Offers: [
          {
            machine: 'JCB 3DX ബാക്ക്ഹോ ലോഡർ',
            distance: '3.2 കി.മീ അകലെ',
            rate: 'മണിക്കൂർ നിരക്ക് · ഓപ്പറേറ്റർ ഉൾപ്പെടെ',
            note: 'നാളെ 7:45 AM-ന് എത്താം',
          },
          {
            machine: 'JCB 3DX എക്സ്ട്രാ',
            distance: '5.1 കി.മീ അകലെ',
            rate: 'മണിക്കൂർ നിരക്ക് · ഓപ്പറേറ്റർ ഉൾപ്പെടെ',
            note: 'നാളെ 8:00 AM-ന് എത്താം',
          },
          {
            machine: 'മിനി എക്സ്കവേറ്റർ + ബ്രേക്കർ',
            distance: '6.4 കി.മീ അകലെ',
            rate: 'ദിവസ നിരക്ക് · ഡീസൽ പ്രത്യേകമായി',
            note: 'നാളെ 8:15 AM-ന് എത്താം',
          },
        ],
        step4ConfirmedTitle: 'ബുക്കിംഗ് കൺഫേം ആയി',
        step4ConfirmedBody: 'ഉടമയുടെയും ഓപ്പറേറ്ററുടെയും നമ്പർ ഷെയർ ചെയ്തു. നാളെ രാവിലെ 7:45-ന് മെഷീൻ സൈറ്റിലെത്തും.',
        step4BillNote: 'പണി കഴിഞ്ഞാൽ മണിക്കൂർ ലോഗ്ഷീറ്റോടെ ബിൽ ലഭിക്കും — ഉടമയ്ക്ക് നേരിട്ട് പെയ്മെന്റ്.',
        inputPlaceholder: 'സന്ദേശം ടൈപ്പ് ചെയ്യൂ...',
      },
    },
    owners: {
      eyebrow: 'മെഷീൻ ഉടമകൾക്കായി',
      transitionLabel: 'വെറുതെ കിടക്കുന്ന ദിവസങ്ങൾ → വരുമാനമുള്ള ദിവസങ്ങൾ',
      title: 'യാർഡിൽ മെഷീൻ വെറുതെ കിടക്കേണ്ട — അടുത്തുള്ള സൈറ്റുകളിൽ പണി നേടൂ',
      subtitle:
        'യന്ത്രം സ്വന്തമായി മെഷീനുകൾ വാങ്ങുന്നില്ല. കേരളത്തിലെ വിശ്വസ്തരായ മെഷീൻ ഉടമകളെ സൈറ്റ് കരാറുകാരുമായി നേരിട്ട് ബന്ധിപ്പിക്കുന്നു.',
      cta: 'എന്റെ മെഷീൻ രജിസ്റ്റർ ചെയ്യണം',
      nightAlt: 'രാത്രിയിൽ കേരളത്തിലെ ഗ്രാമീണ യാർഡിൽ വെറുതെ പാർക്ക് ചെയ്തിരിക്കുന്ന മഞ്ഞ എക്സ്കവേറ്റർ',
      dayAlt: 'പുലർച്ചെ സൂര്യോദയത്തിൽ പണിക്ക് തയ്യാറായി നിൽക്കുന്ന കേരളത്തിലെ യാർഡിലെ മഞ്ഞ എക്സ്കവേറ്റർ',
      benefits: [
        {
          title: 'വെറുതെ കിടക്കുന്ന ദിവസങ്ങൾ നിറയ്ക്കാം',
          description: 'പണിയില്ലാത്ത ദിവസങ്ങളിൽ നിങ്ങളുടെ പ്രദേശത്തെ പുതിയ സൈറ്റ് ബുക്കിംഗുകൾ വാട്സാപ്പിൽ ലഭിക്കും.',
        },
        {
          title: 'യാർഡിന് അടുത്തുള്ള പണികൾ',
          description: 'ദൂരെ യാത്രയും ഡീസൽ ചെലവും കുറയ്ക്കാൻ നിങ്ങളുടെ പരിസരത്തെ സൈറ്റുകൾക്ക് മുൻഗണന.',
        },
        {
          title: 'നിരക്ക് നിങ്ങൾ തന്നെ തീരുമാനിക്കൂ',
          description: 'ഓരോ ബുക്കിംഗിനും നിങ്ങളുടെ മണിക്കൂർ/ദിവസ നിരക്കും ട്രാൻസ്പോർട്ട് ചാർജും നിങ്ങൾ തന്നെ നൽകാം.',
        },
        {
          title: 'രജിസ്ട്രേഷൻ സൗജന്യം',
          description: 'മെഷീൻ ചേർക്കാൻ രജിസ്ട്രേഷൻ ഫീസ് ഇല്ല. കൺഫേം ആയ ബുക്കിംഗുകൾക്ക് മാത്രം ചെറിയ ബുക്കിംഗ് ചാർജ്.',
        },
        {
          title: 'വെരിഫൈഡ് കസ്റ്റമർമാർ',
          description: 'ലൊക്കേഷൻ പിന്നും പണിയുടെ വിവരങ്ങളും ഉറപ്പാക്കിയ ശേഷമാണ് സൈറ്റ് വിവരങ്ങൾ കൈമാറുന്നത്.',
        },
        {
          title: 'വാട്സാപ്പിൽ വ്യക്തമായ സ്റ്റേറ്റ്മെന്റ്',
          description: 'എല്ലാ ബുക്കിംഗ് വിവരങ്ങളും കണക്കുകളും നിങ്ങളുടെ വാട്സാപ്പിൽ തന്നെ എളുപ്പം പരിശോധിക്കാം.',
        },
      ],
    },
    why: {
      eyebrow: 'എന്തുകൊണ്ട് യന്ത്രം',
      title: 'സൈറ്റിലെ പണി മുടങ്ങാതെ നടക്കാൻ വിശ്വസ്തമായ വഴി',
      subtitle: 'ഇടനിലക്കാരുടെ താമസമോ അവ്യക്തമായ കണക്കുകളോ ഇല്ലാതെ സുതാര്യമായ ബുക്കിംഗ്.',
      imageAlt: 'കേരളത്തിലെ പുതിയ റോഡ് പ്രോജക്ടിൽ അണിനിരന്ന എക്സ്കവേറ്റർ, ടിപ്പർ, റോളർ, ക്രെയിൻ',
      pillars: [
        {
          title: 'വെരിഫൈഡ് മെഷീൻ ഉടമകൾ',
          description: 'രജിസ്ട്രേഷൻ സമയത്ത് RC, ഇൻഷുറൻസ്, ഉടമയുടെ വിവരങ്ങൾ പരിശോധിച്ച ശേഷമാണ് ഉൾപ്പെടുത്തുന്നത്.',
        },
        {
          title: 'യഥാർത്ഥ മത്സര ഓഫറുകൾ',
          description: 'ഒരേ സൈറ്റിലേക്ക് അടുത്തുള്ള പല ഉടമകളിൽ നിന്ന് ഓഫറുകൾ കിട്ടുന്നതിനാൽ ന്യായമായ നിരക്ക് ഉറപ്പിക്കാം.',
        },
        {
          title: 'സുതാര്യമായ നിരക്കുകൾ',
          description: 'മണിക്കൂർ നിരക്ക്, മിനിമം സമയം, ഡീസൽ, ട്രെയിലർ ചാർജ് എന്നിവ ബുക്ക് ചെയ്യുന്നതിന് മുൻപ് തന്നെ വ്യക്തമാക്കും.',
        },
        {
          title: 'ലോഗ്ഷീറ്റോടെ ഫൈനൽ ബിൽ',
          description: 'പണി തുടങ്ങിയതും അവസാനിച്ചതുമായ സമയം രേഖപ്പെടുത്തിയ ലോഗ്ഷീറ്റും വ്യക്തമായ ബില്ലും ലഭിക്കും.',
        },
        {
          title: 'പണിക്ക് ശേഷം റേറ്റിംഗ് സംവിധാനം',
          description: 'കൃത്യനിഷ്ഠയും മെഷീന്റെ കണ്ടീഷനും ഓപ്പറേറ്ററുടെ പെരുമാറ്റവും അടിസ്ഥാനമാക്കി നല്ല ഉടമകളെ തിരഞ്ഞെടുക്കാൻ സഹായിക്കുന്നു.',
        },
        {
          title: 'മലയാളം, English, हिंदी സഹായം',
          description: 'സൈറ്റിലുള്ള കരാറുകാർക്കും ഓപ്പറേറ്റർമാർക്കും ഇതര സംസ്ഥാന തൊഴിലാളികൾക്കും മൂന്ന് ഭാഷയിലും സഹായം.',
        },
      ],
    },
    keralaMap: {
      eyebrow: 'കേരളം മുഴുവൻ സേവനം',
      title: 'കാസർഗോഡ് മുതൽ തിരുവനന്തപുരം വരെ 14 ജില്ലകളിലും',
      subtitle: 'നിങ്ങളുടെ ജില്ലയിൽ ടാപ്പ് ചെയ്താൽ ആ ജില്ലയിലേക്കുള്ള മെഷീൻ ബുക്കിംഗ് ഉടൻ വാട്സാപ്പിൽ തുറക്കും.',
      tapHint: 'ഏതെങ്കിലും ജില്ലയിൽ ടാപ്പ് ചെയ്യൂ',
      bookInDistrict: 'ഈ ജില്ലയിൽ മെഷീൻ ബുക്ക് ചെയ്യൂ',
      imageAlt: 'കേരളത്തിലെ പച്ചപ്പും കായലും തെങ്ങുകളും നടുവിലൂടെ പണിയുന്ന ചുവന്ന മൺറോഡിന്റെ ഏരിയൽ ദൃശ്യം',
      listHeading: 'ജില്ല തിരഞ്ഞെടുത്ത് വാട്സാപ്പിൽ ബുക്ക് ചെയ്യൂ',
    },
    faq: {
      eyebrow: 'പതിവ് സംശയങ്ങൾ',
      title: 'ബുക്ക് ചെയ്യുന്നതിന് മുൻപ് അറിയേണ്ട കാര്യങ്ങൾ',
      subtitle: 'ഡീസൽ, ഓപ്പറേറ്റർ, പെയ്മെന്റ്, ഉടമ രജിസ്ട്രേഷൻ എന്നിവയെക്കുറിച്ചുള്ള വ്യക്തമായ മറുപടികൾ.',
      items: [
        {
          q: 'ഡീസൽ ആരാണ് അടയ്ക്കേണ്ടത്?',
          a: 'ഓരോ ഓഫറിലും ഡീസൽ ഉൾപ്പെട്ടതാണോ അതോ കസ്റ്റമർ പ്രത്യേകം നൽകണമോ എന്ന് വ്യക്തമായി എഴുതിയിരിക്കും. സാധാരണയായി മണിക്കൂർ നിരക്കിൽ (JCB പോലെയുള്ളവ) ഡീസൽ ഉൾപ്പെടാറുണ്ട്; വലിയ എക്സ്കവേറ്ററുകൾക്കും ദിവസ/മാസ വാടകയ്ക്കും ഡീസൽ സൈറ്റിൽ നിന്ന് നൽകുന്ന രീതിയും ലഭ്യമാണ്.',
        },
        {
          q: 'ഓപ്പറേറ്റർ മെഷീനൊപ്പം ഉണ്ടാകുമോ?',
          a: 'അതെ, മിക്ക മെഷീനുകളും പരിചയസമ്പന്നനായ ഓപ്പറേറ്ററോടെയാണ് എത്തുന്നത്. ചെറിയ ടൂളുകൾ, ജനറേറ്റർ, സ്കാഫോൾഡിംഗ് എന്നിവ ഓപ്പറേറ്റർ ഇല്ലാതെയും വാടകയ്ക്ക് എടുക്കാം. ഓഫറിൽ ഇത് വ്യക്തമാക്കും.',
        },
        {
          q: 'മിനിമം മണിക്കൂർ എത്രയാണ്?',
          a: 'മെഷീനിന്റെ തരം അനുസരിച്ച് മിനിമം മണിക്കൂർ വ്യത്യാസപ്പെടും (സാധാരണയായി JCB-ക്ക് 2–4 മണിക്കൂർ അല്ലെങ്കിൽ ഷിഫ്റ്റ് അടിസ്ഥാനത്തിൽ). നിങ്ങൾക്ക് ലഭിക്കുന്ന ഓഫറിൽ മിനിമം മണിക്കൂർ മുൻകൂട്ടി കാണാം.',
        },
        {
          q: 'ട്രാൻസ്പോർട്ട് അല്ലെങ്കിൽ ട്രെയിലർ ചാർജ് ഉണ്ടാകുമോ?',
          a: 'ചക്രമുള്ള മെഷീനുകൾ (JCB, ടിപ്പർ) അടുത്തുള്ള സൈറ്റിലേക്ക് ചെറിയ റണ്ണിംഗ് ചാർജിൽ എത്തും. ചെയിൻ എക്സ്കവേറ്റർ, റോളർ തുടങ്ങിയവ ലോ-ബെഡ് ട്രെയിലറിൽ എത്തിക്കണമെങ്കിൽ ആ ഷിഫ്റ്റിംഗ് ചാർജ് ഓഫറിൽ പ്രത്യേകം വ്യക്തമാക്കും.',
        },
        {
          q: 'പണം എങ്ങനെയാണ് അടയ്ക്കേണ്ടത്?',
          a: 'പണി പൂർത്തിയായ ശേഷം ലോഗ്ഷീറ്റും ഫൈനൽ ബില്ലും പരിശോധിച്ച് നിങ്ങൾ മെഷീൻ ഉടമയ്ക്ക് നേരിട്ട് പണം (UPI / ക്യാഷ് / ബാങ്ക് ട്രാൻസ്ഫർ) നൽകിയാൽ മതി.',
        },
        {
          q: 'ബുക്കിംഗ് ക്യാൻസൽ ചെയ്യേണ്ടി വന്നാൽ എന്ത് ചെയ്യും?',
          a: 'മെഷീൻ യാർഡിൽ നിന്ന് പുറപ്പെടുന്നതിന് മുൻപ് വാട്സാപ്പിൽ അറിയിച്ചാൽ ബുക്കിംഗ് റദ്ദാക്കാം. മെഷീൻ സൈറ്റിലേക്ക് പുറപ്പെട്ട ശേഷമാണ് ക്യാൻസൽ ചെയ്യുന്നതെങ്കിൽ യാത്രാ ചെലവ് ബാധകമാകാം.',
        },
        {
          q: 'മെഷീൻ ഉടമകളെ എങ്ങനെയാണ് വെരിഫൈ ചെയ്യുന്നത്?',
          a: 'ഓരോ ഉടമയും രജിസ്റ്റർ ചെയ്യുമ്പോൾ മെഷീന്റെ RC, ഇൻഷുറൻസ്, ഫോട്ടോ, ഉടമയുടെ തിരിച്ചറിയൽ രേഖ എന്നിവ പരിശോധിച്ച ശേഷമാണ് യന്ത്രത്തിൽ ഉൾപ്പെടുത്തുന്നത്.',
        },
        {
          q: 'മെഷീൻ ഉടമകൾക്ക് രജിസ്ട്രേഷൻ സൗജന്യമാണോ?',
          a: 'അതെ, ഉടമകൾക്ക് മെഷീൻ രജിസ്റ്റർ ചെയ്യാൻ യാതൊരു ഫീസും ഇല്ല. യന്ത്രം വഴി ലഭിക്കുന്ന കൺഫേം ആയ ബുക്കിംഗുകൾക്ക് മാത്രമാണ് ചെറിയ ബുക്കിംഗ് ചാർജ് ഈടാക്കുന്നത്.',
        },
        {
          q: 'വെബ്സൈറ്റിൽ കാണാത്ത ഒരു മെഷീൻ ബുക്ക് ചെയ്യാൻ കഴിയുമോ?',
          a: 'തീർച്ചയായും. നിങ്ങൾക്ക് ആവശ്യമുള്ള മെഷീന്റെ പേരും പണിയുടെ വിവരവും വാട്സാപ്പിൽ അയക്കുക — കേരളത്തിലെ ഞങ്ങളുടെ ഉടമ ശൃംഖല വഴി അത് കണ്ടെത്തി തരാൻ ശ്രമിക്കും.',
        },
      ],
    },
    finalCta: {
      title: 'സൈറ്റിൽ മെഷീൻ വേണോ? ഇപ്പോൾ തന്നെ വാട്സാപ്പിൽ അയക്കൂ',
      subtitle: 'ഫോണിൽ നിന്ന് നേരിട്ട് ടാപ്പ് ചെയ്യാം, അല്ലെങ്കിൽ കമ്പ്യൂട്ടറിൽ നിന്ന് താഴെയുള്ള QR കോഡ് സ്കാൻ ചെയ്യാം.',
      needMachineCta: 'എനിക്ക് ഒരു മെഷീൻ വേണം',
      ownMachineCta: 'എന്റെ മെഷീൻ രജിസ്റ്റർ ചെയ്യണം',
      callCta: 'വിളിക്കുക: +91 93602 41903',
      qrCustomerLabel: 'മെഷീൻ ബുക്ക് ചെയ്യാൻ സ്കാൻ ചെയ്യൂ',
      qrOwnerLabel: 'മെഷീൻ രജിസ്റ്റർ ചെയ്യാൻ സ്കാൻ ചെയ്യൂ',
      qrHint: 'ക്യാമറ അല്ലെങ്കിൽ വാട്സാപ്പ് സ്കാനർ ഉപയോഗിക്കാം',
      imageAlt: 'സൂര്യാസ്തമയത്തിൽ കേരളത്തിലെ പുതിയ റോഡ് പ്രോജക്ടിൽ നിരന്നുനിൽക്കുന്ന നിർമ്മാണ മെഷീനുകൾ',
    },
    footer: {
      tagline: 'കേരളത്തിലെ കരാറുകാരെയും വിശ്വസ്തരായ പ്രാദേശിക മെഷീൻ ഉടമകളെയും നേരിട്ട് ബന്ധിപ്പിക്കുന്നു.',
      servingKerala: 'കേരളത്തിലെ 14 ജില്ലകളിലും സേവനം',
      contactHeading: 'ബന്ധപ്പെടാൻ',
      linksHeading: 'വിഭാഗങ്ങൾ',
      legalHeading: 'നിയമ വിവരങ്ങൾ',
      privacy: 'സ്വകാര്യതാ നയം',
      terms: 'ഉപയോഗ നിബന്ധനകൾ',
      dataDeletion: 'ഡാറ്റ നീക്കം ചെയ്യൽ',
      poweredBy: 'Powered by Chatflo',
      copyright: '© 2026 യന്ത്രം (Yanthram). എല്ലാ അവകാശങ്ങളും നിക്ഷിപ്തം.',
      addressLabel: 'വിലാസം',
    },
    floatingWa: {
      label: 'വാട്സാപ്പ്',
      ariaLabel: 'വാട്സാപ്പിൽ മെഷീൻ ബുക്ക് ചെയ്യുക',
    },
  },

  en: {
    meta: {
      title: 'Yanthram (യന്ത്രം) — Book Construction Machines Across Kerala on WhatsApp',
      description:
        'Book JCB, Hitachi excavators, tippers, cranes, concrete mixers and 100+ construction machines across all 14 districts of Kerala via WhatsApp.',
      ogLocale: 'en_IN',
    },
    skipToContent: 'Skip to main content',
    langPicker: {
      title: 'Choose your language',
      subtitle: 'Construction equipment booking across all 14 districts of Kerala',
      continueHint: 'Tap a language to continue',
    },
    nav: {
      machines: 'Machines',
      howItWorks: 'How it works',
      owners: 'For owners',
      kerala: 'All 14 districts',
      faq: 'FAQ',
      bookCta: 'Book on WhatsApp',
      menuOpen: 'Open menu',
      menuClose: 'Close menu',
      backHome: 'Back to home',
    },
    hero: {
      headline: 'Any machine, anywhere in Kerala — booked on WhatsApp',
      subline:
        'From JCBs, Hitachi excavators, tippers and cranes to site tools. Receive competing offers from nearby verified owners in about 20 minutes.',
      needMachineCta: 'I need a machine',
      ownMachineCta: 'I own a machine',
      callCta: 'Call +91 93602 41903',
      coverageNote: 'All 14 districts of Kerala · Pay the owner directly · Offers in ~20 mins',
      imageAlt: 'A yellow backhoe loader digging red laterite soil on a house construction site in Kerala at golden hour with coconut palms behind',
    },
    featured: {
      eyebrow: 'Most requested equipment',
      title: '12 machines Kerala sites book every day',
      subtitle: 'Tap any machine to open WhatsApp with your request pre-filled.',
      tapToBook: 'Book on WhatsApp',
      viewAllTitle: 'Need another machine? Browse 110+ machines across 14 categories',
      viewAllSubtitle: 'Piling rigs, borewells, scaffolding, concrete pumps, survey gear, land clearing, and heavy cranes in our full catalogue.',
      viewAllCta: 'View full machine catalogue',
    },
    catalogue: {
      metaTitle: 'All Construction Machines Catalogue — Yanthram (യന്ത്രം)',
      metaDescription: 'Search and book 110+ construction machines across 14 categories anywhere in Kerala via WhatsApp.',
      eyebrow: 'Complete catalogue',
      title: 'Every construction machine in one place',
      subtitle: 'Search in English, Malayalam, or Hindi — type JCB, Hitachi, Poclain, Taurus, Ajax, Hydra, or any site work.',
      searchPlaceholder: 'Search machine… (e.g. JCB, Hitachi, Poclain, Ajax, Tipper)',
      searchClear: 'Clear search',
      allCategories: 'All categories',
      machineCountSuffix: 'machines',
      otherCardTitle: 'Any other machine?',
      otherCardSubtitle: 'Need specialised equipment not listed here? Ask us directly on WhatsApp.',
      otherCardCta: 'Ask us on WhatsApp',
      noResultsTitle: 'No exact match in the list',
      noResultsHint: 'No problem — tell us what machine you need on WhatsApp and we will check with local owners.',
      bookMachineAction: 'Book now',
    },
    howItWorks: {
      eyebrow: 'Simple WhatsApp flow',
      title: 'From message to machine on site in 4 steps',
      subtitle: 'No app downloads, no account passwords. Everything works inside regular WhatsApp.',
      imageAlt: 'Busy Kerala house construction site with an excavator and self-loading concrete mixer working beside coconut palms',
      steps: [
        {
          number: '01',
          title: 'Tell us the work',
          description: 'Message us on WhatsApp with the machine you need, work type, and when you need it on site.',
        },
        {
          number: '02',
          title: 'Share your site location pin',
          description: 'Drop your WhatsApp location pin so we alert verified owners parked closest to your plot.',
        },
        {
          number: '03',
          title: 'Compare offers in ~20 minutes',
          description: 'Nearby owners reply with clear rates, availability, and arrival time. You pick the offer that fits best.',
        },
        {
          number: '04',
          title: 'Machine arrives — pay owner directly',
          description: 'The machine arrives with or without operator as agreed. Pay the owner directly and get an itemised bill with logsheet.',
        },
      ],
      phone: {
        headerName: 'Yanthram (യന്ത്രം)',
        headerStatus: 'WhatsApp Booking',
        step1User: 'Need a JCB tomorrow at 8 AM for house foundation trenching.',
        step1Bot: 'Got it. Please share your WhatsApp site location pin.',
        step2PinTitle: 'Site location shared',
        step2PinSub: 'Kakkanad, Ernakulam',
        step2Bot: 'Checking with nearby verified JCB owners. Offers will arrive in about 20 minutes.',
        step3Header: '3 offers from verified owners near your site:',
        step3Offers: [
          {
            machine: 'JCB 3DX Backhoe Loader',
            distance: '3.2 km away',
            rate: 'Hourly rate · Operator included',
            note: 'Can reach by 7:45 AM',
          },
          {
            machine: 'JCB 3DX Xtra',
            distance: '5.1 km away',
            rate: 'Hourly rate · Operator included',
            note: 'Can reach by 8:00 AM',
          },
          {
            machine: 'Mini Excavator + Breaker',
            distance: '6.4 km away',
            rate: 'Daily rate · Diesel extra',
            note: 'Can reach by 8:15 AM',
          },
        ],
        step4ConfirmedTitle: 'Booking Confirmed',
        step4ConfirmedBody: 'Owner & operator contact shared. Machine scheduled to arrive at 7:45 AM tomorrow.',
        step4BillNote: 'Itemised bill with work logsheet after job — pay owner directly.',
        inputPlaceholder: 'Type a message...',
      },
    },
    owners: {
      eyebrow: 'For machine owners',
      transitionLabel: 'Idle days → paid days',
      title: 'Keep your machines working on sites near your yard',
      subtitle:
        'Yanthram does not own machines — we connect trusted local equipment owners across Kerala directly with contractors and builders.',
      cta: 'Register my machine',
      nightAlt: 'A yellow crawler excavator parked idle in a rural Kerala machine yard at night under a single sodium street lamp',
      dayAlt: 'A yellow crawler excavator in a rural Kerala machine yard bathed in warm golden sunrise light ready for work',
      benefits: [
        {
          title: 'Fill idle days',
          description: 'Turn quiet weekdays and gaps between big contracts into steady local site bookings.',
        },
        {
          title: 'Jobs near your yard',
          description: 'Receive booking alerts matched to your location to reduce empty travel and shifting costs.',
        },
        {
          title: 'Set your own rate',
          description: 'Quote your own hourly, shift, or daily rate plus diesel and trailer terms on every request.',
        },
        {
          title: 'Free to register',
          description: 'Zero onboarding or monthly listing fee. Owners pay Yanthram only a small booking charge on confirmed jobs.',
        },
        {
          title: 'Verified customer inquiries',
          description: 'Every request includes site location pin, job type, and timing before you send your quote.',
        },
        {
          title: 'Clear statements on WhatsApp',
          description: 'Track completed bookings, logsheets, and booking-charge summaries right inside WhatsApp.',
        },
      ],
    },
    why: {
      eyebrow: 'Why Yanthram',
      title: 'Built for real Kerala construction sites',
      subtitle: 'Practical, transparent coordination between site teams and local machine owners.',
      imageAlt: 'Fleet of yellow construction machines lined up on a Kerala red laterite road project at sunset',
      pillars: [
        {
          title: 'Verified local owners',
          description: 'Machine RC, insurance, and owner details are checked during registration before listing.',
        },
        {
          title: 'Real competing offers',
          description: 'Compare genuine quotes from multiple nearby owners instead of relying on a single broker call.',
        },
        {
          title: 'Transparent upfront rates',
          description: 'Hourly rate, minimum hours, diesel responsibility, and trailer shifting charges are stated before confirmation.',
        },
        {
          title: 'Final bill with logsheet',
          description: 'Clear start/stop hours and an itemised summary so site accounts stay clean and dispute-free.',
        },
        {
          title: 'Post-job ratings',
          description: 'Feedback on punctuality, machine condition, and operator skill helps surface dependable owners.',
        },
        {
          title: 'Support in Malayalam, English & Hindi',
          description: 'Contractors, homeowners, operators, and site supervisors can all coordinate in their preferred language.',
        },
      ],
    },
    keralaMap: {
      eyebrow: 'Statewide coverage',
      title: 'Serving all 14 districts of Kerala',
      subtitle: 'Tap your district on the map or below to start a WhatsApp booking for your area.',
      tapHint: 'Tap any district pin to book',
      bookInDistrict: 'Book a machine in this district',
      imageAlt: 'Aerial drone view of green Kerala countryside, backwaters, coconut groves and a red laterite road under construction',
      listHeading: 'Select your district on WhatsApp',
    },
    faq: {
      eyebrow: 'Common questions',
      title: 'Straight answers before you book',
      subtitle: 'How fuel, operators, billing, cancellation, and owner registration work on Yanthram.',
      items: [
        {
          q: 'Who pays for diesel?',
          a: 'Every offer clearly states whether diesel is included in the rate or provided by the customer. Hourly JCB bookings commonly include diesel, while crawler excavators and multi-day hires are often quoted without diesel — you see the exact terms before confirming.',
        },
        {
          q: 'Is an operator included?',
          a: 'Yes, heavy machines such as JCBs, excavators, cranes, rollers, and mixers normally arrive with an experienced operator. Small site tools, generators, and scaffolding can be hired without an operator. Each quote confirms this clearly.',
        },
        {
          q: 'What are the minimum hours?',
          a: 'Minimum billable hours depend on the machine type (for example, 2–4 hours or a half/full shift for earthmovers). The owner states minimum hours upfront in their WhatsApp offer.',
        },
        {
          q: 'Are there transport or trailer charges?',
          a: 'Wheeled machines nearby usually carry a minimal travel charge or none at all. Tracked machines (crawler excavators, rollers, pavers) that require a low-bed trailer include a separate shifting charge stated upfront before you confirm.',
        },
        {
          q: 'How do I pay?',
          a: 'You pay the machine owner directly (UPI, cash, or bank transfer) based on the agreed rate and final work logsheet. Yanthram does not collect the rental amount on behalf of owners.',
        },
        {
          q: 'What is the cancellation policy?',
          a: 'You can cancel on WhatsApp before the machine leaves the owner’s yard. If cancelled after dispatch or arrival on site, transport or minimum call-out charges may apply as stated in the booking terms.',
        },
        {
          q: 'How are machine owners verified?',
          a: 'During onboarding, Yanthram checks owner identity details, machine photos, registration certificate (RC), and active insurance documents before activating their profile.',
        },
        {
          q: 'Is owner registration free?',
          a: 'Yes. Registering your machines on Yanthram is free. Owners only pay Yanthram a small booking charge when a job is confirmed through the platform.',
        },
        {
          q: 'Can I book a machine that is not listed on the website?',
          a: 'Yes. Tap WhatsApp and tell us the machine or job requirement — we will check across our Kerala owner network and get back with availability.',
        },
      ],
    },
    finalCta: {
      title: 'Need a machine on site? Message us on WhatsApp now',
      subtitle: 'Tap a button on mobile or scan either QR code below from your phone camera.',
      needMachineCta: 'I need a machine',
      ownMachineCta: 'I own a machine',
      callCta: 'Call +91 93602 41903',
      qrCustomerLabel: 'Scan to book a machine',
      qrOwnerLabel: 'Scan to register your machine',
      qrHint: 'Open phone camera or WhatsApp scanner',
      imageAlt: 'Panoramic Kerala sunset view of excavator, tipper, road roller, and crane ready on a laterite road site',
    },
    footer: {
      tagline: 'Connecting contractors and builders directly with verified local machine owners across Kerala.',
      servingKerala: 'Serving all 14 districts of Kerala',
      contactHeading: 'Contact',
      linksHeading: 'Explore',
      legalHeading: 'Legal',
      privacy: 'Privacy Policy',
      terms: 'Terms of Use',
      dataDeletion: 'Data Deletion',
      poweredBy: 'Powered by Chatflo',
      copyright: '© 2026 Yanthram. All rights reserved.',
      addressLabel: 'Address',
    },
    floatingWa: {
      label: 'WhatsApp',
      ariaLabel: 'Book a machine on WhatsApp',
    },
  },

  hi: {
    meta: {
      title: 'यंत्रम (Yanthram) — केरल में कहीं भी कंस्ट्रक्शन मशीन व्हाट्सएप पर बुक करें',
      description:
        'केरल के सभी 14 जिलों में JCB, पोकलेन, टिपर, क्रेन और कंक्रीट मिक्सर जैसी हर कंस्ट्रक्शन मशीन व्हाट्सएप पर आसानी से बुक करें।',
      ogLocale: 'hi_IN',
    },
    skipToContent: 'मुख्य सामग्री पर जाएं',
    langPicker: {
      title: 'अपनी भाषा चुनें',
      subtitle: 'केरल के सभी 14 जिलों में कंस्ट्रक्शन मशीन बुकिंग',
      continueHint: 'आगे बढ़ने के लिए भाषा पर टैप करें',
    },
    nav: {
      machines: 'मशीनें',
      howItWorks: 'कैसे काम करता है',
      owners: 'मशीन मालिकों के लिए',
      kerala: 'सभी 14 जिले',
      faq: 'सवाल-जवाब',
      bookCta: 'व्हाट्सएप पर बुक करें',
      menuOpen: 'मेनू खोलें',
      menuClose: 'मेनू बंद करें',
      backHome: 'होम पेज पर लौटें',
    },
    hero: {
      headline: 'कोई भी मशीन, केरल में कहीं भी — व्हाट्सएप पर बुक करें',
      subline:
        'JCB, पोकलेन, टिपर, क्रेन से लेकर छोटे साइट टूल्स तक। आपकी साइट के पास के वेरिफाइड मालिकों से लगभग 20 मिनट में ऑफर पाएं।',
      needMachineCta: 'मुझे मशीन चाहिए',
      ownMachineCta: 'मेरी मशीन रजिस्टर करनी है',
      callCta: 'कॉल करें: +91 93602 41903',
      coverageNote: 'केरल के सभी 14 जिलों में · सीधे मालिक को पेमेंट · ~20 मिनट में ऑफर',
      imageAlt: 'केरल के निर्माण स्थल पर नारियल के पेड़ों के बीच लाल मिट्टी खोदती पीली JCB बैकहो लोडर',
    },
    featured: {
      eyebrow: 'सबसे ज्यादा मांग वाली मशीनें',
      title: 'केरल की साइट्स पर रोज़ बुक होने वाली 12 मशीनें',
      subtitle: 'किसी भी मशीन पर टैप करें और सीधे व्हाट्सएप पर बुकिंग शुरू करें।',
      tapToBook: 'व्हाट्सएप पर पूछें',
      viewAllTitle: 'कोई और मशीन चाहिए? 14 श्रेणियों में 110+ मशीनें देखें',
      viewAllSubtitle: 'बोरवेल रिग, पाइलिंग, स्कैफोल्डिंग, कंक्रीट पंप, सर्वे और भारी क्रेन पूरा कैटलॉग पेज पर खोजें।',
      viewAllCta: 'सभी मशीनों का कैटलॉग देखें',
    },
    catalogue: {
      metaTitle: 'सभी कंस्ट्रक्शन मशीनें — यंत्रम (Yanthram)',
      metaDescription: 'केरल के किसी भी जिले के लिए 14 श्रेणियों में 110+ कंस्ट्रक्शन मशीनें खोजें और व्हाट्सएप पर बुक करें।',
      eyebrow: 'पूरा कैटलॉग',
      title: 'हर तरह की कंस्ट्रक्शन मशीन एक जगह',
      subtitle: 'हिंदी, इंग्लिश या मलयालम में मशीन का नाम लिखकर खोजें — JCB, पोकलेन, टिपर, अजैक्स, हाइड्रा...',
      searchPlaceholder: 'मशीन खोजें... (जैसे: JCB, पोकलेन, टिपर, क्रेन, अजैक्स)',
      searchClear: 'खोज साफ करें',
      allCategories: 'सभी श्रेणियां',
      machineCountSuffix: 'मशीनें',
      otherCardTitle: 'कोई और मशीन चाहिए?',
      otherCardSubtitle: 'लिस्ट में न दिखने वाली किसी भी मशीन के लिए व्हाट्सएप पर पूछें।',
      otherCardCta: 'व्हाट्सएप पर पूछें',
      noResultsTitle: 'लिस्ट में यह नाम नहीं मिला',
      noResultsHint: 'कोई बात नहीं — व्हाट्सएप पर मशीन का नाम भेजें, हम पास के मालिक से पता करके बताएंगे।',
      bookMachineAction: 'बुक करें',
    },
    howItWorks: {
      eyebrow: 'आसान व्हाट्सएप प्रक्रिया',
      title: '4 आसान स्टेप्स में मशीन आपकी साइट पर',
      subtitle: 'कोई ऐप डाउनलोड नहीं, कोई लंबा फॉर्म नहीं। बस अपने सामान्य व्हाट्सएप से बुकिंग करें।',
      imageAlt: 'केरल में दो मंजिला घर के निर्माण स्थल पर काम करती पोकलेन और सेल्फ-लोडिंग कंक्रीट मिक्सर',
      steps: [
        {
          number: '01',
          title: 'अपना काम बताएं',
          description: 'व्हाट्सएप पर लिखें कि कौन-सी मशीन चाहिए, क्या काम है और कब चाहिए।',
        },
        {
          number: '02',
          title: 'साइट का लोकेशन पिन भेजें',
          description: 'व्हाट्सएप पर अपनी साइट का लोकेशन पिन शेयर करें ताकि सबसे नजदीकी वेरिफाइड मालिकों तक मैसेज पहुंचे।',
        },
        {
          number: '03',
          title: '20 मिनट में ऑफर की तुलना करें',
          description: 'पास के वेरिफाइड मालिक रेट और समय के साथ ऑफर भेजेंगे। आप अपनी पसंद का सबसे अच्छा ऑफर चुनें।',
        },
        {
          number: '04',
          title: 'मशीन पहुंचेगी — सीधे मालिक को पेमेंट',
          description: 'तय शर्तों के साथ मशीन साइट पर पहुंचेगी। काम के बाद लॉगशीट वाला साफ बिल मिलेगा और पेमेंट सीधे मालिक को होगा।',
        },
      ],
      phone: {
        headerName: 'यंत्रम (Yanthram)',
        headerStatus: 'व्हाट्सएप बुकिंग',
        step1User: 'कल सुबह 8 बजे नींव खुदाई के लिए एक JCB चाहिए।',
        step1Bot: 'जी बिल्कुल! कृपया अपनी साइट का व्हाट्सएप लोकेशन पिन भेजें।',
        step2PinTitle: 'साइट लोकेशन शेयर की गई',
        step2PinSub: 'काक्कनाड, एर्नाकुलम',
        step2Bot: 'पास के वेरिफाइड JCB मालिकों को मैसेज भेज दिया है। लगभग 20 मिनट में ऑफर मिल जाएंगे।',
        step3Header: 'आपकी साइट के पास से 3 ऑफर आए हैं:',
        step3Offers: [
          {
            machine: 'JCB 3DX बैकहो लोडर',
            distance: '3.2 किमी दूर',
            rate: 'घंटे का रेट · ऑपरेटर सहित',
            note: 'कल सुबह 7:45 तक पहुंच सकती है',
          },
          {
            machine: 'JCB 3DX एक्स्ट्रा',
            distance: '5.1 किमी दूर',
            rate: 'घंटे का रेट · ऑपरेटर सहित',
            note: 'कल सुबह 8:00 तक पहुंच सकती है',
          },
          {
            machine: 'मिनी एक्सकेवेटर + ब्रेकर',
            distance: '6.4 किमी दूर',
            rate: 'दिन का रेट · डीजल अलग से',
            note: 'कल सुबह 8:15 तक पहुंच सकती है',
          },
        ],
        step4ConfirmedTitle: 'बुकिंग कन्फर्म हो गई',
        step4ConfirmedBody: 'मालिक और ऑपरेटर का नंबर शेयर कर दिया गया है। मशीन कल सुबह 7:45 पर साइट पहुंचेगी।',
        step4BillNote: 'काम के बाद लॉगशीट के साथ बिल मिलेगा — पेमेंट सीधे मालिक को।',
        inputPlaceholder: 'मैसेज लिखें...',
      },
    },
    owners: {
      eyebrow: 'मशीन मालिकों के लिए',
      transitionLabel: 'खाली दिन → कमाई वाले दिन',
      title: 'यार्ड में खड़ी मशीन से रोज़ पास की साइट पर काम पाएं',
      subtitle:
        'यंत्रम खुद मशीनें नहीं रखता — हम केरल के भरोसेमंद मशीन मालिकों को सीधे ठेकेदारों और मकान बनाने वालों से जोड़ते हैं।',
      cta: 'मेरी मशीन रजिस्टर करनी है',
      nightAlt: 'रात में केरल के ग्रामीण यार्ड में एक स्ट्रीट लाइट के नीचे खड़ी पीली एक्सकेवेटर मशीन',
      dayAlt: 'सुबह की सुनहरी धूप में काम पर निकलने के लिए तैयार केरल के यार्ड में खड़ी पीली एक्सकेवेटर',
      benefits: [
        {
          title: 'खाली दिनों में काम पाएं',
          description: 'जब मशीन यार्ड में खाली खड़ी हो, तब अपने इलाके की नई बुकिंग व्हाट्सएप पर पाएं।',
        },
        {
          title: 'यार्ड के पास की साइटें',
          description: 'आपके नजदीकी काम पहले मिलते हैं जिससे आने-जाने का खर्च और समय बचता है।',
        },
        {
          title: 'अपना रेट खुद तय करें',
          description: 'हर काम के लिए घंटे/दिन का रेट, डीजल और शिफ्टिंग चार्ज आप खुद बता सकते हैं।',
        },
        {
          title: 'रजिस्ट्रेशन बिल्कुल फ्री',
          description: 'मशीन जोड़ने का कोई शुल्क नहीं है। सिर्फ कन्फर्म बुकिंग पर ही छोटा बुकिंग चार्ज लगता है।',
        },
        {
          title: 'वेरिफाइड कस्टमर रिक्वेस्ट',
          description: 'लोकेशन पिन और काम की पूरी जानकारी मिलने के बाद ही आप अपना ऑफर भेजते हैं।',
        },
        {
          title: 'व्हाट्सएप पर पूरा हिसाब',
          description: 'सभी बुकिंग और स्टेटमेंट सीधे आपके व्हाट्सएप पर साफ-साफ मिलते हैं।',
        },
      ],
    },
    why: {
      eyebrow: 'यंत्रम क्यों चुनें',
      title: 'केरल की हर कंस्ट्रक्शन साइट के लिए भरोसेमंद व्यवस्था',
      subtitle: 'बिना किसी झंझट या छिपे चार्ज के साफ और सीधी बुकिंग।',
      imageAlt: 'शाम के समय केरल के रोड प्रोजेक्ट पर खड़ी एक्सकेवेटर, टिपर, रोड रोलर और क्रेन',
      pillars: [
        {
          title: 'वेरिफाइड लोकल मालिक',
          description: 'रजिस्ट्रेशन के समय मशीन की RC, इंश्योरेंस और मालिक की जानकारी की जांच की जाती है।',
        },
        {
          title: 'असली ऑफर और सही रेट',
          description: 'पास के कई मालिकों के ऑफर की तुलना करके आप सबसे सही विकल्प चुन सकते हैं।',
        },
        {
          title: 'पूरी पारदर्शिता',
          description: 'घंटे का रेट, कम से कम समय, डीजल और ट्रेलर चार्ज पहले ही साफ बता दिए जाते हैं।',
        },
        {
          title: 'लॉगशीट के साथ फाइनल बिल',
          description: 'काम शुरू और खत्म होने के समय की लॉगशीट के साथ साफ बिल मिलता है।',
        },
        {
          title: 'काम के बाद रेटिंग सिस्टम',
          description: 'समय की पाबंदी और मशीन की हालत के फीडबैक से अच्छे मालिकों की पहचान आसान होती है।',
        },
        {
          title: 'मलयालम, इंग्लिश और हिंदी में मदद',
          description: 'ठेकेदार, मकान मालिक, ऑपरेटर और साइट सुपरवाइजर अपनी भाषा में बात कर सकते हैं।',
        },
      ],
    },
    keralaMap: {
      eyebrow: 'पूरे केरल में सेवा',
      title: 'कासरगोड से तिरुवनंतपुरम तक सभी 14 जिलों में',
      subtitle: 'अपने जिले पर टैप करें और उस इलाके के लिए सीधे व्हाट्सएप पर मशीन बुक करें।',
      tapHint: 'बुक करने के लिए किसी भी जिले पर टैप करें',
      bookInDistrict: 'इस जिले में मशीन बुक करें',
      imageAlt: 'केरल के हरे-भरे बैकवॉटर, नारियल बागानों और बन रही लाल मिट्टी की सड़क का हवाई दृश्य',
      listHeading: 'अपना जिला चुनें और व्हाट्सएप पर बुक करें',
    },
    faq: {
      eyebrow: 'अक्सर पूछे जाने वाले सवाल',
      title: 'बुकिंग से पहले जरूरी जानकारी',
      subtitle: 'डीजल, ऑपरेटर, पेमेंट, कैंसिलेशन और मशीन रजिस्ट्रेशन से जुड़े सीधे जवाब।',
      items: [
        {
          q: 'डीजल का खर्च कौन देता है?',
          a: 'हर ऑफर में साफ लिखा होता है कि रेट में डीजल शामिल है या कस्टमर अलग से देगा। आमतौर पर घंटे वाली JCB में डीजल शामिल रहता है, जबकि बड़ी पोकलेन और लंबे काम में डीजल साइट से दिया जा सकता है।',
        },
        {
          q: 'क्या मशीन के साथ ऑपरेटर मिलेगा?',
          a: 'हाँ, JCB, पोकलेन, क्रेन, रोड रोलर और मिक्सर जैसी बड़ी मशीनें अनुभवी ऑपरेटर के साथ आती हैं। छोटे टूल्स, जनरेटर और स्कैफोल्डिंग बिना ऑपरेटर के भी मिल सकते हैं।',
        },
        {
          q: 'कम से कम कितने घंटे की बुकिंग होती है?',
          a: 'मशीन के हिसाब से न्यूनतम घंटे तय होते हैं (जैसे JCB के लिए आमतौर पर 2–4 घंटे या शिफ्ट)। ऑफर में यह पहले से लिखा रहता है।',
        },
        {
          q: 'क्या ट्रांसपोर्ट या ट्रेलर चार्ज अलग से लगेगा?',
          a: 'टायर वाली मशीनें (JCB, टिपर) पास की साइट पर कम या बिना शिफ्टिंग चार्ज के आ जाती हैं। चेन वाली पोकलेन या रोलर के लिए लो-बेड ट्रेलर चार्ज बुकिंग से पहले साफ बता दिया जाता है।',
        },
        {
          q: 'पेमेंट कैसे करना होगा?',
          a: 'काम पूरा होने पर लॉगशीट और बिल देखकर आप सीधे मशीन मालिक को पेमेंट (UPI / कैश / बैंक ट्रांसफर) करते हैं।',
        },
        {
          q: 'अगर बुकिंग कैंसिल करनी पड़े तो क्या होगा?',
          a: 'मशीन यार्ड से निकलने से पहले व्हाट्सएप पर बताकर कैंसिल कर सकते हैं। मशीन निकलने या साइट पहुंचने के बाद कैंसिल करने पर आने-जाने का खर्च लागू हो सकता है।',
        },
        {
          q: 'मशीन मालिकों का वेरिफिकेशन कैसे होता है?',
          a: 'रजिस्ट्रेशन के दौरान मालिक की पहचान, मशीन के फोटो, RC और इंश्योरेंस के कागजात जांचने के बाद ही उन्हें जोड़ा जाता है।',
        },
        {
          q: 'क्या मशीन मालिकों के लिए रजिस्ट्रेशन फ्री है?',
          a: 'हाँ, रजिस्ट्रेशन पूरी तरह फ्री है। यंत्रम के ज़रिए कन्फर्म हुई बुकिंग पर ही मालिक से छोटा बुकिंग चार्ज लिया जाता है।',
        },
        {
          q: 'जो मशीन वेबसाइट की लिस्ट में नहीं है, क्या वह भी मिल सकती है?',
          a: 'जी हाँ। व्हाट्सएप पर हमें मशीन का नाम और काम बताएं — हम केरल में अपने मालिकों के नेटवर्क से उपलब्धता पता करके बताएंगे।',
        },
      ],
    },
    finalCta: {
      title: 'साइट पर मशीन चाहिए? अभी व्हाट्सएप पर मैसेज करें',
      subtitle: 'मोबाइल से सीधे बटन दबाएं या कंप्यूटर स्क्रीन पर नीचे दिया गया QR कोड स्कैन करें।',
      needMachineCta: 'मुझे मशीन चाहिए',
      ownMachineCta: 'मेरी मशीन रजिस्टर करनी है',
      callCta: 'कॉल करें: +91 93602 41903',
      qrCustomerLabel: 'मशीन बुक करने के लिए स्कैन करें',
      qrOwnerLabel: 'मशीन रजिस्टर करने के लिए स्कैन करें',
      qrHint: 'फोन कैमरा या व्हाट्सएप स्कैनर से स्कैन करें',
      imageAlt: 'सूर्यास्त में केरल के सड़क प्रोजेक्ट पर कतार में खड़ी निर्माण मशीनें',
    },
    footer: {
      tagline: 'केरल के ठेकेदारों और मकान बनाने वालों को सीधे भरोसेमंद लोकल मशीन मालिकों से जोड़ता है।',
      servingKerala: 'केरल के सभी 14 जिलों में सेवा',
      contactHeading: 'संपर्क करें',
      linksHeading: 'सेक्शन',
      legalHeading: 'कानूनी जानकारी',
      privacy: 'प्राइवेसी पॉलिसी',
      terms: 'उपयोग की शर्तें',
      dataDeletion: 'डेटा डिलीट करें',
      poweredBy: 'Powered by Chatflo',
      copyright: '© 2026 यंत्रम (Yanthram). सर्वाधिकार सुरक्षित।',
      addressLabel: 'पता',
    },
    floatingWa: {
      label: 'व्हाट्सएप',
      ariaLabel: 'व्हाट्सएप पर मशीन बुक करें',
    },
  },
};
