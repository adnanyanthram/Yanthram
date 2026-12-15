import { Lang } from '../utils/whatsapp';

export interface LegalSection {
  id: string;
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface LegalDoc {
  metaTitle: string;
  metaDescription: string;
  title: string;
  subtitle: string;
  badge?: string;
  lastUpdatedLabel: string;
  lastUpdatedDate: string;
  tocHeading: string;
  sections: LegalSection[];
  ctaHeading?: string;
  ctaBody?: string;
  ctaButton?: string;
}

export const LEGAL_T: Record<Lang, { privacy: LegalDoc; terms: LegalDoc; dataDeletion: LegalDoc }> = {
  ml: {
    privacy: {
      metaTitle: 'സ്വകാര്യതാ നയം — യന്ത്രം (Yanthram)',
      metaDescription: 'യന്ത്രം സ്വകാര്യതാ നയം — DPDP Act 2023 പ്രകാരം വിവരങ്ങളുടെ ശേഖരണവും സുരക്ഷയും.',
      title: 'സ്വകാര്യതാ നയം',
      subtitle: 'യന്ത്രം (Yanthram) വഴി വാട്സാപ്പിൽ ബുക്ക് ചെയ്യുമ്പോഴും മെഷീൻ രജിസ്റ്റർ ചെയ്യുമ്പോഴും നിങ്ങളുടെ വിവരങ്ങൾ എങ്ങനെ കൈകാര്യം ചെയ്യുന്നു എന്ന് ഇവിടെ വ്യക്തമാക്കുന്നു.',
      lastUpdatedLabel: 'അവസാനം പുതുക്കിയത്',
      lastUpdatedDate: '2026 ഡിസംബർ',
      tocHeading: 'ഉള്ളടക്കം',
      sections: [
        {
          id: 'collected',
          heading: '1. ഞങ്ങൾ ശേഖരിക്കുന്ന വിവരങ്ങൾ',
          paragraphs: [
            'സേവനം കൃത്യമായി നൽകുന്നതിന് ആവശ്യമായ വിവരങ്ങൾ മാത്രമാണ് യന്ത്രം ശേഖരിക്കുന്നത്:',
          ],
          bullets: [
            'കസ്റ്റമർമാരിൽ നിന്ന്: പേര്, വാട്സാപ്പ്/ഫോൺ നമ്പർ, സൈറ്റിന്റെ ലൊക്കേഷൻ പിൻ, ആവശ്യമുള്ള മെഷീന്റെയും പണിയുടെയും വിവരങ്ങൾ.',
            'മെഷീൻ ഉടമകളിൽ നിന്ന്: പേര്, ഫോൺ നമ്പർ, യാർഡ് ലൊക്കേഷൻ, മെഷീന്റെ വിവരങ്ങളും ഫോട്ടോകളും, വെരിഫിക്കേഷനുള്ള RC, ഇൻഷുറൻസ് പകർപ്പുകൾ.',
          ],
        },
        {
          id: 'purpose',
          heading: '2. വിവരങ്ങൾ എന്തിന് ഉപയോഗിക്കുന്നു',
          paragraphs: [
            'നിങ്ങളുടെ വിവരങ്ങൾ താഴെ പറയുന്ന ആവശ്യങ്ങൾക്ക് മാത്രമാണ് ഉപയോഗിക്കുന്നത്:',
          ],
          bullets: [
            'കസ്റ്റമറുടെ സൈറ്റിന് അടുത്തുള്ള വെരിഫൈഡ് മെഷീൻ ഉടമകളിലേക്ക് അന്വേഷണം എത്തിക്കാൻ.',
            'ഓഫറുകൾ പങ്കുവെക്കാനും ബുക്കിംഗ് കൺഫേം ചെയ്യാനും ലോഗ്ഷീറ്റും ബില്ലും നൽകാനും.',
            'ഉടമകളുടെ മെഷീൻ രേഖകൾ (RC/ഇൻഷുറൻസ്) പരിശോധിച്ച് സുരക്ഷിതത്വം ഉറപ്പാക്കാൻ.',
            'കസ്റ്റമർ സപ്പോർട്ടും തർക്ക പരിഹാരവും നടത്താൻ.',
          ],
        },
        {
          id: 'visibility',
          heading: '3. ആർക്കൊക്കെ എന്തൊക്കെ വിവരങ്ങൾ കാണാം',
          paragraphs: [
            'സ്വകാര്യത കാത്തുസൂക്ഷിക്കുന്നതിനായി ഒരു ബുക്കിംഗ് കൺഫേം ആകുന്നത് വരെ മെഷീൻ ഉടമയുടെയും കസ്റ്റമറുടെയും ഫോൺ നമ്പറുകൾ പരസ്പരം പങ്കുവെക്കുന്നില്ല.',
            'ഓഫറുകൾ തേടുന്ന ഘട്ടത്തിൽ സൈറ്റിന്റെ ഏകദേശ പ്രദേശവും പണിയുടെ വിവരവും മാത്രമാണ് അടുത്തുള്ള ഉടമകൾക്ക് നൽകുന്നത്. കസ്റ്റമർ ഒരു ഓഫർ അംഗീകരിച്ച് ബുക്കിംഗ് കൺഫേം ചെയ്ത ശേഷമാണ് കൃത്യമായ ലൊക്കേഷനും ബന്ധപ്പെടാനുള്ള നമ്പറുകളും കൈമാറുന്നത്.',
          ],
        },
        {
          id: 'providers',
          heading: '4. സേവന ദാതാക്കൾ (Chatflo & WhatsApp)',
          paragraphs: [
            'യന്ത്രത്തിന്റെ ബുക്കിംഗ് സംവിധാനം പ്രവർത്തിക്കുന്നത് Chatflo വാട്സാപ്പ് പ്ലാറ്റ്‌ഫോം വഴിയും Meta WhatsApp Business API വഴിയുമാണ്.',
            'സന്ദേശങ്ങൾ കൈമാറുന്നതിനും ബുക്കിംഗ് വിവരങ്ങൾ ക്രമീകരിക്കുന്നതിനും ഈ സേവന ദാതാക്കൾ സാങ്കേതിക സഹായം നൽകുന്നു. നിങ്ങളുടെ വിവരങ്ങൾ പരസ്യത്തിനായി മൂന്നാം കക്ഷികൾക്ക് വിൽക്കുന്നില്ല.',
          ],
        },
        {
          id: 'retention',
          heading: '5. വിവരങ്ങൾ സൂക്ഷിക്കുന്ന കാലാവധി',
          paragraphs: [
            'ബുക്കിംഗ് രേഖകൾ, ബില്ലുകൾ, ഉടമ വെരിഫിക്കേഷൻ രേഖകൾ എന്നിവ സേവന ആവശ്യത്തിനും നിയമപരമായ കണക്കുകൾക്കും ആവശ്യമുള്ള കാലയളവിലേക്ക് മാത്രമാണ് സൂക്ഷിക്കുന്നത്. ആവശ്യമില്ലാതാകുമ്പോൾ അവ സുരക്ഷിതമായി നീക്കം ചെയ്യും.',
          ],
        },
        {
          id: 'dpdp',
          heading: '6. DPDP Act 2023 പ്രകാരമുള്ള നിങ്ങളുടെ അവകാശങ്ങൾ',
          paragraphs: [
            'ഇന്ത്യയുടെ Digital Personal Data Protection Act, 2023 (DPDP Act) പ്രകാരം നിങ്ങൾക്ക് താഴെ പറയുന്ന അവകാശങ്ങളുണ്ട്:',
          ],
          bullets: [
            'ഞങ്ങളുടെ പക്കലുള്ള നിങ്ങളുടെ വ്യക്തിഗത വിവരങ്ങളുടെ സംഗ്രഹം അറിയാനുള്ള അവകാശം.',
            'തെറ്റായതോ അപൂർണ്ണമായതോ ആയ വിവരങ്ങൾ തിരുത്താനും പുതുക്കാനുമുള്ള അവകാശം.',
            'നിങ്ങളുടെ വിവരങ്ങൾ നീക്കം ചെയ്യാൻ (Data Deletion) ആവശ്യപ്പെടാനുള്ള അവകാശം.',
            'സമ്മതം (Consent) പിൻവലിക്കാനും പരാതി സമർപ്പിക്കാനുമുള്ള അവകാശം.',
          ],
        },
        {
          id: 'grievance',
          heading: '7. പരാതികളും ബന്ധപ്പെടാനുള്ള വിലാസവും',
          paragraphs: [
            'സ്വകാര്യതയുമായി ബന്ധപ്പെട്ട ഏത് സംശയത്തിനും പരാതിക്കും ഞങ്ങളുടെ ഗ്രീവൻസ് കോൺടാക്റ്റിൽ ബന്ധപ്പെടാം:',
          ],
          bullets: [
            'ഇമെയിൽ: support@yanthram.in',
            'വാട്സാപ്പ് / ഫോൺ: +91 93602 41903',
            'വിലാസം: [BUSINESS ADDRESS]',
          ],
        },
      ],
    },
    terms: {
      metaTitle: 'ഉപയോഗ നിബന്ധനകൾ — യന്ത്രം (Yanthram)',
      metaDescription: 'യന്ത്രം ഉപയോഗ നിബന്ധനകൾ — കസ്റ്റമർമാർക്കും മെഷീൻ ഉടമകൾക്കുമുള്ള വ്യവസ്ഥകൾ.',
      title: 'ഉപയോഗ നിബന്ധനകൾ',
      subtitle: 'യന്ത്രം (Yanthram) പ്ലാറ്റ്‌ഫോം ഉപയോഗിക്കുന്ന കസ്റ്റമർമാർക്കും മെഷീൻ ഉടമകൾക്കുമുള്ള നിബന്ധനകൾ.',
      badge: 'കരട് — നിയമ പരിശോധനയിലാണ് (Draft — under legal review)',
      lastUpdatedLabel: 'അവസാനം പുതുക്കിയത്',
      lastUpdatedDate: '2026 ഡിസംബർ',
      tocHeading: 'ഉള്ളടക്കം',
      sections: [
        {
          id: 'connector',
          heading: '1. യന്ത്രത്തിന്റെ പങ്ക് (കണക്റ്റർ പ്ലാറ്റ്‌ഫോം)',
          paragraphs: [
            'യന്ത്രം സ്വന്തമായി കൺസ്ട്രക്ഷൻ മെഷീനുകൾ കൈവശം വെക്കുകയോ ഓപ്പറേറ്റ് ചെയ്യുകയോ ചെയ്യുന്നില്ല. മെഷീൻ ആവശ്യമുള്ള കസ്റ്റമർമാരെ കേരളത്തിലെ സ്വതന്ത്രവും വെരിഫൈഡുമായ പ്രാദേശിക മെഷീൻ ഉടമകളുമായി ബന്ധിപ്പിക്കുന്ന ഒരു വാട്സാപ്പ് പ്ലാറ്റ്‌ഫോം മാത്രമാണ് യന്ത്രം.',
            'മെഷീന്റെ പ്രവർത്തനം, സൈറ്റിലെ സുരക്ഷ, ഇൻഷുറൻസ് സാധുത, ഓപ്പറേറ്ററുടെ യോഗ്യത എന്നിവയുടെ ഉത്തരവാദിത്തം ബന്ധപ്പെട്ട മെഷീൻ ഉടമയ്ക്കായിരിക്കും.',
          ],
        },
        {
          id: 'customer',
          heading: '2. കസ്റ്റമർമാർക്കുള്ള നിബന്ധനകൾ',
          paragraphs: [
            'യന്ത്രം വഴി മെഷീൻ ബുക്ക് ചെയ്യുന്ന കരാറുകാർ, ബിൽഡർമാർ, വീട്ടുടമകൾ എന്നിവർക്ക് താഴെ പറയുന്ന വ്യവസ്ഥകൾ ബാധകമാണ്:',
          ],
          bullets: [
            'ബുക്കിംഗ്: ഓഫറിൽ കാണിച്ചിരിക്കുന്ന നിരക്ക്, മിനിമം സമയം, ഡീസൽ, ട്രെയിലർ ചാർജ് എന്നിവ വായിച്ച് സമ്മതിച്ച ശേഷമാണ് ബുക്കിംഗ് കൺഫേം ചെയ്യേണ്ടത്.',
            'ഡെപ്പോസിറ്റ്: ആവശ്യമായ ബുക്കിംഗുകളിൽ [DEPOSIT] വ്യവസ്ഥ മുൻകൂട്ടി അറിയിക്കുന്നതായിരിക്കും.',
            'പെയ്മെന്റ്: പണി പൂർത്തിയായ ശേഷം ലോഗ്ഷീറ്റ് അനുസരിച്ചുള്ള തുക മെഷീൻ ഉടമയ്ക്ക് നേരിട്ട് നൽകേണ്ടതാണ്.',
            'ക്യാൻസലേഷൻ: മെഷീൻ യാർഡിൽ നിന്ന് പുറപ്പെടുന്നതിന് മുൻപ് വാട്സാപ്പിൽ അറിയിച്ച് റദ്ദാക്കാം. മെഷീൻ സൈറ്റിലേക്ക് പുറപ്പെട്ട ശേഷം റദ്ദാക്കിയാൽ യാത്രാ ചെലവ് ബാധകമാകാം.',
            'സൈറ്റ് സൗകര്യം: മെഷീന് സുരക്ഷിതമായി കയറാനും പണിയെടുക്കാനുമുള്ള വഴിയും അനുവാദങ്ങളും സൈറ്റിൽ ഉറപ്പാക്കേണ്ടത് കസ്റ്റമറുടെ ഉത്തരവാദിത്തമാണ്.',
          ],
        },
        {
          id: 'owner',
          heading: '3. മെഷീൻ ഉടമകൾക്കുള്ള നിബന്ധനകൾ',
          paragraphs: [
            'യന്ത്രത്തിൽ മെഷീനുകൾ രജിസ്റ്റർ ചെയ്യുന്ന ഉടമകൾ താഴെ പറയുന്ന വ്യവസ്ഥകൾ പാലിക്കേണ്ടതാണ്:',
          ],
          bullets: [
            'രജിസ്ട്രേഷനും വെരിഫിക്കേഷനും: മെഷീന്റെ സാധുവായ RC, ഇൻഷുറൻസ്, ശരിയായ ഫോട്ടോകൾ എന്നിവ നൽകേണ്ടതാണ്. തെറ്റായ വിവരങ്ങൾ നൽകിയാൽ അക്കൗണ്ട് റദ്ദാക്കുന്നതായിരിക്കും.',
            'ബുക്കിംഗ് ചാർജ്: രജിസ്ട്രേഷൻ സൗജന്യമാണ്. യന്ത്രം വഴി ലഭിക്കുന്ന ഓരോ കൺഫേം ബുക്കിംഗിനും [BOOKING CHARGE] എന്ന നിരക്കിൽ ബുക്കിംഗ് ചാർജ് ബാധകമാകും.',
            'പ്ലാറ്റ്‌ഫോം മറികടക്കരുത് (No Circumvention): യന്ത്രം വഴി പരിചയപ്പെടുത്തിയ സൈറ്റ് അന്വേഷണങ്ങളിൽ പ്ലാറ്റ്‌ഫോം ഒഴിവാക്കി നേരിട്ട് ഇടപാട് നടത്തി ബുക്കിംഗ് ചാർജ് ഒഴിവാക്കാൻ ശ്രമിക്കരുത്. ഇങ്ങനെ കണ്ടെത്തിയാൽ ഉടമയുടെ രജിസ്ട്രേഷൻ സ്ഥിരമായി റദ്ദാക്കുന്നതാണ്.',
            'കൃത്യനിഷ്ഠയും ലോഗ്ഷീറ്റും: സമ്മതിച്ച സമയത്ത് മെഷീൻ എത്തിക്കാനും കൃത്യമായ വർക്ക് ലോഗ്ഷീറ്റ് നൽകാനും ഉടമ ബാധ്യസ്ഥനാണ്.',
            'ഡാറ്റ ഉപയോഗം: ബുക്കിംഗിനായി നൽകുന്ന കസ്റ്റമർ നമ്പറും ലൊക്കേഷനും ആ പണിക്ക് മാത്രമേ ഉപയോഗിക്കാവൂ; അനാവശ്യ സന്ദേശങ്ങൾക്കായി ഉപയോഗിക്കരുത്.',
          ],
        },
        {
          id: 'contact',
          heading: '4. ബന്ധപ്പെടാൻ',
          paragraphs: [
            'ഈ നിബന്ധനകളെക്കുറിച്ചുള്ള സംശയങ്ങൾക്ക് support@yanthram.in എന്ന ഇമെയിലിലോ +91 93602 41903 എന്ന നമ്പറിലോ ബന്ധപ്പെടാം. വിലാസം: [BUSINESS ADDRESS].',
          ],
        },
      ],
    },
    dataDeletion: {
      metaTitle: 'ഡാറ്റ നീക്കം ചെയ്യൽ — യന്ത്രം (Yanthram)',
      metaDescription: 'യന്ത്രം പ്ലാറ്റ്‌ഫോമിൽ നിന്നും നിങ്ങളുടെ വിവരങ്ങൾ നീക്കം ചെയ്യാനുള്ള നടപടിക്രമം.',
      title: 'നിങ്ങളുടെ ഡാറ്റ നീക്കം ചെയ്യാൻ',
      subtitle: 'യന്ത്രം (Yanthram) പ്ലാറ്റ്‌ഫോമിൽ സൂക്ഷിച്ചിട്ടുള്ള നിങ്ങളുടെ വ്യക്തിഗത വിവരങ്ങൾ എപ്പോൾ വേണമെങ്കിലും നീക്കം ചെയ്യാൻ ആവശ്യപ്പെടാം.',
      lastUpdatedLabel: 'അവസാനം പുതുക്കിയത്',
      lastUpdatedDate: '2026 ഡിസംബർ',
      tocHeading: 'ഉള്ളടക്കം',
      sections: [
        {
          id: 'how-to-request',
          heading: '1. എങ്ങനെ അപേക്ഷിക്കാം',
          paragraphs: [
            'താഴെ പറയുന്ന രണ്ട് വഴികളിൽ ഏതെങ്കിലും ഒന്നിലൂടെ നിങ്ങൾക്ക് ഡാറ്റ നീക്കം ചെയ്യാൻ ആവശ്യപ്പെടാം:',
          ],
          bullets: [
            'വാട്സാപ്പ് വഴി: നിങ്ങൾ രജിസ്റ്റർ ചെയ്ത നമ്പറിൽ നിന്ന് +91 93602 41903 എന്ന നമ്പറിലേക്ക് "delete my data" എന്ന് അയക്കുക.',
            'ഇമെയിൽ വഴി: നിങ്ങളുടെ പേരും രജിസ്റ്റർ ചെയ്ത ഫോൺ നമ്പറും സഹിതം support@yanthram.in എന്ന വിലാസത്തിലേക്ക് ഇമെയിൽ അയക്കുക.',
          ],
        },
        {
          id: 'what-is-deleted',
          heading: '2. എന്തൊക്കെ വിവരങ്ങളാണ് നീക്കം ചെയ്യുന്നത്',
          paragraphs: [
            'നിങ്ങളുടെ അപേക്ഷ സ്ഥിരീകരിച്ച ശേഷം താഴെ പറയുന്ന വിവരങ്ങൾ ഞങ്ങളുടെ സിസ്റ്റത്തിൽ നിന്നും Chatflo വാട്സാപ്പ് പ്രൊഫൈലിൽ നിന്നും നീക്കം ചെയ്യുന്നതാണ്:',
          ],
          bullets: [
            'നിങ്ങളുടെ പേര്, ഫോൺ നമ്പർ, ഭാഷാ മുൻഗണന.',
            'പങ്കുവെച്ച സൈറ്റ് ലൊക്കേഷൻ പിന്നുകളും അന്വേഷണ വിവരങ്ങളും.',
            'മെഷീൻ ഉടമയാണെങ്കിൽ മെഷീൻ പ്രൊഫൈൽ, ഫോട്ടോകൾ, RC, ഇൻഷുറൻസ് പകർപ്പുകൾ.',
          ],
        },
        {
          id: 'timeline',
          heading: '3. സമയപരിധിയും നിയമപരമായ ഇളവുകളും',
          paragraphs: [
            'നിങ്ങളുടെ അപേക്ഷ ലഭിച്ച് 7 പ്രവൃത്തി ദിവസത്തിനുള്ളിൽ പ്രക്രിയ ആരംഭിക്കുകയും, ഇന്ത്യയുടെ DPDP Act 2023 പ്രകാരം പരമാവധി 30 ദിവസത്തിനുള്ളിൽ പൂർണ്ണമായും നീക്കം ചെയ്ത് നിങ്ങളെ അറിയിക്കുകയും ചെയ്യും.',
            'നികുതി അല്ലെങ്കിൽ നിയമപരമായ ഓഡിറ്റ് ആവശ്യങ്ങൾക്ക് സൂക്ഷിക്കേണ്ട അടിസ്ഥാന ഇൻവോയ്സ് രേഖകൾ നിയമം അനുശാസിക്കുന്ന കാലാവധിക്ക് ശേഷം സ്വയം നീക്കം ചെയ്യപ്പെടും.',
          ],
        },
      ],
      ctaHeading: 'വാട്സാപ്പിൽ ഉടൻ ഡാറ്റ നീക്കം ചെയ്യാൻ അഭ്യർത്ഥിക്കാം',
      ctaBody: 'താഴെയുള്ള ബട്ടണിൽ അമർത്തിയാൽ "delete my data" എന്ന സന്ദേശത്തോടെ വാട്സാപ്പ് തുറക്കും.',
      ctaButton: 'വാട്സാപ്പിൽ "delete my data" അയക്കുക',
    },
  },

  en: {
    privacy: {
      metaTitle: 'Privacy Policy — Yanthram (യന്ത്രം)',
      metaDescription: 'Yanthram Privacy Policy — how we collect, use, protect, and delete data under India’s DPDP Act 2023.',
      title: 'Privacy Policy',
      subtitle: 'How Yanthram collects, uses, and protects your information when you book a machine or register equipment on WhatsApp.',
      lastUpdatedLabel: 'Last updated',
      lastUpdatedDate: 'December 2026',
      tocHeading: 'Table of contents',
      sections: [
        {
          id: 'collected',
          heading: '1. Data we collect',
          paragraphs: ['Yanthram collects only the information needed to coordinate construction equipment bookings across Kerala:'],
          bullets: [
            'From customers: name, WhatsApp/phone number, site location pin, machine requirement, and work timing.',
            'From machine owners: name, phone number, yard location, machine specifications & photos, and verification documents such as RC and insurance copies.',
          ],
        },
        {
          id: 'purpose',
          heading: '2. Why we collect this data',
          paragraphs: ['We use your information strictly for operating the booking service:'],
          bullets: [
            'Matching your equipment request with verified local machine owners near your site.',
            'Sharing competing offers, confirming bookings, and issuing booking summaries and logsheets.',
            'Verifying machine ownership, registration (RC), and insurance coverage before listing owners.',
            'Providing customer support in Malayalam, English, and Hindi and resolving booking issues.',
          ],
        },
        {
          id: 'visibility',
          heading: '3. Who sees what',
          paragraphs: [
            'Owner phone numbers and customer phone numbers remain hidden from each other until a booking is confirmed.',
            'While collecting offers, nearby owners only receive the general area, machine type, and job requirement. Once you choose an offer and confirm the booking, contact numbers and the exact site pin are shared so the machine can reach your site.',
          ],
        },
        {
          id: 'providers',
          heading: '4. Service providers (Chatflo & WhatsApp)',
          paragraphs: [
            'Yanthram operates on the Chatflo WhatsApp automation platform using Meta’s WhatsApp Business services to send and receive booking messages.',
            'These providers process messages solely to deliver our booking service. We never sell or rent your phone number or site data to third-party advertisers or data brokers.',
          ],
        },
        {
          id: 'retention',
          heading: '5. Data retention',
          paragraphs: [
            'We retain booking records, logsheets, and owner verification documents only as long as necessary to provide the service, maintain business accounts, or comply with Indian law. Inactive or unneeded records are deleted safely.',
          ],
        },
        {
          id: 'dpdp',
          heading: '6. Your rights under India’s DPDP Act 2023',
          paragraphs: ['Under the Digital Personal Data Protection Act, 2023, you have the right to:'],
          bullets: [
            'Request a summary of personal data Yanthram holds about you.',
            'Request correction or updating of inaccurate or incomplete personal details.',
            'Request erasure (deletion) of your personal data at any time.',
            'Withdraw consent and raise a grievance regarding data handling.',
          ],
        },
        {
          id: 'grievance',
          heading: '7. Grievance & contact details',
          paragraphs: ['For any privacy questions, data access requests, or grievances, contact us at:'],
          bullets: [
            'Email: support@yanthram.in',
            'WhatsApp / Phone: +91 93602 41903',
            'Address: [BUSINESS ADDRESS]',
          ],
        },
      ],
    },
    terms: {
      metaTitle: 'Terms of Use — Yanthram (യന്ത്രം)',
      metaDescription: 'Yanthram Terms of Use for construction equipment customers and machine owners across Kerala.',
      title: 'Terms of Use',
      subtitle: 'Terms governing customers who book construction equipment and owners who list machines on Yanthram.',
      badge: 'Draft — under legal review',
      lastUpdatedLabel: 'Last updated',
      lastUpdatedDate: 'December 2026',
      tocHeading: 'Table of contents',
      sections: [
        {
          id: 'connector',
          heading: '1. Yanthram as a connector',
          paragraphs: [
            'Yanthram does not own, lease, or operate construction machinery. Yanthram acts solely as a technology platform connecting customers who need machinery with independent, verified local machine owners across Kerala.',
            'Each machine owner is independently responsible for machine maintenance, operator competence, statutory permits, roadworthiness, insurance, and site safety compliance.',
          ],
        },
        {
          id: 'customer',
          heading: '2. Terms for customers',
          paragraphs: ['Contractors, builders, masons, and homeowners booking through Yanthram agree to:'],
          bullets: [
            'Booking & rates: Review the owner’s quoted hourly/daily rate, minimum hours, diesel responsibility, and trailer shifting charges on WhatsApp before confirming.',
            'Deposit: Where applicable for confirmed bookings, a refundable or adjustable deposit of [DEPOSIT] may be requested and clearly communicated upfront.',
            'Direct payment: Pay the machine owner directly upon completion or as per agreed milestones based on the work logsheet and itemised bill.',
            'Cancellation: Cancel on WhatsApp before dispatch without penalty. Cancellations after the machine has left the yard or reached the site may incur transport or minimum call-out charges.',
            'Site readiness: Ensure safe physical access, legal permission to work on the plot, and clear underground utility markings.',
          ],
        },
        {
          id: 'owner',
          heading: '3. Terms for machine owners',
          paragraphs: ['Machine owners registering equipment on Yanthram agree to:'],
          bullets: [
            'Verification: Submit accurate machine details, photographs, valid registration certificate (RC), and insurance documents. Falsified documents lead to immediate removal.',
            'Booking charge: Listing machines is free. For confirmed bookings arranged via Yanthram, owners pay Yanthram a booking charge of [BOOKING CHARGE].',
            'No going around the platform: Owners must not bypass Yanthram to arrange direct off-platform deals for leads introduced through Yanthram in order to avoid the booking charge. Circumvention results in permanent account suspension.',
            'Punctuality & billing: Arrive on time with the promised machine specification and maintain honest start/stop work logsheets.',
            'Permitted data use: Customer phone numbers and site pins shared after confirmation may only be used to complete that specific booking and never for unsolicited marketing.',
          ],
        },
        {
          id: 'contact',
          heading: '4. Contact & legal notices',
          paragraphs: [
            'Questions about these draft terms can be sent to support@yanthram.in or +91 93602 41903. Business address: [BUSINESS ADDRESS].',
          ],
        },
      ],
    },
    dataDeletion: {
      metaTitle: 'Data Deletion — Yanthram (യന്ത്രം)',
      metaDescription: 'How to delete your personal data from Yanthram via WhatsApp or email.',
      title: 'Data Deletion Instructions',
      subtitle: 'You can request complete deletion of your personal data held by Yanthram at any time.',
      lastUpdatedLabel: 'Last updated',
      lastUpdatedDate: 'December 2026',
      tocHeading: 'Table of contents',
      sections: [
        {
          id: 'how-to-request',
          heading: '1. How to request deletion',
          paragraphs: ['Choose either of these two quick methods:'],
          bullets: [
            'On WhatsApp: Send "delete my data" from your registered phone number to +91 93602 41903.',
            'By email: Email support@yanthram.in with the subject "Data Deletion Request" along with your name and registered phone number.',
          ],
        },
        {
          id: 'what-is-deleted',
          heading: '2. What gets deleted',
          paragraphs: ['Once we verify your phone number or email, we delete the following from Yanthram and our Chatflo workspace:'],
          bullets: [
            'Your name, phone number, and language preference.',
            'Shared site location pins and booking inquiry messages.',
            'For machine owners: machine listings, uploaded photos, RC copies, and insurance documents.',
          ],
        },
        {
          id: 'timeline',
          heading: '3. Processing time frame',
          paragraphs: [
            'We acknowledge deletion requests within 3 working days and complete deletion within 30 calendar days in line with India’s DPDP Act 2023, followed by a confirmation message.',
            'Where basic billing or tax records must be retained by Indian statutory law, those minimal records are isolated and purged automatically once the statutory retention period expires.',
          ],
        },
      ],
      ctaHeading: 'Send a deletion request on WhatsApp',
      ctaBody: 'Tap below to open WhatsApp with "delete my data" pre-filled to +91 93602 41903.',
      ctaButton: 'Send "delete my data" on WhatsApp',
    },
  },

  hi: {
    privacy: {
      metaTitle: 'प्राइवेसी पॉलिसी — यंत्रम (Yanthram)',
      metaDescription: 'यंत्रम प्राइवेसी पॉलिसी — DPDP Act 2023 के तहत आपके डेटा की सुरक्षा और उपयोग की जानकारी।',
      title: 'प्राइवेसी पॉलिसी',
      subtitle: 'यंत्रम (Yanthram) पर व्हाट्सएप के ज़रिए मशीन बुक करने या रजिस्टर करने पर आपकी जानकारी कैसे सुरक्षित रखी जाती है।',
      lastUpdatedLabel: 'अंतिम अपडेट',
      lastUpdatedDate: 'दिसंबर 2026',
      tocHeading: 'विषय सूची',
      sections: [
        {
          id: 'collected',
          heading: '1. हम कौन-सी जानकारी लेते हैं',
          paragraphs: ['बुकिंग सेवा सही तरीके से चलाने के लिए यंत्रम केवल ज़रूरी जानकारी ही लेता है:'],
          bullets: [
            'कस्टमर से: नाम, व्हाट्सएप/फोन नंबर, साइट का लोकेशन पिन, ज़रूरी मशीन और काम का विवरण।',
            'मशीन मालिकों से: नाम, फोन नंबर, यार्ड लोकेशन, मशीन के फोटो व विवरण, और वेरिफिकेशन के लिए RC व इंश्योरेंस कॉपी।',
          ],
        },
        {
          id: 'purpose',
          heading: '2. जानकारी का उपयोग किस लिए होता है',
          paragraphs: ['आपकी जानकारी केवल इन कामों के लिए इस्तेमाल की जाती है:'],
          bullets: [
            'आपकी साइट के पास के वेरिफाइड मशीन मालिकों तक आपकी रिक्वेस्ट पहुंचाने के लिए।',
            'ऑफर शेयर करने, बुकिंग कन्फर्म करने और लॉगशीट/बिल उपलब्ध कराने के लिए।',
            'मशीन मालिकों की RC और इंश्योरेंस की जांच कर सुरक्षा सुनिश्चित करने के लिए।',
            'मलयालम, इंग्लिश और हिंदी में कस्टमर सपोर्ट देने के लिए।',
          ],
        },
        {
          id: 'visibility',
          heading: '3. किसे कौन-सी जानकारी दिखती है',
          paragraphs: [
            'प्राइवेसी के लिए बुकिंग कन्फर्म होने से पहले मालिक और कस्टमर के फोन नंबर एक-दूसरे को नहीं दिखाए जाते।',
            'ऑफर लेते समय पास के मालिकों को केवल इलाके और काम की जानकारी दी जाती है। जब आप ऑफर चुनकर बुकिंग कन्फर्म करते हैं, तभी फोन नंबर और सटीक लोकेशन शेयर किया जाता है।',
          ],
        },
        {
          id: 'providers',
          heading: '4. सेवा प्रदाता (Chatflo और WhatsApp)',
          paragraphs: [
            'यंत्रम की बुकिंग सेवा Chatflo व्हाट्सएप प्लेटफॉर्म और Meta WhatsApp Business सेवाओं पर चलती है।',
            'ये सेवाएं केवल संदेश और बुकिंग चलाने के लिए डेटा प्रोसेस करती हैं। हम आपका नंबर या डेटा किसी विज्ञापन कंपनी को कभी नहीं बेचते।',
          ],
        },
        {
          id: 'retention',
          heading: '5. डेटा कितने समय तक रखा जाता है',
          paragraphs: [
            'बुकिंग रिकॉर्ड, लॉगशीट और वेरिफिकेशन दस्तावेज़ केवल सेवा देने और कानूनी ज़रूरतों के समय तक ही रखे जाते हैं, इसके बाद उन्हें सुरक्षित रूप से हटा दिया जाता है।',
          ],
        },
        {
          id: 'dpdp',
          heading: '6. भारत के DPDP Act 2023 के तहत आपके अधिकार',
          paragraphs: ['Digital Personal Data Protection Act, 2023 के अनुसार आपको ये अधिकार प्राप्त हैं:'],
          bullets: [
            'हमारे पास मौजूद अपने व्यक्तिगत डेटा की जानकारी मांगने का अधिकार।',
            'गलत या अधूरी जानकारी को सही करवाने का अधिकार।',
            'अपना डेटा पूरी तरह डिलीट करवाने का अधिकार।',
            'अपनी सहमति वापस लेने और शिकायत दर्ज कराने का अधिकार।',
          ],
        },
        {
          id: 'grievance',
          heading: '7. शिकायत और संपर्क विवरण',
          paragraphs: ['प्राइवेसी से जुड़े किसी भी सवाल या शिकायत के लिए संपर्क करें:'],
          bullets: [
            'ईमेल: support@yanthram.in',
            'व्हाट्सएप / फोन: +91 93602 41903',
            'पता: [BUSINESS ADDRESS]',
          ],
        },
      ],
    },
    terms: {
      metaTitle: 'उपयोग की शर्तें — यंत्रम (Yanthram)',
      metaDescription: 'यंत्रम उपयोग की शर्तें — केरल में कस्टमर और मशीन मालिकों के लिए नियम।',
      title: 'उपयोग की शर्तें',
      subtitle: 'यंत्रम (Yanthram) प्लेटफॉर्म के ज़रिए मशीन बुक करने वाले कस्टमर और मशीन मालिकों के लिए शर्तें।',
      badge: 'ड्राफ्ट — कानूनी समीक्षा में (Draft — under legal review)',
      lastUpdatedLabel: 'अंतिम अपडेट',
      lastUpdatedDate: 'दिसंबर 2026',
      tocHeading: 'विषय सूची',
      sections: [
        {
          id: 'connector',
          heading: '1. यंत्रम की भूमिका (कनेक्टर प्लेटफॉर्म)',
          paragraphs: [
            'यंत्रम खुद कोई कंस्ट्रक्शन मशीन नहीं रखता या चलाता। यंत्रम केवल एक प्लेटफॉर्म है जो कस्टमर को केरल के स्वतंत्र और वेरिफाइड लोकल मशीन मालिकों से जोड़ता है।',
            'मशीन की हालत, ऑपरेटर की योग्यता, इंश्योरेंस और साइट सुरक्षा की सीधी जिम्मेदारी संबंधित मशीन मालिक की होती है।',
          ],
        },
        {
          id: 'customer',
          heading: '2. कस्टमर के लिए शर्तें',
          paragraphs: ['यंत्रम के ज़रिए मशीन बुक करने वाले ठेकेदारों और मकान मालिकों के लिए नियम:'],
          bullets: [
            'बुकिंग और रेट: कन्फर्म करने से पहले ऑफर में लिखा रेट, कम से कम घंटे, डीजल और ट्रेलर चार्ज ध्यान से जांच लें।',
            'डिपॉजिट: जहां लागू हो, कन्फर्म बुकिंग के लिए [DEPOSIT] की शर्त पहले से बताई जाएगी।',
            'सीधा पेमेंट: काम पूरा होने पर लॉगशीट और बिल के अनुसार पेमेंट सीधे मशीन मालिक को करना होगा।',
            'कैंसिलेशन: मशीन यार्ड से निकलने से पहले व्हाट्सएप पर बताकर कैंसिल कर सकते हैं। मशीन निकलने के बाद कैंसिल करने पर आने-जाने का खर्च लागू हो सकता है।',
            'साइट व्यवस्था: मशीन के सुरक्षित आने-जाने और काम करने की अनुमति सुनिश्चित करना कस्टमर की जिम्मेदारी है।',
          ],
        },
        {
          id: 'owner',
          heading: '3. मशीन मालिकों के लिए शर्तें',
          paragraphs: ['यंत्रम पर अपनी मशीन रजिस्टर करने वाले मालिकों के लिए नियम:'],
          bullets: [
            'वेरिफिकेशन: मशीन के सही विवरण, फोटो, वैध RC और इंश्योरेंस दस्तावेज़ देना अनिवार्य है। गलत दस्तावेज़ मिलने पर प्रोफाइल हटा दिया जाएगा।',
            'बुकिंग चार्ज: मशीन रजिस्टर करना फ्री है। यंत्रम से कन्फर्म हुई बुकिंग पर मालिक को [BOOKING CHARGE] का बुकिंग चार्ज देना होगा।',
            'प्लेटफॉर्म बायपास न करें: यंत्रम से मिले कस्टमर से बुकिंग चार्ज बचाने के लिए प्लेटफॉर्म के बाहर सीधा सौदा नहीं किया जा सकता। ऐसा करने पर खाता स्थायी रूप से बंद कर दिया जाएगा।',
            'समय की पाबंदी और लॉगशीट: तय समय पर सही मशीन भेजना और ईमानदारी से लॉगशीट भरना अनिवार्य है।',
            'डेटा का सही उपयोग: कस्टमर का नंबर और लोकेशन केवल उसी बुकिंग के लिए उपयोग किया जाएगा।',
          ],
        },
        {
          id: 'contact',
          heading: '4. संपर्क जानकारी',
          paragraphs: [
            'इन शर्तों से जुड़े किसी भी सवाल के लिए support@yanthram.in या +91 93602 41903 पर संपर्क करें। पता: [BUSINESS ADDRESS]।',
          ],
        },
      ],
    },
    dataDeletion: {
      metaTitle: 'डेटा डिलीट करें — यंत्रम (Yanthram)',
      metaDescription: 'व्हाट्सएप या ईमेल के ज़रिए यंत्रम से अपना डेटा डिलीट करने की आसान प्रक्रिया।',
      title: 'डेटा डिलीट करने की प्रक्रिया',
      subtitle: 'आप किसी भी समय यंत्रम (Yanthram) के पास मौजूद अपना व्यक्तिगत डेटा डिलीट करने का अनुरोध कर सकते हैं।',
      lastUpdatedLabel: 'अंतिम अपडेट',
      lastUpdatedDate: 'दिसंबर 2026',
      tocHeading: 'विषय सूची',
      sections: [
        {
          id: 'how-to-request',
          heading: '1. अनुरोध कैसे भेजें',
          paragraphs: ['आप इन दो आसान तरीकों से अपना डेटा डिलीट करवा सकते हैं:'],
          bullets: [
            'व्हाट्सएप पर: अपने रजिस्टर्ड नंबर से +91 93602 41903 पर "delete my data" लिखकर भेजें।',
            'ईमेल पर: अपने नाम और रजिस्टर्ड फोन नंबर के साथ support@yanthram.in पर ईमेल भेजें।',
          ],
        },
        {
          id: 'what-is-deleted',
          heading: '2. कौन-सा डेटा डिलीट होगा',
          paragraphs: ['पहचान सत्यापित होने के बाद यंत्रम और Chatflo सिस्टम से यह जानकारी हटा दी जाएगी:'],
          bullets: [
            'आपका नाम, फोन नंबर और भाषा की पसंद।',
            'शेयर किए गए साइट लोकेशन पिन और बुकिंग पूछताछ।',
            'मशीन मालिक होने पर मशीन प्रोफाइल, फोटो, RC और इंश्योरेंस की कॉपी।',
          ],
        },
        {
          id: 'timeline',
          heading: '3. कितना समय लगेगा',
          paragraphs: [
            'आपका अनुरोध मिलने के 3 कार्य दिवसों के भीतर प्रक्रिया शुरू हो जाएगी और भारत के DPDP Act 2023 के अनुसार अधिकतम 30 दिनों के भीतर पूरा डेटा डिलीट करके आपको सूचित किया जाएगा।',
            'कानूनी या टैक्स नियमों के तहत आवश्यक बुनियादी बिल रिकॉर्ड कानूनी अवधि समाप्त होने पर स्वतः हटा दिए जाएंगे।',
          ],
        },
      ],
      ctaHeading: 'अभी व्हाट्सएप पर डेटा डिलीट अनुरोध भेजें',
      ctaBody: 'नीचे दिए बटन पर टैप करने से +91 93602 41903 के लिए "delete my data" मैसेज तैयार मिलेगा।',
      ctaButton: 'व्हाट्सएप पर "delete my data" भेजें',
    },
  },
};
