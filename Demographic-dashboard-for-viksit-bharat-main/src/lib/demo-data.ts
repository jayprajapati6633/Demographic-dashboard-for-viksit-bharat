// Official 33 Gujarat Districts Demographic Dataset (Viksit Bharat 2047)
// Synchronized with gujarat_districts_final.csv and live InsForge database

export interface DistrictData {
  district: string;
  year: number;
  population: {
    total: number;
    male: number;
    female: number;
    urban: number;
    rural: number;
    density: number;
    growthRate: number;
  };
  education: {
    literacyRate: number;
    maleLiteracy: number;
    femaleLiteracy: number;
    dropoutRate: number;
    higherEdGer: number;
    schoolsCount: number;
  };
  employment: {
    employmentRate: number;
    unemploymentRate: number;
    workforceParticipation: number;
  };
  health: {
    lifeExpectancy: number;
    hospitalsCount: number;
    infantMortalityRate: number;
  };
}

export const GUJARAT_DISTRICTS: string[] = [
  "Ahmedabad",
  "Amreli",
  "Anand",
  "Aravalli",
  "Banaskantha",
  "Bharuch",
  "Bhavnagar",
  "Botad",
  "Chhota Udepur",
  "Dahod",
  "Dang",
  "Devbhumi Dwarka",
  "Gandhinagar",
  "Gir Somnath",
  "Jamnagar",
  "Junagadh",
  "Kheda",
  "Kutch",
  "Mahisagar",
  "Mehsana",
  "Morbi",
  "Narmada",
  "Navsari",
  "Panchmahal",
  "Patan",
  "Porbandar",
  "Rajkot",
  "Sabarkantha",
  "Surat",
  "Surendranagar",
  "Tapi",
  "Vadodara",
  "Valsad"
];

export const DEMO_DATA_2026: DistrictData[] = [
  {
    "district": "Ahmedabad",
    "year": 2026,
    "population": {
      "total": 7900000,
      "male": 4092200,
      "female": 3807800,
      "urban": 6794000,
      "rural": 1106000,
      "density": 1264,
      "growthRate": 13.5
    },
    "education": {
      "literacyRate": 85.3,
      "maleLiteracy": 91.1,
      "femaleLiteracy": 78.5,
      "dropoutRate": 1.8,
      "higherEdGer": 28.5,
      "schoolsCount": 4898
    },
    "employment": {
      "employmentRate": 96.9,
      "unemploymentRate": 3.1,
      "workforceParticipation": 46.2
    },
    "health": {
      "lifeExpectancy": 71.3,
      "hospitalsCount": 411,
      "infantMortalityRate": 15
    }
  },
  {
    "district": "Amreli",
    "year": 2026,
    "population": {
      "total": 1500000,
      "male": 777000,
      "female": 723000,
      "urban": 480000,
      "rural": 1020000,
      "density": 380,
      "growthRate": 13.5
    },
    "education": {
      "literacyRate": 74.3,
      "maleLiteracy": 80.1,
      "femaleLiteracy": 67.5,
      "dropoutRate": 3.6,
      "higherEdGer": 20.2,
      "schoolsCount": 930
    },
    "employment": {
      "employmentRate": 96.4,
      "unemploymentRate": 3.6,
      "workforceParticipation": 43
    },
    "health": {
      "lifeExpectancy": 68.7,
      "hospitalsCount": 78,
      "infantMortalityRate": 21
    }
  },
  {
    "district": "Anand",
    "year": 2026,
    "population": {
      "total": 2100000,
      "male": 1087800,
      "female": 1012200,
      "urban": 672000,
      "rural": 1428000,
      "density": 380,
      "growthRate": 13.5
    },
    "education": {
      "literacyRate": 84.4,
      "maleLiteracy": 90.2,
      "femaleLiteracy": 77.6,
      "dropoutRate": 2,
      "higherEdGer": 25.9,
      "schoolsCount": 1302
    },
    "employment": {
      "employmentRate": 96.9,
      "unemploymentRate": 3.1,
      "workforceParticipation": 44.9
    },
    "health": {
      "lifeExpectancy": 71.3,
      "hospitalsCount": 109,
      "infantMortalityRate": 16
    }
  },
  {
    "district": "Aravalli",
    "year": 2026,
    "population": {
      "total": 1000000,
      "male": 518000,
      "female": 482000,
      "urban": 320000,
      "rural": 680000,
      "density": 380,
      "growthRate": 13.5
    },
    "education": {
      "literacyRate": 74.2,
      "maleLiteracy": 80,
      "femaleLiteracy": 67.4,
      "dropoutRate": 3.5,
      "higherEdGer": 21,
      "schoolsCount": 620
    },
    "employment": {
      "employmentRate": 96.5,
      "unemploymentRate": 3.5,
      "workforceParticipation": 43.6
    },
    "health": {
      "lifeExpectancy": 68.7,
      "hospitalsCount": 52,
      "infantMortalityRate": 20
    }
  },
  {
    "district": "Banaskantha",
    "year": 2026,
    "population": {
      "total": 3400000,
      "male": 1761200,
      "female": 1638800,
      "urban": 1088000,
      "rural": 2312000,
      "density": 380,
      "growthRate": 13.5
    },
    "education": {
      "literacyRate": 65.3,
      "maleLiteracy": 71.1,
      "femaleLiteracy": 58.5,
      "dropoutRate": 5.4,
      "higherEdGer": 18.1,
      "schoolsCount": 2108
    },
    "employment": {
      "employmentRate": 96.2,
      "unemploymentRate": 3.8,
      "workforceParticipation": 42.1
    },
    "health": {
      "lifeExpectancy": 68.7,
      "hospitalsCount": 177,
      "infantMortalityRate": 26
    }
  },
  {
    "district": "Bharuch",
    "year": 2026,
    "population": {
      "total": 1600000,
      "male": 828800,
      "female": 771200,
      "urban": 512000,
      "rural": 1088000,
      "density": 380,
      "growthRate": 13.5
    },
    "education": {
      "literacyRate": 82.6,
      "maleLiteracy": 88.4,
      "femaleLiteracy": 75.8,
      "dropoutRate": 2.4,
      "higherEdGer": 24.1,
      "schoolsCount": 992
    },
    "employment": {
      "employmentRate": 96.8,
      "unemploymentRate": 3.2,
      "workforceParticipation": 45.8
    },
    "health": {
      "lifeExpectancy": 71.3,
      "hospitalsCount": 83,
      "infantMortalityRate": 18
    }
  },
  {
    "district": "Bhavnagar",
    "year": 2026,
    "population": {
      "total": 2900000,
      "male": 1502200,
      "female": 1397800,
      "urban": 1305000,
      "rural": 1595000,
      "density": 380,
      "growthRate": 13.5
    },
    "education": {
      "literacyRate": 75.5,
      "maleLiteracy": 81.3,
      "femaleLiteracy": 68.7,
      "dropoutRate": 3.2,
      "higherEdGer": 21.3,
      "schoolsCount": 1798
    },
    "employment": {
      "employmentRate": 96.5,
      "unemploymentRate": 3.5,
      "workforceParticipation": 43.4
    },
    "health": {
      "lifeExpectancy": 68.7,
      "hospitalsCount": 151,
      "infantMortalityRate": 20
    }
  },
  {
    "district": "Botad",
    "year": 2026,
    "population": {
      "total": 700000,
      "male": 362600,
      "female": 337400,
      "urban": 224000,
      "rural": 476000,
      "density": 380,
      "growthRate": 13.5
    },
    "education": {
      "literacyRate": 73.2,
      "maleLiteracy": 79,
      "femaleLiteracy": 66.4,
      "dropoutRate": 3.7,
      "higherEdGer": 20.1,
      "schoolsCount": 434
    },
    "employment": {
      "employmentRate": 96.5,
      "unemploymentRate": 3.5,
      "workforceParticipation": 43.2
    },
    "health": {
      "lifeExpectancy": 68.7,
      "hospitalsCount": 36,
      "infantMortalityRate": 21
    }
  },
  {
    "district": "Chhota Udepur",
    "year": 2026,
    "population": {
      "total": 1100000,
      "male": 569800,
      "female": 530200,
      "urban": 352000,
      "rural": 748000,
      "density": 380,
      "growthRate": 13.5
    },
    "education": {
      "literacyRate": 62.4,
      "maleLiteracy": 68.2,
      "femaleLiteracy": 55.6,
      "dropoutRate": 5.6,
      "higherEdGer": 16.5,
      "schoolsCount": 682
    },
    "employment": {
      "employmentRate": 96.1,
      "unemploymentRate": 3.9,
      "workforceParticipation": 41.8
    },
    "health": {
      "lifeExpectancy": 68.7,
      "hospitalsCount": 57,
      "infantMortalityRate": 27
    }
  },
  {
    "district": "Dahod",
    "year": 2026,
    "population": {
      "total": 2300000,
      "male": 1191400,
      "female": 1108600,
      "urban": 736000,
      "rural": 1564000,
      "density": 380,
      "growthRate": 13.5
    },
    "education": {
      "literacyRate": 58.8,
      "maleLiteracy": 64.6,
      "femaleLiteracy": 52,
      "dropoutRate": 6.1,
      "higherEdGer": 15.2,
      "schoolsCount": 1426
    },
    "employment": {
      "employmentRate": 95.9,
      "unemploymentRate": 4.1,
      "workforceParticipation": 41.5
    },
    "health": {
      "lifeExpectancy": 68.7,
      "hospitalsCount": 120,
      "infantMortalityRate": 29
    }
  },
  {
    "district": "Dang",
    "year": 2026,
    "population": {
      "total": 200000,
      "male": 103600,
      "female": 96400,
      "urban": 64000,
      "rural": 136000,
      "density": 168,
      "growthRate": 13.5
    },
    "education": {
      "literacyRate": 75.2,
      "maleLiteracy": 81,
      "femaleLiteracy": 68.4,
      "dropoutRate": 4.8,
      "higherEdGer": 17.5,
      "schoolsCount": 250
    },
    "employment": {
      "employmentRate": 96.1,
      "unemploymentRate": 3.9,
      "workforceParticipation": 42
    },
    "health": {
      "lifeExpectancy": 68.7,
      "hospitalsCount": 35,
      "infantMortalityRate": 25
    }
  },
  {
    "district": "Devbhumi Dwarka",
    "year": 2026,
    "population": {
      "total": 800000,
      "male": 414400,
      "female": 385600,
      "urban": 256000,
      "rural": 544000,
      "density": 380,
      "growthRate": 13.5
    },
    "education": {
      "literacyRate": 70.1,
      "maleLiteracy": 75.9,
      "femaleLiteracy": 63.3,
      "dropoutRate": 4.2,
      "higherEdGer": 19.1,
      "schoolsCount": 496
    },
    "employment": {
      "employmentRate": 96.3,
      "unemploymentRate": 3.7,
      "workforceParticipation": 42.7
    },
    "health": {
      "lifeExpectancy": 68.7,
      "hospitalsCount": 42,
      "infantMortalityRate": 23
    }
  },
  {
    "district": "Gandhinagar",
    "year": 2026,
    "population": {
      "total": 1400000,
      "male": 725200,
      "female": 674800,
      "urban": 812000,
      "rural": 588000,
      "density": 845,
      "growthRate": 13.5
    },
    "education": {
      "literacyRate": 84.2,
      "maleLiteracy": 90,
      "femaleLiteracy": 77.4,
      "dropoutRate": 1.9,
      "higherEdGer": 29.1,
      "schoolsCount": 868
    },
    "employment": {
      "employmentRate": 97.1,
      "unemploymentRate": 2.9,
      "workforceParticipation": 45.5
    },
    "health": {
      "lifeExpectancy": 71.3,
      "hospitalsCount": 73,
      "infantMortalityRate": 14
    }
  },
  {
    "district": "Gir Somnath",
    "year": 2026,
    "population": {
      "total": 1200000,
      "male": 621600,
      "female": 578400,
      "urban": 384000,
      "rural": 816000,
      "density": 380,
      "growthRate": 13.5
    },
    "education": {
      "literacyRate": 76.1,
      "maleLiteracy": 81.9,
      "femaleLiteracy": 69.3,
      "dropoutRate": 3.3,
      "higherEdGer": 20.9,
      "schoolsCount": 744
    },
    "employment": {
      "employmentRate": 96.6,
      "unemploymentRate": 3.4,
      "workforceParticipation": 43.3
    },
    "health": {
      "lifeExpectancy": 68.7,
      "hospitalsCount": 62,
      "infantMortalityRate": 19
    }
  },
  {
    "district": "Jamnagar",
    "year": 2026,
    "population": {
      "total": 2200000,
      "male": 1139600,
      "female": 1060400,
      "urban": 1056000,
      "rural": 1144000,
      "density": 380,
      "growthRate": 13.5
    },
    "education": {
      "literacyRate": 73.7,
      "maleLiteracy": 79.5,
      "femaleLiteracy": 66.9,
      "dropoutRate": 3.5,
      "higherEdGer": 20.8,
      "schoolsCount": 1364
    },
    "employment": {
      "employmentRate": 96.6,
      "unemploymentRate": 3.4,
      "workforceParticipation": 43.9
    },
    "health": {
      "lifeExpectancy": 68.7,
      "hospitalsCount": 114,
      "infantMortalityRate": 21
    }
  },
  {
    "district": "Junagadh",
    "year": 2026,
    "population": {
      "total": 2700000,
      "male": 1398600,
      "female": 1301400,
      "urban": 864000,
      "rural": 1836000,
      "density": 380,
      "growthRate": 13.5
    },
    "education": {
      "literacyRate": 75.8,
      "maleLiteracy": 81.6,
      "femaleLiteracy": 69,
      "dropoutRate": 3.1,
      "higherEdGer": 21.1,
      "schoolsCount": 1674
    },
    "employment": {
      "employmentRate": 96.5,
      "unemploymentRate": 3.5,
      "workforceParticipation": 43.2
    },
    "health": {
      "lifeExpectancy": 68.7,
      "hospitalsCount": 140,
      "infantMortalityRate": 19
    }
  },
  {
    "district": "Kheda",
    "year": 2026,
    "population": {
      "total": 2300000,
      "male": 1191400,
      "female": 1108600,
      "urban": 736000,
      "rural": 1564000,
      "density": 380,
      "growthRate": 13.5
    },
    "education": {
      "literacyRate": 80.5,
      "maleLiteracy": 86.3,
      "femaleLiteracy": 73.7,
      "dropoutRate": 2.7,
      "higherEdGer": 22.8,
      "schoolsCount": 1426
    },
    "employment": {
      "employmentRate": 96.7,
      "unemploymentRate": 3.3,
      "workforceParticipation": 44.1
    },
    "health": {
      "lifeExpectancy": 71.3,
      "hospitalsCount": 120,
      "infantMortalityRate": 18
    }
  },
  {
    "district": "Kutch",
    "year": 2026,
    "population": {
      "total": 2100000,
      "male": 1087800,
      "female": 1012200,
      "urban": 672000,
      "rural": 1428000,
      "density": 60,
      "growthRate": 13.5
    },
    "education": {
      "literacyRate": 70.6,
      "maleLiteracy": 76.4,
      "femaleLiteracy": 63.8,
      "dropoutRate": 4.1,
      "higherEdGer": 19.5,
      "schoolsCount": 1302
    },
    "employment": {
      "employmentRate": 96.4,
      "unemploymentRate": 3.6,
      "workforceParticipation": 43.6
    },
    "health": {
      "lifeExpectancy": 68.7,
      "hospitalsCount": 109,
      "infantMortalityRate": 23
    }
  },
  {
    "district": "Mahisagar",
    "year": 2026,
    "population": {
      "total": 1000000,
      "male": 518000,
      "female": 482000,
      "urban": 320000,
      "rural": 680000,
      "density": 380,
      "growthRate": 13.5
    },
    "education": {
      "literacyRate": 72.3,
      "maleLiteracy": 78.1,
      "femaleLiteracy": 65.5,
      "dropoutRate": 4,
      "higherEdGer": 19.3,
      "schoolsCount": 620
    },
    "employment": {
      "employmentRate": 96.4,
      "unemploymentRate": 3.6,
      "workforceParticipation": 42.9
    },
    "health": {
      "lifeExpectancy": 68.7,
      "hospitalsCount": 52,
      "infantMortalityRate": 22
    }
  },
  {
    "district": "Mehsana",
    "year": 2026,
    "population": {
      "total": 2000000,
      "male": 1036000,
      "female": 964000,
      "urban": 640000,
      "rural": 1360000,
      "density": 380,
      "growthRate": 13.5
    },
    "education": {
      "literacyRate": 83.6,
      "maleLiteracy": 89.4,
      "femaleLiteracy": 76.8,
      "dropoutRate": 2.1,
      "higherEdGer": 25.2,
      "schoolsCount": 1240
    },
    "employment": {
      "employmentRate": 97,
      "unemploymentRate": 3,
      "workforceParticipation": 45.3
    },
    "health": {
      "lifeExpectancy": 71.3,
      "hospitalsCount": 104,
      "infantMortalityRate": 16
    }
  },
  {
    "district": "Morbi",
    "year": 2026,
    "population": {
      "total": 1000000,
      "male": 518000,
      "female": 482000,
      "urban": 320000,
      "rural": 680000,
      "density": 380,
      "growthRate": 13.5
    },
    "education": {
      "literacyRate": 80.3,
      "maleLiteracy": 86.1,
      "femaleLiteracy": 73.5,
      "dropoutRate": 2.5,
      "higherEdGer": 23.2,
      "schoolsCount": 620
    },
    "employment": {
      "employmentRate": 97,
      "unemploymentRate": 3,
      "workforceParticipation": 46.3
    },
    "health": {
      "lifeExpectancy": 71.3,
      "hospitalsCount": 52,
      "infantMortalityRate": 17
    }
  },
  {
    "district": "Narmada",
    "year": 2026,
    "population": {
      "total": 600000,
      "male": 310800,
      "female": 289200,
      "urban": 192000,
      "rural": 408000,
      "density": 380,
      "growthRate": 13.5
    },
    "education": {
      "literacyRate": 72.7,
      "maleLiteracy": 78.5,
      "femaleLiteracy": 65.9,
      "dropoutRate": 4.2,
      "higherEdGer": 19,
      "schoolsCount": 372
    },
    "employment": {
      "employmentRate": 96.4,
      "unemploymentRate": 3.6,
      "workforceParticipation": 42.8
    },
    "health": {
      "lifeExpectancy": 68.7,
      "hospitalsCount": 35,
      "infantMortalityRate": 23
    }
  },
  {
    "district": "Navsari",
    "year": 2026,
    "population": {
      "total": 1300000,
      "male": 673400,
      "female": 626600,
      "urban": 416000,
      "rural": 884000,
      "density": 380,
      "growthRate": 13.5
    },
    "education": {
      "literacyRate": 83.8,
      "maleLiteracy": 89.6,
      "femaleLiteracy": 77,
      "dropoutRate": 2.2,
      "higherEdGer": 24.6,
      "schoolsCount": 806
    },
    "employment": {
      "employmentRate": 97,
      "unemploymentRate": 3,
      "workforceParticipation": 45.9
    },
    "health": {
      "lifeExpectancy": 71.3,
      "hospitalsCount": 68,
      "infantMortalityRate": 15
    }
  },
  {
    "district": "Panchmahal",
    "year": 2026,
    "population": {
      "total": 2400000,
      "male": 1243200,
      "female": 1156800,
      "urban": 768000,
      "rural": 1632000,
      "density": 380,
      "growthRate": 13.5
    },
    "education": {
      "literacyRate": 71,
      "maleLiteracy": 76.8,
      "femaleLiteracy": 64.2,
      "dropoutRate": 4.5,
      "higherEdGer": 18.9,
      "schoolsCount": 1488
    },
    "employment": {
      "employmentRate": 96.3,
      "unemploymentRate": 3.7,
      "workforceParticipation": 42.6
    },
    "health": {
      "lifeExpectancy": 68.7,
      "hospitalsCount": 125,
      "infantMortalityRate": 24
    }
  },
  {
    "district": "Patan",
    "year": 2026,
    "population": {
      "total": 1300000,
      "male": 673400,
      "female": 626600,
      "urban": 416000,
      "rural": 884000,
      "density": 380,
      "growthRate": 13.5
    },
    "education": {
      "literacyRate": 67.2,
      "maleLiteracy": 73,
      "femaleLiteracy": 60.4,
      "dropoutRate": 4.9,
      "higherEdGer": 18.4,
      "schoolsCount": 806
    },
    "employment": {
      "employmentRate": 96.2,
      "unemploymentRate": 3.8,
      "workforceParticipation": 42.3
    },
    "health": {
      "lifeExpectancy": 68.7,
      "hospitalsCount": 68,
      "infantMortalityRate": 25
    }
  },
  {
    "district": "Porbandar",
    "year": 2026,
    "population": {
      "total": 600000,
      "male": 310800,
      "female": 289200,
      "urban": 192000,
      "rural": 408000,
      "density": 380,
      "growthRate": 13.5
    },
    "education": {
      "literacyRate": 75.8,
      "maleLiteracy": 81.6,
      "femaleLiteracy": 69,
      "dropoutRate": 3.2,
      "higherEdGer": 21,
      "schoolsCount": 372
    },
    "employment": {
      "employmentRate": 96.5,
      "unemploymentRate": 3.5,
      "workforceParticipation": 43.1
    },
    "health": {
      "lifeExpectancy": 68.7,
      "hospitalsCount": 35,
      "infantMortalityRate": 19
    }
  },
  {
    "district": "Rajkot",
    "year": 2026,
    "population": {
      "total": 3800000,
      "male": 1968400,
      "female": 1831600,
      "urban": 2660000,
      "rural": 1140000,
      "density": 508,
      "growthRate": 13.5
    },
    "education": {
      "literacyRate": 82.2,
      "maleLiteracy": 88,
      "femaleLiteracy": 75.4,
      "dropoutRate": 2.3,
      "higherEdGer": 25.4,
      "schoolsCount": 2356
    },
    "employment": {
      "employmentRate": 96.8,
      "unemploymentRate": 3.2,
      "workforceParticipation": 44.8
    },
    "health": {
      "lifeExpectancy": 71.3,
      "hospitalsCount": 198,
      "infantMortalityRate": 17
    }
  },
  {
    "district": "Sabarkantha",
    "year": 2026,
    "population": {
      "total": 2400000,
      "male": 1243200,
      "female": 1156800,
      "urban": 768000,
      "rural": 1632000,
      "density": 380,
      "growthRate": 13.5
    },
    "education": {
      "literacyRate": 75.8,
      "maleLiteracy": 81.6,
      "femaleLiteracy": 69,
      "dropoutRate": 3.3,
      "higherEdGer": 21.4,
      "schoolsCount": 1488
    },
    "employment": {
      "employmentRate": 96.6,
      "unemploymentRate": 3.4,
      "workforceParticipation": 43.8
    },
    "health": {
      "lifeExpectancy": 68.7,
      "hospitalsCount": 125,
      "infantMortalityRate": 20
    }
  },
  {
    "district": "Surat",
    "year": 2026,
    "population": {
      "total": 6800000,
      "male": 3522400,
      "female": 3277600,
      "urban": 5712000,
      "rural": 1088000,
      "density": 1747,
      "growthRate": 13.5
    },
    "education": {
      "literacyRate": 86.5,
      "maleLiteracy": 92.3,
      "femaleLiteracy": 79.7,
      "dropoutRate": 1.5,
      "higherEdGer": 27.2,
      "schoolsCount": 4216
    },
    "employment": {
      "employmentRate": 97.2,
      "unemploymentRate": 2.8,
      "workforceParticipation": 48.5
    },
    "health": {
      "lifeExpectancy": 71.3,
      "hospitalsCount": 354,
      "infantMortalityRate": 14
    }
  },
  {
    "district": "Surendranagar",
    "year": 2026,
    "population": {
      "total": 1800000,
      "male": 932400,
      "female": 867600,
      "urban": 576000,
      "rural": 1224000,
      "density": 380,
      "growthRate": 13.5
    },
    "education": {
      "literacyRate": 72.1,
      "maleLiteracy": 77.9,
      "femaleLiteracy": 65.3,
      "dropoutRate": 3.9,
      "higherEdGer": 19.8,
      "schoolsCount": 1116
    },
    "employment": {
      "employmentRate": 96.4,
      "unemploymentRate": 3.6,
      "workforceParticipation": 43.5
    },
    "health": {
      "lifeExpectancy": 68.7,
      "hospitalsCount": 94,
      "infantMortalityRate": 22
    }
  },
  {
    "district": "Tapi",
    "year": 2026,
    "population": {
      "total": 800000,
      "male": 414400,
      "female": 385600,
      "urban": 256000,
      "rural": 544000,
      "density": 380,
      "growthRate": 13.5
    },
    "education": {
      "literacyRate": 68.3,
      "maleLiteracy": 74.1,
      "femaleLiteracy": 61.5,
      "dropoutRate": 4.6,
      "higherEdGer": 17.8,
      "schoolsCount": 496
    },
    "employment": {
      "employmentRate": 96.3,
      "unemploymentRate": 3.7,
      "workforceParticipation": 43.1
    },
    "health": {
      "lifeExpectancy": 68.7,
      "hospitalsCount": 42,
      "infantMortalityRate": 24
    }
  },
  {
    "district": "Vadodara",
    "year": 2026,
    "population": {
      "total": 4500000,
      "male": 2331000,
      "female": 2169000,
      "urban": 3420000,
      "rural": 1080000,
      "density": 983,
      "growthRate": 13.5
    },
    "education": {
      "literacyRate": 84.9,
      "maleLiteracy": 90.7,
      "femaleLiteracy": 78.1,
      "dropoutRate": 2.1,
      "higherEdGer": 26.8,
      "schoolsCount": 2790
    },
    "employment": {
      "employmentRate": 96.7,
      "unemploymentRate": 3.3,
      "workforceParticipation": 45.1
    },
    "health": {
      "lifeExpectancy": 71.3,
      "hospitalsCount": 234,
      "infantMortalityRate": 16
    }
  },
  {
    "district": "Valsad",
    "year": 2026,
    "population": {
      "total": 1700000,
      "male": 880600,
      "female": 819400,
      "urban": 544000,
      "rural": 1156000,
      "density": 380,
      "growthRate": 13.5
    },
    "education": {
      "literacyRate": 80.3,
      "maleLiteracy": 86.1,
      "femaleLiteracy": 73.5,
      "dropoutRate": 2.8,
      "higherEdGer": 23,
      "schoolsCount": 1054
    },
    "employment": {
      "employmentRate": 96.9,
      "unemploymentRate": 3.1,
      "workforceParticipation": 46.1
    },
    "health": {
      "lifeExpectancy": 71.3,
      "hospitalsCount": 88,
      "infantMortalityRate": 17
    }
  }
];

export const DEMO_DATA_2024: DistrictData[] = DEMO_DATA_2026;

export const DEMO_DATA_2023: DistrictData[] = DEMO_DATA_2026.map(d => ({
  ...d,
  year: 2023,
  population: {
    ...d.population,
    total: Math.round(d.population.total * 0.97),
    male: Math.round(d.population.male * 0.97),
    female: Math.round(d.population.female * 0.97),
  }
}));

export const getDistrictData = (districtName: string): DistrictData | undefined => {
  const norm = districtName.trim().toLowerCase();
  return DEMO_DATA_2026.find(d => {
    const dNorm = d.district.toLowerCase();
    if (dNorm === norm) return true;
    if ((norm === 'the dangs' || norm === 'dangs') && dNorm === 'dang') return true;
    if (norm === 'dang' && (dNorm === 'the dangs' || dNorm === 'dangs')) return true;
    if (norm === 'kachchh' && dNorm === 'kutch') return true;
    if (norm === 'kutch' && dNorm === 'kachchh') return true;
    if (norm === 'mahesana' && dNorm === 'mehsana') return true;
    if (norm === 'mehsana' && dNorm === 'mahesana') return true;
    return false;
  });
};

export interface AggregatedData {
  totalPopulation: number;
  avgLiteracy: number;
  avgEmployment: number;
  avgDropoutRate: number;
  avgHigherEdGer: number;
  avgInfantMortality: number;
  avgUnemploymentRate: number;
  avgWorkforceParticipation: number;
}

export const getAggregatedData = (data: any[]): AggregatedData => {
  if (!data || data.length === 0) {
    return {
      totalPopulation: 0,
      avgLiteracy: 0,
      avgEmployment: 0,
      avgDropoutRate: 0,
      avgHigherEdGer: 0,
      avgInfantMortality: 0,
      avgUnemploymentRate: 0,
      avgWorkforceParticipation: 0,
    };
  }

  const count = data.length;
  const totalPopulation = data.reduce((sum, d) => sum + (d.population?.total || 0), 0);
  const avgLiteracy = data.reduce((sum, d) => sum + (d.education?.literacyRate || 0), 0) / count;
  const avgEmployment = data.reduce((sum, d) => sum + (d.employment?.employmentRate || 0), 0) / count;
  const avgDropoutRate = data.reduce((sum, d) => sum + (d.education?.dropoutRate || 0), 0) / count;
  const avgHigherEdGer = data.reduce((sum, d) => sum + (d.education?.higherEdGer || 0), 0) / count;
  const avgInfantMortality = data.reduce((sum, d) => sum + (d.health?.infantMortalityRate || 0), 0) / count;
  const avgUnemploymentRate = data.reduce((sum, d) => sum + (d.employment?.unemploymentRate || 0), 0) / count;
  const avgWorkforceParticipation = data.reduce((sum, d) => sum + (d.employment?.workforceParticipation || 0), 0) / count;

  return {
    totalPopulation,
    avgLiteracy,
    avgEmployment,
    avgDropoutRate,
    avgHigherEdGer,
    avgInfantMortality,
    avgUnemploymentRate,
    avgWorkforceParticipation,
  };
};
