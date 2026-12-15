/**
 * Site-wide config. `url` is the deploy switch (no trailing slash).
 * Affiliate `url` stays empty until a program issues a tracked link;
 * templates then fall back to `publicUrl` as a plain link.
 * `goatcounter` is empty until an analytics site code exists.
 */
export default {
  "name": "FaxItToday",
  "logoMark": "FT",
  "url": "https://truekao1.github.io/faxittoday",
  "pathPrefix": "/faxittoday/",
  "updated": "2026-12-15",
  "email": "azb31pt9@mail.grokbot.com",
  "goatcounter": "",
  "tagline": "Where to send or receive a fax today, city by city.",
  "eyebrow": "Walk-in fax · shipping stores, print shops and libraries",
  "homeHeading": "A bank, agency or office still wants a fax, today?",
  "description": "Walk-in places that send and receive faxes, city by city: the store's address, hours, fax number and published per-page price, copied from the store's own page and dated. Plus online fax services for when nothing nearby is open.",
  "listingNoun": "Fax services",
  "schemaType": "LocalBusiness",
  "listingCaveat": "Hours, fax numbers and prices are copied from each store's or library's own page on the date shown. Prices are labeled as listed on that date and can differ by store. Call ahead if you need to receive a fax: ask the store how it will hold it for you.",
  "homeHow": [
    "Banks, insurers, benefits offices and medical-records desks still ask for faxes, usually with a deadline. Most people no longer own a fax machine, and searching for \"fax near me\" mixes walk-in stores with apps and closed listings.",
    "For each city we list places whose own page confirms walk-in faxing: The UPS Store locations that list fax services, FedEx Office locations with self-service faxing, and public libraries with a public fax machine. Each card shows the hours, the store's fax number for receiving (where published), and the price as listed on the date we checked."
  ],
  "about": [
    "FaxItToday is an independent directory. It does not send faxes or take bookings.",
    "Listings come from each store's or library's own public page and are dated. We never add a business we cannot confirm on a public page."
  ],
  "listYourBusiness": "Offer walk-in fax sending or receiving in one of our cities? We list locations that publish their address, hours and fax service on a public page.",
  "footerNote": "Independent directory, not affiliated with The UPS Store, FedEx, any library or any fax service. Hours and prices change; check the store's page or call before you go.",
  "ctaHeading": "Nothing open nearby? Fax from your phone",
  "ctaText": "Online fax services send a PDF or phone photo to any fax number and can give you a number to receive faxes, without a machine:",
  "disclosure": "FaxItToday may earn a commission if you sign up through an approved affiliate link, at no extra cost to you. Until a program approves us, the links below go to the company's public website and are not affiliate links.",
  "affiliates": {
    "faxPlus": {
      "name": "Fax.Plus",
      "url": "",
      "publicUrl": "https://www.fax.plus/",
      "programUrl": "https://help.alohi.com/hc/en-us/articles/10088109910300-Alohi-Suite-Affiliate-Program-Explained",
      "blurb": "send and receive faxes from the web or a phone app."
    },
    "iFax": {
      "name": "iFax",
      "url": "",
      "publicUrl": "https://www.ifaxapp.com/",
      "programUrl": "https://www.ifaxapp.com/affiliate-program/",
      "blurb": "online fax app for iPhone, Android and the web."
    },
    "eFax": {
      "name": "eFax",
      "url": "",
      "publicUrl": "https://www.efax.com/",
      "programUrl": "https://www.efax.com/affiliate",
      "blurb": "online fax by email, with toll-free or local fax numbers."
    }
  },
  "guide": {
    "url": "/guides/how-to-send-a-fax-without-a-fax-machine/",
    "title": "How to send a fax today without a fax machine",
    "navLabel": "Fax guide"
  }
};
