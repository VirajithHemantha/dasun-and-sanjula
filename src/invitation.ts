// Single source of truth for this wedding. Used by the invitation and by /admin.
export const INVITATION = {
  couple: {
    bride: "සංජුලා",
    groom: "දසුන්",
    brideEnglish: "Sanjula",
    groomEnglish: "Dasun",
  },
  family: {
    groomParents: "අශෝක සරත් කුමාර (නැසීගිය) මහතාගේ සහ අමරාවතී මැතිණියගේ",
    groomRelation: "ආදරණීය පුතණුවන්",
    brideParents: "අජිත් වික්‍රමසිංහ මහතාගේ සහ නාලනී චන්ද්‍රලතා මැතිණියගේ",
    brideRelation: "ආදරණීය දියණිය",
  },
  date: {
    displayNumeric: "20 . 01 . 2027",
    displayLong: "වර්ෂ 2027 ක් වූ ජනවාරි මස 20 වන දින",
    countdownTarget: "2027-01-20T09:30:00+05:30",
    countdownCaption: "2027 ජනවාරි 20 බදාදා",
  },
  time: {
    duration: "පෙරවරු 09:00 සිට පස්වරු 03:30 දක්වා",
    poruwa: "(පෝරුවේ චාරිත්‍ර පෙරවරු 09:30 ට)",
  },
  venue: {
    name: "Sun & Moon Resort",
    address: "අංක 104/08, ගාලු පාර, කළුවාමෝදර, අලුත්ගම",
    mapQuery: "Sun & Moon Resort, Galle Road, Kaluwamodara, Aluthgama, Sri Lanka",
  },
  rsvpPhone: "0787111777",
} as const;

// Web app URL from Apps Script (Deploy > New deployment > Web app). It ends with /exec.
export const GOOGLE_SCRIPT_URL: string =
  "https://script.google.com/macros/s/AKfycbwMXL1Lwy8EmYABAwUjOpXhXfPEuTjYEVnWZ0q-Jj1dqR94vthT4rjigPxog7iL23qr/exec";
