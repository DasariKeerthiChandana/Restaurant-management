// Navbar scroll effect
window.addEventListener("scroll", () => {
  const navbar = document.querySelector(".navbar");
  navbar.classList.toggle("scrolled", window.scrollY > 20);
});

// Scroll to top
document.querySelector("#to-top").addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

// Navbar toggle
const menuBtn = document.getElementById("menu_btn");
const navLinks = document.getElementById("nav_links");
const menuIcon = menuBtn.querySelector("i");

menuBtn.addEventListener("click", () => {
  navLinks.classList.toggle("open");
  menuIcon.className = navLinks.classList.contains("open")
    ? "ri-close-line"
    : "ri-menu-line";
});

// Translation data
const translations = {
  en: {
    brand: "food in",
    home: "HOME",
    services: "SERVICES",
    menu: "MENU",
    about: "ABOUT",
    contact: "CONTACT",
    explore: "explore",
    explore_more: "explore more",
    watch: "watch video",
    welcome: "welcome to food restaurant",
    enjoy: "enjoy our <br />delicious meal",
    our_services: "our services",
    best_quality: "best <span>quality food</span> <br />order now",
    easy_order: "easy to order",
    easy_order_desc: "you only need a few steps in ordering food",
    fast_delivery: "fastest delivery",
    fast_delivery_desc: "delivery that is always ontime even faster",
    good_quality: "good quality",
    good_quality_desc: "not only fast for us quality is also number one",
    our_menu: "Our Menu",
    choose_varieties: "Choose from <span>varieties</span> of food",
    starters: "Starters",
    spring_rolls: "Spring Rolls",
    spring_rolls_desc: "Crispy rolls with veggies",
    paneer_tikka: "Paneer Tikka",
    paneer_tikka_desc: "Spiced cottage cheese cubes",
    main_course: "Main Course",
    veg_biryani: "Veg Biryani",
    veg_biryani_desc: "Fragrant rice with spices & veggies",
    butter_chicken: "Butter Chicken",
    butter_chicken_desc: "Rich and creamy tomato gravy",
    desserts: "Desserts",
    gulab_jamun: "Gulab Jamun",
    gulab_jamun_desc: "Soft milk balls in syrup",
    ice_cream: "Vanilla Ice Cream",
    ice_cream_desc: "Served with chocolate sauce",
    beverages: "Beverages",
    cold_coffee: "Cold Coffee",
    cold_coffee_desc: "Refreshing chilled coffee",
    lemon_soda: "Lemon Soda",
    lemon_soda_desc: "Fresh & fizzy lemonade",
    many_more: "Many More....",
    about_us: "about us",
    customer_say: "what <span>our customer</span> <br />say about us",
    about_para:
      "Our customers love our quick service, fresh ingredients, and delicious meals. We aim to bring happiness to every table with every order.",
    about1: "The food quality is amazing and the delivery is super fast!",
    about2: "I love the variety of dishes and the taste is always perfect.",
    about3: "Excellent customer service and easy ordering process!",
    about4: "Highly recommend for anyone who loves fresh and tasty food.",
    enjoy_food: "Enjoy the Food",
    get_started: "Get started with food in today!",
    join_customers:
      "Join thousands of happy customers who enjoy freshly prepared meals, quick delivery, and great taste. Order your favorite dishes now!",
    footer_text:
      "our job is to fill your tummy with delicious food and with fast and free delivery time.",
    footer_about: "about",
    features: "features",
    news: "news",
    company: "company",
    my_food_in: "my food in",
    partner: "partner",
    faq: "FAQ",
    blog: "blog",
    support: "support",
    account: "account",
    support_center: "support center",
    feedback: "feedback",
    contact_us: "contact us",
    accessibility: "accessibility",
    copyright: "copyright @ 2025.All right reserved.",
  },
  hi: {
    brand: "फूड इन",
    home: "होम",
    services: "सेवाएँ",
    menu: "मेनू",
    about: "हमारे बारे में",
    contact: "संपर्क करें",
    explore: "विस्तार करें",
    explore_more: "और देखें",
    watch: "वीडियो देखें",
    welcome: "फूड रेस्टोरेंट में आपका स्वागत है",
    enjoy: "हमारा <br />स्वादिष्ट भोजन का आनंद लें",
    our_services: "हमारी सेवाएँ",
    best_quality:
      "सर्वश्रेष्ठ <span>गुणवत्ता वाला भोजन</span> <br />अब ऑर्डर करें",
    easy_order: "ऑर्डर करना आसान",
    easy_order_desc: "भोजन ऑर्डर करने में आपको बस कुछ कदम चाहिए",
    fast_delivery: "सबसे तेज़ डिलीवरी",
    fast_delivery_desc: "डिलीवरी हमेशा समय पर, कभी कभी और भी तेज़",
    good_quality: "अच्छी गुणवत्ता",
    good_quality_desc: "हमारे लिए केवल तेज़ ही नहीं, गुणवत्ता भी नंबर एक है",
    our_menu: "हमारा मेनू",
    choose_varieties: "भोजन की <span>विविधताओं</span> में से चुनें",
    starters: "स्टार्टर",
    spring_rolls: "स्प्रिंग रोल्स",
    spring_rolls_desc: "सब्जियों के साथ कुरकुरे रोल्स",
    paneer_tikka: "पनीर टिक्का",
    paneer_tikka_desc: "मसालेदार पनीर के टुकड़े",
    main_course: "मुख्य भोजन",
    veg_biryani: "वेज बिरयानी",
    veg_biryani_desc: "मसालों और सब्जियों के साथ खुशबूदार चावल",
    butter_chicken: "बटर चिकन",
    butter_chicken_desc: "रिच और क्रीमी टमाटर ग्रेवी",
    desserts: "डेसर्ट",
    gulab_jamun: "गुलाब जामुन",
    gulab_jamun_desc: "सिरप में मुलायम दूध के गोले",
    ice_cream: "वनीला आइसक्रीम",
    ice_cream_desc: "चॉकलेट सॉस के साथ परोसा गया",
    beverages: "पेय",
    cold_coffee: "कोल्ड कॉफी",
    cold_coffee_desc: "ताज़ा ठंडा कॉफी",
    lemon_soda: "नींबू सोडा",
    lemon_soda_desc: "ताज़ा और फिज़ी लेमोनेड",
    many_more: "और भी...",
    about_us: "हमारे बारे में",
    customer_say:
      "क्या <span>हमारे ग्राहक</span> <br />हमारे बारे में कहते हैं",
    about_para:
      "हमारे ग्राहक हमारी तेज़ सेवा, ताज़ी सामग्री, और स्वादिष्ट भोजन को पसंद करते हैं। हम हर ऑर्डर के साथ हर टेबल पर खुशी लाना चाहते हैं।",
    about1: "खाद्य गुणवत्ता अद्भुत है और डिलीवरी सुपर फास्ट है!",
    about2: "मुझे व्यंजनों की विविधता पसंद है और स्वाद हमेशा परफेक्ट है।",
    about3: "उत्कृष्ट ग्राहक सेवा और आसान ऑर्डर प्रक्रिया!",
    about4:
      "जो कोई भी ताज़ा और स्वादिष्ट भोजन पसंद करता है, उसके लिए अत्यधिक अनुशंसित।",
    enjoy_food: "भोजन का आनंद लें",
    get_started: "आज ही फूड इन के साथ शुरू करें!",
    join_customers:
      "हजारों खुश ग्राहकों में शामिल हों जो ताज़ा तैयार भोजन, तेज़ डिलीवरी और बेहतरीन स्वाद का आनंद लेते हैं। अभी अपना पसंदीदा व्यंजन ऑर्डर करें!",
    footer_text:
      "हमारा काम है कि आपके पेट को स्वादिष्ट भोजन और तेज़ और मुफ्त डिलीवरी समय के साथ भरना।",
    footer_about: "हमारे बारे में",
    features: "विशेषताएँ",
    news: "समाचार",
    company: "कंपनी",
    my_food_in: "माय फूड इन",
    partner: "साझेदार",
    faq: "अक्सर पूछे जाने वाले प्रश्न",
    blog: "ब्लॉग",
    support: "सपोर्ट",
    account: "खाता",
    support_center: "सपोर्ट सेंटर",
    feedback: "फीडबैक",
    contact_us: "संपर्क करें",
    accessibility: "पहुँच",
    copyright: "कॉपीराइट @ 2025. सभी अधिकार सुरक्षित।",
  },
  te: {
    brand: "ఫుడ్ ఇన్",
    home: "హోమ్",
    services: "సేవలు",
    menu: "మెను",
    about: "మా గురించి",
    contact: "సంప్రదించండి",
    explore: "విస్తరించు",
    explore_more: "విస్తరించు",
    watch: "వీడియో చూడండి",
    welcome: "ఫుడ్ రెస్టారెంట్ కు స్వాగతం",
    enjoy: "మా <br />రుచికరమైన భోజనం ఆనందించండి",
    our_services: "మా సేవలు",
    best_quality: "మంచి <span>ఆహారం</span> <br />ఇప్పుడు ఆర్డర్ చేయండి",
    easy_order: "ఆర్డర్ చేయడం సులభం",
    easy_order_desc: "ఆహారం ఆర్డర్ చేయడానికి కొద్ది దశలు అవసరం",
    fast_delivery: "తక్కువ సమయంలో డెలివరీ",
    fast_delivery_desc:
      "డెలివరీ ఎల్లప్పుడూ సమయానికి, కొన్ని సార్లు మరింత వేగంగా",
    good_quality: "మంచి నాణ్యత",
    good_quality_desc: "మాకు కేవలం వేగం మాత్రమే కాదు, నాణ్యత కూడా నంబర్ వన్",
    our_menu: "మా మెనూ",
    choose_varieties: "ఆహార <span>వివిధతలు</span> నుండి ఎంచుకోండి",
    starters: "స్టార్టర్స్",
    spring_rolls: "స్ప్రింగ్ రోల్స్",
    spring_rolls_desc: "కూరగాయలతో క్రిస్పీ రోల్స్",
    paneer_tikka: "పనీర్ టిక్కా",
    paneer_tikka_desc: "మసాలా పన్నీర్ క్యూబ్స్",
    main_course: "ప్రధాన కోర్స్",
    veg_biryani: "వెజ్ బిర్యానీ",
    veg_biryani_desc: "మసాలా & కూరగాయలతో సువాసన Rice",
    butter_chicken: "బట్టర్ చికెన్",
    butter_chicken_desc: "మరియూ క్రీమీ టమాటో గ్రేవీ",
    desserts: "డెజర్ట్స్",
    gulab_jamun: "గులాబ్ జామూన్",
    gulab_jamun_desc: "సిరప్ లో మృదువైన పాల బంతులు",
    ice_cream: "వనిల్లా ఐస్ క్రీం",
    ice_cream_desc: "చాక్లెట్ సాస్ తో సర్వ్ చేయబడింది",
    beverages: "పానీయాలు",
    cold_coffee: "కోల్డ్ కాఫీ",
    cold_coffee_desc: "తాజాగా చల్లార్చిన కాఫీ",
    lemon_soda: "నిమ్మ సోడా",
    lemon_soda_desc: "తాజాగా & ఫిజ్జీ లెమోనేడ్",
    many_more: "ఇంకా ఎక్కువ...",
    about_us: "మా గురించి",
    customer_say: "మా <span>వినియోగదారులు</span> <br />మా గురించి ఏమనుకుంటారు",
    about_para:
      "మా వినియోగదారులు మా వేగవంతమైన సేవ, తాజా పదార్థాలు, రుచికరమైన భోజనం ను ప్రేమిస్తారు. మేము ప్రతి ఆర్డర్ తో ప్రతి టేబుల్ కు ఆనందం తెచ్చేందుకు ప్రయత్నిస్తున్నాము.",
    about1: "ఆహారం నాణ్యత అద్భుతంగా ఉంది మరియు డెలివరీ సూపర్ ఫాస్ట్!",
    about2: "నాకు వంటకాల వైవిధ్యం నచ్చింది మరియు రుచి ఎల్లప్పుడూ పర్ఫెక్ట్.",
    about3: "అద్భుతమైన కస్టమర్ సేవ మరియు సులభమైన ఆర్డరింగ్ ప్రాసెస్!",
    about4:
      "తాజా మరియు రుచికరమైన ఆహారం ఇష్టపడే ఎవరికైనా ఎక్కువగా సిఫార్సు చేస్తాము.",
    enjoy_food: "ఆహారం ఆనందించండి",
    get_started: "ఇప్పుడే ఫుడ్ ఇన్ తో ప్రారంభించండి!",
    join_customers:
      "తాజాగా తయారు చేసిన భోజనం, వేగవంతమైన డెలివరీ, మరియు గొప్ప రుచి పొందే వేల సంతోషమైన వినియోగదారులతో చేరండి.",
    footer_text:
      "మా పని మీ పొట్టను రుచికరమైన ఆహారంతో మరియు వేగవంతమైన మరియు ఉచిత డెలివరీతో నింపడం ...",
    footer_about: "మా గురించి",
    features: "విశేషతలు",
    news: "సమాచారం",
    company: "కంపెనీ",
    my_food_in: "మై ఫుడ్ ఇన్",
    partner: "భాగస్వామి",
    faq: "ప్రశ్నలు",
    blog: "బ్లాగ్",
    support: "మద్దతు",
    account: "ఖాతా",
    support_center: "సపోర్ట్ సెంటర్",
    feedback: "ఫీడ్‌బ్యాక్",
    contact_us: "సంప్రదించండి",
    accessibility: "ప్రవేశం",
    copyright: "కాపీరైట్ @ 2025.అన్ని హక్కులు सुरक्षित.",
  },
};

// Set language
function setLanguage(lang) {
  document.querySelectorAll("[data-key]").forEach((el) => {
    const key = el.getAttribute("data-key");
    if (translations[lang][key]) {
      el.innerHTML = translations[lang][key];
    }
  });
}

// Language select
document.getElementById("languageSelect").addEventListener("change", (e) => {
  setLanguage(e.target.value);
});

// Default language
setLanguage("en");

// -------------------- Add to Cart system --------------------
let cart = [];
const cartIcon = document.createElement("div");
cartIcon.id = "cartIcon";
cartIcon.style.cursor = "pointer";
cartIcon.style.marginLeft = "20px";
cartIcon.innerHTML = `<i class="ri-shopping-cart-line" style="font-size:28px;"></i>`;
document.querySelector(".navbar").appendChild(cartIcon);

let cartContainer;

cartIcon.addEventListener("click", () => {
  if (!cartContainer) createCartContainer();
  else
    cartContainer.style.display =
      cartContainer.style.display === "none" ? "block" : "none";
});

function createCartContainer() {
  cartContainer = document.createElement("div");
  cartContainer.id = "cartContainer";
  cartContainer.style.position = "fixed";
  cartContainer.style.top = "80px";
  cartContainer.style.right = "20px";
  cartContainer.style.width = "300px";
  cartContainer.style.background = "#b9b5b5ff";
  cartContainer.style.border = "1px solid #ccc";
  cartContainer.style.padding = "10px";
  cartContainer.style.zIndex = "1000";
  cartContainer.style.maxHeight = "80vh";
  cartContainer.style.overflowY = "auto";
  cartContainer.style.cursor = "move";
  document.body.appendChild(cartContainer);

  // Draggable
  let isDragging = false,
    offsetX,
    offsetY;
  cartContainer.addEventListener("mousedown", (e) => {
    isDragging = true;
    offsetX = e.clientX - cartContainer.offsetLeft;
    offsetY = e.clientY - cartContainer.offsetTop;
  });
  document.addEventListener("mouseup", () => (isDragging = false));
  document.addEventListener("mousemove", (e) => {
    if (isDragging) {
      cartContainer.style.left = e.clientX - offsetX + "px";
      cartContainer.style.top = e.clientY - offsetY + "px";
    }
  });

  renderCart();
}

function addToCart(name, price) {
  const existing = cart.find((item) => item.name === name);
  if (existing) existing.qty++;
  else cart.push({ name, price, qty: 1 });
  renderCart();
}

function removeFromCart(name) {
  cart = cart.filter((item) => item.name !== name);
  renderCart();
}

function renderCart() {
  if (!cartContainer) createCartContainer();
  cartContainer.innerHTML = "<h3>Cart</h3>";

  if (cart.length === 0) {
    const closeBtn = document.createElement("button");
    closeBtn.innerText = "❌";
    closeBtn.style.float = "right";
    closeBtn.style.fontSize = "16px";
    closeBtn.style.background = "transparent";
    closeBtn.style.border = "none";
    closeBtn.style.cursor = "pointer";
    closeBtn.addEventListener("click", () => {
      cartContainer.style.display = "none";
    });
    cartContainer.appendChild(closeBtn);

    const emptyText = document.createElement("p");
    emptyText.style.clear = "both";
    emptyText.innerText = "Cart is empty";
    cartContainer.appendChild(emptyText);
    return;
  }

  let total = 0;

  cart.forEach((item) => {
    total += item.price * item.qty;
    const itemDiv = document.createElement("div");
    itemDiv.style.display = "flex";
    itemDiv.style.justifyContent = "space-between";
    itemDiv.style.margin = "5px 0";

    itemDiv.innerHTML = `
      <span>${item.name} x${item.qty}</span>
      <span>₹${item.price * item.qty}</span>
      <button style="margin-left:5px;" onclick="removeFromCart('${
        item.name
      }')">❌</button>
    `;
    cartContainer.appendChild(itemDiv);
  });

  const totalDiv = document.createElement("div");
  totalDiv.style.borderTop = "1px solid #ccc";
  totalDiv.style.marginTop = "10px";
  totalDiv.style.paddingTop = "5px";
  totalDiv.style.fontWeight = "bold";
  totalDiv.innerText = `Total: ₹${total}`;
  cartContainer.appendChild(totalDiv);
}

// -------------------- Add "Add to Cart" buttons dynamically --------------------
document.querySelectorAll(".menu_item").forEach((item) => {
  const btn = document.createElement("button");
  btn.innerText = "Add to Cart";
  btn.style.marginTop = "5px";
  btn.classList.add("btn", "btn-cart");

  const name = item.querySelector("h4").innerText;
  const priceText = item.querySelector(".price").innerText.replace("₹", "");
  const price = parseInt(priceText);

  btn.addEventListener("click", () => addToCart(name, price));

  item.appendChild(btn);
});
/*login page */
document.addEventListener("DOMContentLoaded", () => {
  const emailInput = document.getElementById("email");
  const loginForm = document.getElementById("loginForm");
  const loginModal = document.getElementById("loginModal");
  const errorMsg = document.getElementById("errorMsg");

  // Force lowercase on typing
  emailInput.addEventListener("input", () => {
    emailInput.value = emailInput.value.toLowerCase();
  });

  // Force lowercase on paste
  emailInput.addEventListener("paste", (e) => {
    e.preventDefault();
    const paste = (e.clipboardData || window.clipboardData).getData("text");
    emailInput.value = paste.toLowerCase();
  });

  loginForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const email = emailInput.value.trim().toLowerCase();
    const password = document.getElementById("password").value.trim();

    const emailRegex = /^[a-z0-9._%+-]+@gmail\.com$/;
    const passwordRegex = /^\d{6}$/; // exactly 6 digits

    if (emailRegex.test(email) && passwordRegex.test(password)) {
      loginModal.style.display = "none";
      document.body.classList.remove("locked");
      errorMsg.style.display = "none";
    } else {
      errorMsg.style.display = "block";
    }
  });
});
