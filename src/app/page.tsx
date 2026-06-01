"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactCenter from '@/components/sections/contact/ContactCenter';
import FaqBase from '@/components/sections/faq/FaqBase';
import FeatureCardTwentyFive from '@/components/sections/feature/FeatureCardTwentyFive';
import FooterLogoReveal from '@/components/sections/footer/FooterLogoReveal';
import HeroBillboardGallery from '@/components/sections/hero/HeroBillboardGallery';
import MetricSplitMediaAbout from '@/components/sections/about/MetricSplitMediaAbout';
import NavbarStyleCentered from '@/components/navbar/NavbarStyleCentered/NavbarStyleCentered';
import PricingCardNine from '@/components/sections/pricing/PricingCardNine';
import ProductCardFour from '@/components/sections/product/ProductCardFour';
import SocialProofOne from '@/components/sections/socialProof/SocialProofOne';
import TestimonialCardThirteen from '@/components/sections/testimonial/TestimonialCardThirteen';
import { Cog, Lightbulb, Sparkles } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="shift-hover"
        defaultTextAnimation="entrance-slide"
        borderRadius="soft"
        contentWidth="small"
        sizing="mediumSizeLargeTitles"
        background="grid"
        cardStyle="glass-elevated"
        primaryButtonStyle="radial-glow"
        secondaryButtonStyle="layered"
        headingFontWeight="normal"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarStyleCentered
      navItems={[
        {
          name: "Home",
          id: "#home",
        },
        {
          name: "About",
          id: "#about",
        },
        {
          name: "Features",
          id: "#features",
        },
        {
          name: "Services",
          id: "#services",
        },
        {
          name: "Pricing",
          id: "#pricing",
        },
        {
          name: "Testimonials",
          id: "#testimonials",
        },
        {
          name: "Contact",
          id: "#contact",
        },
      ]}
      button={{
        text: "Book Now",
        href: "#contact",
      }}
      brandName="Stabilimento Tivoli"
    />
  </div>

  <div id="home" data-section="home">
      <HeroBillboardGallery
      background={{
        variant: "plain",
      }}
      title="Benvenuti al Paradiso: Stabilimento Balneare Tivoli"
      description="Scopri un'esperienza balneare senza precedenti, arricchita da consulenza AI personalizzata, animazioni coinvolgenti e automazioni intelligenti per la tua massima tranquillità e divertimento."
      buttons={[
        {
          text: "Esplora i Servizi",
          href: "#services",
        },
        {
          text: "Parla con AI Assistant",
          href: "#contact",
        },
      ]}
      mediaItems={[
        {
          imageSrc: "http://img.b2bpic.net/free-photo/clear-water-surface_1203-1716.jpg?_wi=1",
          imageAlt: "Panorama mozzafiato del litorale al tramonto, con ombrelloni e lettini lussuosi",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/setting-banquet-food-empty-elegant_1203-5687.jpg?_wi=1",
          imageAlt: "Vista aerea di uno stabilimento balneare ben organizzato con file di ombrelloni colorati",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/beautiful-shot-ocean-sea-coast-with-wooden-small-bridge-blue-sky_181624-47968.jpg?_wi=1",
          imageAlt: "Una persona che si rilassa su una sedia a sdraio in spiaggia, leggendo un libro",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/couple-love-white-clothes-walking-beach-full-lenght_273443-3568.jpg",
          imageAlt: "Coppia che passeggia sulla spiaggia al tramonto, un'immagine romantica e serena",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/glass-frozen-blue-drink-with-straw_23-2148145446.jpg",
          imageAlt: "Un vivace bar sulla spiaggia con cocktail colorati e un'atmosfera estiva",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/two-women-swinging-swing-beach-sea-beach-vacation-with-friend_169016-67523.jpg",
          imageAlt: "Bambini che giocano sulla sabbia, costruendo castelli, simbolo di divertimento in famiglia",
        },
      ]}
      mediaAnimation="opacity"
    />
  </div>

  <div id="about" data-section="about">
      <MetricSplitMediaAbout
      useInvertedBackground={false}
      title="Stabilimento Tivoli: L'Eleganza Incontra l'Innovazione"
      description="Da decenni, Stabilimento Tivoli ridefinisce il concetto di vacanza al mare. Con un'eredità di ospitalità e un occhio rivolto al futuro, integriamo ora l'intelligenza artificiale per offrirti un servizio ancora più personalizzato ed efficiente. Goditi il lusso discreto, la bellezza naturale e la tecnologia che anticipa ogni tuo desiderio. Siamo più di una spiaggia; siamo la tua esperienza estiva su misura."
      metrics={[
        {
          value: "30+",
          title: "Anni di Eccellenza",
        },
        {
          value: "100%",
          title: "Soddisfazione Clienti",
        },
        {
          value: "AI",
          title: "Assistenza Intelligente",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/wooden-jetty-luxury-resort-baa-atoll-maldives_505751-5676.jpg"
      imageAlt="Un elegante stabilimento balneare con architettura moderna e vista mare."
      mediaAnimation="slide-up"
      metricsAnimation="blur-reveal"
    />
  </div>

  <div id="features" data-section="features">
      <FeatureCardTwentyFive
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={true}
      features={[
        {
          title: "Assistente AI Personalizzato",
          description: "Chiedi consigli, prenota servizi o scopri eventi con il nostro assistente virtuale, sempre disponibile per personalizzare la tua giornata in spiaggia.",
          icon: Lightbulb,
          mediaItems: [
            {
              imageSrc: "http://img.b2bpic.net/free-photo/japanese-subway-system-display-screen-passenger-information_23-2148954876.jpg",
              imageAlt: "Interfaccia olografica di un assistente AI futuristico.",
            },
            {
              imageSrc: "http://img.b2bpic.net/free-photo/trendy-businessman-hall-with-gadget_23-2147689166.jpg",
              imageAlt: "Interfaccia olografica di un assistente AI futuristico.",
            },
          ],
          imageSrc: "http://img.b2bpic.net/free-photo/clear-water-surface_1203-1716.jpg?_wi=2",
          imageAlt: "futuristic AI interface holographic assistant",
        },
        {
          title: "Automazioni Intelligenti",
          description: "Dalla prenotazione dell'ombrellone al servizio di ristorazione, le nostre automazioni garantiscono un'esperienza fluida e senza attese, lasciandoti più tempo per rilassarti.",
          icon: Cog,
          mediaItems: [
            {
              imageSrc: "http://img.b2bpic.net/free-photo/group-diverse-people-using-smartphones_53876-20878.jpg",
              imageAlt: "Sistema di prenotazione automatizzato su tablet.",
            },
            {
              imageSrc: "http://img.b2bpic.net/free-photo/person-playing-sudoku-game-tablet_23-2149072646.jpg",
              imageAlt: "Sistema di prenotazione automatizzato su tablet.",
            },
          ],
          imageSrc: "http://img.b2bpic.net/free-photo/setting-banquet-food-empty-elegant_1203-5687.jpg?_wi=2",
          imageAlt: "futuristic AI interface holographic assistant",
        },
        {
          title: "Animazioni Coinvolgenti",
          description: "Immergiti in un ambiente dinamico con animazioni visive che migliorano l'atmosfera, dagli effetti luminosi serali ai display interattivi per informazioni e intrattenimento.",
          icon: Sparkles,
          mediaItems: [
            {
              imageSrc: "http://img.b2bpic.net/free-photo/serious-call-center-worker-with-headset-laptop_74855-3081.jpg",
              imageAlt: "Animazioni visive che migliorano l'atmosfera in spiaggia.",
            },
            {
              imageSrc: "http://img.b2bpic.net/free-photo/high-angle-employees-using-tablet_23-2148339334.jpg",
              imageAlt: "Animazioni visive che migliorano l'atmosfera in spiaggia.",
            },
          ],
          imageSrc: "http://img.b2bpic.net/free-photo/beautiful-shot-ocean-sea-coast-with-wooden-small-bridge-blue-sky_181624-47968.jpg?_wi=2",
          imageAlt: "futuristic AI interface holographic assistant",
        },
      ]}
      title="Potenzia la Tua Esperienza Balneare con l'IA"
      description="Allo Stabilimento Tivoli, l'innovazione è al servizio del tuo relax. Il nostro assistente AI ti guida, le automazioni ottimizzano e le animazioni arricchiscono ogni momento della tua giornata."
    />
  </div>

  <div id="services" data-section="services">
      <ProductCardFour
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="uniform-all-items-equal"
      useInvertedBackground={false}
      products={[
        {
          id: "sunbed",
          name: "Lettini e Ombrelloni",
          price: "Da €15/giorno",
          variant: "Comfort Classico",
          imageSrc: "http://img.b2bpic.net/free-photo/beautiful-umbrella-chair-around-beach-sea-ocean-with-blue-sky-travel_74190-9238.jpg",
          imageAlt: "Lettino di lusso con ombrellone sulla sabbia dorata.",
        },
        {
          id: "parasol",
          name: "Area Ombrelloni Premium",
          price: "Da €25/giorno",
          variant: "Privacy e Spazio",
          imageSrc: "http://img.b2bpic.net/free-photo/background-with-japanese-traditional-wagasa-umbrella_23-2149661114.jpg",
          imageAlt: "Grande ombrellone da spiaggia che offre ampia ombra.",
        },
        {
          id: "cabana",
          name: "Cabana Private",
          price: "Da €80/giorno",
          variant: "Lusso Esclusivo",
          imageSrc: "http://img.b2bpic.net/free-photo/balcony-tropical-island-chair-living_1203-4513.jpg",
          imageAlt: "Elegante cabana privata con tende e lettini.",
        },
        {
          id: "restaurant",
          name: "Ristorante Gourmet",
          price: "Menu à la carte",
          variant: "Sapori Mediterranei",
          imageSrc: "http://img.b2bpic.net/free-photo/fried-beef-wooden-board_140725-741.jpg",
          imageAlt: "Piatti gourmet serviti in un elegante ristorante sulla spiaggia.",
        },
        {
          id: "watersports",
          name: "Sport Acquatici",
          price: "Su richiesta",
          variant: "Adrenalina e Divertimento",
          imageSrc: "http://img.b2bpic.net/free-photo/boat-water_1308-41470.jpg",
          imageAlt: "Persone che fanno kayak in un mare cristallino.",
        },
        {
          id: "events",
          name: "Eventi Esclusivi",
          price: "Personalizzato",
          variant: "Celebrazioni Speciali",
          imageSrc: "http://img.b2bpic.net/free-photo/wooden-plank-with-beach-party-elements_23-2147642616.jpg",
          imageAlt: "Allestimento elegante per un evento privato in spiaggia al tramonto.",
        },
      ]}
      title="I Nostri Esclusivi Servizi Balneari"
      description="Dall'ombrellone al gourmet, ogni dettaglio è curato per offrirti un soggiorno indimenticabile al Stabilimento Tivoli."
    />
  </div>

  <div id="pricing" data-section="pricing">
      <PricingCardNine
      animationType="scale-rotate"
      textboxLayout="default"
      useInvertedBackground={true}
      plans={[
        {
          id: "daily",
          title: "Pass Giornaliero Standard",
          price: "€30",
          period: "/giorno",
          features: [
            "Accesso alla spiaggia",
            "1 Ombrellone e 2 Lettini",
            "Wi-Fi gratuito",
            "Consulenza AI base",
          ],
          button: {
            text: "Seleziona",
            href: "#contact",
          },
          imageSrc: "http://img.b2bpic.net/free-photo/portrait-young-asian-woman-relax-smile-happy-around-swimming-pool-hotel-resort_74190-8851.jpg",
          imageAlt: "Immagine del pass giornaliero standard.",
        },
        {
          id: "weekly-premium",
          title: "Pacchetto Settimanale Premium",
          price: "€180",
          period: "/settimana",
          features: [
            "Accesso prioritario",
            "Area Premium (1 Ombrellone e 2 Lettini)",
            "Sconti Ristorante",
            "Assistente AI avanzato",
          ],
          button: {
            text: "Seleziona",
            href: "#contact",
          },
          imageSrc: "http://img.b2bpic.net/free-photo/businesswoman-s-hand-checking-list-restaurant_23-2147970868.jpg",
          imageAlt: "Immagine del pacchetto settimanale premium.",
        },
        {
          id: "vip-season",
          title: "Abbonamento VIP Stagionale",
          price: "€999",
          period: "/stagione",
          features: [
            "Accesso illimitato a tutte le aree",
            "Cabana Privata (su prenotazione)",
            "Servizio in spiaggia dedicato",
            "Consulenza AI e Automazioni complete",
          ],
          button: {
            text: "Seleziona",
            href: "#contact",
          },
          imageSrc: "http://img.b2bpic.net/free-photo/family-four-beach_1398-4716.jpg",
          imageAlt: "Immagine dell'abbonamento VIP stagionale.",
        },
      ]}
      title="Scegli il Tuo Pacchetto Perfetto"
      description="Dai pass giornalieri alle esperienze premium, abbiamo un'opzione per ogni esigenza. Approfitta dei nostri servizi con la massima flessibilità."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardThirteen
      textboxLayout="default"
      useInvertedBackground={false}
      testimonials={[
        {
          id: "1",
          name: "Sofia Rossi",
          handle: "@sofia.travels",
          testimonial: "Un'oasi di pace! L'assistente AI ha reso la prenotazione e il servizio in spiaggia incredibilmente facili. Torneremo sicuramente!",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/portrait-beautiful-young-asian-woman-happy-smile-relax-around-neary-beach-sea_74190-8206.jpg",
          imageAlt: "Ritratto di Sofia Rossi, una donna felice che sorride in spiaggia.",
        },
        {
          id: "2",
          name: "Marco Bianchi",
          handle: "@marco.vacanza",
          testimonial: "Lo Stabilimento Tivoli ha superato ogni aspettativa. L'integrazione AI è un tocco di classe che fa la differenza. Servizio impeccabile e atmosfera rilassante.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/young-beautiful-hipster-couple-love-tropical-beach-taking-selfie-photo-smartphone-sunglasses-stylish-outfit-summer-vacation-having-fun-smiling-happy-colorful-positive-emotion_285396-6010.jpg",
          imageAlt: "Ritratto di Marco Bianchi, un uomo che si gode la vacanza in un resort.",
        },
        {
          id: "3",
          name: "Giulia & Luca",
          handle: "@giulialuca.adventures",
          testimonial: "Abbiamo adorato ogni momento. Le automazioni hanno reso tutto così semplice, e l'ambiente è curato nei minimi dettagli. Consigliatissimo per le famiglie!",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/vacation-mediterranean-resorts-islands-mother-carrying-her-daughter-her-back-walk-sandy-beach-happy-chinese-mother-her-daughter-banner-with-copy-space-mothers-day_166373-9566.jpg",
          imageAlt: "Ritratto di Giulia e Luca, una coppia felice in spiaggia al tramonto.",
        },
        {
          id: "4",
          name: "Alessandro Conti",
          handle: "@conti.luxury",
          testimonial: "Professionalità e innovazione. L'AI assistant è stato un valore aggiunto, fornendo risposte immediate e suggerimenti perfetti. Il mio nuovo stabilimento preferito.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/couple-relaxing-beach-vacation_23-2149369724.jpg",
          imageAlt: "Ritratto di Alessandro Conti, un uomo che si rilassa su un lettino in spiaggia.",
        },
        {
          id: "5",
          name: "Elena Ferrari",
          handle: "@elena.relax",
          testimonial: "Il mix tra la bellezza naturale della spiaggia e la tecnologia moderna è perfetto. Ogni mia richiesta è stata gestita con efficienza e un sorriso. Semplicemente divino!",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/young-woman-bathrobe-drinking-coffee-by-pool_1303-21593.jpg",
          imageAlt: "Ritratto di Elena Ferrari, una donna che si gode un trattamento spa in un resort sulla spiaggia.",
        },
      ]}
      showRating={true}
      title="Cosa Dicono i Nostri Ospiti"
      description="La soddisfazione dei nostri visitatori è la nostra priorità. Leggi le loro esperienze e scopri perché scelgono Stabilimento Tivoli."
    />
  </div>

  <div id="social-proof" data-section="social-proof">
      <SocialProofOne
      textboxLayout="default"
      useInvertedBackground={true}
      names={[
        "Luxury Travel Co.",
        "Green Beach Alliance",
        "Gourmet Delights Catering",
        "AquaSport Adventures",
        "Coastline Living Magazine",
        "Eventi Perfetti",
        "Ente del Turismo Locale",
      ]}
      title="I Nostri Partner di Eccellenza"
      description="Collaboriamo con i migliori per garantire un'esperienza di alta qualità in ogni aspetto del tuo soggiorno."
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqBase
      textboxLayout="default"
      useInvertedBackground={false}
      faqs={[
        {
          id: "faq-1",
          title: "Come funziona l'assistente AI per le prenotazioni?",
          content: "Il nostro assistente AI ti permette di prenotare ombrelloni, lettini, tavoli al ristorante e attività direttamente tramite chat o vocalmente. Ti guiderà passo dopo passo e ti offrirà consigli personalizzati in base alle tue preferenze.",
        },
        {
          id: "faq-2",
          title: "Posso personalizzare la mia esperienza con l'AI?",
          content: "Assolutamente sì! L'AI impara dalle tue interazioni e preferenze per offrirti raccomandazioni su misura, dagli eventi in spiaggia ai piatti del ristorante, assicurandoti un soggiorno unico.",
        },
        {
          id: "faq-3",
          title: "Quali tipi di animazioni sono presenti in spiaggia?",
          content: "Offriamo una varietà di animazioni visive e interattive, tra cui effetti luminosi serali, proiezioni artistiche e display informativi dinamici, pensati per creare un'atmosfera magica e coinvolgente.",
        },
        {
          id: "faq-4",
          title: "È necessario prenotare in anticipo l'ombrellone?",
          content: "Consigliamo vivamente la prenotazione anticipata, soprattutto durante l'alta stagione, per garantirti il posto migliore. Puoi farlo facilmente tramite il nostro sistema di automazione online o chiedendo all'AI assistant.",
        },
        {
          id: "faq-5",
          title: "Ci sono opzioni per eventi privati o feste?",
          content: "Sì, lo Stabilimento Tivoli è il luogo ideale per ospitare eventi privati, feste e matrimoni. Contattaci per discutere le tue esigenze e creeremo un'esperienza su misura per te.",
        },
      ]}
      title="Domande Frequenti"
      description="Hai domande sui nostri servizi, l'integrazione AI o le prenotazioni? Trova le risposte qui o chiedi al nostro assistente virtuale."
      faqsAnimation="slide-up"
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactCenter
      useInvertedBackground={true}
      background={{
        variant: "plain",
      }}
      tag="Contattaci"
      title="Parla con Noi o Chiedi all'Assistente AI"
      description="Hai domande, suggerimenti o vuoi prenotare un'esperienza indimenticabile? Siamo qui per aiutarti. Invia un messaggio o lasciati guidare dal nostro assistente AI per risposte immediate."
      inputPlaceholder="La tua email"
      buttonText="Invia Messaggio"
      termsText="Cliccando su Invia Messaggio, accetti i nostri Termini e Condizioni."
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterLogoReveal
      logoText="Stabilimento Tivoli"
      leftLink={{
        text: "Privacy Policy",
        href: "#",
      }}
      rightLink={{
        text: "Termini di Servizio",
        href: "#",
      }}
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
