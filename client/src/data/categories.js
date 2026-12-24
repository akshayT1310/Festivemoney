export const CATEGORIES=[
 {
  "slug": "payday-loans",
  "formKey": "payday_loans",
  "title": "Payday / Personal Loans",
  "icon": "Wallet",
  "headline": "How much cash do you need?",
  "desc": "Explore payday and personal loan options with clear cost and repayment details.",
  "image": "https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=1200&q=80",
  "amount": "$100 \u2013 $5,000*",
  "benefits": [
   "Clear cost comparison",
   "Guided category-specific questions",
   "No obligation",
   "Review terms before deciding"
  ],
  "consider": [
   "Total cost and fees",
   "Coverage / repayment terms",
   "Eligibility requirements",
   "Exclusions and conditions"
  ],
  "eligibility": [
   "Age 18+ and US resident",
   "Valid contact details",
   "Requirements vary by provider",
   "State availability may vary"
  ],
  "documents": [
   "Government ID if requested",
   "Proof of income / property / vehicle",
   "Current policy or loan details",
   "Proof of address"
  ],
  "faqs": [
   [
    "Is approval or coverage guaranteed?",
    "No. Eligibility, rates and terms depend on the provider and your profile."
   ],
   [
    "What should I compare?",
    "Total cost, fees, terms, limits/deductibles where applicable, and exclusions."
   ],
   [
    "Is FestiveMoney a lender or insurer?",
    "No. FestiveMoney is an informational and lead-generation platform."
   ]
  ],
  "steps": [
   {
    "heading": "How much cash do you need?",
    "fields": [
     {
      "name": "loan_amount",
      "label": "How much cash do you need?",
      "type": "select",
      "options": [
       "$100",
       "$500",
       "$1,000",
       "$5,000",
       "$10,000"
      ]
     }
    ],
    "description": "Choose an amount or enter exactly what you need."
   },
   {
    "heading": "How do you earn your income?",
    "fields": [
     {
      "name": "income_source",
      "label": "How do you earn your income?",
      "type": "select",
      "options": [
       "Employment",
       "Self-employment",
       "Social Security",
       "Disability benefits",
       "Retirement",
       "Unemployment benefits",
       "Other"
      ]
     }
    ]
   },
   {
    "heading": "Employer details",
    "fields": [
     {
      "name": "employer_name",
      "label": "Employer\u2019s Name (optional)",
      "type": "text",
      "optional": true
     },
     {
      "name": "job_title",
      "label": "Your Job title (optional)",
      "type": "text",
      "optional": true
     },
     {
      "name": "employer_phone",
      "label": "Employer\u2019s Phone Number (optional)",
      "type": "tel",
      "optional": true
     }
    ],
    "description": "If you are self-employed or do not have an employer, you can leave these fields blank."
   },
   {
    "heading": "How often do you get paid?",
    "fields": [
     {
      "name": "pay_frequency",
      "label": "How often do you get paid?",
      "type": "select",
      "options": [
       "Weekly",
       "Every two weeks",
       "Twice a month",
       "Monthly",
       "Other"
      ]
     }
    ]
   },
   {
    "heading": "Your next paydays",
    "fields": [
     {
      "name": "next_payday",
      "label": "Next Paydate",
      "type": "date"
     },
     {
      "name": "next_payday_2",
      "label": "Next Paydate 2",
      "type": "date"
     }
    ],
    "description": "Choose your next scheduled payday. The second date should be after it."
   },
   {
    "heading": "Do you have Direct Deposit?",
    "fields": [
     {
      "name": "direct_deposit",
      "label": "Do you have Direct Deposit?",
      "type": "select",
      "options": [
       "Yes",
       "No",
       "Not sure"
      ]
     }
    ]
   },
   {
    "heading": "How would you like to use your funds?",
    "fields": [
     {
      "name": "funds_use",
      "label": "How would you like to use your funds?",
      "type": "select",
      "options": [
       "Bills or utilities",
       "Emergency expense",
       "Car or transportation",
       "Medical expense",
       "Rent or housing",
       "Debt consolidation",
       "Other"
      ]
     }
    ]
   },
   {
    "heading": "Credit card debt",
    "fields": [
     {
      "name": "credit_card_debt",
      "label": "Do you owe $10,000 or more in Credit Card Debt?",
      "type": "select",
      "options": [
       "Yes",
       "No",
       "Prefer not to say"
      ]
     }
    ]
   },
   {
    "heading": "Approximate Credit Score",
    "fields": [
     {
      "name": "credit_score",
      "label": "Approximate Credit Score:",
      "type": "select",
      "options": [
       "Below 580",
       "580\u2013619",
       "620\u2013679",
       "680\u2013719",
       "720 or above",
       "Not sure"
      ]
     }
    ]
   },
   {
    "heading": "Vehicle ownership",
    "fields": [
     {
      "name": "vehicle_registered",
      "label": "Do you have a vehicle registered in your name?",
      "type": "select",
      "options": [
       "Yes",
       "No"
      ]
     }
    ]
   },
   {
    "heading": "Is the vehicle paid off?",
    "fields": [
     {
      "name": "vehicle_paid_off",
      "label": "Is the vehicle paid off?",
      "type": "select",
      "options": [
       "Yes",
       "No",
       "Not applicable"
      ]
     }
    ]
   },
   {
    "heading": "Do you own or rent your home?",
    "fields": [
     {
      "name": "housing_status",
      "label": "Do you own or rent your home?",
      "type": "select",
      "options": [
       "Own",
       "Rent",
       "Live with family",
       "Other"
      ]
     }
    ]
   },
   {
    "heading": "Driver\u2019s License Details",
    "fields": [
     {
      "name": "has_valid_license",
      "label": "Do you have a valid driver\u2019s license?",
      "type": "select",
      "options": [
       "Yes",
       "No",
       "Prefer not to say"
      ]
     },
     {
      "name": "license_state",
      "label": "State on your driver\u2019s license (optional)",
      "type": "state",
      "optional": true
     }
    ],
    "description": "For your privacy, do not enter a driver\u2019s-license number."
   },
   {
    "heading": "How long have you lived at this address?",
    "fields": [
     {
      "name": "time_at_address",
      "label": "How long have you lived at this address?",
      "type": "select",
      "options": [
       "Less than 6 months",
       "6\u201312 months",
       "1\u20132 years",
       "3\u20135 years",
       "More than 5 years"
      ]
     }
    ]
   },
   {
    "heading": "Military service",
    "fields": [
     {
      "name": "military_service",
      "label": "Are you currently serving in the military?",
      "type": "select",
      "options": [
       "Yes",
       "No",
       "Prefer not to say"
      ]
     }
    ]
   },
   {
    "heading": "Personal Information",
    "fields": [
     {
      "name": "Full_name",
      "label": "Full name",
      "type": "text"
     },
     {
      "name": "email",
      "label": "Email address",
      "type": "email"
     },
     {
      "name": "phone",
      "label": "Phone number",
      "type": "tel"
     }
    ],
    "description": "Enter contact details where you can be reached."
   },
   {
    "heading": "Address Details",
    "fields": [
     {
      "name": "street_address",
      "label": "Street address",
      "type": "text"
     },
     {
      "name": "address_line_2",
      "label": "Apartment, suite, etc. (optional)",
      "type": "text",
      "optional": true
     },
     {
      "name": "city",
      "label": "City",
      "type": "text"
     },
     {
      "name": "state",
      "label": "State",
      "type": "state"
     },
     {
      "name": "zip",
      "label": "ZIP code",
      "type": "text"
     }
    ],
    "description": "Enter your current residential address."
   },
   {
    "heading": "Bank Account Details",
    "fields": [
     {
      "name": "bank_account_type",
      "label": "Bank Account Type:",
      "type": "select",
      "options": [
       "Checking",
       "Savings",
       "Prepaid account",
       "I do not have one",
       "Not sure"
      ]
     },
     {
      "name": "human_check",
      "label": "I\u2019m not a bot (demo check only)",
      "type": "checkbox"
     }
    ],
    "description": "Never enter account or routing numbers here."
   }
  ],
  "vehicleModels": null
 },
 {
  "slug": "auto-insurance",
  "formKey": "auto_insurance",
  "title": "Auto Insurance",
  "icon": "Car",
  "headline": "Drive with greater confidence.",
  "desc": "Compare vehicle coverage, deductibles and premium options.",
  "image": "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=1200&q=80",
  "amount": "Vehicle based*",
  "benefits": [
   "Clear cost comparison",
   "Guided category-specific questions",
   "No obligation",
   "Review terms before deciding"
  ],
  "consider": [
   "Total cost and fees",
   "Coverage / repayment terms",
   "Eligibility requirements",
   "Exclusions and conditions"
  ],
  "eligibility": [
   "Age 18+ and US resident",
   "Valid contact details",
   "Requirements vary by provider",
   "State availability may vary"
  ],
  "documents": [
   "Government ID if requested",
   "Proof of income / property / vehicle",
   "Current policy or loan details",
   "Proof of address"
  ],
  "faqs": [
   [
    "Is approval or coverage guaranteed?",
    "No. Eligibility, rates and terms depend on the provider and your profile."
   ],
   [
    "What should I compare?",
    "Total cost, fees, terms, limits/deductibles where applicable, and exclusions."
   ],
   [
    "Is FestiveMoney a lender or insurer?",
    "No. FestiveMoney is an informational and lead-generation platform."
   ]
  ],
  "steps": [
   {
    "heading": "How many vehicles do you have?",
    "fields": [
     {
      "name": "vehicle_count",
      "label": "How many vehicles do you have?",
      "type": "choiceCards",
      "options": [
       "1",
       "2",
       "3+"
      ]
     }
    ]
   },
   {
    "heading": "What year is your primary vehicle?",
    "fields": [
     {
      "name": "vehicle_year",
      "label": "What year is your primary vehicle?",
      "type": "yearPicker"
     }
    ]
   },
   {
    "heading": "Select your vehicle make",
    "fields": [
     {
      "name": "vehicle_make",
      "label": "Select your vehicle make",
      "type": "searchSelect",
      "options": [
       "Acura",
       "Alfa Romeo",
       "Aston Martin",
       "Audi",
       "Bentley",
       "BMW",
       "Buick",
       "Cadillac",
       "Chevrolet",
       "Chrysler",
       "Dodge",
       "FIAT",
       "Ford",
       "Genesis",
       "GMC",
       "Honda",
       "Hyundai",
       "INFINITI",
       "Jaguar",
       "Jeep",
       "Kia",
       "Land Rover",
       "Lexus",
       "Lincoln",
       "Lucid",
       "Maserati",
       "Mazda",
       "Mercedes-Benz",
       "MINI",
       "Mitsubishi",
       "Nissan",
       "Polestar",
       "Porsche",
       "Ram",
       "Rivian",
       "Subaru",
       "Tesla",
       "Toyota",
       "Volkswagen",
       "Volvo",
       "Other"
      ]
     }
    ]
   },
   {
    "heading": "Select your vehicle model",
    "fields": [
     {
      "name": "vehicle_model",
      "label": "Select your vehicle model",
      "type": "vehicleModel"
     }
    ]
   },
   {
    "heading": "Do you have active insurance for this vehicle?",
    "fields": [
     {
      "name": "current_insurance",
      "label": "Do you have active insurance for this vehicle?",
      "type": "choiceCards",
      "options": [
       "Yes",
       "No"
      ]
     }
    ]
   },
   {
    "heading": "Who's your current insurance provider?",
    "fields": [
     {
      "name": "current_carrier",
      "label": "Current insurance provider",
      "type": "searchSelect",
      "options": [
       "21st Century",
       "AAA",
       "Allstate",
       "American Family",
       "Auto-Owners",
       "Farmers",
       "GEICO",
       "Liberty Mutual",
       "Nationwide",
       "Progressive",
       "State Farm",
       "Travelers",
       "USAA",
       "Other",
       "Not sure"
      ]
     }
    ],
    "when": {
     "field": "current_insurance",
     "equals": "Yes"
    }
   },
   {
    "heading": "How long have you been insured?",
    "fields": [
     {
      "name": "insurance_duration",
      "label": "How long have you been insured?",
      "type": "choiceCards",
      "options": [
       "5 Years or More",
       "2\u20135 Years",
       "1\u20132 Years",
       "6 Months to a Year",
       "Less than 6 Months"
      ]
     }
    ],
    "when": {
     "field": "current_insurance",
     "equals": "Yes"
    }
   },
   {
    "heading": "What is your current credit rating?",
    "fields": [
     {
      "name": "credit_rating",
      "label": "What is your current credit rating?",
      "type": "choiceCards",
      "options": [
       "Excellent (720+)",
       "Good (680\u2013719)",
       "Fair/Average (580\u2013679)",
       "Poor (below 580)",
       "Not Sure (that's okay!)"
      ],
      "optional": true
     }
    ],
    "description": "This is optional."
   },
   {
    "heading": "What is the current status of your driver\u2019s license?",
    "fields": [
     {
      "name": "license_status",
      "label": "License status",
      "type": "select",
      "options": [
       "Active",
       "Suspended",
       "Probation",
       "Restricted",
       "Learner",
       "Temporary",
       "Revoked",
       "Prefer not to say"
      ]
     }
    ],
    "description": "Do not enter your license or ID number."
   },
   {
    "heading": "Where do you park your vehicle?",
    "fields": [
     {
      "name": "parking_location",
      "label": "Where do you park your vehicle?",
      "type": "choiceCards",
      "options": [
       "Driveway",
       "Parking Garage",
       "Parking Lot",
       "Private Garage",
       "Street",
       "Other"
      ]
     }
    ]
   },
   {
    "heading": "Any accidents or claims in the past 3 years?",
    "fields": [
     {
      "name": "recent_accidents",
      "label": "Did you have any accidents or claims in the past 3 years?",
      "type": "choiceCards",
      "options": [
       "Yes",
       "No",
       "Prefer not to say"
      ]
     }
    ]
   },
   {
    "heading": "Have you been required to file an SR-22 form?",
    "fields": [
     {
      "name": "sr22_required",
      "label": "Have you been required to file an SR-22 form?",
      "type": "choiceCards",
      "options": [
       "Yes",
       "No",
       "Not sure"
      ]
     }
    ]
   },
   {
    "heading": "Do you own or rent your home?",
    "fields": [
     {
      "name": "housing_status",
      "label": "Do you own or rent your home?",
      "type": "choiceCards",
      "options": [
       "Own",
       "Rent",
       "Other"
      ]
     }
    ]
   },
   {
    "heading": "Personal and driving details",
    "fields": [
     {
      "name": "marital_status",
      "label": "What's your marital status?",
      "type": "select",
      "options": [
       "Single",
       "Married",
       "Prefer not to say"
      ]
     },
     {
      "name": "recent_dui",
      "label": "Have you had a DUI or DWI in the past 5 years?",
      "type": "choiceCards",
      "options": [
       "Yes",
       "No",
       "Prefer not to say"
      ]
     }
    ]
   },
   {
    "heading": "License and household details",
    "fields": [
     {
      "name": "license_state",
      "label": "Driver\u2019s License State (optional)",
      "type": "state",
      "optional": true
     },
     {
      "name": "military_service",
      "label": "Are you currently serving in the military?",
      "type": "choiceCards",
      "options": [
       "Yes",
       "No",
       "Prefer not to say"
      ]
     }
    ],
    "description": "We only ask for the state \u2014 not the license number."
   },
   {
    "heading": "Address Details",
    "fields": [
     {
      "name": "street_address",
      "label": "Address 1",
      "type": "text"
     },
     {
      "name": "address_line_2",
      "label": "Address 2 (optional)",
      "type": "text",
      "optional": true
     },
     {
      "name": "state",
      "label": "State",
      "type": "state"
     },
     {
      "name": "city",
      "label": "City",
      "type": "text"
     },
     {
      "name": "zip",
      "label": "ZIP Code",
      "type": "text"
     }
    ]
   },
   {
    "heading": "Personal Information",
    "fields": [
     {
      "name": "first_name",
      "label": "First name",
      "type": "text"
     },
     {
      "name": "last_name",
      "label": "Last name",
      "type": "text"
     },
     {
      "name": "email",
      "label": "Email",
      "type": "email"
     },
     {
      "name": "phone",
      "label": "Phone",
      "type": "tel"
     },
     {
      "name": "date_of_birth",
      "label": "Date of birth (optional)",
      "type": "date",
      "optional": true
     }
    ],
    "description": "Date of birth is optional."
   },
   {
    "heading": "When do you need coverage?",
    "fields": [
     {
      "name": "start_date",
      "label": "When do you need coverage?",
      "type": "select",
      "options": [
       "As soon as possible",
       "Within 30 days",
       "Later",
       "Just comparing"
      ]
     }
    ],
    "description": "No quote, rate or coverage is guaranteed."
   }
  ],
  "vehicleModels": {
   "Acura": [
    "Integra",
    "TLX",
    "MDX",
    "RDX",
    "Other"
   ],
   "Alfa Romeo": [
    "Giulia",
    "Stelvio",
    "Tonale",
    "Other"
   ],
   "Aston Martin": [
    "DBX",
    "DB12",
    "Vantage",
    "Other"
   ],
   "Audi": [
    "A3",
    "A4",
    "A5",
    "A6",
    "Q3",
    "Q5",
    "Q7",
    "Other"
   ],
   "Bentley": [
    "Bentayga",
    "Continental GT",
    "Flying Spur",
    "Other"
   ],
   "BMW": [
    "2 Series",
    "3 Series",
    "5 Series",
    "X1",
    "X3",
    "X5",
    "Other"
   ],
   "Buick": [
    "Enclave",
    "Encore GX",
    "Envision",
    "Other"
   ],
   "Cadillac": [
    "CT4",
    "CT5",
    "Escalade",
    "XT5",
    "Other"
   ],
   "Chevrolet": [
    "Equinox",
    "Malibu",
    "Silverado",
    "Tahoe",
    "Traverse",
    "Other"
   ],
   "Chrysler": [
    "Pacifica",
    "Voyager",
    "Other"
   ],
   "Dodge": [
    "Durango",
    "Hornet",
    "Charger",
    "Other"
   ],
   "FIAT": [
    "500e",
    "500X",
    "Other"
   ],
   "Ford": [
    "Bronco",
    "Escape",
    "Explorer",
    "F-150",
    "Mustang",
    "Other"
   ],
   "Genesis": [
    "G70",
    "G80",
    "G90",
    "GV70",
    "GV80",
    "Other"
   ],
   "GMC": [
    "Acadia",
    "Sierra",
    "Terrain",
    "Yukon",
    "Other"
   ],
   "Honda": [
    "Accord",
    "Civic",
    "CR-V",
    "HR-V",
    "Pilot",
    "Other"
   ],
   "Hyundai": [
    "Elantra",
    "Kona",
    "Palisade",
    "Santa Fe",
    "Tucson",
    "Other"
   ],
   "INFINITI": [
    "Q50",
    "QX50",
    "QX60",
    "Other"
   ],
   "Jaguar": [
    "E-PACE",
    "F-PACE",
    "F-TYPE",
    "Other"
   ],
   "Jeep": [
    "Cherokee",
    "Compass",
    "Grand Cherokee",
    "Wrangler",
    "Other"
   ],
   "Kia": [
    "Forte",
    "K5",
    "Sorento",
    "Sportage",
    "Telluride",
    "Other"
   ],
   "Land Rover": [
    "Defender",
    "Discovery",
    "Range Rover",
    "Other"
   ],
   "Lexus": [
    "ES",
    "IS",
    "NX",
    "RX",
    "TX",
    "Other"
   ],
   "Lincoln": [
    "Aviator",
    "Corsair",
    "Navigator",
    "Other"
   ],
   "Lucid": [
    "Air",
    "Gravity",
    "Other"
   ],
   "Maserati": [
    "Grecale",
    "GranTurismo",
    "Levante",
    "Other"
   ],
   "Mazda": [
    "CX-30",
    "CX-5",
    "CX-50",
    "Mazda3",
    "Other"
   ],
   "Mercedes-Benz": [
    "C-Class",
    "E-Class",
    "GLC",
    "GLE",
    "Other"
   ],
   "MINI": [
    "Cooper",
    "Countryman",
    "Other"
   ],
   "Mitsubishi": [
    "Eclipse Cross",
    "Outlander",
    "Other"
   ],
   "Nissan": [
    "Altima",
    "Frontier",
    "Rogue",
    "Sentra",
    "Other"
   ],
   "Polestar": [
    "2",
    "3",
    "4",
    "Other"
   ],
   "Porsche": [
    "911",
    "Cayenne",
    "Macan",
    "Taycan",
    "Other"
   ],
   "Ram": [
    "1500",
    "2500",
    "ProMaster",
    "Other"
   ],
   "Rivian": [
    "R1S",
    "R1T",
    "Other"
   ],
   "Subaru": [
    "Crosstrek",
    "Forester",
    "Outback",
    "Ascent",
    "Other"
   ],
   "Tesla": [
    "Model 3",
    "Model S",
    "Model X",
    "Model Y",
    "Other"
   ],
   "Toyota": [
    "Camry",
    "Corolla",
    "Highlander",
    "RAV4",
    "Tacoma",
    "Other"
   ],
   "Volkswagen": [
    "Atlas",
    "Golf",
    "ID.4",
    "Jetta",
    "Tiguan",
    "Other"
   ],
   "Volvo": [
    "S60",
    "XC40",
    "XC60",
    "XC90",
    "Other"
   ],
   "Other": [
    "Other"
   ]
  }
 },
 {
  "slug": "health-insurance",
  "formKey": "health_insurance",
  "title": "Health Insurance",
  "icon": "HeartPulse",
  "headline": "Coverage for your next chapter.",
  "desc": "Explore individual and family health plan options.",
  "image": "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=1200&q=80",
  "amount": "Plan based*",
  "benefits": [
   "Clear cost comparison",
   "Guided category-specific questions",
   "No obligation",
   "Review terms before deciding"
  ],
  "consider": [
   "Total cost and fees",
   "Coverage / repayment terms",
   "Eligibility requirements",
   "Exclusions and conditions"
  ],
  "eligibility": [
   "Age 18+ and US resident",
   "Valid contact details",
   "Requirements vary by provider",
   "State availability may vary"
  ],
  "documents": [
   "Government ID if requested",
   "Proof of income / property / vehicle",
   "Current policy or loan details",
   "Proof of address"
  ],
  "faqs": [
   [
    "Is approval or coverage guaranteed?",
    "No. Eligibility, rates and terms depend on the provider and your profile."
   ],
   [
    "What should I compare?",
    "Total cost, fees, terms, limits/deductibles where applicable, and exclusions."
   ],
   [
    "Is FestiveMoney a lender or insurer?",
    "No. FestiveMoney is an informational and lead-generation platform."
   ]
  ],
  "steps": [
   {
    "heading": "Tell us a little more",
    "fields": [
     {
      "name": "first_name",
      "label": "First name",
      "type": "text"
     },
     {
      "name": "last_name",
      "label": "Last name",
      "type": "text"
     },
     {
      "name": "email",
      "label": "Email address",
      "type": "email"
     }
    ]
   },
   {
    "heading": "Tell us a little more",
    "fields": [
     {
      "name": "phone",
      "label": "Phone number",
      "type": "tel"
     },
     {
      "name": "zip",
      "label": "ZIP code",
      "type": "text"
     },
     {
      "name": "state",
      "label": "State",
      "type": "state"
     }
    ]
   },
   {
    "heading": "Tell us a little more",
    "fields": [
     {
      "name": "coverage_for",
      "label": "Who needs coverage?",
      "type": "select",
      "options": [
       "Just me",
       "Me and spouse",
       "Family",
       "Other"
      ]
     },
     {
      "name": "coverage_start",
      "label": "When do you need coverage?",
      "type": "select",
      "options": [
       "As soon as possible",
       "Within 30 days",
       "Later",
       "Just comparing"
      ]
     },
     {
      "name": "contact_time",
      "label": "Best time to contact you",
      "type": "select",
      "options": [
       "Morning",
       "Afternoon",
       "Evening",
       "Any time"
      ]
     }
    ]
   }
  ],
  "vehicleModels": null
 },
 {
  "slug": "debt-consolidation",
  "formKey": "debt_consolidation",
  "title": "Debt Consolidation",
  "icon": "Layers",
  "headline": "Bring balances into focus.",
  "desc": "Explore combining eligible debts into one monthly payment.",
  "image": "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?w=1200&q=80",
  "amount": "Based on debt*",
  "benefits": [
   "Clear cost comparison",
   "Guided category-specific questions",
   "No obligation",
   "Review terms before deciding"
  ],
  "consider": [
   "Total cost and fees",
   "Coverage / repayment terms",
   "Eligibility requirements",
   "Exclusions and conditions"
  ],
  "eligibility": [
   "Age 18+ and US resident",
   "Valid contact details",
   "Requirements vary by provider",
   "State availability may vary"
  ],
  "documents": [
   "Government ID if requested",
   "Proof of income / property / vehicle",
   "Current policy or loan details",
   "Proof of address"
  ],
  "faqs": [
   [
    "Is approval or coverage guaranteed?",
    "No. Eligibility, rates and terms depend on the provider and your profile."
   ],
   [
    "What should I compare?",
    "Total cost, fees, terms, limits/deductibles where applicable, and exclusions."
   ],
   [
    "Is FestiveMoney a lender or insurer?",
    "No. FestiveMoney is an informational and lead-generation platform."
   ]
  ],
  "steps": [
   {
    "heading": "Tell us a little more",
    "fields": [
     {
      "name": "debt_types",
      "label": "What types of debt are you looking to manage?",
      "type": "select",
      "options": [
       "Credit cards",
       "Personal loans",
       "Medical bills",
       "Student loans",
       "Several types",
       "Other"
      ]
     },
     {
      "name": "total_debt",
      "label": "About how much debt are you considering?",
      "type": "select",
      "options": [
       "Under $5,000",
       "$5,000\u2013$9,999",
       "$10,000\u2013$19,999",
       "$20,000\u2013$49,999",
       "$50,000 or more",
       "Not sure"
      ]
     },
     {
      "name": "monthly_payments",
      "label": "About how much do you pay toward these debts each month?",
      "type": "select",
      "options": [
       "Under $250",
       "$250\u2013$499",
       "$500\u2013$999",
       "$1,000 or more",
       "Not sure"
      ]
     }
    ]
   },
   {
    "heading": "Tell us a little more",
    "fields": [
     {
      "name": "consolidation_goal",
      "label": "What would you most like to understand?",
      "type": "select",
      "options": [
       "Simplifying monthly payments",
       "Exploring a different interest rate",
       "Understanding repayment options",
       "Comparing my options",
       "Other"
      ]
     },
     {
      "name": "credit_range",
      "label": "Which credit score range best describes your estimate? (optional)",
      "type": "select",
      "options": [
       "Below 580",
       "580\u2013619",
       "620\u2013679",
       "680\u2013719",
       "720 or above",
       "Not sure",
       "Prefer not to say"
      ],
      "optional": true
     },
     {
      "name": "timeline",
      "label": "When are you hoping to explore options?",
      "type": "select",
      "options": [
       "As soon as possible",
       "Within 30 days",
       "Later",
       "Just researching"
      ]
     }
    ]
   },
   {
    "heading": "Tell us a little more",
    "fields": [
     {
      "name": "state",
      "label": "State",
      "type": "state"
     },
     {
      "name": "zip",
      "label": "ZIP code",
      "type": "text"
     },
     {
      "name": "first_name",
      "label": "First name",
      "type": "text"
     }
    ]
   },
   {
    "heading": "Tell us a little more",
    "fields": [
     {
      "name": "last_name",
      "label": "Last name",
      "type": "text"
     },
     {
      "name": "email",
      "label": "Email address",
      "type": "email"
     },
     {
      "name": "phone",
      "label": "Phone number",
      "type": "tel"
     }
    ]
   }
  ],
  "vehicleModels": null
 },
 {
  "slug": "mortgage-refinance",
  "formKey": "mortgage_refinance",
  "title": "Refinancing / Mortgage",
  "icon": "Home",
  "headline": "Make your home financing work harder.",
  "desc": "Compare refinance rate, term and payment options.",
  "image": "https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=1200&q=80",
  "amount": "Property based*",
  "benefits": [
   "Clear cost comparison",
   "Guided category-specific questions",
   "No obligation",
   "Review terms before deciding"
  ],
  "consider": [
   "Total cost and fees",
   "Coverage / repayment terms",
   "Eligibility requirements",
   "Exclusions and conditions"
  ],
  "eligibility": [
   "Age 18+ and US resident",
   "Valid contact details",
   "Requirements vary by provider",
   "State availability may vary"
  ],
  "documents": [
   "Government ID if requested",
   "Proof of income / property / vehicle",
   "Current policy or loan details",
   "Proof of address"
  ],
  "faqs": [
   [
    "Is approval or coverage guaranteed?",
    "No. Eligibility, rates and terms depend on the provider and your profile."
   ],
   [
    "What should I compare?",
    "Total cost, fees, terms, limits/deductibles where applicable, and exclusions."
   ],
   [
    "Is FestiveMoney a lender or insurer?",
    "No. FestiveMoney is an informational and lead-generation platform."
   ]
  ],
  "steps": [
   {
    "heading": "Tell us a little more",
    "fields": [
     {
      "name": "property_type",
      "label": "What type of property is your mortgage for?",
      "type": "select",
      "options": [
       "Single-family home",
       "Condo",
       "Townhouse",
       "Manufactured home",
       "Other"
      ]
     },
     {
      "name": "occupancy",
      "label": "How is the property used?",
      "type": "select",
      "options": [
       "Primary residence",
       "Second home",
       "Rental property"
      ]
     },
     {
      "name": "mortgage_balance",
      "label": "About how much is left on your mortgage?",
      "type": "select",
      "options": [
       "Under $100,000",
       "$100,000\u2013$249,999",
       "$250,000\u2013$499,999",
       "$500,000 or more",
       "Not sure"
      ]
     }
    ]
   },
   {
    "heading": "Tell us a little more",
    "fields": [
     {
      "name": "home_value",
      "label": "About how much is the property worth?",
      "type": "select",
      "options": [
       "Under $200,000",
       "$200,000\u2013$399,999",
       "$400,000\u2013$699,999",
       "$700,000 or more",
       "Not sure"
      ]
     },
     {
      "name": "current_rate",
      "label": "What is your current mortgage interest rate? (optional)",
      "type": "select",
      "options": [
       "Below 3%",
       "3%\u20133.99%",
       "4%\u20134.99%",
       "5%\u20135.99%",
       "6% or higher",
       "Not sure",
       "Prefer not to say"
      ],
      "optional": true
     },
     {
      "name": "refinance_goal",
      "label": "What is your main reason for exploring refinancing?",
      "type": "select",
      "options": [
       "Explore a lower monthly payment",
       "Review my interest rate",
       "Change my loan term",
       "Access home equity",
       "Compare options",
       "Other"
      ]
     }
    ]
   },
   {
    "heading": "Tell us a little more",
    "fields": [
     {
      "name": "timeline",
      "label": "When are you hoping to explore options?",
      "type": "select",
      "options": [
       "As soon as possible",
       "Within 30 days",
       "Later",
       "Just researching"
      ]
     },
     {
      "name": "state",
      "label": "State",
      "type": "state"
     },
     {
      "name": "zip",
      "label": "Property ZIP code",
      "type": "text"
     }
    ]
   },
   {
    "heading": "Tell us a little more",
    "fields": [
     {
      "name": "first_name",
      "label": "First name",
      "type": "text"
     },
     {
      "name": "last_name",
      "label": "Last name",
      "type": "text"
     },
     {
      "name": "email",
      "label": "Email address",
      "type": "email"
     }
    ]
   },
   {
    "heading": "Tell us a little more",
    "fields": [
     {
      "name": "phone",
      "label": "Phone number",
      "type": "tel"
     }
    ]
   }
  ],
  "vehicleModels": null
 },
 {
  "slug": "home-insurance",
  "formKey": "home_insurance",
  "title": "Home Insurance",
  "icon": "Shield",
  "headline": "Protect the place you call home.",
  "desc": "Compare home coverage limits, deductibles and premiums.",
  "image": "https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=1200&q=80",
  "amount": "Property based*",
  "benefits": [
   "Clear cost comparison",
   "Guided category-specific questions",
   "No obligation",
   "Review terms before deciding"
  ],
  "consider": [
   "Total cost and fees",
   "Coverage / repayment terms",
   "Eligibility requirements",
   "Exclusions and conditions"
  ],
  "eligibility": [
   "Age 18+ and US resident",
   "Valid contact details",
   "Requirements vary by provider",
   "State availability may vary"
  ],
  "documents": [
   "Government ID if requested",
   "Proof of income / property / vehicle",
   "Current policy or loan details",
   "Proof of address"
  ],
  "faqs": [
   [
    "Is approval or coverage guaranteed?",
    "No. Eligibility, rates and terms depend on the provider and your profile."
   ],
   [
    "What should I compare?",
    "Total cost, fees, terms, limits/deductibles where applicable, and exclusions."
   ],
   [
    "Is FestiveMoney a lender or insurer?",
    "No. FestiveMoney is an informational and lead-generation platform."
   ]
  ],
  "steps": [
   {
    "heading": "Tell us a little more",
    "fields": [
     {
      "name": "first_name",
      "label": "First name",
      "type": "text"
     },
     {
      "name": "last_name",
      "label": "Last name",
      "type": "text"
     },
     {
      "name": "email",
      "label": "Email address",
      "type": "email"
     }
    ]
   },
   {
    "heading": "Tell us a little more",
    "fields": [
     {
      "name": "phone",
      "label": "Phone number",
      "type": "tel"
     },
     {
      "name": "zip",
      "label": "Property ZIP code",
      "type": "text"
     },
     {
      "name": "state",
      "label": "State",
      "type": "state"
     }
    ]
   },
   {
    "heading": "Tell us a little more",
    "fields": [
     {
      "name": "property_type",
      "label": "Property type",
      "type": "select",
      "options": [
       "Single-family home",
       "Condo",
       "Townhouse",
       "Manufactured home",
       "Other"
      ]
     },
     {
      "name": "occupancy",
      "label": "How is the property occupied?",
      "type": "select",
      "options": [
       "Primary residence",
       "Second home",
       "Rental property",
       "Vacant"
      ]
     },
     {
      "name": "ownership",
      "label": "Do you own the property?",
      "type": "select",
      "options": [
       "Yes",
       "No",
       "Buying now"
      ]
     }
    ]
   },
   {
    "heading": "Tell us a little more",
    "fields": [
     {
      "name": "year_built",
      "label": "Approximate year built",
      "type": "number"
     },
     {
      "name": "home_value",
      "label": "Estimated home value",
      "type": "select",
      "options": [
       "Under $150,000",
       "$150,000\u2013$300,000",
       "$300,001\u2013$500,000",
       "Over $500,000",
       "Not sure"
      ]
     },
     {
      "name": "roof_age",
      "label": "Approximate roof age",
      "type": "select",
      "options": [
       "0\u20135 years",
       "6\u201310 years",
       "11\u201315 years",
       "Over 15 years",
       "Not sure"
      ]
     }
    ]
   },
   {
    "heading": "Tell us a little more",
    "fields": [
     {
      "name": "current_policy",
      "label": "Currently insured?",
      "type": "select",
      "options": [
       "Yes",
       "No"
      ]
     },
     {
      "name": "current_carrier",
      "label": "Current insurer (optional)",
      "type": "text",
      "optional": true
     },
     {
      "name": "claims",
      "label": "Any property claims in the last 5 years?",
      "type": "select",
      "options": [
       "Yes",
       "No",
       "Prefer not to say"
      ]
     }
    ]
   },
   {
    "heading": "Tell us a little more",
    "fields": [
     {
      "name": "coverage_start",
      "label": "When should coverage start?",
      "type": "select",
      "options": [
       "As soon as possible",
       "Within 30 days",
       "Later",
       "Just comparing"
      ]
     },
     {
      "name": "mortgage",
      "label": "Is there a mortgage on the property?",
      "type": "select",
      "options": [
       "Yes",
       "No"
      ]
     },
     {
      "name": "best_time",
      "label": "Best time to contact you",
      "type": "select",
      "options": [
       "Morning",
       "Afternoon",
       "Evening",
       "Any time"
      ]
     }
    ]
   },
   {
    "heading": "Tell us a little more",
    "fields": [
     {
      "name": "comments",
      "label": "Additional details (optional)",
      "type": "textarea",
      "optional": true
     }
    ]
   }
  ],
  "vehicleModels": null
 }
];
export const bySlug=s=>CATEGORIES.find(c=>c.slug===s);
