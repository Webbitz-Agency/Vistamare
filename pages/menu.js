import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Head from 'next/head';
import styles from '../src/pages/Menu.module.css';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { BsChevronDown, BsChevronUp, BsArrowLeftShort, BsArrowRightShort, BsX } from 'react-icons/bs';
import ScrollReveal from '../components/ScrollReveal';
import FesteBanner, { FESTE_PERIODO, useFesteAttive } from '../components/FesteBanner';

// Percorsi delle immagini per gli allergeni (icone ufficiali)
const allergensIcons = {
  soia: '/assets/soia.webp',
  latte: '/assets/latte.webp',
  glutine: '/assets/glutine.webp',
  arachidi: '/assets/arachidi.webp',
  uova: '/assets/uova.webp',
  crostacei: '/assets/crostacei.webp',
  molluschi: '/assets/molluschi.webp',
  frutta: '/assets/frutta.webp',
  pesce: '/assets/pesce.webp',
  sesamo: '/assets/sesamo.webp',
  lupini: '/assets/lupini.webp',
  senape: '/assets/senape.webp',
  sedano: '/assets/sedano.webp',
  solfiti: '/assets/solfiti.webp'
};

// Etichette mostrate nel tooltip (nomi corretti degli allergeni)
const allergensLabels = {
  soia: 'Soia',
  latte: 'Latte e derivati',
  glutine: 'Glutine',
  arachidi: 'Arachidi e derivati',
  uova: 'Uova e derivati',
  crostacei: 'Crostacei',
  molluschi: 'Molluschi',
  frutta: 'Frutta a guscio',
  pesce: 'Pesce',
  sesamo: 'Sesamo',
  lupini: 'Lupini',
  senape: 'Senape',
  sedano: 'Sedano',
  solfiti: 'Anidride solforosa e solfiti'
};

// Dati piatti completi
const menuData = {
  antipasti: {
    title: "GLI ANTIPASTI",
    dishes: [
      {
        id: 1,
        name: "Crudo di orata",
        description:
          "Crudo di orata, caviale di salmone e acqua di peperoni grigliati",
        price: "€24",
        allergens: ["pesce"]
      },
      {
        id: 2,
        name: "Polpa di scampi al gratin",
        description:
          "Polpa di scampi al gratin, profumo di limone e indivia alla piastra",
        price: "€26",
        allergens: ["glutine", "crostacei"]
      },
      {
        id: 3,
        name: "Tre capesante",
        description: "Tre capesante, tre cotture e tre sapori",
        price: "€24",
        allergens: ["molluschi"]
      },
      {
        id: 4,
        name: "Zuppetta di ali di razza",
        description: "Zuppetta di ali di razza e verza",
        price: "€22",
        allergens: ["pesce"]
      },
      {
        id: 5,
        name: "Uovo pochè e gamberi",
        description:
          "Uovo pochè, carpaccio di gamberi e crema di broccoli al burro di alpeggio",
        price: "€25",
        allergens: ["crostacei", "uova", "latte"]
      }
    ]
  },
  primi: {
    title: "I PRIMI",
    dishes: [
      {
        id: 6,
        name: "Tagliatelle al muggine",
        description: "Tagliatelle di semola al muggine Gargia D'Oro",
        price: "€20",
        allergens: ["glutine", "pesce"]
      },
      {
        id: 7,
        name: "Ravioli di riccio",
        description: "Ravioli ripieni di riccio e.. riccio, riccio, riccio",
        price: "€28",
        allergens: ["glutine", "molluschi"]
      },
      {
        id: 8,
        name: "Lasagnetta di zucca e rombo",
        description: "Lasagnetta di zucca e rombo",
        price: "€26",
        allergens: ["glutine", "pesce"]
      },
      {
        id: 9,
        name: "Malfatti con conchiglie di mare",
        description: "Malfatti con conchiglie di mare",
        price: "€25",
        allergens: ["glutine", "crostacei", "pesce", "molluschi"]
      },
      {
        id: 10,
        name: "Spaghetto al ragno",
        description: "Spaghetto quadrato Barilla Al Bronzo al ragno locale",
        price: "€24",
        allergens: ["glutine", "pesce"]
      }
    ]
  },
  secondi: {
    title: "I SECONDI",
    dishes: [
      {
        id: 11,
        name: "Rana pescatrice al Piennolo",
        description: "Rana pescatrice con salsa di pomodorino del Piennolo",
        price: "€24",
        allergens: ["pesce"]
      },
      {
        id: 12,
        name: "Calamaretti ripieni",
        description:
          "Calamaretti locali ripieni di mazzancolle locali, cozze e il suo nero",
        price: "€28",
        allergens: ["glutine", "crostacei", "pesce", "molluschi"]
      },
      {
        id: 13,
        name: "Euforia: anatra e polpo",
        description:
          "Euforia: anatra alla brace e tentacolo di polpo croccante",
        price: "€26",
        allergens: ["pesce"]
      },
      {
        id: 14,
        name: "Filetto di spigola alla piastra",
        description:
          "Filetto di spigola alla piastra con le verdi verdure di stagione",
        price: "€24",
        allergens: ["pesce"]
      },
      {
        id: 15,
        name: "Zuppetta di scorfano",
        description: "Zuppetta di scorfano locale",
        price: "€32",
        allergens: ["pesce"]
      },
      {
        id: 16,
        name: "Pescato locale del giorno",
        description: "Pescato locale del giorno",
        price: "€9/hg",
        allergens: ["pesce"]
      },
      {
        id: 17,
        name: "Aragosta e lupicante",
        description: "Aragosta e lupicante",
        price: "€13/hg",
        allergens: ["crostacei"]
      }
    ]
  },
  contorni: {
    title: "I NOSTRI CONTORNI",
    dishes: [
      {
        id: 18,
        name: "Contorni stagionali",
        description:
          "I nostri contorni variano ogni giorno a seconda della reperibilità e della stagionalità. Chiedere al personale di sala.\n\nLa nostra cucina utilizza rigorosamente pesce fresco e locale ed è quindi suscettibile alle condizioni del mare. In tal caso, potremmo usare prodotti surgelati a bordo.",
        price: "",
        allergens: []
      }
    ]
  },
  dessert: {
    title: "DESSERT DI NOSTRA PRODUZIONE",
    dishes: [
      {
        id: 19,
        name: "Pastiera napoletana",
        description: "Pastiera napoletana",
        price: "€7",
        allergens: ["glutine", "uova", "latte", "arachidi"]
      },
      {
        id: 20,
        name: "Babà",
        description: "Babà",
        price: "€7",
        allergens: ["glutine", "uova", "arachidi"]
      },
      {
        id: 21,
        name: "Eden",
        description: "Brunoise di frutta fresca di stagione, acqua di lattuga al miele, perle di tapioca aromatizzate al lime e quenelle di yogurt",
        price: "€9",
        allergens: ["latte"]
      }
    ]
  }
};

const serviceItems = [
  {
    name: "Acqua naturale Maniva",
    price: "€3,00"
  },
  {
    name: "Acqua gassata Maniva",
    price: "€3,00"
  },
  {
    name: "Coperto",
    price: "€4,00"
  }
];

// Menu delle Feste: date e scadenza sono in components/FesteBanner.jsx
const menuFeste = {
  antipasti: {
    title: "GLI ANTIPASTI",
    dishes: [
      {
        id: "feste-1",
        name: "Polpa di scampi al gratin",
        description: "Polpa di scampi al gratin e indivia alla brace",
        price: "€26"
      },
      {
        id: "feste-2",
        name: "Crudo di pescato locale",
        description:
          "Crudo di pescato locale, latte di mandorla salato e mandarino tardivo",
        price: "€24"
      },
      {
        id: "feste-3",
        name: "Calamaro scottato",
        description:
          "Calamaro locale scottato, crema di topinambur arrosto e olio all'alloro",
        price: "€24"
      },
      {
        id: "feste-4",
        name: "Insalata di mare delle feste",
        description: "Insalata di mare delle feste",
        price: "€26"
      },
      {
        id: "feste-5",
        name: "Mazzancolle agli agrumi",
        description:
          "Mazzancolle locali agli agrumi, puntarelle croccanti e bagna cauda leggera",
        price: "€24"
      }
    ]
  },
  primi: {
    title: "I PRIMI",
    dishes: [
      {
        id: "feste-6",
        name: "Tortelli di cernia in brodo",
        description:
          "Tortelli ripieni di cernia in brodo affumicato ai pesci di scoglio",
        price: "€25"
      },
      {
        id: "feste-7",
        name: "Spaghettone alle vongole",
        description:
          "Spaghettone trafilato al bronzo, vongole veraci e datterino giallo del Piennolo",
        price: "€24"
      },
      {
        id: "feste-8",
        name: "Risotto all'acqua di mare",
        description:
          "Risotto Carnaroli Riserva San Massimo mantecato all'acqua di mare, ricciola e cime di rapa",
        price: "€28"
      },
      {
        id: "feste-9",
        name: "Malfatti al ragù di triglie",
        description: "Malfatti e ragù di triglie di scoglio",
        price: "€24"
      },
      {
        id: "feste-10",
        name: "Lasagnetta scampi e carciofi",
        description:
          "Lasagnetta aperta di pasta fresca, scampi e carciofi violetti",
        price: "€26"
      }
    ]
  },
  secondi: {
    title: "I SECONDI",
    dishes: [
      {
        id: "feste-11",
        name: "Ombrina in crosta di erbe",
        description:
          "Trancio di ombrina in crosta di erbe invernali, purè di sedano rapa e fondo di pesce",
        price: "€26"
      },
      {
        id: "feste-12",
        name: "Rana pescatrice alla brace",
        description:
          "Rana pescatrice alla brace, lenticchie stufate e clorofilla di prezzemolo",
        price: "€26"
      },
      {
        id: "feste-13",
        name: "Seppia ripiena",
        description:
          "Seppia ripiena alla mediterranea, crema di ceci e rosmarino",
        price: "€28"
      },
      {
        id: "feste-14",
        name: "Triglia al vapore",
        description:
          "Triglia deliscata al vapore dolce, scarola brasata, uvetta, pinoli e olive taggiasche",
        price: "€26"
      },
      {
        id: "feste-15",
        name: "Grigliata di pescato",
        description:
          "Grigliata contemporanea del pescato del giorno e patate novelle sotto cenere",
        price: "€34"
      }
    ]
  }
};

// Elenco piatti di una categoria, con apertura a fisarmonica della descrizione
function DishCategory({ title, dishes, categoryIndex, expandedDish, onToggle }) {
  return (
    <motion.div
      className={styles.categorySection}
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{
        duration: 0.8,
        delay: categoryIndex * 0.2,
        ease: [0.22, 1, 0.36, 1]
      }}
    >
      <h3 className={styles.categoryTitle}>{title}</h3>
      <div className={styles.categoryDishes}>
        {dishes.map((dish, index) => (
          <motion.div
            key={dish.id}
            className={styles.proposteItem}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{
              duration: 0.6,
              delay: (categoryIndex * 0.1) + (index * 0.1),
              ease: [0.22, 1, 0.36, 1]
            }}
          >
            <div
              className={styles.proposteHeader}
              onClick={() => onToggle(dish.id)}
            >
              <h3 className={styles.proposteName}>{dish.name}</h3>
              <span className={styles.propostePrice}>{dish.price}</span>
              <button className={styles.expandButton} aria-label={`Descrizione di ${dish.name}`}>
                {expandedDish === dish.id ? <BsChevronUp /> : <BsChevronDown />}
              </button>
            </div>

            <AnimatePresence>
              {expandedDish === dish.id && (
                <motion.div
                  className={styles.proposteDetails}
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className={styles.detailsContainer}>
                    <div className={styles.dishInfo}>
                      <p className={styles.proposteDescription}>{dish.description}</p>
                      {dish.allergens && dish.allergens.length > 0 && (
                        <div className={styles.allergensContainer}>
                          {dish.allergens.filter((a) => allergensIcons[a]).map((allergen) => (
                            <span key={allergen} className={styles.allergenIcon}>
                              <img src={allergensIcons[allergen]} alt={`Allergene: ${allergensLabels[allergen] || allergen}`} loading="lazy" />
                              <span className={styles.allergenTooltip}>
                                {allergensLabels[allergen] || allergen}
                              </span>
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}

export default function Menu() {
  const [expandedDish, setExpandedDish] = useState(null);
  const showFeste = useFesteAttive();
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isMobile, setIsMobile] = useState(false);

  // Immagini per lo slider
  const sliderImages = [
    '/assets/img_scelte/17.webp',
    '/assets/img_scelte/20.webp',
    '/assets/img_scelte/21.webp',
    '/assets/img_scelte/22.webp',
    '/assets/img_scelte/23.webp',
    '/assets/img_scelte/25.webp',
    '/assets/img_scelte/30.webp'
  ];

  // Immagini statiche
  const staticImages = [
    '/assets/img_scelte/19.webp',
    '/assets/img_scelte/32.webp'
  ];

  // Gestione responsive
  useEffect(() => {
    const checkMobile = () => {
      if (typeof window !== 'undefined') {
        setIsMobile(window.innerWidth <= 768);
      }
    };

    checkMobile();
    if (typeof window !== 'undefined') {
      window.addEventListener('resize', checkMobile);
      return () => window.removeEventListener('resize', checkMobile);
    }
  }, []);

  // Auto-avanzamento slider
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((currentSlide + 1) % sliderImages.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [currentSlide, sliderImages.length]);

  // Toggle espansione piatto
  const toggleDish = (id) => {
    setExpandedDish(expandedDish === id ? null : id);
  };

  return (
    <div className={styles.menuPage}>
      <Head>
        <title>Menu Ristorante Vistamare | Pesce Fresco Rosignano Solvay</title>
        <meta name="description" content="Scopri il menu del Ristorante Vistamare - Specialità di pesce fresco, crudi, primi e secondi piatti gourmet. Materie prime locali e stagionali." />
        <meta name="keywords" content="menu vistamare, menu pesce rosignano, piatti pesce toscana, crudi pesce, primi pesce, secondi pesce, menu ristorante" />
        <meta name="robots" content="index, follow" />
        <link rel="canonical" href="https://www.vistamarerosignano.it/menu/" />
        
        <meta property="og:title" content="Menu Ristorante Vistamare | Pesce Fresco" />
        <meta property="og:description" content="Menu con specialità di pesce fresco e cucina gourmet del Ristorante Vistamare" />
        <meta property="og:url" content="https://vistamarerosignano.it/menu" />
        
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Menu",
              "name": "Menu Ristorante Vistamare",
              "description": "Menu con specialità di pesce fresco",
              "hasMenuSection": [
                {
                  "@type": "MenuSection",
                  "name": "Crudi e Antipasti",
                  "description": "Selezione di crudi e antipasti di mare"
                },
                {
                  "@type": "MenuSection", 
                  "name": "Primi Piatti",
                  "description": "Primi piatti di pesce e pasta fresca"
                },
                {
                  "@type": "MenuSection",
                  "name": "Secondi Piatti", 
                  "description": "Secondi di pesce fresco del giorno"
                }
              ]
            })
          }}
        />
      </Head>
      <Header />

      {/* Fascia-link al Menu delle Feste */}
      <FesteBanner />

      {/* Sezione menu degustazione */}
      <section className={styles.degustazioneSection} style={{height: "600px"}}>
        <div className={styles.imagePart}>
          <img src="/assets/1.webp" alt="Menu degustazione" className={styles.degustazioneImage} />
        </div>
        <div className={styles.textPart} style={{backgroundColor: "transparent"}}>
          <div className={styles.boxDegustazione} style={{marginTop: "-1px"}}>
            <h2 
              className={styles.proposteTitle} 
              style={{
                color: "#04062d", 
                fontStyle: "italic",
                marginBottom: "2rem", 
                paddingTop: "3rem",
                fontSize: "clamp(1.2rem, 5vw, 3rem)"
              }}
            >
              "A mano libera"
            </h2>
            
            <ScrollReveal delay={100}>
              <p className={styles.degustazioneDescription} style={{color: "#04062d", marginTop: "0", paddingBottom: "1rem"}}>
              Menù degustazione di 6 passi a sorpresa dello chef.<br/>
              Si prega di comunicare in anticipo eventuali allergie o intolleranze,<br/>
              per poter offrire un percorso ottimale.<br/>
              Il menù degustazione viene servito per tutti i componenti del tavolo.
              </p>
            </ScrollReveal>
            <p className={styles.priceHighlight} style={{fontStyle: "italic"}}>90€ vini esclusi</p>
          </div>
        </div>
      </section>

      {/* Sezione abbinamento vini */}
      <section className={styles.paragraphSection} style={{marginTop: '-1px'}}>
        <ScrollReveal delay={200}>
          <p>
            <span style={{fontSize: '1.1em', fontWeight: 'bold'}}>Proposta di abbinamento vini</span>
            <br/>
            È possibile arricchire il percorso degustazione con la nostra proposta di abbinamento vini, studiata per valorizzare ogni portata.<br/>
            La selezione può variare quotidianamente in base al menù proposto e alla disponibilità delle etichette.<br/>
            "<span className={styles.highlight}>Da Nord a Sud</span>"
          </p>
        </ScrollReveal>
        <div className={styles.priceHighlight}>40€</div>
      </section>

      {/* Sezione galleria */}
      <section className={styles.gallerySection}>
        <div className={styles.galleryContainer}>
          {/* Immagini statiche a sinistra */}
          <div className={styles.staticImagesContainer}>
            {staticImages.map((image, index) => (
              <div key={index} className={styles.staticImageWrapper}>
                <img 
                  src={image} 
                  alt={`Immagine statica ${index + 1}`} 
                  className={styles.staticImage} 
                />
              </div>
            ))}
          </div>
          
          {/* Slider a destra */}
          <div className={styles.sliderContainer}>
            <div className={styles.slider}>
              {sliderImages.map((image, index) => (
                <div
                  key={index}
                  className={`${styles.slide} ${index === currentSlide ? styles.active : ''}`}
                >
                  <img 
                    src={image} 
                    alt={`Slide ${index + 1}`} 
                    className={styles.slideImage} 
                  />
                </div>
              ))}
              <button 
                className={styles.prevButton} 
                onClick={() => setCurrentSlide((currentSlide - 1 + sliderImages.length) % sliderImages.length)}
                aria-label="Slide precedente"
              >
                <span className={styles.arrow}>←</span>
              </button>
              <button 
                className={styles.nextButton} 
                onClick={() => setCurrentSlide((currentSlide + 1) % sliderImages.length)}
                aria-label="Slide successivo"
              >
                <span className={styles.arrow}>→</span>
              </button>
              <div className={styles.dots}>
                {sliderImages.map((_, index) => (
                  <button
                    key={index}
                    className={`${styles.dot} ${index === currentSlide ? styles.active : ''}`}
                    onClick={() => setCurrentSlide(index)}
                    aria-label={`Vai allo slide ${index + 1}`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Menu delle Feste (si nasconde da solo dopo FESTE_FINE) */}
      {showFeste && (
        <section id="menu-feste" className={styles.festeSection}>
          <div className={styles.festeIntro}>
            <h2 className={styles.festeTitle}>Menu delle Feste</h2>
            <p className={styles.festePeriodo}>{FESTE_PERIODO}</p>
          </div>
          <div className={styles.proposteList}>
            {Object.entries(menuFeste).map(([category, { title, dishes }], categoryIndex) => (
              <DishCategory
                key={category}
                title={title}
                dishes={dishes}
                categoryIndex={categoryIndex}
                expandedDish={expandedDish}
                onToggle={toggleDish}
              />
            ))}
          </div>
        </section>
      )}

      {/* Elenco delle proposte */}
      <section className={styles.proposteSection}>
        <h2 className={styles.proposteTitle}>Menu "À la carte"</h2>
        <div className={styles.proposteList}>
          {Object.entries(menuData).map(([category, { title, dishes }], categoryIndex) => (
            <DishCategory
              key={category}
              title={title}
              dishes={dishes}
              categoryIndex={categoryIndex}
              expandedDish={expandedDish}
              onToggle={toggleDish}
            />
          ))}
        </div>

        {/* Service Items Section */}
        <div className={styles.serviceSection}>
          {serviceItems.map((item, index) => (
            <div key={index} className={styles.serviceItem}>
              <span className={styles.serviceName}>{item.name}</span>
              <span className={styles.servicePrice}>{item.price}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Sezione Gift Card */}
       <section className={styles.giftCardSection}>
        <h2 className={styles.giftCardTitle}>Regala un'Esperienza</h2>
        <ScrollReveal delay={300}>
          <p className={styles.menuDescription}>
            Dona un'esperienza <span className={styles.highlight}>indimenticabile</span> con una gift card del Ristorante Vistamare.
            <br />
            Le nostre gift card possono essere utilizzate per una <span className={styles.highlight}>cena completa</span>.
            <br />
            Per maggiori informazioni, contattaci al <span className={styles.highlight}>0586 762289</span> o via email a <span className={styles.highlight}>vistamarerosignano@gmail.com</span>
          </p>
        </ScrollReveal>
      </section>

      <Footer />
    </div>
  );
} 