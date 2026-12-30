export const business = {
  name: "Sahu Traders",
  nameHi: "साहू ट्रेडर्स जोगीपुर",
  fullName: "Sahu Traders Jogipur",
  proprietor: "Shailendra Kumar Sahu",
  category: "Kitchenware & Household Goods",
  categoryHi: "किचन वर्ल्ड · घरेलू सामग्री · जनरल स्टोर",
  tagline: "घर की हर जरूरत, एक ही जगह। बर्तन, प्लास्टिक, सफ़ाई का सामान और गिफ्ट आइटम।",
  taglineEn: "Shop cookware, storage containers, cleaning supplies and gifts near Jogipur Chowk.",
  phoneDisplay: "96915 16927",
  phoneTel: "+919691516927",
  email: "contact@sahumedicalstore.in",
  whatsapp: "https://wa.me/919691516927",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Ratanpur+Road+Jogipur+Kota+Bilaspur",
  mapsEmbed:
    "https://www.google.com/maps?q=Ratanpur+Road,+Jogipur+Chowk,+Kota,+Bilaspur,+Chhattisgarh+495113&hl=en&z=16&output=embed",
  address: {
    line1: "Ratanpur Road, Near Jogipur Chowk",
    line2: "Jogipur, Kota, Bilaspur, Chhattisgarh 495113",
    locality: "Jogipur",
    region: "Chhattisgarh",
    postalCode: "495113",
    country: "IN",
    landmark: "Near Bilaspur–Kota Road, Jogipur Main Chowk",
  },
  geo: {
    lat: 22.2827,
    lng: 82.0777,
  },
  hours: {
    label: "Open daily · 6:00 AM – 10:00 PM",
    labelHi: "रोज़ खुला · सुबह 6:00 – रात 10:00",
    note: "आने से पहले स्टॉक पूछ सकते हैं।",
    opens: "06:00",
    closes: "22:00",
    days: [
      "Monday",
      "Tuesday",
      "Wednesday",
      "Thursday",
      "Friday",
      "Saturday",
      "Sunday",
    ],
  },
  payment: "कैश व UPI (PhonePe, Google Pay, Paytm) · कार्ड नहीं",
  serviceAreas: [
    "Jogipur",
    "Umarmara",
    "Laripara",
    "CherkaBandha",
    "Bhaisajhar",
    "Piparpara",
    "BakiGhat",
  ],
} as const;

export const features = [
  {
    "title": "स्थानीय दुकान",
    "titleEn": "Local Store",
    "description": "शैलेन्द्र साहू की दुकान, जोगीपुर चौक के पास।"
  },
  {
    "title": "साइज़ चुनने में मदद",
    "titleEn": "Size Guidance",
    "description": "कुकर की क्षमता या डिब्बे का साइज़ पूछें।"
  },
  {
    "title": "हर दिन खुला",
    "titleEn": "Open Daily",
    "description": "सुबह 6 बजे से रात 10 बजे तक खरीदारी करें।"
  },
  {
    "title": "WhatsApp पर पूछें",
    "titleEn": "Stock Enquiries",
    "description": "आने से पहले सामान की फोटो भेजकर भाव और उपलब्धता पूछें।"
  }
] as const;
