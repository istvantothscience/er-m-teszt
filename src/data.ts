export interface ConceptMatch {
  id: string;
  concept: string;
  definition: string;
}

export const matcherData: ConceptMatch[] = [
  {
    id: "ac",
    concept: "Váltakozó áram",
    definition: "Olyan áram, amelynek iránya és erőssége periodikusan változik.",
  },
  {
    id: "transformer",
    concept: "Transzformátor",
    definition: "Váltakozó feszültség nagyságának megváltoztatására szolgáló eszköz.",
  },
  {
    id: "primary",
    concept: "Primer tekercs",
    definition: "A hálózathoz vagy feszültségforráshoz csatlakozó bemeneti tekercs.",
  },
  {
    id: "secondary",
    concept: "Szekunder tekercs",
    definition: "A fogyasztóhoz csatlakozó, kimeneti feszültséget biztosító tekercs.",
  },
  {
    id: "iron_core",
    concept: "Vasmag",
    definition: "Zárt vas darab, amely a két tekercs között vezeti és erősíti a mágneses mezőt.",
  },
  {
    id: "induction",
    concept: "Elektromágneses Indukció",
    definition: "A jelenség, amikor a változó mágneses mező elektromos mezőt (feszültséget) hoz létre.",
  },
];

export interface QuizItem {
  id: string;
  question: string;
  answer: string;
}

export const quizData: QuizItem[] = [
  {
    id: "q1",
    question: "Miért nem tud működni a transzformátor egyenárammal (DC)?",
    answer: "A működéséhez folyamatosan változó mágneses mező kell, amit csak a váltakozó áram hoz létre. Az egyenáram állandó mágneses teret kelt, így nem jön létre indukció a szekunder tekercsben.",
  },
  {
    id: "q2",
    question: "Mi történik, ha egy transzformátor szekunder tekercsén kétszer annyi a menetszám, mint a primer tekercsen?",
    answer: "A transzformátor \"feltranszformál\": a kimeneti (szekunder) feszültség kétszerese lesz a bemenetinek. Viszont az áramerősség ezáltal a felére csökken.",
  },
  {
    id: "q3",
    question: "Miért szállítják az elektromos energiát a távvezetékeken hatalmas (akár százezer voltos) feszültségen?",
    answer: "Mert az áram hőhatása (Joule-hő) miatt energia vész el a vezetékben. Nagyobb feszültség mellett kisebb az áramerősség (azonos teljesítménynél), így jelentősen csökken a vezeték melegedése és az energiaveszteség.",
  },
  {
    id: "q4",
    question: "Sorolj fel legalább két olyan mindennapi eszközt, amiben van transzformátor!",
    answer: "Okostelefon/laptop töltő, asztali lámpa adapter, utcai elosztó szekrények, mikrohullámú sütő (ami feltranszformál), régi CRT tévék.",
  },
];

export interface ChallengeItem {
  id: string;
  question: string;
  options: string[];
  correctOptionIndex: number;
  explanation: string;
}

export const challengeData: ChallengeItem[] = [
  {
    id: "c1",
    question: "Hálózati 230 V-os feszültségről működtetnénk egy 11,5 V-os modellvasutat. A szekunder tekercs 50 menetes. Hány menetes legyen a primer tekercs?",
    options: [
      "100 menet",
      "500 menet",
      "1000 menet",
      "2300 menet"
    ],
    correctOptionIndex: 2,
    explanation: "Képlet: N1 / N2 = U1 / U2. Behelyettesítve: N1 / 50 = 230 / 11,5. N1 / 50 = 20. Tehát N1 = 50 * 20 = 1000 menet.",
  },
  {
    id: "c2",
    question: "Egy ideális (veszteségmentes) transzformátor 230 V-ot letranszformál 23 V-ra. A bemeneti (primer) áramerősség 0,5 A. Mekkora áram folyik a szekunder (kimeneti) oldalon?",
    options: [
      "0,05 A",
      "0,5 A",
      "5 A",
      "50 A"
    ],
    correctOptionIndex: 2,
    explanation: "A teljesítmény állandó: P1 = P2, azaz U1 * I1 = U2 * I2.  230V * 0,5A = 115W.  23V * I2 = 115W -> I2 = 115 / 23 = 5A.",
  },
  {
    id: "c3",
    question: "Mit tapasztalsz a hálózatra (230V váltakozó) kötött transzformátornál, ha a primer tekercsen ugyanannyi menet van, mint a szekunderen (N1 = N2)?",
    options: [
      "A feszültség nulla lesz.",
      "A transzformátor felrobban.",
      "A szekunder feszültség is kb. 230 V lesz (leválasztó transzformátor).",
      "A kimeneten egyenáram jelenik meg."
    ],
    correctOptionIndex: 2,
    explanation: "Ha a menetszámok megegyeznek (N1 = N2), akkor a feszültségek is: U1 = U2. Ezt \"leválasztó transzformátornak\" is hívják (biztonsági okokból használják).",
  },
  {
    id: "c4",
    question: "A hálózati váltakozó áram frekvenciája Európában 50 Hz. Hányszor változik meg az áram iránya másodpercenként?",
    options: [
      "50-szer",
      "100-szor",
      "25-ször",
      "Nem változik"
    ],
    correctOptionIndex: 1,
    explanation: "50 Hz azt jelenti, hogy 1 másodperc alatt 50 teljes periódus zajlik le. Egy periódus alatt (szinuszgörbe) az áram iránya egyszer a pozitívba, egyszer a negatívba vált. Így másodpercenként 100-szor van irányváltás (nulla-átmenet).",
  }
];
