import { useState, useEffect } from "react";
import "@/App.css";
import { Phone, Mail, MapPin, Clock, ChevronDown, Utensils, Truck, Image, Info, Menu as MenuIcon, X } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./components/ui/tabs";

// Logo URL
const LOGO_URL = "https://customer-assets.emergentagent.com/job_7c13fc66-6633-4f62-9c84-5285e3fa129c/artifacts/ki0ry08h_logo.png";

// Images from design guidelines
const IMAGES = {
  hero: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=2070&auto=format&fit=crop",
  pizza: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?q=80&w=2069&auto=format&fit=crop",
  pasta: "https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?q=80&w=1780&auto=format&fit=crop",
  interior: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?q=80&w=1974&auto=format&fit=crop",
  salad: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?q=80&w=2070&auto=format&fit=crop",
};

// Translations
const translations = {
  sk: {
    nav: {
      home: "Domov",
      menu: "Menu",
      dailyMenu: "Obedové Menu",
      delivery: "Donáška",
      gallery: "Galéria",
      contact: "Kontakt"
    },
    hero: {
      subtitle: "Pravá talianska kuchyňa s dlhoročnou tradíciou",
      welcome: "Vitajte v Pensione Pizzeria Ristorante Toscana",
      description: "Kde sa spája tradícia talianskej kuchyne s kvalitnými surovinami a príjemnou atmosférou.",
      cta: "Zobraziť Menu",
      orderCta: "Objednať"
    },
    menu: {
      title: "Naše Menu",
      subtitle: "Čerstvé suroviny, autentické recepty",
      soups: "Polievky",
      pizza: "Pizza",
      pasta: "Cestoviny",
      salads: "Šaláty",
      permanentSoups: "Polievky v stálej ponuke"
    },
    dailyMenu: {
      title: "Obedové Menu",
      subtitle: "Každý deň čerstvé obedové menu",
      soup: "Polievka",
      dishes: "Jedlá",
      orderInfo: "Objednávky obedového menu prijímame od 09:00",
      permanentMenu: "V ponuke je možné objednať aj stále menu – polievka + výber z pizze, cestovín alebo šalátov."
    },
    delivery: {
      title: "Donášková Služba",
      subtitle: "Rýchla a spoľahlivá donáška priamo k vám",
      hours: "Donáška",
      orderHours: "Objednávky prijímame",
      packagingFee: "Cena za balenie jedla",
      deliveryFee: "Donáška v rámci Nitry",
      orderNow: "Objednajte teraz"
    },
    gallery: {
      title: "Galéria",
      subtitle: "Nahliadnite do našej reštaurácie",
      comingSoon: "Fotografie budú čoskoro dostupné"
    },
    contact: {
      title: "Kontakt",
      subtitle: "Navštívte nás alebo zavolajte",
      address: "Adresa",
      phone: "Telefón",
      email: "E-mail",
      hours: "Otváracie hodiny",
      findUs: "Nájdite nás"
    },
    allergens: {
      title: "Informácie o alergénoch",
      list: {
        A1: "Obilniny obsahujúce lepok",
        A3: "Vajcia",
        A4: "Ryby",
        A7: "Mlieko a mliečne výrobky",
        A9: "Zeler",
        A10: "Horčica"
      }
    },
    days: {
      monday: "Pondelok",
      tuesday: "Utorok",
      wednesday: "Streda",
      thursday: "Štvrtok",
      friday: "Piatok"
    },
    footer: {
      copyright: "Všetky práva vyhradené",
      tradition: "Talianska reštaurácia s dlhodobou tradíciou"
    }
  },
  en: {
    nav: {
      home: "Home",
      menu: "Menu",
      dailyMenu: "Daily Menu",
      delivery: "Delivery",
      gallery: "Gallery",
      contact: "Contact"
    },
    hero: {
      subtitle: "Authentic Italian cuisine with a long tradition",
      welcome: "Welcome to Pensione Pizzeria Ristorante Toscana",
      description: "Where Italian cuisine tradition meets quality ingredients and pleasant atmosphere.",
      cta: "View Menu",
      orderCta: "Order"
    },
    menu: {
      title: "Our Menu",
      subtitle: "Fresh ingredients, authentic recipes",
      soups: "Soups",
      pizza: "Pizza",
      pasta: "Pasta",
      salads: "Salads",
      permanentSoups: "Soups in permanent offer"
    },
    dailyMenu: {
      title: "Daily Menu",
      subtitle: "Fresh lunch menu every day",
      soup: "Soup",
      dishes: "Dishes",
      orderInfo: "Daily menu orders accepted from 09:00",
      permanentMenu: "You can also order permanent menu – soup + choice of pizza, pasta or salads."
    },
    delivery: {
      title: "Delivery Service",
      subtitle: "Fast and reliable delivery to your door",
      hours: "Delivery",
      orderHours: "Orders accepted",
      packagingFee: "Packaging fee",
      deliveryFee: "Delivery within Nitra",
      orderNow: "Order now"
    },
    gallery: {
      title: "Gallery",
      subtitle: "Take a look at our restaurant",
      comingSoon: "Photos will be available soon"
    },
    contact: {
      title: "Contact",
      subtitle: "Visit us or give us a call",
      address: "Address",
      phone: "Phone",
      email: "Email",
      hours: "Opening hours",
      findUs: "Find us"
    },
    allergens: {
      title: "Allergen information",
      list: {
        A1: "Cereals containing gluten",
        A3: "Eggs",
        A4: "Fish",
        A7: "Milk and dairy products",
        A9: "Celery",
        A10: "Mustard"
      }
    },
    days: {
      monday: "Monday",
      tuesday: "Tuesday",
      wednesday: "Wednesday",
      thursday: "Thursday",
      friday: "Friday"
    },
    footer: {
      copyright: "All rights reserved",
      tradition: "Italian restaurant with a long tradition"
    }
  }
};

// Menu data
const menuData = {
  permanentSoups: [
    { name: { sk: "Paradajková polievka so syrom", en: "Tomato soup with cheese" } },
    { name: { sk: "Kurací vývar so zeleninou, mäsom a rezancami", en: "Chicken broth with vegetables, meat and noodles" } }
  ],
  dailyMenu: [
    {
      day: "monday",
      soup: { sk: "Hrášková krémová s krutónmi", en: "Pea cream soup with croutons" },
      dishes: [
        { name: { sk: "Wrap s chrumkavým kuracím mäsom, zeleninou, ľadovým šalátom, paradajkami a salsarosa omáčkou + ½ porcie hranoliek", en: "Wrap with crispy chicken, vegetables, lettuce, tomatoes and salsa rosa sauce + ½ portion of fries" }, price: "8,99 €" },
        { name: { sk: "Penne al pesto (bazalka, orechy, olivový olej, smotana, parmezán) s kuracím mäsom", en: "Penne al pesto (basil, nuts, olive oil, cream, parmesan) with chicken" }, price: "8,90 €" },
        { name: { sk: "Kuracie prsia na nivovej omáčke s hranolkami", en: "Chicken breast with blue cheese sauce and fries" }, price: "8,90 €" },
        { name: { sk: "Kuracie prsia na šampiňónovej omáčke (prírodná alebo smotanová) s ryžou", en: "Chicken breast with mushroom sauce (natural or creamy) with rice" }, price: "8,90 €" },
        { name: { sk: "Wiener schnitzel z bravčovej panenky s viedenským zemiakovým šalátom", en: "Wiener schnitzel from pork tenderloin with Viennese potato salad" }, price: "10,90 €" }
      ]
    },
    {
      day: "tuesday",
      soup: { sk: "Francúzska cibuľová polievka so syrovými krutónmi", en: "French onion soup with cheese croutons" },
      dishes: [
        { name: { sk: "Kuracie stripsy v panko strúhanke, zemiakové chipsy, sweet chili omáčka", en: "Chicken strips in panko breadcrumbs, potato chips, sweet chili sauce" }, price: "8,99 €" },
        { name: { sk: "Insalata con burrata – mix šalátov, burrata di bufala, prosciutto crudo, cherry paradajky, olivový olej, balsamico krém, pizza chlieb", en: "Insalata con burrata – mixed salads, burrata di bufala, prosciutto crudo, cherry tomatoes, olive oil, balsamic cream, pizza bread" }, price: "10,00 €" },
        { name: { sk: "Kuracie prsia na nivovej omáčke s hranolkami", en: "Chicken breast with blue cheese sauce and fries" }, price: "8,90 €" },
        { name: { sk: "Kuracie prsia na šampiňónovej omáčke s ryžou", en: "Chicken breast with mushroom sauce with rice" }, price: "8,90 €" },
        { name: { sk: "Wiener schnitzel z bravčovej panenky s viedenským zemiakovým šalátom", en: "Wiener schnitzel from pork tenderloin with Viennese potato salad" }, price: "10,90 €" }
      ]
    },
    {
      day: "wednesday",
      soup: { sk: "Kelová polievka s klobásou", en: "Cabbage soup with sausage" },
      dishes: [
        { name: { sk: "Domáca pita plnená kuracím gyrosom, ľadový šalát, paradajky, čerstvá cibuľa, jogurtový dresing + ½ hranoliek", en: "Homemade pita filled with chicken gyros, lettuce, tomatoes, fresh onion, yogurt dressing + ½ fries" }, price: "8,99 €" },
        { name: { sk: "Špagety aglio olio so sušenými paradajkami", en: "Spaghetti aglio olio with sun-dried tomatoes" }, price: "8,90 €" },
        { name: { sk: "Kuracie prsia na nivovej omáčke s hranolkami", en: "Chicken breast with blue cheese sauce and fries" }, price: "8,90 €" },
        { name: { sk: "Kuracie prsia na šampiňónovej omáčke s ryžou", en: "Chicken breast with mushroom sauce with rice" }, price: "8,90 €" },
        { name: { sk: "Wiener schnitzel z bravčovej panenky s viedenským zemiakovým šalátom", en: "Wiener schnitzel from pork tenderloin with Viennese potato salad" }, price: "10,90 €" }
      ]
    },
    {
      day: "thursday",
      soup: { sk: "Hovädzí vývar s pečeňovými haluškami", en: "Beef broth with liver dumplings" },
      dishes: [
        { name: { sk: "Trhané bravčové mäso s hranolkami, cheddarovou a barbecue omáčkou, posypané chrumkavou slaninou", en: "Pulled pork with fries, cheddar and BBQ sauce, topped with crispy bacon" }, price: "8,99 €" },
        { name: { sk: "Nugetkový šalát – kuracie nugetky so zeleninovým mixom", en: "Nugget salad – chicken nuggets with vegetable mix" }, price: "8,99 €" },
        { name: { sk: "Kuracie prsia na nivovej omáčke s hranolkami", en: "Chicken breast with blue cheese sauce and fries" }, price: "8,90 €" },
        { name: { sk: "Kuracie prsia na šampiňónovej omáčke s ryžou", en: "Chicken breast with mushroom sauce with rice" }, price: "8,90 €" },
        { name: { sk: "Wiener schnitzel z bravčovej panenky s viedenským zemiakovým šalátom", en: "Wiener schnitzel from pork tenderloin with Viennese potato salad" }, price: "10,90 €" }
      ]
    },
    {
      day: "friday",
      soup: { sk: "Šampiňónová krémová polievka s cereálnymi guličkami", en: "Cream of mushroom soup with cereal balls" },
      dishes: [
        { name: { sk: "Grilované medailónky z bravčovej panenky na dubákovom rizote s hoblinami parmezánu", en: "Grilled pork tenderloin medallions on porcini risotto with parmesan shavings" }, price: "9,99 €" },
        { name: { sk: "Lasagne – zapečené cestoviny s ragú bolognese, mozzarellou a bešamelom", en: "Lasagne – baked pasta with bolognese ragu, mozzarella and bechamel" }, price: "8,99 €" },
        { name: { sk: "Kuracie prsia na nivovej omáčke s hranolkami", en: "Chicken breast with blue cheese sauce and fries" }, price: "8,90 €" },
        { name: { sk: "Kuracie prsia na šampiňónovej omáčke s ryžou", en: "Chicken breast with mushroom sauce with rice" }, price: "8,90 €" },
        { name: { sk: "Wiener schnitzel z bravčovej panenky s viedenským zemiakovým šalátom", en: "Wiener schnitzel from pork tenderloin with Viennese potato salad" }, price: "10,90 €" }
      ]
    }
  ]
};

// Navigation Component
const Navigation = ({ lang, setLang, t, scrolled, mobileMenuOpen, setMobileMenuOpen }) => {
  const navLinks = [
    { href: "#hero", label: t.nav.home },
    { href: "#menu", label: t.nav.menu },
    { href: "#daily-menu", label: t.nav.dailyMenu },
    { href: "#delivery", label: t.nav.delivery },
    { href: "#gallery", label: t.nav.gallery },
    { href: "#contact", label: t.nav.contact }
  ];

  return (
    <nav 
      data-testid="main-navigation"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'nav-scrolled py-3' : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <a href="#hero" className="flex items-center gap-3" data-testid="logo-link">
            <img 
              src={LOGO_URL} 
              alt="Toscana Logo" 
              className="h-12 w-auto"
            />
            <span className={`font-heading text-lg font-semibold hidden sm:block ${scrolled ? 'text-espresso' : 'text-white'}`}>
              Toscana
            </span>
          </a>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={`nav-link font-body font-medium text-sm ${
                  scrolled ? 'text-espresso' : 'text-white'
                }`}
                data-testid={`nav-${link.href.replace('#', '')}`}
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Language Switcher & Mobile Menu Button */}
          <div className="flex items-center gap-4">
            <div className="lang-switch" data-testid="language-switcher">
              <button
                onClick={() => setLang('sk')}
                className={`lang-btn ${lang === 'sk' ? 'active' : ''}`}
                data-testid="lang-sk"
              >
                SK
              </button>
              <button
                onClick={() => setLang('en')}
                className={`lang-btn ${lang === 'en' ? 'active' : ''}`}
                data-testid="lang-en"
              >
                EN
              </button>
            </div>

            {/* Mobile Menu Button */}
            <button
              className="lg:hidden p-2"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              data-testid="mobile-menu-button"
            >
              {mobileMenuOpen ? (
                <X className={scrolled ? 'text-espresso' : 'text-white'} size={24} />
              ) : (
                <MenuIcon className={scrolled ? 'text-espresso' : 'text-white'} size={24} />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div 
            className="lg:hidden mt-4 py-4 bg-bone rounded-xl shadow-lg animate-fade-in"
            data-testid="mobile-menu"
          >
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="block px-4 py-3 text-espresso hover:bg-bone-alt transition-colors"
                onClick={() => setMobileMenuOpen(false)}
              >
                {link.label}
              </a>
            ))}
          </div>
        )}
      </div>
    </nav>
  );
};

// Hero Section
const HeroSection = ({ t }) => {
  return (
    <section 
      id="hero" 
      className="hero-section"
      style={{ backgroundImage: `url(${IMAGES.hero})` }}
      data-testid="hero-section"
    >
      <div className="hero-overlay" />
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-4">
        <div className="animate-fade-in-up">
          <img 
            src={LOGO_URL} 
            alt="Toscana Logo" 
            className="h-32 md:h-40 w-auto mx-auto mb-6 drop-shadow-2xl"
          />
        </div>
        <p className="font-accent text-2xl md:text-3xl text-bronze mb-4 animate-fade-in-up stagger-1">
          {t.hero.subtitle}
        </p>
        <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl text-white font-bold mb-6 max-w-4xl animate-fade-in-up stagger-2">
          {t.hero.welcome}
        </h1>
        <p className="font-body text-lg text-white/90 mb-10 max-w-2xl animate-fade-in-up stagger-3">
          {t.hero.description}
        </p>
        <div className="flex flex-col sm:flex-row gap-4 animate-fade-in-up stagger-4">
          <a href="#menu" className="btn-primary" data-testid="hero-menu-btn">
            <Utensils size={20} />
            {t.hero.cta}
          </a>
          <a href="#delivery" className="btn-outline bg-white/10 border-white text-white hover:bg-white hover:text-tuscan-red" data-testid="hero-order-btn">
            <Phone size={20} />
            {t.hero.orderCta}
          </a>
        </div>
      </div>
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-float">
        <ChevronDown className="text-white/70" size={32} />
      </div>
    </section>
  );
};

// Menu Section
const MenuSection = ({ t, lang }) => {
  return (
    <section id="menu" className="py-20 md:py-32 bg-bone" data-testid="menu-section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <p className="font-accent text-2xl text-bronze mb-2">{t.menu.subtitle}</p>
          <h2 className="font-heading text-4xl md:text-5xl text-espresso font-bold">
            {t.menu.title}
          </h2>
        </div>

        {/* Permanent Soups */}
        <div className="mb-12">
          <h3 className="font-heading text-2xl text-espresso mb-6 flex items-center gap-3">
            <span className="w-8 h-1 bg-tuscan-red rounded" />
            {t.menu.permanentSoups}
          </h3>
          <div className="grid md:grid-cols-2 gap-4">
            {menuData.permanentSoups.map((soup, idx) => (
              <div key={idx} className="menu-card" data-testid={`soup-${idx}`}>
                <p className="font-body text-espresso">{soup.name[lang]}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Menu Categories with Images */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          <div className="group relative overflow-hidden rounded-2xl h-80" data-testid="category-pizza">
            <img 
              src={IMAGES.pizza} 
              alt="Pizza" 
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-espresso/80 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-6">
              <h3 className="font-heading text-3xl text-white font-bold mb-2">
                {t.menu.pizza}
              </h3>
              <p className="text-white/80 font-body">Tradičné talianske pizze</p>
            </div>
          </div>
          
          <div className="group relative overflow-hidden rounded-2xl h-80" data-testid="category-pasta">
            <img 
              src={IMAGES.pasta} 
              alt="Pasta" 
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-espresso/80 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-6">
              <h3 className="font-heading text-3xl text-white font-bold mb-2">
                {t.menu.pasta}
              </h3>
              <p className="text-white/80 font-body">Čerstvé cestoviny</p>
            </div>
          </div>
          
          <div className="group relative overflow-hidden rounded-2xl h-80" data-testid="category-salads">
            <img 
              src={IMAGES.salad} 
              alt="Salads" 
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-espresso/80 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-6">
              <h3 className="font-heading text-3xl text-white font-bold mb-2">
                {t.menu.salads}
              </h3>
              <p className="text-white/80 font-body">Čerstvé šaláty</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

// Daily Menu Section
const DailyMenuSection = ({ t, lang }) => {
  const days = ['monday', 'tuesday', 'wednesday', 'thursday', 'friday'];
  
  return (
    <section id="daily-menu" className="py-20 md:py-32 bg-bone-alt" data-testid="daily-menu-section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <p className="font-accent text-2xl text-bronze mb-2">{t.dailyMenu.subtitle}</p>
          <h2 className="font-heading text-4xl md:text-5xl text-espresso font-bold mb-4">
            {t.dailyMenu.title}
          </h2>
          <p className="font-body text-espresso-muted max-w-2xl mx-auto">
            {t.dailyMenu.orderInfo}: <strong>0902 065 265</strong> / <strong>0917 105 153</strong>
          </p>
        </div>

        <Tabs defaultValue="monday" className="w-full">
          <TabsList className="flex flex-wrap justify-center gap-2 mb-8 bg-transparent" data-testid="daily-menu-tabs">
            {days.map((day) => (
              <TabsTrigger
                key={day}
                value={day}
                className="tab-trigger bg-white rounded-full px-6 py-3 data-[state=active]:bg-tuscan-red data-[state=active]:text-white transition-colors"
                data-testid={`tab-${day}`}
              >
                {t.days[day]}
              </TabsTrigger>
            ))}
          </TabsList>

          {menuData.dailyMenu.map((dayMenu) => (
            <TabsContent key={dayMenu.day} value={dayMenu.day} className="mt-0">
              <div className="daily-menu-card max-w-3xl mx-auto" data-testid={`menu-content-${dayMenu.day}`}>
                {/* Soup */}
                <div className="mb-8 pb-6 border-b border-bronze/20">
                  <h4 className="font-heading text-lg text-tuscan-red uppercase tracking-wider mb-3">
                    {t.dailyMenu.soup}
                  </h4>
                  <p className="font-body text-xl text-espresso">
                    {dayMenu.soup[lang]}
                  </p>
                </div>

                {/* Dishes */}
                <div>
                  <h4 className="font-heading text-lg text-tuscan-red uppercase tracking-wider mb-4">
                    {t.dailyMenu.dishes}
                  </h4>
                  <div className="space-y-4">
                    {dayMenu.dishes.map((dish, idx) => (
                      <div 
                        key={idx} 
                        className="flex justify-between items-start gap-4 py-3 border-b border-bronze/10 last:border-0"
                        data-testid={`dish-${dayMenu.day}-${idx}`}
                      >
                        <p className="font-body text-espresso flex-1">
                          {dish.name[lang]}
                        </p>
                        <span className="price text-lg whitespace-nowrap">
                          {dish.price}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-8 pt-6 border-t border-bronze/20">
                  <p className="font-body text-sm text-espresso-muted text-center italic">
                    {t.dailyMenu.permanentMenu}
                  </p>
                </div>
              </div>
            </TabsContent>
          ))}
        </Tabs>
      </div>
    </section>
  );
};

// Delivery Section
const DeliverySection = ({ t }) => {
  return (
    <section id="delivery" className="py-20 md:py-32 bg-bone" data-testid="delivery-section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <p className="font-accent text-2xl text-bronze mb-2">{t.delivery.subtitle}</p>
            <h2 className="font-heading text-4xl md:text-5xl text-espresso font-bold mb-8">
              {t.delivery.title}
            </h2>

            <div className="space-y-6">
              <div className="flex items-center gap-4 p-4 bg-bone-alt rounded-xl">
                <div className="w-12 h-12 bg-tuscan-red rounded-xl flex items-center justify-center">
                  <Truck className="text-white" size={24} />
                </div>
                <div>
                  <p className="font-body text-sm text-espresso-muted">{t.delivery.hours}</p>
                  <p className="font-heading text-xl text-espresso font-semibold">10:00 – 22:00</p>
                </div>
              </div>

              <div className="flex items-center gap-4 p-4 bg-bone-alt rounded-xl">
                <div className="w-12 h-12 bg-olive rounded-xl flex items-center justify-center">
                  <Clock className="text-white" size={24} />
                </div>
                <div>
                  <p className="font-body text-sm text-espresso-muted">{t.delivery.orderHours}</p>
                  <p className="font-heading text-xl text-espresso font-semibold">09:30 – 21:45</p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="p-4 bg-bone-alt rounded-xl text-center">
                  <p className="font-body text-sm text-espresso-muted mb-1">{t.delivery.packagingFee}</p>
                  <p className="price text-2xl">0,50 €</p>
                </div>
                <div className="p-4 bg-bone-alt rounded-xl text-center">
                  <p className="font-body text-sm text-espresso-muted mb-1">{t.delivery.deliveryFee}</p>
                  <p className="price text-2xl">1,00 €</p>
                </div>
              </div>

              <div className="mt-8 p-6 bg-tuscan-red/10 rounded-2xl border border-tuscan-red/20">
                <p className="font-heading text-lg text-espresso mb-4">{t.delivery.orderNow}:</p>
                <div className="flex flex-col sm:flex-row gap-4">
                  <a 
                    href="tel:0902065265" 
                    className="btn-primary flex-1 justify-center"
                    data-testid="delivery-phone-1"
                  >
                    <Phone size={20} />
                    0902 065 265
                  </a>
                  <a 
                    href="tel:0917105153" 
                    className="btn-outline flex-1 justify-center"
                    data-testid="delivery-phone-2"
                  >
                    <Phone size={20} />
                    0917 105 153
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className="relative">
            <img 
              src={IMAGES.interior} 
              alt="Restaurant Interior" 
              className="rounded-2xl shadow-2xl w-full h-auto"
            />
            <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-xl shadow-xl">
              <p className="font-accent text-3xl text-tuscan-red">Buon Appetito!</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

// Gallery Section
const GallerySection = ({ t }) => {
  return (
    <section id="gallery" className="py-20 md:py-32 bg-bone-alt" data-testid="gallery-section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <p className="font-accent text-2xl text-bronze mb-2">{t.gallery.subtitle}</p>
          <h2 className="font-heading text-4xl md:text-5xl text-espresso font-bold">
            {t.gallery.title}
          </h2>
        </div>

        <div className="gallery-placeholder" data-testid="gallery-placeholder">
          <Image className="text-bronze mb-4" size={64} />
          <p className="font-heading text-xl text-espresso-muted">{t.gallery.comingSoon}</p>
        </div>
      </div>
    </section>
  );
};

// Contact Section
const ContactSection = ({ t }) => {
  return (
    <section id="contact" className="py-20 md:py-32 bg-bone" data-testid="contact-section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <p className="font-accent text-2xl text-bronze mb-2">{t.contact.subtitle}</p>
          <h2 className="font-heading text-4xl md:text-5xl text-espresso font-bold">
            {t.contact.title}
          </h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Info */}
          <div className="space-y-2">
            <div className="contact-item" data-testid="contact-address">
              <div className="contact-icon">
                <MapPin size={20} />
              </div>
              <div>
                <p className="font-heading text-lg text-espresso font-semibold mb-1">{t.contact.address}</p>
                <p className="font-body text-espresso-muted">
                  Dolnozoborská 70<br />
                  949 01 Nitra
                </p>
              </div>
            </div>

            <div className="contact-item" data-testid="contact-phone">
              <div className="contact-icon">
                <Phone size={20} />
              </div>
              <div>
                <p className="font-heading text-lg text-espresso font-semibold mb-1">{t.contact.phone}</p>
                <p className="font-body text-espresso-muted">
                  <a href="tel:0902065265" className="hover:text-tuscan-red transition-colors">0902 065 265</a><br />
                  <a href="tel:0917105153" className="hover:text-tuscan-red transition-colors">0917 105 153</a>
                </p>
              </div>
            </div>

            <div className="contact-item" data-testid="contact-email">
              <div className="contact-icon">
                <Mail size={20} />
              </div>
              <div>
                <p className="font-heading text-lg text-espresso font-semibold mb-1">{t.contact.email}</p>
                <p className="font-body text-espresso-muted">
                  <a href="mailto:info@pizzeriatoscana.sk" className="hover:text-tuscan-red transition-colors">
                    info@pizzeriatoscana.sk
                  </a>
                </p>
              </div>
            </div>

            <div className="contact-item" data-testid="contact-hours">
              <div className="contact-icon">
                <Clock size={20} />
              </div>
              <div>
                <p className="font-heading text-lg text-espresso font-semibold mb-1">{t.contact.hours}</p>
                <p className="font-body text-espresso-muted">
                  Pondelok – Nedeľa<br />
                  10:00 – 22:00
                </p>
              </div>
            </div>
          </div>

          {/* Map */}
          <div>
            <h3 className="font-heading text-2xl text-espresso mb-6">{t.contact.findUs}</h3>
            <div className="map-container" data-testid="google-map">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2652.0457847088387!2d18.083711976769076!3d48.31433397125377!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x476b3efc8c7c3c1d%3A0x8c9d2a6c4d1d1d1d!2sDolnozoborsk%C3%A1%2070%2C%20949%2001%20Nitra!5e0!3m2!1sen!2ssk!4v1699999999999!5m2!1sen!2ssk"
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Restaurant Location"
              />
            </div>
          </div>
        </div>

        {/* Allergen Info */}
        <div className="mt-16 p-8 bg-bone-alt rounded-2xl" data-testid="allergen-info">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 bg-bronze/20 rounded-xl flex items-center justify-center flex-shrink-0">
              <Info className="text-bronze" size={24} />
            </div>
            <div>
              <h3 className="font-heading text-xl text-espresso font-semibold mb-4">
                {t.allergens.title}
              </h3>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
                {Object.entries(t.allergens.list).map(([code, description]) => (
                  <div key={code} className="flex items-center gap-2">
                    <span className="allergen-badge">{code}</span>
                    <span className="font-body text-sm text-espresso-muted">{description}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

// Footer
const Footer = ({ t }) => {
  return (
    <footer className="footer py-12" data-testid="footer">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <img src={LOGO_URL} alt="Toscana Logo" className="h-12 w-auto" />
            <div>
              <p className="font-heading text-lg text-white">Pensione Pizzeria Ristorante Toscana</p>
              <p className="font-body text-sm text-bronze">{t.footer.tradition}</p>
            </div>
          </div>
          <div className="text-center md:text-right">
            <p className="font-body text-sm text-bone-alt">
              © {new Date().getFullYear()} Toscana. {t.footer.copyright}.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

// Main App Component
function App() {
  const [lang, setLang] = useState('sk');
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const t = translations[lang];

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="App" data-testid="app">
      <Navigation 
        lang={lang} 
        setLang={setLang} 
        t={t} 
        scrolled={scrolled}
        mobileMenuOpen={mobileMenuOpen}
        setMobileMenuOpen={setMobileMenuOpen}
      />
      <HeroSection t={t} />
      <MenuSection t={t} lang={lang} />
      <DailyMenuSection t={t} lang={lang} />
      <DeliverySection t={t} />
      <GallerySection t={t} />
      <ContactSection t={t} />
      <Footer t={t} />
    </div>
  );
}

export default App;
