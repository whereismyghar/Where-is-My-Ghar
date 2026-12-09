(() => {
  const supportEmail = "supportwhereismyghar@gmail.com";
  const supportNumber = "919304493065";
  let savedLanguages = [];
  let savedTheme = null;
  try {
    const currentLanguage = localStorage.getItem("userLanguage");
    const legacyLanguage = localStorage.getItem("hasOnboarded") === "true"
      ? localStorage.getItem("wimg_app_language")
      : null;
    savedLanguages = [currentLanguage, legacyLanguage];
    savedTheme = localStorage.getItem("wimg-theme");
  } catch (error) {
    console.warn("Could not read the saved app preferences for the legal page.", error);
  }
  const queryLanguage = new URLSearchParams(window.location.search).get("lang");
  const language = window.wimgI18n.resolveLanguage(
    [queryLanguage, ...savedLanguages],
    "en",
  );
  const setTheme = (theme) => {
    document.documentElement.dataset.theme = ["light", "dark", "system"].includes(theme)
      ? theme
      : "system";
  };
  setTheme(savedTheme);
  window.addEventListener("storage", (event) => {
    if (event.key === "wimg-theme") {
      setTheme(event.newValue);
    } else if (["hasOnboarded", "userLanguage", "wimg_app_language"].includes(event.key)) {
      window.location.reload();
    }
  });

  const translations = {
    hi: {
      navigation: {
        privacy: "गोपनीयता",
        terms: "शर्तें",
        deletion: "खाता हटाएँ",
        label: "कानूनी पेज",
        home: "Where Is My Ghar होम",
      },
      pages: {
        "privacy-policy": {
          title: "गोपनीयता नीति | Where Is My Ghar",
          description: "जानें कि Where Is My Ghar कौन-सी जानकारी इस्तेमाल करता है और आप उसे कैसे नियंत्रित कर सकते हैं।",
          eyebrow: "गोपनीयता की जानकारी",
          heading: "गोपनीयता नीति",
          updated: "8 दिसंबर, 2026",
          intro: "Where Is My Ghar किराये की लिस्टिंग और अकाउंट सुविधाएँ चलाने के लिए ज़रूरी जानकारी इस्तेमाल करता है। यह नीति वेबसाइट और समर्थित ऐप पर लागू है।",
          sections: [
            {
              heading: "हम कौन-सी जानकारी इस्तेमाल करते हैं",
              bullets: [
                "अकाउंट: आपका फोन नंबर और साइन-इन सेशन; साथ ही वह नाम या संपर्क जानकारी जो आप जोड़ते हैं।",
                "लिस्टिंग: प्रॉपर्टी और किराये की जानकारी, पता, उपलब्धता, संपर्क विवरण और आपकी अपलोड की गई तस्वीरें। कुछ विवरण केवल साइन-इन करने वालों को दिखते हैं।",
                "सेव और रिपोर्ट: सेव की गई प्रॉपर्टी और रिपोर्ट की जानकारी इन सुविधाओं और लिस्टिंग की समीक्षा के लिए इस्तेमाल होती है।",
                "डिवाइस स्टोरेज: भाषा/थीम जैसी सेटिंग, पता इतिहास और अधूरी लिस्टिंग के ड्राफ्ट आपके डिवाइस पर सेव हो सकते हैं।",
              ],
            },
            {
              heading: "लोकेशन और अनुमतियाँ",
              bullets: [
                "लोकेशन वैकल्पिक है। Nearby या Use Current Location चुनने पर निर्देशांक नज़दीकी लिस्टिंग और दूरी दिखाने में मदद करते हैं। साइन-इन रहते GPS खोज करने पर साझा कैश में अनुमानित एरिया जुड़ सकता है।",
                "मालिक पता लिख सकते हैं या GPS चुन सकते हैं। लिखा हुआ एरिया साझा GPS कैश से मिलाया जा सकता है। यह केवल फीड की अनुमानित दूरी के लिए है; इससे पता या मैप-पिन सत्यापित नहीं होता। सत्यापित GPS निर्देशांक न हों तो मैप और दिशा पते के आधार पर खुलते हैं।",
                "माइक केवल तब इस्तेमाल होता है जब आप वॉइस सर्च शुरू करते हैं। ब्राउज़र या डिवाइस की स्पीच सेवा ऑडियो प्रोसेस कर सकती है; हम ऑडियो रिकॉर्डिंग अपने बैकएंड में सेव नहीं करते।",
                "तस्वीरें देना वैकल्पिक है। कॉल, WhatsApp, शेयर और मैप तभी खुलते हैं जब आप उन्हें चुनते हैं।",
              ],
            },
            {
              heading: "हमारी सेवाएँ",
              bullets: [
                "Supabase साइन-इन, डेटाबेस और अपलोड की गई फ़ाइलें संभालता है।",
                "मैप या दिशा खोलने पर Google Maps को पता या निर्देशांक मिल सकते हैं। Google Fonts और Unsplash ऐप के एसेट देते हैं। वॉइस सर्च को ब्राउज़र या डिवाइस प्रोसेस कर सकता है।",
                "फोन, WhatsApp और डिवाइस शेयरिंग तभी खुलते हैं जब आप चुनते हैं। उनकी अपनी गोपनीयता नीतियाँ लागू होती हैं।",
              ],
            },
            {
              heading: "जानकारी हटाना",
              paragraphs: [
                "ऐप से अकाउंट हटाने पर लॉगिन पहचान, प्रोफाइल, लिस्टिंग, सेव की गई प्रॉपर्टी, रिपोर्ट और अपलोड की गई प्रोफाइल या लिस्टिंग तस्वीरें हटती हैं। डिवाइस से अकाउंट-विशिष्ट पता इतिहास और ड्राफ्ट भी हटते हैं। भाषा या थीम जैसी सामान्य सेटिंग रह सकती है।",
                "ऐप में साइन-इन न कर पाने पर अपना रजिस्टर्ड नाम और फोन नंबर ईमेल करें। अनुरोध की मैन्युअल समीक्षा 7–10 कार्य-दिवस में होती है। बाहरी सेवाओं के पास मौजूद जानकारी उनकी अपनी अवधि के अनुसार रहती है।",
              ],
            },
            {
              heading: "सुरक्षा और बदलाव",
              paragraphs: [
                "कनेक्शन HTTPS/TLS इस्तेमाल करते हैं और बैकएंड एक्सेस Supabase Row Level Security से सुरक्षित है। नीति में बदलाव होने पर ऊपर दी तारीख अपडेट होगी।",
              ],
            },
            {
              heading: "संपर्क",
              contact: true,
              intro: "गोपनीयता या अकाउंट से जुड़ा सवाल हो तो संपर्क करें:",
              whatsappMessage: "Mujhe privacy ke baare mein sawal hai",
            },
          ],
        },
        "terms-of-use": {
          title: "उपयोग की शर्तें | Where Is My Ghar",
          description: "Where Is My Ghar पर मालिक और किरायेदार के लिए मुख्य नियम पढ़ें।",
          eyebrow: "सेवा का उपयोग",
          heading: "उपयोग की शर्तें",
          updated: "8 दिसंबर, 2026",
          intro: "Where Is My Ghar इस्तेमाल करने पर आप इन बुनियादी नियमों से सहमत होते हैं। सहमत न हों तो सेवा का उपयोग न करें।",
          sections: [
            {
              heading: "सेवा क्या करती है",
              paragraphs: [
                "ऐप मालिकों को किराये की लिस्टिंग डालने और किरायेदारों को उन्हें खोजने देता है। हम ब्रोकर नहीं हैं, हर लिस्टिंग सत्यापित नहीं करते और यूज़र्स के बीच किराया या समझौता पूरा नहीं कराते।",
              ],
            },
            {
              heading: "अकाउंट का जिम्मेदारी से उपयोग करें",
              bullets: [
                "सही जानकारी दें और साइन-इन विवरण सुरक्षित रखें।",
                "गैर-कानूनी, भ्रामक, अपमानजनक या किसी के अधिकारों का उल्लंघन करने वाली सामग्री न डालें।",
                "स्पैम, स्क्रैपिंग, सेवा में रुकावट, किसी और की पहचान का इस्तेमाल या जानबूझकर गलत रिपोर्ट न करें।",
              ],
            },
            {
              heading: "अगर आप प्रॉपर्टी डालते हैं",
              bullets: [
                "केवल उसी प्रॉपर्टी की लिस्टिंग डालें जिसका विज्ञापन करने की अनुमति हो।",
                "किराया, डिपॉजिट, पता, उपलब्धता, तस्वीरें और संपर्क जानकारी सही और अपडेट रखें।",
                "प्रॉपर्टी उपलब्ध न हो तो लिस्टिंग हटाएँ या अपडेट करें।",
              ],
            },
            {
              heading: "अगर आप प्रॉपर्टी खोज रहे हैं",
              paragraphs: [
                "पैसे या निजी जानकारी देने से पहले प्रॉपर्टी, मालिक, किराया, डिपॉजिट और शर्तें खुद जाँचें। संपर्क और समझौता सीधे दोनों यूज़र्स के बीच होता है; हम लिस्टिंग या नतीजे की गारंटी नहीं देते।",
              ],
            },
            {
              heading: "लोकेशन और बाहरी सेवाएँ",
              bullets: [
                "लोकेशन वैकल्पिक है। लिखा हुआ एरिया साझा GPS कैश से मिलाकर फीड की अनुमानित दूरी दिखाई जा सकती है; इससे पता या पिन सत्यापित नहीं होता।",
                "मैप या दिशा खोलने पर लिस्टिंग का पता या निर्देशांक Google Maps को भेजे जा सकते हैं। वॉइस सर्च ब्राउज़र या डिवाइस की स्पीच सेवा इस्तेमाल कर सकता है।",
                "बाहरी सेवाओं की अपनी शर्तें और गोपनीयता नीतियाँ हैं।",
              ],
            },
            {
              heading: "लिस्टिंग, रिपोर्ट और समीक्षा",
              paragraphs: [
                "आप अपनी सामग्री के अधिकार रखते हैं और सेवा चलाने के लिए हमें उसे होस्ट और दिखाने की अनुमति देते हैं। कई अकाउंट से रिपोर्ट आने पर लिस्टिंग छिप सकती है, लेकिन रिपोर्ट अपने-आप दावे को साबित नहीं करती। नियम, कानून या सुरक्षा से जुड़ी चिंता होने पर हम सामग्री रोक या हटा सकते हैं।",
              ],
            },
            {
              heading: "उपलब्धता और अकाउंट हटाना",
              paragraphs: [
                "सेवा या लिस्टिंग बदल सकती है अथवा उपलब्ध न हो। Profile → खाते से जुड़े कार्य → खाता हटाएँ से अकाउंट हटाएँ। गंभीर गलत उपयोग या कानून की जरूरत पर हम एक्सेस रोक सकते हैं।",
              ],
            },
            {
              heading: "संपर्क",
              contact: true,
              intro: "इन शर्तों पर सवाल हो तो संपर्क करें:",
              whatsappMessage: "Mujhe terms ke baare mein sawal hai",
            },
          ],
        },
        "delete-account": {
          title: "अकाउंट हटाएँ | Where Is My Ghar",
          description: "ऐप से अकाउंट हटाएँ या ईमेल के ज़रिए हटाने का अनुरोध भेजें।",
          eyebrow: "आपका अकाउंट और डेटा",
          heading: "अपना अकाउंट हटाएँ",
          updated: "8 दिसंबर, 2026",
          intro: "अकाउंट ऐप से हटाएँ। साइन-इन न कर पाने पर ईमेल से अनुरोध भेजें।",
          emailSubject: "अकाउंट हटाने का अनुरोध",
          sections: [
            {
              heading: "ऐप से हटाएँ",
              steps: [
                "अपनी Profile खोलें।",
                "खाते से जुड़े कार्य खोलें।",
                "खाता हटाएँ चुनें।",
                "हटाने की जानकारी पढ़कर पुष्टि करें।",
              ],
              paragraphs: [
                "इससे लॉगिन पहचान, प्रोफाइल, लिस्टिंग, सेव की गई प्रॉपर्टी, रिपोर्ट और अपलोड की गई प्रोफाइल या लिस्टिंग तस्वीरें स्थायी रूप से हटती हैं। आपका साइन-आउट हो जाएगा।",
              ],
            },
            {
              heading: "ऐप इस्तेमाल न कर पाएँ तो",
              paragraphs: [
                "अपने रजिस्टर्ड नाम और अकाउंट के फोन नंबर से ईमेल भेजें। अनुरोध की मैन्युअल समीक्षा 7–10 कार्य-दिवस में होती है।",
              ],
              warning: "अपना पासवर्ड या वन-टाइम पासवर्ड (OTP) कभी न भेजें।",
              emailAction: "अकाउंट हटाने का ईमेल भेजें",
            },
            {
              heading: "क्या रह सकता है",
              bullets: [
                "डिवाइस से अकाउंट-विशिष्ट पता इतिहास और अधूरे लिस्टिंग ड्राफ्ट हटते हैं।",
                "भाषा या थीम जैसी सामान्य सेटिंग डिवाइस पर रह सकती है।",
                "बाहरी सेवाओं के पास मौजूद जानकारी उनकी अपनी अवधि के अनुसार रहती है।",
              ],
            },
            {
              heading: "मदद चाहिए?",
              contact: true,
              intro: "संपर्क करें:",
              whatsappMessage: "Mujhe account delete karne mein madad chahiye",
            },
          ],
        },
      },
    },
    hinglish: {
      navigation: {
        privacy: "Privacy",
        terms: "Terms",
        deletion: "Account delete",
        label: "Legal pages",
        home: "Where Is My Ghar home",
      },
      pages: {
        "privacy-policy": {
          title: "Privacy Policy | Where Is My Ghar",
          description: "Jaanein Where Is My Ghar kaunsi information use karta hai aur aap use kaise control kar sakte hain.",
          eyebrow: "Privacy ki jaankari",
          heading: "Privacy Policy",
          updated: "8 December, 2026",
          intro: "Where Is My Ghar rental listings aur account features chalane ke liye zaroori information use karta hai. Ye policy website aur supported app par lagu hai.",
          sections: [
            {
              heading: "Hum kaunsi information use karte hain",
              bullets: [
                "Account: Aapka phone number aur sign-in session; saath hi aapka add kiya hua naam ya contact detail.",
                "Listings: Property aur rent details, address, availability, contact details aur aapki upload ki hui photos. Kuch details sirf sign-in users ko dikhte hain.",
                "Saves aur reports: Saved property aur report details in features aur listing review ke liye use hoti hain.",
                "Device storage: Language/theme jaise settings, address history aur adhoore listing drafts aapke device par save ho sakte hain.",
              ],
            },
            {
              heading: "Location aur permissions",
              bullets: [
                "Location optional hai. Nearby ya Use Current Location chunne par coordinates nearby listings aur distance dikhane mein help karte hain. Sign-in rehkar GPS search karne par shared cache mein approximate area add ho sakta hai.",
                "Owners address type kar sakte hain ya GPS choose kar sakte hain. Typed area ko shared GPS cache se match kiya ja sakta hai. Ye sirf feed ki approximate distance ke liye hai; address ya map pin verify nahi karta. Verified GPS coordinates na hon to map/directions address ke basis par khulte hain.",
                "Mic sirf tab use hota hai jab aap voice search start karte hain. Browser ya device speech service audio process kar sakti hai; hum audio recording apne backend mein save nahi karte.",
                "Photos dena optional hai. Call, WhatsApp, share aur maps tabhi khulte hain jab aap ye action choose karte hain.",
              ],
            },
            {
              heading: "Humari services",
              bullets: [
                "Supabase sign-in, database aur uploaded files handle karta hai.",
                "Map ya directions kholne par Google Maps ko address ya coordinates mil sakte hain. Google Fonts aur Unsplash app assets dete hain. Voice search browser ya device process kar sakta hai.",
                "Phone, WhatsApp aur device sharing aapke choose karne par khulte hain. Unki apni privacy policies lagu hoti hain.",
              ],
            },
            {
              heading: "Information delete karna",
              paragraphs: [
                "App se account delete karne par login identity, profile, listings, saved properties, reports aur uploaded profile/listing photos remove hote hain. Device se account-specific address history aur drafts bhi clear hote hain. Language/theme jaise general settings reh sakte hain.",
                "App mein sign-in nahi kar pa rahe to registered name aur phone number email karein. Request 7–10 business days mein manually review hoti hai. External services ke paas data unki apni retention policy ke hisaab se rehta hai.",
              ],
            },
            {
              heading: "Security aur updates",
              paragraphs: [
                "Connections HTTPS/TLS use karte hain aur backend access Supabase Row Level Security se protected hai. Policy update hone par upar ki date badlegi.",
              ],
            },
            {
              heading: "Contact",
              contact: true,
              intro: "Privacy ya account ka sawal ho to contact karein:",
              whatsappMessage: "Mujhe privacy ke baare mein sawal hai",
            },
          ],
        },
        "terms-of-use": {
          title: "Terms of Use | Where Is My Ghar",
          description: "Where Is My Ghar use karne wale owners aur tenants ke main rules padhein.",
          eyebrow: "Service ka use",
          heading: "Terms of Use",
          updated: "8 December, 2026",
          intro: "Where Is My Ghar use karke aap in basic rules se agree karte hain. Agree na hon to service use na karein.",
          sections: [
            {
              heading: "Service kya karti hai",
              paragraphs: [
                "App owners ko rental listings post karne aur tenants ko unhe dhoondhne deta hai. Hum broker nahi hain, har listing verify nahi karte aur users ke beech rent ya agreement complete nahi karate.",
              ],
            },
            {
              heading: "Account responsibly use karein",
              bullets: [
                "Sahi information dein aur sign-in details private rakhein.",
                "Illegal, misleading, abusive ya kisi ke rights violate karne wala content post na karein.",
                "Spam, scraping, service disrupt karna, impersonation ya jaan-boojhkar false reports na karein.",
              ],
            },
            {
              heading: "Agar aap property post karte hain",
              bullets: [
                "Sirf wahi property post karein jiska ad dene ki aapko permission ho.",
                "Rent, deposit, address, availability, photos aur contact details sahi aur updated rakhein.",
                "Property available na ho to listing remove ya update karein.",
              ],
            },
            {
              heading: "Agar aap property dhoondh rahe hain",
              paragraphs: [
                "Paise ya personal information dene se pehle property, owner, rent, deposit aur terms khud check karein. Contact aur agreement seedhe dono users ke beech hote hain; hum listing ya outcome ki guarantee nahi dete.",
              ],
            },
            {
              heading: "Location aur external services",
              bullets: [
                "Location optional hai. Typed area ko shared GPS cache se match karke feed ki approximate distance dikh sakti hai; address ya pin verify nahi hota.",
                "Maps/directions kholne par listing ka address ya coordinates Google Maps ko bheje ja sakte hain. Voice search browser ya device speech service use kar sakta hai.",
                "External services ki apni terms aur privacy policies hoti hain.",
              ],
            },
            {
              heading: "Listings, reports aur review",
              paragraphs: [
                "Aap apne content ke rights rakhte hain aur service chalane ke liye humein use host aur dikhane ki permission dete hain. Multiple accounts se reports aane par listing hide ho sakti hai, lekin report apne-aap claim prove nahi karti. Rules, law ya safety concern par content restrict ya remove kiya ja sakta hai.",
              ],
            },
            {
              heading: "Availability aur account deletion",
              paragraphs: [
                "Service ya listings badal sakti hain ya unavailable ho sakti hain. Profile → Account actions → Delete Account se account delete karein. Serious misuse ya law ki requirement par access suspend ho sakta hai.",
              ],
            },
            {
              heading: "Contact",
              contact: true,
              intro: "Terms ka sawal ho to contact karein:",
              whatsappMessage: "Mujhe terms ke baare mein sawal hai",
            },
          ],
        },
        "delete-account": {
          title: "Account Delete | Where Is My Ghar",
          description: "App se account delete karein ya email se deletion request bhejein.",
          eyebrow: "Aapka account aur data",
          heading: "Apna account delete karein",
          updated: "8 December, 2026",
          intro: "App se account delete karein. Sign-in nahi ho pa raha to email se request bhejein.",
          emailSubject: "Account deletion request",
          sections: [
            {
              heading: "App se delete karein",
              steps: [
                "Apni Profile kholein.",
                "Account actions kholein.",
                "Delete Account choose karein.",
                "Deletion notice padhkar confirm karein.",
              ],
              paragraphs: [
                "Isse login identity, profile, listings, saved properties, reports aur uploaded profile/listing photos permanently remove hote hain. Aap sign out ho jayenge.",
              ],
            },
            {
              heading: "App access na ho to",
              paragraphs: [
                "Apna registered name aur account ka phone number email karein. Request 7–10 business days mein manually review hoti hai.",
              ],
              warning: "Apna password ya one-time password (OTP) kabhi na bhejein.",
              emailAction: "Deletion request email karein",
            },
            {
              heading: "Kya reh sakta hai",
              bullets: [
                "Device se account-specific address history aur adhoore listing drafts clear hote hain.",
                "Language/theme jaise general settings device par reh sakte hain.",
                "External services ke paas data unki apni retention policy ke hisaab se rehta hai.",
              ],
            },
            {
              heading: "Help chahiye?",
              contact: true,
              intro: "Contact karein:",
              whatsappMessage: "Mujhe account delete karne mein madad chahiye",
            },
          ],
        },
      },
    },
  };

  const pageName = document.body.dataset.legalPage === "privacy"
    ? "privacy-policy"
    : document.body.dataset.legalPage;
  const languageContent = translations[language];
  const page = languageContent?.pages[pageName];

  document.documentElement.lang =
    language === "hi" ? "hi" : language === "hinglish" ? "hi-Latn" : "en";

  const setElementsText = (elements, values, selector) => {
    if (elements.length !== values.length) {
      console.error(`Legal page localization mismatch for ${selector}.`);
      return false;
    }
    elements.forEach((element, index) => {
      element.textContent = values[index];
    });
    return true;
  };
  const setText = (selector, values, root = document) =>
    setElementsText(root.querySelectorAll(selector), values, selector);

  const navigation = document.querySelector(".legal-nav");
  if (navigation) {
    const labels = languageContent
      ? [
          languageContent.navigation.privacy,
          languageContent.navigation.terms,
          languageContent.navigation.deletion,
        ]
      : ["Privacy", "Terms", "Delete account"];

    setText(".legal-nav a", labels);
    navigation.setAttribute(
      "aria-label",
      languageContent?.navigation.label || "Legal pages",
    );
    navigation.querySelectorAll("a").forEach((link) => {
      const url = new URL(link.href);
      url.searchParams.set("lang", language);
      link.href = `${url.pathname}${url.search}${url.hash}`;
    });
  }

  document.querySelector(".legal-brand")?.setAttribute(
    "aria-label",
    languageContent?.navigation.home || "Where Is My Ghar home",
  );

  if (page) {
    document.title = page.title;
    document.querySelector('meta[name="description"]')?.setAttribute(
      "content",
      page.description,
    );
    setText(".legal-eyebrow", [page.eyebrow]);
    setText(".legal-card h1", [page.heading]);
    setText(".legal-effective strong", [language === "hi" ? "अपडेट:" : "Updated:"]);
    const effectiveDate = document.querySelector(".legal-effective");
    const effectiveDateText = effectiveDate &&
      Array.from(effectiveDate.childNodes).find((node) => node.nodeType === Node.TEXT_NODE);
    if (effectiveDateText) {
      effectiveDateText.textContent = ` ${page.updated}`;
    } else {
      console.error("Legal page localization mismatch for .legal-effective date.");
    }
    setText(".legal-intro", [page.intro]);

    const sectionElements = document.querySelectorAll(".legal-card > section");
    if (sectionElements.length !== page.sections.length) {
      console.error("Legal page localization mismatch for .legal-card > section.");
    } else {
      const emphasizedActionLabels = {
        hi: ["खाते से जुड़े कार्य", "खाता हटाएँ"],
        hinglish: ["Account actions", "Delete Account"],
      }[language] || [];

      page.sections.forEach((section, index) => {
        const sectionElement = sectionElements[index];
        setText("h2", [section.heading], sectionElement);

        const paragraphs = Array.from(sectionElement.children).filter((element) =>
          element.tagName === "P" &&
          !element.classList.contains("legal-warning") &&
          !element.querySelector(".legal-button, .legal-whatsapp-link")
        );
        setElementsText(
          paragraphs,
          section.paragraphs || [],
          `.legal-card > section:nth-child(${index + 1}) > p`,
        );

        const updateList = (tagName, items = []) => {
          const list = Array.from(sectionElement.children).find(
            (element) => element.tagName === tagName,
          );
          const listItems = list?.querySelectorAll(":scope > li") || [];
          if (!list && items.length === 0) return;
          if (!list || listItems.length !== items.length) {
            console.error(
              `Legal page localization mismatch for section ${index + 1} ${tagName.toLowerCase()} items.`,
            );
            return;
          }

          listItems.forEach((item, itemIndex) => {
            const value = items[itemIndex];
            const emphasis = item.querySelector(":scope > strong");
            const colonIndex = value.indexOf(":");
            if (emphasis && colonIndex >= 0) {
              emphasis.textContent = value.slice(0, colonIndex + 1);
              item.replaceChildren(
                emphasis,
                document.createTextNode(value.slice(colonIndex + 1)),
              );
              return;
            }

            const actionLabel = emphasizedActionLabels.find((label) => value.startsWith(label));
            if (emphasis && actionLabel) {
              emphasis.textContent = actionLabel;
              item.replaceChildren(
                emphasis,
                document.createTextNode(value.slice(actionLabel.length)),
              );
              return;
            }

            item.textContent = value;
          });
        };
        updateList("UL", section.bullets || []);
        updateList("OL", section.steps || []);

        if (section.warning) {
          setText(".legal-warning strong", [section.warning], sectionElement);
        }
        if (section.emailAction) {
          setText(".legal-button", [section.emailAction], sectionElement);
          const emailButton = sectionElement.querySelector(".legal-button");
          emailButton.href = `mailto:${supportEmail}?subject=${encodeURIComponent(
            page.emailSubject || "Account deletion request",
          )}`;
        }
        if (section.contact) {
          const contactParagraph = Array.from(sectionElement.children).find(
            (element) => element.tagName === "P" && element.querySelector(".legal-whatsapp-link"),
          );
          const emailAnchor = contactParagraph?.querySelector('a[href^="mailto:"]');
          const whatsappLink = contactParagraph?.querySelector(".legal-whatsapp-link");
          if (!contactParagraph || !emailAnchor || !whatsappLink) {
            console.error(`Legal page localization mismatch for section ${index + 1} contact links.`);
            return;
          }

          emailAnchor.textContent = supportEmail;
          emailAnchor.href = `mailto:${supportEmail}`;
          whatsappLink.textContent = "WhatsApp";
          whatsappLink.href = `https://wa.me/${supportNumber}?text=${encodeURIComponent(
            section.whatsappMessage,
          )}`;
          contactParagraph.replaceChildren(
            document.createTextNode(`${section.intro} `),
            emailAnchor,
            document.createTextNode(language === "hi" ? " या " : " ya "),
            whatsappLink,
            document.createTextNode("."),
          );
        }
      });
    }
  }
})();
