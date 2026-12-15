export type Lang = 'ml' | 'en' | 'hi';

export const CONTACT = {
  phoneDisplay: '+91 93602 41903',
  phoneRaw: '919360241903',
  telHref: 'tel:+919360241903',
  email: 'support@yanthram.in',
  mailtoHref: 'mailto:support@yanthram.in',
  website: 'yanthram.in',
  address: '[BUSINESS ADDRESS]',
} as const;

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${CONTACT.phoneRaw}?text=${encodeURIComponent(message)}`;
}

export function getCustomerWhatsAppUrl(lang: Lang): string {
  const messages: Record<Lang, string> = {
    ml: 'എനിക്ക് ഒരു മെഷീൻ വേണം',
    en: 'I need a machine',
    hi: 'मुझे मशीन चाहिए',
  };
  return buildWhatsAppUrl(messages[lang]);
}

export function getOwnerWhatsAppUrl(lang: Lang): string {
  const messages: Record<Lang, string> = {
    ml: 'എന്റെ മെഷീൻ രജിസ്റ്റർ ചെയ്യണം',
    en: 'Register my machine',
    hi: 'मेरी मशीन रजिस्टर करनी है',
  };
  return buildWhatsAppUrl(messages[lang]);
}

export function getMachineWhatsAppUrl(lang: Lang, machineName: string): string {
  const messages: Record<Lang, string> = {
    ml: `എനിക്ക് ഒരു ${machineName} വേണം`,
    en: `I need a ${machineName}`,
    hi: `मुझे ${machineName} चाहिए`,
  };
  return buildWhatsAppUrl(messages[lang]);
}

export function getOtherMachineWhatsAppUrl(lang: Lang, categoryName?: string): string {
  if (categoryName) {
    const messages: Record<Lang, string> = {
      ml: `${categoryName} വിഭാഗത്തിൽ മറ്റൊരു മെഷീൻ ആവശ്യമുണ്ട്`,
      en: `I need another machine under ${categoryName}`,
      hi: `मुझे ${categoryName} श्रेणी में कोई दूसरी मशीन चाहिए`,
    };
    return buildWhatsAppUrl(messages[lang]);
  }
  const messages: Record<Lang, string> = {
    ml: 'ലിസ്റ്റിൽ ഇല്ലാത്ത മറ്റൊരു കൺസ്ട്രക്ഷൻ മെഷീൻ വേണം',
    en: 'I need a construction machine not listed on the website',
    hi: 'मुझे वेबसाइट की लिस्ट में न होने वाली दूसरी मशीन चाहिए',
  };
  return buildWhatsAppUrl(messages[lang]);
}

export function getDistrictWhatsAppUrl(lang: Lang, districtName: string): string {
  const messages: Record<Lang, string> = {
    ml: `${districtName} ജില്ലയിൽ എനിക്ക് ഒരു മെഷീൻ വേണം`,
    en: `I need a machine in ${districtName}`,
    hi: `मुझे ${districtName} में मशीन चाहिए`,
  };
  return buildWhatsAppUrl(messages[lang]);
}

export function getDataDeletionWhatsAppUrl(lang: Lang): string {
  const messages: Record<Lang, string> = {
    ml: 'delete my data — എന്റെ വിവരങ്ങൾ നീക്കം ചെയ്യണം',
    en: 'delete my data',
    hi: 'delete my data — मेरा डेटा डिलीट करें',
  };
  return buildWhatsAppUrl(messages[lang]);
}
