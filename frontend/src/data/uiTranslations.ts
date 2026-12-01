import { LanguageCode } from '../types/health';

export interface UiTranslations {
  appName: string;
  tagline: string;
  demoMode: string;
  offlineMode: string;
  emergencySos: string;
  readAloud: string;
  nav: {
    dashboard: string;
    voice: string;
    analysis: string;
    notebook: string;
    progress: string;
    habits: string;
    discover: string;
    privacy: string;
  };
  landing: {
    badge: string;
    heroTitle: string;
    heroSubtitle: string;
    startTalking: string;
    exploreFeatures: string;
    signIn: string;
    openApp: string;
    howItWorks: string;
    supportedLangs: string;
    privacyTitle: string;
  };
  dashboard: {
    greeting: string;
    question: string;
    subtitle: string;
    startVoiceBtn: string;
    notebookEntries: string;
    hydrationGoal: string;
    sleepTarget: string;
    latestCheckin: string;
    quickTools: string;
  };
  voice: {
    title: string;
    subtitle: string;
    tapToSpeak: string;
    listening: string;
    recording: string;
    processing: string;
    speaking: string;
    replay: string;
    stopAudio: string;
    newCheckin: string;
    autoSpeak: string;
    typePlaceholder: string;
    quickTapTitle: string;
    fullAnalysis: string;
    saveNotebook: string;
    savedToast: string;
    quickSymptoms: {
      fever: string;
      headache: string;
      coughCold: string;
      stomach: string;
      bodyPain: string;
      emergency: string;
    };
  };
  auth: {
    demoBtn: string;
    signInTab: string;
    signUpTab: string;
    nameLabel: string;
    emailLabel: string;
    passwordLabel: string;
    cityLabel: string;
    signInBtn: string;
    signUpBtn: string;
  };
}

export const UI_TRANSLATIONS: Record<LanguageCode, UiTranslations> = {
  en: {
    appName: 'Swasth Saathi Voice',
    tagline: 'Your Health, Your Voice, Your Companion.',
    demoMode: 'DEMO MODE',
    offlineMode: 'Offline Mode',
    emergencySos: 'Emergency 112 / 108',
    readAloud: 'Listen to Page',
    nav: {
      dashboard: 'Dashboard',
      voice: 'Voice Assistant',
      analysis: 'Symptom Analysis',
      notebook: 'Health Notebook',
      progress: 'Health Progress',
      habits: 'Habit Coach',
      discover: 'Doctors & Labs',
      privacy: 'Profile & Privacy'
    },
    landing: {
      badge: 'Voice-First Multilingual Health Companion for India',
      heroTitle: "Your Health Has a Voice. We're Here to Listen.",
      heroSubtitle:
        'Meet your multilingual AI health companion. Talk naturally, understand your symptoms, and take informed steps towards better health.',
      startTalking: 'Start Talking',
      exploreFeatures: 'Explore Features',
      signIn: 'Sign In',
      openApp: 'Open App',
      howItWorks: 'How Swasth Saathi Works',
      supportedLangs: 'Seven Supported Indian Languages',
      privacyTitle: 'Your Health Data Stays With You'
    },
    dashboard: {
      greeting: 'Namaste',
      question: 'How are you feeling today?',
      subtitle:
        'Start a voice check-in in 7 Indian languages to organize your symptoms and receive safe, evidence-informed next steps.',
      startVoiceBtn: 'Start Voice Check-in',
      notebookEntries: 'Notebook Entries',
      hydrationGoal: 'Daily Hydration Goal',
      sleepTarget: 'Sleep Target',
      latestCheckin: 'Latest Health Check-in',
      quickTools: 'Quick Tools'
    },
    voice: {
      title: 'Voice Health Assistant',
      subtitle: 'Tap the big microphone or tap a picture below to share your health concern.',
      tapToSpeak: 'Tap mic & speak',
      listening: 'Listening... speak now',
      recording: 'Capturing voice...',
      processing: 'Understanding...',
      speaking: 'Speaking reply...',
      replay: 'Replay Voice',
      stopAudio: 'Stop',
      newCheckin: 'New Check-in',
      autoSpeak: 'Voice Reply',
      typePlaceholder: 'Type your symptoms here...',
      quickTapTitle: 'One-Tap Visual Symptoms (No Typing Needed)',
      fullAnalysis: 'View Full Analysis',
      saveNotebook: 'Save to Notebook',
      savedToast: 'Saved to your encrypted Health Notebook!',
      quickSymptoms: {
        fever: 'Fever',
        headache: 'Headache',
        coughCold: 'Cough & Cold',
        stomach: 'Stomach Pain',
        bodyPain: 'Body Pain',
        emergency: 'Chest / Breathing'
      }
    },
    auth: {
      demoBtn: 'Explore Instantly in Demo Mode',
      signInTab: 'Sign In',
      signUpTab: 'Create Account',
      nameLabel: 'Full Name',
      emailLabel: 'Email ID',
      passwordLabel: 'Password (min 6 chars)',
      cityLabel: 'City / Village',
      signInBtn: 'Sign In with Email',
      signUpBtn: 'Create Account'
    }
  },
  hi: {
    appName: 'स्वास्थ्य साथी वॉयस',
    tagline: 'आपकी सेहत, आपकी आवाज़, आपका साथी।',
    demoMode: 'डेमो मोड',
    offlineMode: 'ऑफ़लाइन मोड',
    emergencySos: 'आपातकाल 112 / 108',
    readAloud: 'पेज सुनें',
    nav: {
      dashboard: 'होम डैशबोर्ड',
      voice: 'वॉयस असिस्टेंट',
      analysis: 'लक्षण जांच',
      notebook: 'हेल्थ नोटबुक',
      progress: 'सेहत प्रगति',
      habits: 'आदत कोच',
      discover: 'डॉक्टर और लैब',
      privacy: 'प्रोफ़ाइल व प्राइवेसी'
    },
    landing: {
      badge: 'भारत के लिए आवाज़-आधारित बहुभाषी स्वास्थ्य साथी',
      heroTitle: 'आपकी सेहत की अपनी आवाज़ है। हम सुनने के लिए यहाँ हैं।',
      heroSubtitle:
        'अपनी भाषा में आसानी से बात करें, अपने लक्षण समझें और बेहतर सेहत की ओर सही कदम बढ़ाएं।',
      startTalking: 'बात शुरू करें',
      exploreFeatures: 'सुविधाएं देखें',
      signIn: 'साइन इन',
      openApp: 'ऐप खोलें',
      howItWorks: 'स्वास्थ्य साथी कैसे काम करता है',
      supportedLangs: 'सात भारतीय भाषाएं समर्थित',
      privacyTitle: 'आपका स्वास्थ्य डेटा आपके पास सुरक्षित है'
    },
    dashboard: {
      greeting: 'नमस्ते',
      question: 'आज आपकी तबीयत कैसी है?',
      subtitle: 'अपनी भाषा में बोलकर लक्षण बताएं और सुरक्षित सलाह पाएं।',
      startVoiceBtn: 'आवाज़ से जांच शुरू करें',
      notebookEntries: 'नोटबुक रिकॉर्ड',
      hydrationGoal: 'दैनिक पानी का लक्ष्य',
      sleepTarget: 'नींद का लक्ष्य',
      latestCheckin: 'हाल की स्वास्थ्य जांच',
      quickTools: 'त्वरित सुविधाएं'
    },
    voice: {
      title: 'वॉयस स्वास्थ्य सहायक',
      subtitle: 'बड़ा माइक दबाएं या नीचे दिए चित्र पर टैप करके अपनी परेशानी बताएं।',
      tapToSpeak: 'माइक दबाकर बोलें',
      listening: 'सुन रहा हूँ... बोलिए',
      recording: 'आवाज़ रिकॉर्ड हो रही है...',
      processing: 'समझ रहा हूँ...',
      speaking: 'जवाब बोल रहा हूँ...',
      replay: 'फिर से सुनें',
      stopAudio: 'रोकें',
      newCheckin: 'नई जांच',
      autoSpeak: 'आवाज़ में जवाब',
      typePlaceholder: 'यहाँ लिखकर भी बता सकते हैं...',
      quickTapTitle: 'एक टैप में लक्षण चुनें (लिखने की ज़रूरत नहीं)',
      fullAnalysis: 'पूरी रिपोर्ट देखें',
      saveNotebook: 'नोटबुक में सेव करें',
      savedToast: 'आपकी हेल्थ नोटबुक में सुरक्षित हो गया!',
      quickSymptoms: {
        fever: 'बुखार',
        headache: 'सिरदर्द',
        coughCold: 'खांसी / जुकाम',
        stomach: 'पेट दर्द',
        bodyPain: 'बदन दर्द',
        emergency: 'सीने / सांस में तकलीफ'
      }
    },
    auth: {
      demoBtn: 'बिना लॉगिन डेमो मोड में देखें',
      signInTab: 'साइन इन',
      signUpTab: 'नया खाता बनाएं',
      nameLabel: 'पूरा नाम',
      emailLabel: 'ईमेल आईडी',
      passwordLabel: 'पासवर्ड (कम से कम 6 अक्षर)',
      cityLabel: 'शहर / गाँव',
      signInBtn: 'ईमेल से लॉगिन करें',
      signUpBtn: 'खाता बनाएं'
    }
  },
  bn: {
    appName: 'স্বাস্থ্য সাথী ভয়েস',
    tagline: 'আপনার স্বাস্থ্য, আপনার কণ্ঠ, আপনার সঙ্গী।',
    demoMode: 'ডেমো মোড',
    offlineMode: 'অফলাইন মোড',
    emergencySos: 'জরুরি ১১২ / ১০৮',
    readAloud: 'শুনুন',
    nav: {
      dashboard: 'ড্যাশবোর্ড',
      voice: 'ভয়েস সহায়ক',
      analysis: 'লক্ষণ বিশ্লেষণ',
      notebook: 'স্বাস্থ্য নোটবুক',
      progress: 'স্বাস্থ্যের উন্নতি',
      habits: 'অভ্যাস কোচ',
      discover: 'ডাক্তার ও ল্যাব',
      privacy: 'প্রোফাইল ও গোপনীয়তা'
    },
    landing: {
      badge: 'ভারতের জন্য বহুভাষিক ভয়েস স্বাস্থ্য সঙ্গী',
      heroTitle: 'আপনার স্বাস্থ্যের কণ্ঠস্বর আছে। আমরা শুনতে প্রস্তুত।',
      heroSubtitle: 'নিজের ভাষায় কথা বলুন, উপসর্গ বুঝুন এবং নিরাপদ পরামর্শ পান।',
      startTalking: 'কথা বলা শুরু করুন',
      exploreFeatures: 'বৈশিষ্ট্য দেখুন',
      signIn: 'সাইন ইন',
      openApp: 'অ্যাপ খুলুন',
      howItWorks: 'স্বাস্থ্য সাথী কীভাবে কাজ করে',
      supportedLangs: 'সাতটি ভারতীয় ভাষা',
      privacyTitle: 'আপনার স্বাস্থ্য তথ্য আপনার কাছেই সুরক্ষিত'
    },
    dashboard: {
      greeting: 'নমস্কার',
      question: 'আজ আপনার শরীর কেমন আছে?',
      subtitle: 'আপনার ভাষায় কথা বলে উপসর্গ জানান এবং নিরাপদ পরামর্শ নিন।',
      startVoiceBtn: 'ভয়েস চেক-ইন শুরু করুন',
      notebookEntries: 'নোটবুক এন্ট্রি',
      hydrationGoal: 'দৈনিক জলের লক্ষ্য',
      sleepTarget: 'ঘুমের লক্ষ্য',
      latestCheckin: 'সাম্প্রতিক স্বাস্থ্য পরীক্ষা',
      quickTools: 'দ্রুত টুলস'
    },
    voice: {
      title: 'ভয়েস স্বাস্থ্য সহায়ক',
      subtitle: 'মাইকে ট্যাপ করে বলুন বা নিচের ছবিতে ট্যাপ করুন।',
      tapToSpeak: 'মাইকে ট্যাপ করে বলুন',
      listening: 'শুনছি... বলুন',
      recording: 'রেকর্ড হচ্ছে...',
      processing: 'বুঝছি...',
      speaking: 'উত্তর বলছি...',
      replay: 'আবার শুনুন',
      stopAudio: 'থামুন',
      newCheckin: 'নতুন পরীক্ষা',
      autoSpeak: 'ভয়েস উত্তর',
      typePlaceholder: 'এখানে লিখুন...',
      quickTapTitle: 'এক ট্যাপে উপসর্গ বেছে নিন',
      fullAnalysis: 'সম্পূর্ণ বিশ্লেষণ দেখুন',
      saveNotebook: 'নোটবুকে সেভ করুন',
      savedToast: 'নোটবুকে সংরক্ষিত হয়েছে!',
      quickSymptoms: {
        fever: 'জ্বর',
        headache: 'মাথা ব্যথা',
        coughCold: 'সর্দি-কাশি',
        stomach: 'পেট ব্যথা',
        bodyPain: 'গা ব্যথা',
        emergency: 'বুক / শ্বাসকষ্ট'
      }
    },
    auth: {
      demoBtn: 'ডেমো মোডে দেখুন',
      signInTab: 'সাইন ইন',
      signUpTab: 'অ্যাকাউন্ট তৈরি করুন',
      nameLabel: 'পুরো নাম',
      emailLabel: 'ইমেল আইডি',
      passwordLabel: 'পাসওয়ার্ড (কমপক্ষে ৬ অক্ষর)',
      cityLabel: 'শহর / গ্রাম',
      signInBtn: 'ইমেল দিয়ে লগইন',
      signUpBtn: 'অ্যাকাউন্ট তৈরি করুন'
    }
  },
  ta: {
    appName: 'ஸ்வாஸ்த் சாத்தி வாய்ஸ்',
    tagline: 'உங்கள் ஆரோக்கியம், உங்கள் குரல், உங்கள் துணை.',
    demoMode: 'டெமோ முறை',
    offlineMode: 'ஆஃப்லைன்',
    emergencySos: 'அவசரம் 112 / 108',
    readAloud: 'கேட்கவும்',
    nav: {
      dashboard: 'முகப்பு',
      voice: 'குரல் உதவியாளர்',
      analysis: 'அறிகுறி ஆய்வு',
      notebook: 'ஆரோக்கிய குறிப்பேடு',
      progress: 'முன்னேற்றம்',
      habits: 'பழக்க பயிற்சி',
      discover: 'மருத்துவர் & ஆய்வகம்',
      privacy: 'சுயவிவரம் & தனியுரிமை'
    },
    landing: {
      badge: 'இந்தியாவிற்கான பன்மொழி குரல் ஆரோக்கிய துணை',
      heroTitle: 'உங்கள் ஆரோக்கியத்திற்கு குரல் உள்ளது. நாங்கள் கேட்கிறோம்.',
      heroSubtitle: 'உங்கள் மொழியில் பேசுங்கள், அறிகுறிகளைப் புரிந்து பாதுகாப்பான வழிகாட்டுதல் பெறுங்கள்.',
      startTalking: 'பேசத் தொடங்குங்கள்',
      exploreFeatures: 'அம்சங்களைப் பார்க்க',
      signIn: 'உள்நுழைய',
      openApp: 'ஆப் திறக்க',
      howItWorks: 'எப்படி வேலை செய்கிறது',
      supportedLangs: 'ஏழு இந்திய மொழிகள்',
      privacyTitle: 'உங்கள் தகவல் உங்களிடம் பாதுகாப்பாக உள்ளது'
    },
    dashboard: {
      greeting: 'வணக்கம்',
      question: 'இன்று உங்கள் உடல்நிலை எப்படி உள்ளது?',
      subtitle: 'உங்கள் மொழியில் பேசி அறிகுறிகளைப் பதிவு செய்யுங்கள்.',
      startVoiceBtn: 'குரல் சோதனை தொடங்கு',
      notebookEntries: 'குறிப்பேடு பதிவுகள்',
      hydrationGoal: 'தினசரி நீர் இலக்கு',
      sleepTarget: 'தூக்க இலக்கு',
      latestCheckin: 'சமீபத்திய சோதனை',
      quickTools: 'விரைவு கருவிகள்'
    },
    voice: {
      title: 'குரல் ஆரோக்கிய உதவியாளர்',
      subtitle: 'மைக்கை அழுத்தி பேசுங்கள் அல்லது கீழே உள்ள படத்தைத் தட்டவும்.',
      tapToSpeak: 'மைக்கை தட்டி பேசவும்',
      listening: 'கேட்கிறேன்... பேசுங்கள்',
      recording: 'பதிவு செய்கிறது...',
      processing: 'புரிந்துகொள்கிறது...',
      speaking: 'பதில் சொல்கிறது...',
      replay: 'மீண்டும் கேள்',
      stopAudio: 'நிறுத்து',
      newCheckin: 'புதிய சோதனை',
      autoSpeak: 'குரல் பதில்',
      typePlaceholder: 'இங்கே தட்டச்சு செய்யவும்...',
      quickTapTitle: 'ஒரு தட்டில் அறிகுறியைத் தேர்ந்தெடுக்கவும்',
      fullAnalysis: 'முழு ஆய்வு பார்க்க',
      saveNotebook: 'குறிப்பேட்டில் சேமி',
      savedToast: 'குறிப்பேட்டில் சேமிக்கப்பட்டது!',
      quickSymptoms: {
        fever: 'காய்ச்சல்',
        headache: 'தலை வலி',
        coughCold: 'சளி / இருமல்',
        stomach: 'வயிற்று வலி',
        bodyPain: 'உடல் வலி',
        emergency: 'நெஞ்சு / மூச்சு'
      }
    },
    auth: {
      demoBtn: 'டெமோ முறையில் பார்க்க',
      signInTab: 'உள்நுழைய',
      signUpTab: 'புதிய கணக்கு',
      nameLabel: 'முழுப் பெயர்',
      emailLabel: 'மின்னஞ்சல்',
      passwordLabel: 'கடவுச்சொல் (குறைந்தது 6)',
      cityLabel: 'நகரம் / கிராமம்',
      signInBtn: 'உள்நுழையவும்',
      signUpBtn: 'கணக்கை உருவாக்கவும்'
    }
  },
  mr: {
    appName: 'स्वास्थ्य साथी व्हॉइस',
    tagline: 'तुमचे आरोग्य, तुमचा आवाज, तुमचा सोबती.',
    demoMode: 'डेमो मोड',
    offlineMode: 'ऑफलाइन मोड',
    emergencySos: 'तातडीची मदत 112 / 108',
    readAloud: 'ऐका',
    nav: {
      dashboard: 'डॅशबोर्ड',
      voice: 'व्हॉइस असिस्टंट',
      analysis: 'लक्षणे तपासणी',
      notebook: 'हेल्थ नोटबुक',
      progress: 'आरोग्य प्रगती',
      habits: 'सवय प्रशिक्षक',
      discover: 'डॉक्टर आणि लॅब',
      privacy: 'प्रोफाइल व गोपनीयता'
    },
    landing: {
      badge: 'भारतासाठी बहुभाषिक व्हॉइस आरोग्य सोबती',
      heroTitle: 'तुमच्या आरोग्याला आवाज आहे. आम्ही ऐकण्यासाठी येथे आहोत.',
      heroSubtitle: 'तुमच्या भाषेत बोला, लक्षणे समजून घ्या आणि योग्य सल्ला मिळवा.',
      startTalking: 'बोलणे सुरू करा',
      exploreFeatures: 'वैशिष्ट्ये पहा',
      signIn: 'साइन इन',
      openApp: 'ॲप उघडा',
      howItWorks: 'स्वास्थ्य साथी कसे काम करते',
      supportedLangs: 'सात भारतीय भाषा',
      privacyTitle: 'तुमचा आरोग्य डेटा तुमच्याकडे सुरक्षित राहतो'
    },
    dashboard: {
      greeting: 'नमस्कार',
      question: 'आज तुम्हाला कसे वाटत आहे?',
      subtitle: 'तुमच्या भाषेत बोलून लक्षणे सांगा आणि सुरक्षित मार्गदर्शन मिळवा.',
      startVoiceBtn: 'आवाज तपासणी सुरू करा',
      notebookEntries: 'नोटबुक नोंदी',
      hydrationGoal: 'दैनिक पाण्याचे लक्ष्य',
      sleepTarget: 'झोपेचे लक्ष्य',
      latestCheckin: 'अलीकडील तपासणी',
      quickTools: 'जलद साधने'
    },
    voice: {
      title: 'व्हॉइस आरोग्य सहाय्यक',
      subtitle: 'मोठा माइक दाबा किंवा खालील चित्रावर टॅप करून तुमची तक्रार सांगा.',
      tapToSpeak: 'माइक दाबून बोला',
      listening: 'ऐकत आहे... बोला',
      recording: 'आवाज नोंदवत आहे...',
      processing: 'समजून घेत आहे...',
      speaking: 'उत्तर देत आहे...',
      replay: 'पुन्हा ऐका',
      stopAudio: 'थांबा',
      newCheckin: 'नवीन तपासणी',
      autoSpeak: 'आवाजात उत्तर',
      typePlaceholder: 'येथे टाइप करा...',
      quickTapTitle: 'एका टॅपमध्ये लक्षणे निवडा',
      fullAnalysis: 'संपूर्ण विश्लेषण पहा',
      saveNotebook: 'नोटबुकमध्ये सेव्ह करा',
      savedToast: 'नोटबुकमध्ये सेव्ह केले!',
      quickSymptoms: {
        fever: 'ताप',
        headache: 'डोकेदुखी',
        coughCold: 'खोकला / सर्दी',
        stomach: 'पोटदुखी',
        bodyPain: 'अंगदुखी',
        emergency: 'छाती / श्वास'
      }
    },
    auth: {
      demoBtn: 'डेमो मोडमध्ये पहा',
      signInTab: 'साइन इन',
      signUpTab: 'नवीन खाते',
      nameLabel: 'पूर्ण नाव',
      emailLabel: 'ईमेल आयडी',
      passwordLabel: 'पासवर्ड (किमान ६ अक्षरे)',
      cityLabel: 'शहर / गाव',
      signInBtn: 'लॉगिन करा',
      signUpBtn: 'खाते तयार करा'
    }
  },
  te: {
    appName: 'స్వాస్థ్ సాథీ వాయిస్',
    tagline: 'మీ ఆరోగ్యం, మీ గొంతు, మీ నేస్తం.',
    demoMode: 'డెమో మోడ్',
    offlineMode: 'ఆఫ్‌లైన్',
    emergencySos: 'అత్యవసరం 112 / 108',
    readAloud: 'వినండి',
    nav: {
      dashboard: 'డ్యాష్‌బోర్డ్',
      voice: 'వాయిస్ సహాయకుడు',
      analysis: 'లక్షణాల విశ్లేషణ',
      notebook: 'ఆరోగ్య నోట్‌బుక్',
      progress: 'పురోగతి',
      habits: 'అలవాట్ల కోచ్',
      discover: 'డాక్టర్లు & ల్యాబ్‌లు',
      privacy: 'ప్రొఫైల్ & గోప్యత'
    },
    landing: {
      badge: 'భారతదేశం కోసం బహుభాషా వాయిస్ ఆరోగ్య నేస్తం',
      heroTitle: 'మీ ఆరోగ్యానికి ఒక గొంతు ఉంది. మేము వినడానికి సిద్ధంగా ఉన్నాము.',
      heroSubtitle: 'మీ భాషలో సహజంగా మాట్లాడండి, లక్షణాలను అర్థం చేసుకోండి.',
      startTalking: 'మాట్లాడటం ప్రారంభించండి',
      exploreFeatures: 'ఫీచర్లు చూడండి',
      signIn: 'సైన్ ఇన్',
      openApp: 'యాప్ తెరవండి',
      howItWorks: 'ఇది ఎలా పనిచేస్తుంది',
      supportedLangs: 'ఏడు భారతీయ భాషలు',
      privacyTitle: 'మీ ఆరోగ్య డేటా మీ వద్దే సురక్షితంగా ఉంటుంది'
    },
    dashboard: {
      greeting: 'నమస్కారం',
      question: 'ఈరోజు మీ ఆరోగ్యం ఎలా ఉంది?',
      subtitle: 'మీ భాషలో మాట్లాడి సురక్షితమైన సలహా పొందండి.',
      startVoiceBtn: 'వాయిస్ చెక్-ఇన్ ప్రారంభించండి',
      notebookEntries: 'నోట్‌బుక్ నమోదులు',
      hydrationGoal: 'రోజువారీ నీటి లక్ష్యం',
      sleepTarget: 'నిద్ర లక్ష్యం',
      latestCheckin: 'తాజా చెక్-ఇన్',
      quickTools: 'త్వరిత సాధనాలు'
    },
    voice: {
      title: 'వాయిస్ ఆరోగ్య సహాయకుడు',
      subtitle: 'మైక్ నొక్కి మాట్లాడండి లేదా కింద ఉన్న చిత్రాన్ని ట్యాప్ చేయండి.',
      tapToSpeak: 'మైక్ నొక్కి మాట్లాడండి',
      listening: 'వింటున్నాను... మాట్లాడండి',
      recording: 'రికార్డ్ అవుతోంది...',
      processing: 'అర్థం చేసుకుంటోంది...',
      speaking: 'సమాధానం చెబుతోంది...',
      replay: 'మళ్లీ వినండి',
      stopAudio: 'ఆపండి',
      newCheckin: 'కొత్త చెక్-ఇన్',
      autoSpeak: 'వాయిస్ సమాధానం',
      typePlaceholder: 'ఇక్కడ టైప్ చేయండి...',
      quickTapTitle: 'ఒక్క ట్యాప్‌తో లక్షణాన్ని ఎంచుకోండి',
      fullAnalysis: 'పూర్తి విశ్లేషణ చూడండి',
      saveNotebook: 'నోట్‌బుక్‌లో సేవ్ చేయండి',
      savedToast: 'నోట్‌బుక్‌లో సేవ్ చేయబడింది!',
      quickSymptoms: {
        fever: 'జ్వరం',
        headache: 'తలనొప్పి',
        coughCold: 'దగ్గు / జలుబు',
        stomach: 'కడుపు నొప్పి',
        bodyPain: 'ఒంటి నొప్పులు',
        emergency: 'ఛాతీ / శ్వాస'
      }
    },
    auth: {
      demoBtn: 'డెమో మోడ్‌లో చూడండి',
      signInTab: 'సైన్ ఇన్',
      signUpTab: 'ఖాతా సృష్టించండి',
      nameLabel: 'పూర్తి పేరు',
      emailLabel: 'ఇమెయిల్ ఐడి',
      passwordLabel: 'పాస్‌వర్డ్ (కనీసం 6 అక్షరాలు)',
      cityLabel: 'నగరం / గ్రామం',
      signInBtn: 'లాగిన్ చేయండి',
      signUpBtn: 'ఖాతా సృష్టించండి'
    }
  },
  gu: {
    appName: 'સ્વાસ્થ્ય સાથી વોઇસ',
    tagline: 'તમારું સ્વાસ્થ્ય, તમારો અવાજ, તમારો સાથી.',
    demoMode: 'ડેમો મોડ',
    offlineMode: 'ઓફલાઇન મોડ',
    emergencySos: 'ઈમરજન્સી 112 / 108',
    readAloud: 'સાંભળો',
    nav: {
      dashboard: 'ડેશબોર્ડ',
      voice: 'વોઇસ આસિસ્ટન્ટ',
      analysis: 'લક્ષણ તપાસ',
      notebook: 'હેલ્થ નોટબુક',
      progress: 'આરોગ્ય પ્રગતિ',
      habits: 'આદત કોચ',
      discover: 'ડૉક્ટર અને લેબ',
      privacy: 'પ્રોફાઇલ અને પ્રાઇવસી'
    },
    landing: {
      badge: 'ભારત માટે બહુભાષી વોઇસ સ્વાસ્થ્ય સાથી',
      heroTitle: 'તમારા સ્વાસ્થ્યનો અવાજ છે. અમે સાંભળવા માટે અહીં છીએ.',
      heroSubtitle: 'તમારી ભાષામાં વાત કરો, લક્ષણો સમજો અને સુરક્ષિત માર્ગદર્શન મેળવો.',
      startTalking: 'વાત શરૂ કરો',
      exploreFeatures: 'સુવિધાઓ જુઓ',
      signIn: 'સાઇન ઇન',
      openApp: 'એપ ખોલો',
      howItWorks: 'કેવી રીતે કામ કરે છે',
      supportedLangs: 'સાત ભારતીય ભાષાઓ',
      privacyTitle: 'તમારો સ્વાસ્થ્ય ડેટા તમારી પાસે સુરક્ષિત રહે છે'
    },
    dashboard: {
      greeting: 'નમસ્તે',
      question: 'આજે તમારી તબિયત કેવી છે?',
      subtitle: 'તમારી ભાષામાં બોલીને લક્ષણો જણાવો અને સુરક્ષિત સલાહ મેળવો.',
      startVoiceBtn: 'વોઇસ ચેક-ઇન શરૂ કરો',
      notebookEntries: 'નોટબુક નોંધો',
      hydrationGoal: 'દૈનિક પાણીનું લક્ષ્ય',
      sleepTarget: 'ઊંઘનું લક્ષ્ય',
      latestCheckin: 'તાજેતરની તપાસ',
      quickTools: 'ઝડપી સાધનો'
    },
    voice: {
      title: 'વોઇસ સ્વાસ્થ્ય સહાયક',
      subtitle: 'મોટું માઇક દબાવો અથવા નીચેના ચિત્ર પર ટૅપ કરીને તમારી તકલીફ જણાવો.',
      tapToSpeak: 'માઇક દબાવીને બોલો',
      listening: 'સાંભળી રહ્યો છું... બોલો',
      recording: 'રેકોર્ડ થઈ રહ્યું છે...',
      processing: 'સમજી રહ્યો છું...',
      speaking: 'જવાબ બોલી રહ્યો છું...',
      replay: 'ફરી સાંભળો',
      stopAudio: 'રોકો',
      newCheckin: 'નવી તપાસ',
      autoSpeak: 'વોઇસ જવાબ',
      typePlaceholder: 'અહીં લખો...',
      quickTapTitle: 'એક ટૅપમાં લક્ષણ પસંદ કરો',
      fullAnalysis: 'સંપૂર્ણ વિશ્લેષણ જુઓ',
      saveNotebook: 'નોટબુકમાં સેવ કરો',
      savedToast: 'નોટબુકમાં સુરક્ષિત થઈ ગયું!',
      quickSymptoms: {
        fever: 'તાવ',
        headache: 'માથાનો દુખાવો',
        coughCold: 'શરદી / ઉધરસ',
        stomach: 'પેટમાં દુખાવો',
        bodyPain: 'શરીરમાં દુખાવો',
        emergency: 'છાતી / શ્વાસ'
      }
    },
    auth: {
      demoBtn: 'ડેમો મોડમાં જુઓ',
      signInTab: 'સાઇન ઇન',
      signUpTab: 'નવું ખાતું બનાવો',
      nameLabel: 'પૂરું નામ',
      emailLabel: 'ઈમેલ આઈડી',
      passwordLabel: 'પાસવર્ડ (ઓછામાં ઓછા 6 અક્ષર)',
      cityLabel: 'શહેર / ગામ',
      signInBtn: 'ઈમેલથી લોગિન કરો',
      signUpBtn: 'ખાતું બનાવો'
    }
  }
};

export function useTranslation(lang: LanguageCode): UiTranslations {
  return UI_TRANSLATIONS[lang] || UI_TRANSLATIONS.en;
}
