/* =====================================================================
   KP KITS COLLECTION — OWNER CONTENT & PRICE SHEET
   ---------------------------------------------------------------------
   This is the ONLY file the owner needs to edit.
   - Change prices, sizes or stock below and save. Refresh the site.
   - To add a jersey: copy one { ... } block in `jerseys`, paste it,
     give it a NEW unique id, and change the details.
   - versions: ["normal","fan"] for current kits, ["vintage"] for retro.
   - Photos: from classicfootballshirts.co.uk (demo use only; `source` = original listing).
   - To use a real photo instead of the drawn jersey, add
       photo: "img/your-photo.jpg"
     to that jersey and put the file in the /img folder.
   All money is in Uganda Shillings (UGX).
   ===================================================================== */

window.KP = {
  business: {
    name: "KP Kits Collection",
    // Owner's WhatsApp number in international format, digits only (no +, no spaces).
    // Orders go to this WhatsApp number (0749 478 069), international format, digits only.
    whatsapp: "256749478069",
    currency: "UGX",
    location: "Kampala, Uganda",
    turnaround: "2–4 working days after payment is confirmed",
  },

  /* ---------------- PRICE RULES (confirmed by the owner) ------------- */
  priceRules: {
    // Jersey price depends on the version the customer picks.
    versions: {
      normal:  { label: "Normal",      note: "Home & away kit", price: 40000 },
      fan:     { label: "Fan version", note: "Fan edition of the current kit", price: 65000 },
      vintage: { label: "Vintage",     note: "Retro / classic shirt", price: 80000 },
    },
    // Name + number customisation, flat charge per jersey.
    methods: {
      print:      { label: "Heat-press print", perJersey: 10000 },
      embroidery: { label: "Embroidery",       perJersey: 25000 },
    },
    sizeSurcharge: {},              // e.g. { XXL: 5000 } if the owner adds one later
    outlineExtra: 0,                // outlined lettering — no extra charge
    bulk: { minQty: 0, percentOff: 0 }, // no team discount at the moment
    roundTo: 500,
  },

  /* ---------------- DESIGN OPTIONS ------------------------------------ */
  fonts: [
    { id: "block",   label: "Classic Block", family: "Bebas Neue", spacing: 2 },
    { id: "varsity", label: "Varsity",       family: "Graduate",   spacing: 1 },
    { id: "modern",  label: "Modern",        family: "Teko",       spacing: 1 },
    { id: "future",  label: "Future",        family: "Russo One",  spacing: 1 },
    { id: "bold",    label: "Street Bold",   family: "Bungee",     spacing: 0 },
  ],
  textColours: [
    { id: "white",  label: "White",     hex: "#ffffff" },
    { id: "black",  label: "Black",     hex: "#111111" },
    { id: "gold",   label: "Gold",      hex: "#e4b43c" },
    { id: "red",    label: "Red",       hex: "#d3122a" },
    { id: "navy",   label: "Navy",      hex: "#14254f" },
    { id: "sky",    label: "Sky Blue",  hex: "#7cc3ef" },
    { id: "silver", label: "Silver",    hex: "#c4c9cf" },
    { id: "green",  label: "Green",     hex: "#0f8a43" },
  ],
  layouts: [
    { id: "classic", label: "Classic",  hint: "Straight name above number" },
    { id: "arched",  label: "Arched",   hint: "Curved name above number" },
    { id: "low",     label: "Number up", hint: "Number first, name below" },
  ],

  /* ---------------- SIZE GUIDE (chest width, cm, laid flat) ----------- */
  sizeGuide: [
    { size: "S",   chest: "48–50", length: "70" },
    { size: "M",   chest: "51–53", length: "72" },
    { size: "L",   chest: "54–56", length: "74" },
    { size: "XL",  chest: "57–59", length: "76" },
    { size: "XXL", chest: "60–62", length: "78" },
    { size: "3XL", chest: "63–65", length: "80" },
  ],

  /* ---------------- CATALOGUE ----------------------------------------
     pattern: plain | stripes | hoops | halves | sash | centerband |
              pinstripe | chevron | tribands | gradient
     colours: base = main shirt colour, alt = pattern colour,
              trim = collar/cuffs, sleeve = (optional) contrast sleeves
     text = suggested lettering colour id for this shirt
  ---------------------------------------------------------------------- */
  jerseys: [
    { id: "arsenal-2005-home", club: "Arsenal", league: "England", season: "2005/06", year: 2005, kit: "Home", versions: ["vintage"], sizes: ["M", "L", "XL", "XXL"], pattern: "plain", base: "#671221", trim: "#d4b25a", text: "gold", tag: "Vintage", photo: "img/arsenal-2005-home.jpg", source: "https://www.classicfootballshirts.co.uk/2005-06-arsenal-home-shirt-excellent-l-955407.html" },
    { id: "arsenal-2016-home", club: "Arsenal", league: "England", season: "2016/17", year: 2016, kit: "Home", versions: ["vintage"], sizes: ["S", "M", "L", "XL", "XXL"], pattern: "plain", base: "#e1200e", sleeve: "#ffffff", trim: "#ffffff", text: "white", tag: "Vintage", photo: "img/arsenal-2016-home.jpg", source: "https://www.classicfootballshirts.co.uk/2016-17-arsenal-home-shirt-excellent-l.html" },
    { id: "manchester-united-1994-home", club: "Manchester United", league: "England", season: "1994/96", year: 1994, kit: "Home", versions: ["vintage"], sizes: ["S", "M", "L", "XL", "XXL", "3XL"], pattern: "plain", base: "#cc0204", trim: "#ffffff", text: "white", tag: "Vintage", photo: "img/manchester-united-1994-home.jpg", source: "https://www.classicfootballshirts.co.uk/1994-96-manchester-united-home-shirt-excellent-l-957822.html" },
    { id: "manchester-united-2013-home", club: "Manchester United", league: "England", season: "2013/14", year: 2013, kit: "Home", versions: ["vintage"], sizes: ["M", "L", "XL"], pattern: "plain", base: "#ae0b12", trim: "#ffffff", text: "white", tag: "Vintage", photo: "img/manchester-united-2013-home.jpg", source: "https://www.classicfootballshirts.co.uk/2013-14-manchester-united-home-shirt-excellent-l-954962.html" },
    { id: "manchester-united-2017-home", club: "Manchester United", league: "England", season: "2017/18", year: 2017, kit: "Home", versions: ["normal", "fan"], sizes: ["S", "M", "L", "XL"], pattern: "plain", base: "#c30213", trim: "#ffffff", text: "white", photo: "img/manchester-united-2017-home.jpg", source: "https://www.classicfootballshirts.co.uk/2017-18-manchester-united-home-shirt-very-good-l-944600.html" },
    { id: "manchester-united-2020-away", club: "Manchester United", league: "England", season: "2020/21", year: 2020, kit: "Away", versions: ["normal", "fan"], sizes: ["M", "L", "XL", "XXL"], pattern: "plain", base: "#33322e", trim: "#ffffff", text: "white", photo: "img/manchester-united-2020-away.jpg", source: "https://www.classicfootballshirts.co.uk/2020-21-manchester-united-away-shirt-excellent-l-954591.html" },
    { id: "chelsea-2006-home", club: "Chelsea", league: "England", season: "2006/08", year: 2006, kit: "Home", versions: ["vintage"], sizes: ["S", "M", "L", "XL", "XXL"], pattern: "plain", base: "#025bc1", trim: "#ffffff", text: "white", tag: "Vintage", photo: "img/chelsea-2006-home.jpg", source: "https://www.classicfootballshirts.co.uk/2006-08-chelsea-home-shirt-excellent-l.html" },
    { id: "chelsea-2010-home", club: "Chelsea", league: "England", season: "2010/11", year: 2010, kit: "Home", versions: ["vintage"], sizes: ["S", "M", "L", "XL", "XXL", "3XL"], pattern: "plain", base: "#0857b8", trim: "#ffffff", text: "white", tag: "Vintage", photo: "img/chelsea-2010-home.jpg", source: "https://www.classicfootballshirts.co.uk/2010-11-chelsea-home-shirt-good-l.html" },
    { id: "liverpool-1988-home", club: "Liverpool", league: "England", season: "1988/89", year: 1988, kit: "Home", versions: ["vintage"], sizes: ["M", "L", "XL"], pattern: "plain", base: "#e6251a", trim: "#ffffff", text: "white", tag: "Vintage", photo: "img/liverpool-1988-home.jpg", source: "https://www.classicfootballshirts.co.uk/1988-89-liverpool-home-shirt-very-good-m-l.html" },
    { id: "liverpool-2019-home", club: "Liverpool", league: "England", season: "2019/20", year: 2019, kit: "Home", versions: ["normal", "fan"], sizes: ["S", "M", "L", "XL"], pattern: "plain", base: "#ae001a", trim: "#ffffff", text: "white", photo: "img/liverpool-2019-home.jpg", source: "https://www.classicfootballshirts.co.uk/2019-20-liverpool-home-shirt-w-tags-s-901825.html" },
    { id: "tottenham-hotspur-2014-home", club: "Tottenham Hotspur", league: "England", season: "2014/15", year: 2014, kit: "Home", versions: ["vintage"], sizes: ["M", "L", "XL", "XXL"], pattern: "plain", base: "#f1f0f6", trim: "#111111", text: "black", tag: "Vintage", photo: "img/tottenham-hotspur-2014-home.jpg", source: "https://www.classicfootballshirts.co.uk/2014-15-tottenham-home-shirt-excellent-l-954967.html" },
    { id: "newcastle-united-2021-home", club: "Newcastle United", league: "England", season: "2021/22", year: 2021, kit: "Home", versions: ["normal", "fan"], sizes: ["S", "M", "L", "XL", "XXL"], pattern: "stripes", base: "#111111", alt: "#ffffff", stripeW: 34, trim: "#111111", text: "white", photo: "img/newcastle-united-2021-home.jpg", source: "https://www.classicfootballshirts.co.uk/2021-22-newcastle-home-shirt-bnib-901149.html" },
    { id: "fc-barcelona-1992-home", club: "FC Barcelona", league: "Spain", season: "1992/95", year: 1992, kit: "Home", versions: ["vintage"], sizes: ["S", "M", "L", "XL", "XXL", "3XL"], pattern: "stripes", base: "#a50044", alt: "#004d98", stripeW: 40, trim: "#ffffff", text: "white", tag: "Vintage", photo: "img/fc-barcelona-1992-home.jpg", source: "https://www.classicfootballshirts.co.uk/1992-95-barcelona-home-shirt-excellent-l-956020.html" },
    { id: "fc-barcelona-2010-home", club: "FC Barcelona", league: "Spain", season: "2010/11", year: 2010, kit: "Home", versions: ["vintage"], sizes: ["M", "L", "XL"], pattern: "stripes", base: "#a50044", alt: "#004d98", stripeW: 40, trim: "#ffffff", text: "white", tag: "Vintage", photo: "img/fc-barcelona-2010-home.jpg", source: "https://www.classicfootballshirts.co.uk/2010-11-barcelona-home-shirt-very-good-l-963647.html" },
    { id: "real-madrid-2004-home", club: "Real Madrid", league: "Spain", season: "2004/05", year: 2004, kit: "Home", versions: ["vintage"], sizes: ["S", "M", "L", "XL"], pattern: "plain", base: "#f4f4f6", trim: "#111111", text: "black", tag: "Vintage", photo: "img/real-madrid-2004-home.jpg", source: "https://www.classicfootballshirts.co.uk/2004-05-real-madrid-home-shirt-excellent-l-953099.html" },
    { id: "real-madrid-2017-home", club: "Real Madrid", league: "Spain", season: "2017/18", year: 2017, kit: "Home", versions: ["normal", "fan"], sizes: ["M", "L", "XL", "XXL"], pattern: "plain", base: "#f4f3f8", trim: "#111111", text: "black", photo: "img/real-madrid-2017-home.jpg", source: "https://www.classicfootballshirts.co.uk/2017-18-real-madrid-home-shirt-bnib-l-917811.html" },
    { id: "atletico-madrid-2014-home", club: "Atlético Madrid", league: "Spain", season: "2014/15", year: 2014, kit: "Home", versions: ["vintage"], sizes: ["S", "M", "L", "XL", "XXL"], pattern: "stripes", base: "#ffffff", alt: "#cb3524", stripeW: 30, trim: "#ffffff", text: "black", tag: "Vintage", photo: "img/atletico-madrid-2014-home.jpg", source: "https://www.classicfootballshirts.co.uk/2014-15-atletico-madrid-away-shirt-excellent-l-964280.html" },
    { id: "ac-milan-1990-home", club: "AC Milan", league: "Italy", season: "1990/91", year: 1990, kit: "Home", versions: ["vintage"], sizes: ["S", "M", "L", "XL", "XXL", "3XL"], pattern: "stripes", base: "#111111", alt: "#e30613", stripeW: 30, trim: "#ffffff", text: "white", tag: "Vintage", photo: "img/ac-milan-1990-home.jpg", source: "https://www.classicfootballshirts.co.uk/1990-91-ac-milan-home-shirt-very-good-l.html" },
    { id: "ac-milan-2018-home", club: "AC Milan", league: "Italy", season: "2018/19", year: 2018, kit: "Home", versions: ["normal", "fan"], sizes: ["M", "L", "XL"], pattern: "stripes", base: "#111111", alt: "#e30613", stripeW: 30, trim: "#ffffff", text: "white", photo: "img/ac-milan-2018-home.jpg", source: "https://www.classicfootballshirts.co.uk/2018-19-ac-milan-home-shirt-w-tags-l.html" },
    { id: "ac-milan-2020-away", club: "AC Milan", league: "Italy", season: "2020/21", year: 2020, kit: "Away", versions: ["normal", "fan"], sizes: ["S", "M", "L", "XL"], pattern: "plain", base: "#ffffff", trim: "#e30613", text: "red", photo: "img/ac-milan-2020-away.jpg", source: "https://www.classicfootballshirts.co.uk/2020-21-ac-milan-away-shirt-bnib-882490.html" },
    { id: "inter-milan-2009-home", club: "Inter Milan", league: "Italy", season: "2009/10", year: 2009, kit: "Home", versions: ["vintage"], sizes: ["M", "L", "XL", "XXL"], pattern: "stripes", base: "#111111", alt: "#0068a8", stripeW: 30, trim: "#ffffff", text: "white", tag: "Vintage", photo: "img/inter-milan-2009-home.jpg", source: "https://www.classicfootballshirts.co.uk/2009-10-inter-milan-home-shirt-excellent-l.html" },
    { id: "juventus-2004-home", club: "Juventus", league: "Italy", season: "2004/05", year: 2004, kit: "Home", versions: ["vintage"], sizes: ["S", "M", "L", "XL", "XXL"], pattern: "stripes", base: "#ffffff", alt: "#111111", stripeW: 38, trim: "#ffffff", text: "black", tag: "Vintage", photo: "img/juventus-2004-home.jpg", source: "https://www.classicfootballshirts.co.uk/2004-05-juventus-home-shirt-very-good-l-964287.html" },
    { id: "juventus-2020-home", club: "Juventus", league: "Italy", season: "2020/21", year: 2020, kit: "Home", versions: ["normal", "fan"], sizes: ["S", "M", "L", "XL", "XXL", "3XL"], pattern: "stripes", base: "#ffffff", alt: "#111111", stripeW: 38, trim: "#ffffff", text: "black", photo: "img/juventus-2020-home.jpg", source: "https://www.classicfootballshirts.co.uk/2020-21-juventus-home-shirt-bnib-xs-872584.html" },
    { id: "napoli-1991-home", club: "Napoli", league: "Italy", season: "1991/93", year: 1991, kit: "Home", versions: ["vintage"], sizes: ["M", "L", "XL"], pattern: "plain", base: "#10ace1", trim: "#ffffff", text: "white", tag: "Vintage", photo: "img/napoli-1991-home.jpg", source: "https://www.classicfootballshirts.co.uk/1991-93-napoli-home-shirt-excellent-l.html" },
    { id: "ajax-1997-home", club: "Ajax", league: "Netherlands", season: "1997/98", year: 1997, kit: "Home", versions: ["vintage"], sizes: ["M", "L", "XL", "XXL"], pattern: "centerband", base: "#ffffff", alt: "#d2122e", trim: "#ffffff", text: "black", tag: "Vintage", photo: "img/ajax-1997-home.jpg", source: "https://www.classicfootballshirts.co.uk/1997-98-ajax-home-shirt-very-good-l.html" },
    { id: "celtic-2005-home", club: "Celtic", league: "Scotland", season: "2005/07", year: 2005, kit: "Home", versions: ["vintage"], sizes: ["S", "M", "L", "XL", "XXL"], pattern: "hoops", base: "#ffffff", alt: "#018749", trim: "#ffffff", text: "black", tag: "Vintage", photo: "img/celtic-2005-home.jpg", source: "https://www.classicfootballshirts.co.uk/2005-07-celtic-home-shirt-bnib-l-872661.html" },
    { id: "brazil-1985-home", club: "Brazil", league: "National teams", season: "1985/88", year: 1985, kit: "Home", versions: ["vintage"], sizes: ["S", "M", "L", "XL", "XXL", "3XL"], pattern: "plain", base: "#f4c333", trim: "#111111", text: "black", tag: "Vintage", photo: "img/brazil-1985-home.jpg", source: "https://www.classicfootballshirts.co.uk/1985-88-brazil-home-shirt-excellent-l-877269.html" },
    { id: "brazil-2014-away", club: "Brazil", league: "National teams", season: "2014/15", year: 2014, kit: "Away", versions: ["vintage"], sizes: ["M", "L", "XL"], pattern: "plain", base: "#076bc3", trim: "#ffffff", text: "white", tag: "Vintage", photo: "img/brazil-2014-away.jpg", source: "https://www.classicfootballshirts.co.uk/2014-15-brazil-away-shirt-excellent-l-877803.html" },
    { id: "argentina-2020-away", club: "Argentina", league: "National teams", season: "2020/22", year: 2020, kit: "Away", versions: ["normal", "fan"], sizes: ["S", "M", "L", "XL"], pattern: "plain", base: "#1d3c4e", trim: "#ffffff", text: "white", photo: "img/argentina-2020-away.jpg", source: "https://www.classicfootballshirts.co.uk/2020-22-argentina-away-shirt-messi-10-bnib-920448.html" },
    { id: "netherlands-1985-home", club: "Netherlands", league: "National teams", season: "1985/88", year: 1985, kit: "Home", versions: ["vintage"], sizes: ["M", "L", "XL", "XXL"], pattern: "plain", base: "#f86d07", trim: "#ffffff", text: "white", tag: "Vintage", photo: "img/netherlands-1985-home.jpg", source: "https://www.classicfootballshirts.co.uk/1985-88-holland-home-shirt-excellent-s-871854.html" },
    { id: "italy-1994-home", club: "Italy", league: "National teams", season: "1994/96", year: 1994, kit: "Home", versions: ["vintage"], sizes: ["S", "M", "L", "XL", "XXL"], pattern: "plain", base: "#067edb", trim: "#ffffff", text: "white", tag: "Vintage", photo: "img/italy-1994-home.jpg", source: "https://www.classicfootballshirts.co.uk/1994-96-italy-home-shirt-mint-l.html" },
    { id: "france-2016-home", club: "France", league: "National teams", season: "2016/17", year: 2016, kit: "Home", versions: ["vintage"], sizes: ["S", "M", "L", "XL", "XXL", "3XL"], pattern: "plain", base: "#012d9b", trim: "#ffffff", text: "white", tag: "Vintage", photo: "img/france-2016-home.jpg", source: "https://www.classicfootballshirts.co.uk/2016-17-france-home-shirt-excellent-s-920465.html" },
    { id: "germany-2018-home", club: "Germany", league: "National teams", season: "2018/19", year: 2018, kit: "Home", versions: ["normal", "fan"], sizes: ["M", "L", "XL"], pattern: "plain", base: "#efefef", trim: "#111111", text: "black", photo: "img/germany-2018-home.jpg", source: "https://www.classicfootballshirts.co.uk/2018-19-germany-home-shirt-very-good-l.html" },
    { id: "nigeria-2000-home", club: "Nigeria", league: "National teams", season: "2000/01", year: 2000, kit: "Home", versions: ["vintage"], sizes: ["M", "L", "XL", "XXL"], pattern: "plain", base: "#21af58", trim: "#ffffff", text: "white", tag: "Vintage", photo: "img/nigeria-2000-home.jpg", source: "https://www.classicfootballshirts.co.uk/2000-01-nigeria-home-shirt-excellent-l-959693.html" },
    { id: "ghana-1993-home", club: "Ghana", league: "National teams", season: "1993/95", year: 1993, kit: "Home", versions: ["vintage"], sizes: ["S", "M", "L", "XL", "XXL", "3XL"], pattern: "plain", base: "#fad940", trim: "#111111", text: "black", tag: "Vintage", photo: "img/ghana-1993-home.jpg", source: "https://www.classicfootballshirts.co.uk/1993-95-ghana-home-shirt-excellent-m-l-874730.html" },
    // Local kits (no photo yet - drawn illustration)
    { id: "uga-24h", club: "Uganda Cranes", league: "National teams", season: "2024", year: 2024, kit: "Home", versions: ["normal","fan"],
      sizes: ["S","M","L","XL","XXL","3XL"], pattern: "tribands", base: "#ffcd00", bands: ["#111111","#ffcd00","#d90012"], trim: "#111111", text: "black", tag: "Local" },
    { id: "vil-24h", club: "SC Villa", league: "Uganda", season: "2024/25", year: 2024, kit: "Home", versions: ["normal","fan"],
      sizes: ["S","M","L","XL","XXL"], pattern: "sash", base: "#0a4fb4", alt: "#ffffff", trim: "#ffffff", text: "white", tag: "Local" },
    { id: "exp-24h", club: "Express FC", league: "Uganda", season: "2024/25", year: 2024, kit: "Home", versions: ["normal","fan"],
      sizes: ["M","L","XL","XXL"], pattern: "pinstripe", base: "#c8102e", alt: "#a50c25", trim: "#111111", text: "white", tag: "Local" },
  ],
};
