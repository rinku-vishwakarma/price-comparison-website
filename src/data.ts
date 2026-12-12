// Sample deals dataset.
// Prices yahan demo ke liye hain — asli price store ki site par hi confirm hoga.
// Baad me isko kisi price API se jodna hai, isliye shape simple rakha hai.

export type Offer = {
  productName: string;
  store: string;
  priceInr: number;
  mrpInr?: number;
  rating: number;
  ratingCount: number;
  url: string;
  note?: string;
  keywords: string; // search match karne ke liye extra words
};

export type UseCase = "camera" | "gaming" | "overall" | "battery";

export type Phone = {
  name: string;
  priceInr: number;
  rating: number;
  ratingCount: number;
  store: string;
  url: string;
  keySpecs: string;
  why: Record<UseCase, string>;
  score: Record<UseCase, number>; // 10 me se, ranking ke liye
};

const amazon = (q: string) => `https://www.amazon.in/s?k=${encodeURIComponent(q)}`;
const flipkart = (q: string) => `https://www.flipkart.com/search?q=${encodeURIComponent(q)}`;
const croma = (q: string) => `https://www.croma.com/searchB?q=${encodeURIComponent(q)}`;
const reliance = (q: string) => `https://www.reliancedigital.in/search?q=${encodeURIComponent(q)}`;
const vijay = (q: string) => `https://www.vijaysales.com/search/${encodeURIComponent(q)}`;

export const STORE_SEARCH = [
  { store: "Amazon", make: amazon },
  { store: "Flipkart", make: flipkart },
  { store: "Croma", make: croma },
  { store: "Reliance Digital", make: reliance },
  { store: "Vijay Sales", make: vijay },
];

export const OFFERS: Offer[] = [
  // Sunscreen
  { productName: "The Derma Co 1% Hyaluronic Sunscreen Aqua Gel SPF 50 PA++++ (50g)", store: "Amazon", priceInr: 439, mrpInr: 499, rating: 4.2, ratingCount: 33837, url: amazon("Derma Co Hyaluronic Sunscreen Aqua Gel"), note: "No white cast, gel based — oily skin ke liye achha.", keywords: "sunscreen derma co hyaluronic aqua gel spf" },
  { productName: "The Derma Co 1% Hyaluronic Sunscreen Aqua Gel SPF 50 PA++++ (50g)", store: "Flipkart", priceInr: 449, mrpInr: 499, rating: 4.3, ratingCount: 9210, url: flipkart("Derma Co Hyaluronic Sunscreen Aqua Gel"), keywords: "sunscreen derma co hyaluronic aqua gel spf" },
  { productName: "Aqualogica Glow+ Dewy Sunscreen SPF 50 (50g)", store: "Amazon", priceInr: 394, mrpInr: 449, rating: 4.1, ratingCount: 18450, url: amazon("Aqualogica Glow Dewy Sunscreen"), keywords: "sunscreen aqualogica glow dewy spf" },
  { productName: "Minimalist Sunscreen SPF 50 PA++++ (50g)", store: "Amazon", priceInr: 664, mrpInr: 699, rating: 4.4, ratingCount: 22100, url: amazon("Minimalist Sunscreen SPF 50"), note: "Sensitive skin ke liye, fragrance free.", keywords: "sunscreen minimalist spf" },
  { productName: "Hyphen Vitamin C Sunscreen SPF 50 (50ml)", store: "Flipkart", priceInr: 298, mrpInr: 399, rating: 3.9, ratingCount: 4100, url: flipkart("Hyphen Vitamin C Sunscreen"), keywords: "sunscreen hyphen vitamin c spf" },
  { productName: "Dot & Key Vitamin C + E Sunscreen SPF 50 (50g)", store: "Amazon", priceInr: 445, mrpInr: 495, rating: 4.3, ratingCount: 31200, url: amazon("Dot and Key Vitamin C Sunscreen"), keywords: "sunscreen dot key vitamin c spf" },
  { productName: "Lakme Sun Expert SPF 50 PA+++ (50ml)", store: "Flipkart", priceInr: 329, mrpInr: 425, rating: 4.0, ratingCount: 15800, url: flipkart("Lakme Sun Expert SPF 50"), keywords: "sunscreen lakme sun expert spf" },

  // Power banks
  { productName: "Redmi 20000mAh Power Bank 18W Fast Charging", store: "Amazon", priceInr: 1299, mrpInr: 2199, rating: 4.3, ratingCount: 45200, url: amazon("Redmi 20000mAh power bank 18W"), note: "Type-C + Micro USB dono input, 12 layer protection.", keywords: "power bank powerbank redmi 20000mah mi" },
  { productName: "Redmi 20000mAh Power Bank 18W Fast Charging", store: "Flipkart", priceInr: 1249, mrpInr: 2199, rating: 4.2, ratingCount: 28100, url: flipkart("Redmi 20000mAh power bank"), keywords: "power bank powerbank redmi 20000mah mi" },
  { productName: "Mi 20000mAh Power Bank 3i 18W", store: "Croma", priceInr: 1499, mrpInr: 2199, rating: 4.4, ratingCount: 12300, url: croma("Mi 20000mAh power bank 3i"), keywords: "power bank powerbank mi 20000mah 3i" },
  { productName: "Ambrane 20000mAh Power Bank 22.5W", store: "Amazon", priceInr: 1099, mrpInr: 2999, rating: 4.1, ratingCount: 38900, url: amazon("Ambrane 20000mAh power bank"), keywords: "power bank powerbank ambrane 20000mah" },
  { productName: "URBN 10000mAh Power Bank 22.5W Pocket Size", store: "Amazon", priceInr: 899, mrpInr: 2499, rating: 4.2, ratingCount: 21400, url: amazon("URBN 10000mAh power bank"), note: "Chhota size, travel ke liye sahi.", keywords: "power bank powerbank urbn 10000mah" },
  { productName: "boAt 10000mAh Power Bank 22.5W", store: "Flipkart", priceInr: 999, mrpInr: 2490, rating: 4.0, ratingCount: 16700, url: flipkart("boAt 10000mAh power bank"), keywords: "power bank powerbank boat 10000mah" },

  // Earbuds
  { productName: "boAt Airdopes 141 True Wireless Earbuds", store: "Amazon", priceInr: 1299, mrpInr: 4490, rating: 4.1, ratingCount: 98200, url: amazon("boAt Airdopes 141"), note: "42 hours playtime, ENx clear calls.", keywords: "earbuds airdopes boat 141 tws" },
  { productName: "boAt Airdopes 141 True Wireless Earbuds", store: "Flipkart", priceInr: 1249, mrpInr: 4490, rating: 4.0, ratingCount: 54300, url: flipkart("boAt Airdopes 141"), keywords: "earbuds airdopes boat 141 tws" },
  { productName: "Noise Buds VS104 Truly Wireless Earbuds", store: "Amazon", priceInr: 1099, mrpInr: 2999, rating: 4.0, ratingCount: 47600, url: amazon("Noise Buds VS104"), keywords: "earbuds noise buds vs104 tws" },
  { productName: "realme Buds T110 with AI ENC", store: "Flipkart", priceInr: 1399, mrpInr: 2999, rating: 4.3, ratingCount: 19800, url: flipkart("realme Buds T110"), keywords: "earbuds realme buds t110 tws" },
  { productName: "OnePlus Nord Buds 2r", store: "Amazon", priceInr: 1799, mrpInr: 2999, rating: 4.4, ratingCount: 32100, url: amazon("OnePlus Nord Buds 2r"), keywords: "earbuds oneplus nord buds 2r tws" },

  // Headphones / neckband
  { productName: "Sony WH-CH520 Wireless Headphones", store: "Amazon", priceInr: 3990, mrpInr: 5990, rating: 4.5, ratingCount: 28400, url: amazon("Sony WH-CH520 headphones"), note: "50 hours battery, halka weight.", keywords: "headphones sony wh ch520 wireless" },
  { productName: "Sony WH-CH520 Wireless Headphones", store: "Croma", priceInr: 4290, mrpInr: 5990, rating: 4.5, ratingCount: 6200, url: croma("Sony WH-CH520"), keywords: "headphones sony wh ch520 wireless" },
  { productName: "boAt Rockerz 255 Pro+ Neckband", store: "Flipkart", priceInr: 999, mrpInr: 3990, rating: 4.2, ratingCount: 112000, url: flipkart("boAt Rockerz 255 Pro Plus"), keywords: "neckband boat rockerz 255" },

  // Laptop / study
  { productName: "Logitech B170 Wireless Mouse", store: "Amazon", priceInr: 695, mrpInr: 1095, rating: 4.5, ratingCount: 156000, url: amazon("Logitech B170 wireless mouse"), keywords: "mouse logitech b170 wireless" },
  { productName: "Logitech B170 Wireless Mouse", store: "Flipkart", priceInr: 749, mrpInr: 1095, rating: 4.4, ratingCount: 68900, url: flipkart("Logitech B170 mouse"), keywords: "mouse logitech b170 wireless" },
  { productName: "HP v236w 64GB USB 2.0 Pen Drive", store: "Amazon", priceInr: 549, mrpInr: 1500, rating: 4.3, ratingCount: 42100, url: amazon("HP 64GB pen drive v236w"), keywords: "pen drive pendrive hp 64gb usb" },
  { productName: "SanDisk Cruzer Blade 64GB Pen Drive", store: "Flipkart", priceInr: 499, mrpInr: 1200, rating: 4.4, ratingCount: 89300, url: flipkart("SanDisk Cruzer Blade 64GB"), keywords: "pen drive pendrive sandisk 64gb usb" },

  // Shoes / daily
  { productName: "Campus North Star Running Shoes", store: "Amazon", priceInr: 1099, mrpInr: 1699, rating: 4.1, ratingCount: 23400, url: amazon("Campus North Star running shoes men"), keywords: "shoes running campus men sports" },
  { productName: "Asian Wonder-13 Sports Shoes", store: "Flipkart", priceInr: 899, mrpInr: 1499, rating: 4.0, ratingCount: 51200, url: flipkart("Asian Wonder 13 sports shoes"), keywords: "shoes running asian sports men" },
  { productName: "Puma Smashic Sneakers", store: "Amazon", priceInr: 2199, mrpInr: 3999, rating: 4.3, ratingCount: 9800, url: amazon("Puma Smashic sneakers"), keywords: "shoes sneakers puma" },
];

export const PHONES: Phone[] = [
  { name: "Redmi 13C 5G", priceInr: 10499, rating: 4.2, ratingCount: 31200, store: "Amazon", url: amazon("Redmi 13C 5G"), keySpecs: "Dimensity 6100+ · 50MP camera · 5000mAh · 90Hz display", score: { camera: 6.5, gaming: 6.8, overall: 7.2, battery: 8.0 }, why: { camera: "Is budget me 50MP camera theek-thaak photo deta hai.", gaming: "Halki gaming chal jayegi, heavy games me settings low rakhni padegi.", overall: "10 hazaar ke aas-paas sabse balanced option.", battery: "5000mAh battery aaram se ek din nikaal deti hai." } },
  { name: "realme Narzo N65 5G", priceInr: 11499, rating: 4.2, ratingCount: 15400, store: "Amazon", url: amazon("realme Narzo N65 5G"), keySpecs: "Dimensity 6300 · 50MP camera · 5000mAh · 120Hz display", score: { camera: 6.8, gaming: 7.4, overall: 7.6, battery: 8.0 }, why: { camera: "Din ki photo achhi aati hai, raat me average.", gaming: "Is price me gaming ke liye best chip milta hai.", overall: "Display aur performance dono is budget me upar hain.", battery: "5000mAh ke saath poora din backup." } },
  { name: "Moto G45 5G", priceInr: 10999, rating: 4.3, ratingCount: 22100, store: "Flipkart", url: flipkart("Moto G45 5G"), keySpecs: "Snapdragon 6s Gen 3 · 50MP camera · 5000mAh · clean Android", score: { camera: 7.0, gaming: 7.2, overall: 7.8, battery: 7.8 }, why: { camera: "Natural colour wali photo, over-saturated nahi.", gaming: "Snapdragon chip ki wajah se game smooth chalta hai.", overall: "Saaf-suthra software, faltu apps nahi — isiliye overall best.", battery: "5000mAh battery ek din aaram se." } },
  { name: "Poco M6 Pro 5G", priceInr: 12999, rating: 4.1, ratingCount: 18900, store: "Flipkart", url: flipkart("Poco M6 Pro 5G"), keySpecs: "Snapdragon 4 Gen 2 · 50MP camera · 5000mAh · 90Hz", score: { camera: 6.6, gaming: 7.0, overall: 7.3, battery: 8.2 }, why: { camera: "Camera average hai, photo ke liye upar wala option better.", gaming: "BGMI medium settings par chal jata hai.", overall: "Price ke hisaab se performance sahi hai.", battery: "Battery backup iski sabse badi taakat hai." } },
  { name: "iQOO Z9 Lite 5G", priceInr: 10499, rating: 4.2, ratingCount: 12300, store: "Amazon", url: amazon("iQOO Z9 Lite 5G"), keySpecs: "Dimensity 6300 · 50MP camera · 5000mAh", score: { camera: 6.7, gaming: 7.6, overall: 7.5, battery: 7.9 }, why: { camera: "Photo theek hai, video average.", gaming: "Gaming ke liye is budget ka sabse tez phone.", overall: "Performance pasand hai to ye sahi rahega.", battery: "5000mAh, ek din ka backup pakka." } },
  { name: "Samsung Galaxy M15 5G", priceInr: 12499, rating: 4.3, ratingCount: 27600, store: "Amazon", url: amazon("Samsung Galaxy M15 5G"), keySpecs: "Dimensity 6100+ · 50MP camera · 6000mAh · AMOLED", score: { camera: 7.2, gaming: 6.5, overall: 7.7, battery: 9.2 }, why: { camera: "Samsung ka colour science photo me dikhta hai.", gaming: "Gaming ke liye nahi bana, halki game chalegi.", overall: "AMOLED display aur badi battery — roz ke use ke liye best.", battery: "6000mAh battery, do din tak chal sakti hai." } },
  { name: "Redmi Note 13 5G", priceInr: 16999, rating: 4.3, ratingCount: 34200, store: "Amazon", url: amazon("Redmi Note 13 5G"), keySpecs: "Dimensity 6080 · 108MP camera · 5000mAh · AMOLED 120Hz", score: { camera: 8.0, gaming: 7.3, overall: 8.0, battery: 7.8 }, why: { camera: "108MP camera is budget me sabse sharp photo deta hai.", gaming: "Roz ki gaming ke liye kaafi hai.", overall: "Display, camera, design — sab balanced.", battery: "5000mAh ek din aaram se nikaalti hai." } },
  { name: "realme 12x 5G", priceInr: 13999, rating: 4.2, ratingCount: 16800, store: "Flipkart", url: flipkart("realme 12x 5G"), keySpecs: "Dimensity 6100+ · 50MP camera · 5000mAh · 45W charging", score: { camera: 7.3, gaming: 7.0, overall: 7.6, battery: 8.1 }, why: { camera: "Portrait photo achhe aate hain.", gaming: "Medium settings par game smooth hai.", overall: "Fast charging ke saath balanced package.", battery: "45W charging se battery jaldi bhar jati hai." } },
  { name: "Poco X6 Neo 5G", priceInr: 15999, rating: 4.3, ratingCount: 11400, store: "Flipkart", url: flipkart("Poco X6 Neo 5G"), keySpecs: "Dimensity 6080 · 108MP camera · 5000mAh · AMOLED", score: { camera: 7.9, gaming: 7.6, overall: 8.1, battery: 7.9 }, why: { camera: "108MP camera aur AMOLED display photo ko mast banate hain.", gaming: "Is price me gaming performance upar hai.", overall: "Value for money me sabse aage.", battery: "5000mAh battery ek din se zyada." } },
  { name: "iQOO Z9 5G", priceInr: 19999, rating: 4.5, ratingCount: 21300, store: "Amazon", url: amazon("iQOO Z9 5G"), keySpecs: "Dimensity 7200 · 50MP OIS camera · 5000mAh · AMOLED 120Hz", score: { camera: 8.2, gaming: 8.8, overall: 8.7, battery: 8.4 }, why: { camera: "OIS ke saath photo aur video dono stable.", gaming: "20 hazaar ke andar gaming ka raja.", overall: "Performance, display, camera — teeno top class.", battery: "Chip efficient hai, battery lambi chalti hai." } },
  { name: "OnePlus Nord CE4", priceInr: 24999, rating: 4.4, ratingCount: 18700, store: "Amazon", url: amazon("OnePlus Nord CE4"), keySpecs: "Snapdragon 7 Gen 3 · 50MP OIS camera · 5500mAh · 100W charging", score: { camera: 8.3, gaming: 8.6, overall: 8.8, battery: 9.0 }, why: { camera: "Sony sensor ke saath photo saaf aur natural.", gaming: "Heavy games bhi high settings par chalte hain.", overall: "Software smooth, charging tez — overall best package.", battery: "5500mAh aur 100W charging, battery ki tension khatm." } },
  { name: "Nothing Phone 2a", priceInr: 23999, rating: 4.4, ratingCount: 15900, store: "Flipkart", url: flipkart("Nothing Phone 2a"), keySpecs: "Dimensity 7200 Pro · 50MP dual camera · 5000mAh · AMOLED", score: { camera: 8.4, gaming: 8.4, overall: 8.7, battery: 8.3 }, why: { camera: "Dono camera 50MP ke, photo consistent aati hai.", gaming: "Gaming smooth hai, garam bhi kam hota hai.", overall: "Design aur saaf software iski pehchan hai.", battery: "5000mAh ek din se zyada chalti hai." } },
  { name: "Samsung Galaxy A35 5G", priceInr: 27999, rating: 4.4, ratingCount: 13200, store: "Amazon", url: amazon("Samsung Galaxy A35 5G"), keySpecs: "Exynos 1380 · 50MP OIS camera · 5000mAh · IP67", score: { camera: 8.6, gaming: 7.8, overall: 8.6, battery: 8.2 }, why: { camera: "Camera is budget me sabse bharosemand hai.", gaming: "Gaming theek hai, garam thoda hota hai.", overall: "Update aur build quality Samsung wali.", battery: "5000mAh ek din aaram se." } },
  { name: "Poco F6 5G", priceInr: 29999, rating: 4.5, ratingCount: 9800, store: "Flipkart", url: flipkart("Poco F6 5G"), keySpecs: "Snapdragon 8s Gen 3 · 50MP OIS camera · 5000mAh · 90W charging", score: { camera: 8.1, gaming: 9.6, overall: 8.9, battery: 8.0 }, why: { camera: "Camera achha hai, par iski taakat performance hai.", gaming: "Flagship chip — gaming me is price par koi takkar nahi.", overall: "Performance chahiye to isse best nahi milega.", battery: "90W charging se battery minutes me bhar jati hai." } },
  { name: "iQOO Neo 9 Pro", priceInr: 34999, rating: 4.5, ratingCount: 8600, store: "Amazon", url: amazon("iQOO Neo 9 Pro"), keySpecs: "Snapdragon 8 Gen 2 · 50MP OIS camera · 5160mAh · 120W charging", score: { camera: 8.5, gaming: 9.5, overall: 9.1, battery: 8.6 }, why: { camera: "Flagship sensor, raat ki photo bhi saaf.", gaming: "BGMI 90fps tak support karta hai.", overall: "Har cheez me flagship level ka experience.", battery: "120W charging, 15 minute me aadhi battery." } },
  { name: "OnePlus 12R", priceInr: 39999, rating: 4.5, ratingCount: 14700, store: "Amazon", url: amazon("OnePlus 12R"), keySpecs: "Snapdragon 8 Gen 2 · 50MP OIS camera · 5500mAh · 100W charging", score: { camera: 8.6, gaming: 9.4, overall: 9.2, battery: 9.1 }, why: { camera: "Photo aur video dono flagship level ke.", gaming: "Heavy gaming ke liye bana hai.", overall: "Battery, display, performance — sab top.", battery: "5500mAh battery do din ke aas-paas chalti hai." } },
  { name: "Samsung Galaxy S23", priceInr: 44999, rating: 4.6, ratingCount: 19300, store: "Amazon", url: amazon("Samsung Galaxy S23"), keySpecs: "Snapdragon 8 Gen 2 · 50MP camera · 3900mAh · compact size", score: { camera: 9.3, gaming: 9.0, overall: 9.3, battery: 7.4 }, why: { camera: "Camera is list me sabse best hai, video to kamaal hai.", gaming: "Flagship chip, har game max settings par.", overall: "Chhota size, bada performance — premium feel.", battery: "Battery chhoti hai, ek din mushkil se nikaalti hai." } },
  { name: "iPhone 15", priceInr: 65999, rating: 4.6, ratingCount: 28400, store: "Amazon", url: amazon("iPhone 15"), keySpecs: "A16 Bionic · 48MP camera · Dynamic Island · USB-C", score: { camera: 9.4, gaming: 9.2, overall: 9.4, battery: 7.8 }, why: { camera: "Photo-video me iPhone ka koi jawab nahi.", gaming: "Har game sabse smooth yahin chalta hai.", overall: "Saalo tak update aur resale value dono best.", battery: "Battery ek din ki hai, zyada nahi." } },
  { name: "OnePlus 12", priceInr: 64999, rating: 4.6, ratingCount: 11200, store: "Amazon", url: amazon("OnePlus 12"), keySpecs: "Snapdragon 8 Gen 3 · Hasselblad camera · 5400mAh · 100W charging", score: { camera: 9.2, gaming: 9.7, overall: 9.5, battery: 9.0 }, why: { camera: "Hasselblad colour ke saath photo pro level ki.", gaming: "Sabse tez chip, gaming me number one.", overall: "Har department me flagship, koi kami nahi.", battery: "5400mAh aur tez charging dono milte hain." } },
  { name: "Samsung Galaxy S24", priceInr: 62999, rating: 4.6, ratingCount: 16800, store: "Amazon", url: amazon("Samsung Galaxy S24"), keySpecs: "Exynos 2400 · 50MP camera · 4000mAh · 7 saal update", score: { camera: 9.3, gaming: 8.9, overall: 9.4, battery: 7.9 }, why: { camera: "Zoom aur video dono me best class.", gaming: "Gaming smooth hai, halka garam hota hai.", overall: "7 saal ke update — lambi race ka phone.", battery: "Battery ek din aaram se nikaal deti hai." } },
];
