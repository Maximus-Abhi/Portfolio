/* Project content shown in the Work section.
   k = trunk image (a|b|c)
   b = scenery set
   sh = laptop screenshots (keys from assets.js)
   st = text panel lines
   u = live link (empty = private)
*/

const P = [
  {
    c: "Personal project · Local-first",
    n: "DocsTrail",
    u: "https://docs-trail.vercel.app/",
    t: "A privacy-first document management application built from scratch. Uses IndexedDB for on-device storage, Tesseract.js for OCR, full-text search and ZIP backup and restore. No accounts, cloud uploads or server-side storage.",
    g: ["IndexedDB", "Tesseract.js", "Local-first"],
    f: "Your documents. Your device. Your privacy.",
    sh: ["dt-1", "dt-2", "dt-3", "dt-4"],
    b: "mgm",
    k: "a",
    bl: [
      [38, 20],
      [69, 15],
      [62, 70],
    ],
  },
  {
    c: "Internship · Backend engineering",
    n: "BuyZone",
    u: "",
    t: "A multi-vendor marketplace developed during my Technocolabs internship. Built REST APIs using FastAPI and SQLAlchemy, designed relational database models and implemented JWT authentication, seller onboarding and inventory management.",
    g: ["Python", "FastAPI", "SQLAlchemy", "JWT"],
    f: "The backend behind a multi-vendor marketplace.",
    st: [
      "REST APIs · FastAPI, CRUD, pagination",
      "Database · SQLAlchemy, relational models",
      "Security · JWT, seller authentication",
      "Inventory · Products, sellers, categories",
    ],
    b: "arximastoras",
    k: "b",
    bl: [
      [38, 20],
      [61, 14],
      [62, 69],
    ],
  },
  {
    c: "Personal project · AI-powered fitness",
    n: "EleFit",
    u: "https://elefit.vercel.app/",
    t: "An AI-powered fitness platform built with Python, FastAPI and MongoDB. Implements JWT authentication, profile management and OpenAI integration to generate personalized workout and nutrition plans based on user goals and body metrics.",
    g: ["Python", "FastAPI", "MongoDB", "OpenAI", "Docker"],
    f: "Personalized fitness, powered by intelligence.",
    sh: ["ef-1", "ef-2", "ef-3", "ef-4"],
    b: "bigblue",
    k: "c",
    bl: [
      [31, 15],
      [62, 23],
      [94, 42],
    ],
  },
];