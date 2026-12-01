import { LanguageCode, LanguageOption } from '../types/health';

export const SUPPORTED_LANGUAGES: LanguageOption[] = [
  {
    code: 'en',
    name: 'English',
    nativeName: 'English',
    bcp47: 'en-IN',
    samplePrompt: 'I have had a mild headache since yesterday.',
    greeting: 'Namaste! I am Swasth Saathi. Tap the mic or type to share how you are feeling today.'
  },
  {
    code: 'hi',
    name: 'Hindi',
    nativeName: 'हिन्दी',
    bcp47: 'hi-IN',
    samplePrompt: 'Mujhe kal se headache ho raha hai.',
    greeting: 'Namaste! Main Swasth Saathi hoon. Mic dabakar ya likhkar batayein aapko kya takleef hai.'
  },
  {
    code: 'bn',
    name: 'Bengali',
    nativeName: 'বাংলা',
    bcp47: 'bn-IN',
    samplePrompt: 'Amar kal theke matha byatha korche.',
    greeting: 'Nomoshkar! Ami Swasth Saathi. Mic-e tap kore ba likhe apnar shomossha bolun.'
  },
  {
    code: 'ta',
    name: 'Tamil',
    nativeName: 'தமிழ்',
    bcp47: 'ta-IN',
    samplePrompt: 'Enakku netru irundhu thalai vali irukku.',
    greeting: 'Vanakkam! Naan Swasth Saathi. Mic-ai azhutthi alladhu type seidhu ungal udal nilaiyai sollungal.'
  },
  {
    code: 'mr',
    name: 'Marathi',
    nativeName: 'मराठी',
    bcp47: 'mr-IN',
    samplePrompt: 'Mala kal pasun doke dukhat aahe.',
    greeting: 'Namaskar! Mi Swasth Saathi aahe. Mic dabun kinva lihun tumchi takrar sanga.'
  },
  {
    code: 'te',
    name: 'Telugu',
    nativeName: 'తెలుగు',
    bcp47: 'te-IN',
    samplePrompt: 'Naaku ninna nundi tala noppi ga undi.',
    greeting: 'Namaskaram! Nenu Swasth Saathi. Mic nokki leda type chesi mee aarogya paristhiti cheppandi.'
  },
  {
    code: 'gu',
    name: 'Gujarati',
    nativeName: 'ગુજરાતી',
    bcp47: 'gu-IN',
    samplePrompt: 'Mane kal thi mathu dukhe che.',
    greeting: 'Namaste! Hu Swasth Saathi chu. Mic dabavine athva lakhine tamari taklif janavo.'
  }
];

export function getLanguageOption(code: LanguageCode): LanguageOption {
  return SUPPORTED_LANGUAGES.find((l) => l.code === code) || SUPPORTED_LANGUAGES[0];
}
