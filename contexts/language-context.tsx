"use client"

import { createContext, useContext, useState, useEffect, ReactNode } from 'react'

export type Language = 'fr' | 'en' | 'ar'

interface LanguageContextType {
  language: Language
  setLanguage: (lang: Language) => void
  t: (key: string) => string
  dir: 'ltr' | 'rtl'
}

const translations: Record<Language, Record<string, string>> = {
  fr: {
    // Intro
    "welcome": "Bienvenue",
    "digital_concierge": "Votre Concierge Digital",
    
    // Services Menu
    "rooms": "Hébergement",
    "rooms_desc": "Suites & Chambres de luxe",
    "dining": "Gastronomie",
    "dining_desc": "Restaurants & Bars",
    "spa": "Spa & Bien-être",
    "spa_desc": "Détente & Soins",
    "discover": "Navigator",
    "discover_desc": "Attractions locales",
    "services": "Services",
    "services_desc": "Conciergerie 24/7",
    "activities": "Activités",
    "activities_desc": "Sport & Loisirs",
    "contact": "Contact",
    "contact_desc": "Nous joindre",
    "reviews": "Avis",
    "reviews_desc": "Témoignages clients",
    
    // Rooms Section
    "our_rooms": "Nos Chambres & Suites",
    "rooms_intro": "Découvrez nos hébergements de luxe avec vue sur Tlemcen",
    "per_night": "/nuit",
    "book_now": "Réserver Maintenant",
    "view_details": "Voir détails",
    "standard_amenities": "Équipements Standard",
    "free_wifi": "WiFi Gratuit",
    "smart_tv": "Smart TV",
    "coffee_machine": "Machine à café",
    "luxury_bathroom": "Salle de bain luxe",
    "persons": "pers.",
    
    // Room Names & Descriptions
    "royal_suite": "Suite Royale",
    "royal_suite_desc": "800m² de pur luxe avec terrasse panoramique offrant une vue imprenable sur les montagnes de Tlemcen.",
    "mirage_suite": "Suite Mirage",
    "mirage_suite_desc": "Design moderne et confort inégalé dans un espace de 120m² avec salon séparé.",
    "deluxe_room": "Chambre Deluxe",
    "deluxe_room_desc": "L'alliance parfaite entre tradition algérienne et modernité dans 45m² de confort.",
    "family_suite": "Suite Familiale",
    "family_suite_desc": "Espace généreux de 200m² idéal pour les familles avec deux chambres communicantes.",
    
    // Room Features
    "panoramic_view": "Vue panoramique",
    "private_jacuzzi": "Jacuzzi privé",
    "butler_service": "Butler service",
    "private_balcony": "Balcon privé",
    "premium_minibar": "Minibar premium",
    "king_size_bed": "Lit King size",
    "garden_view": "Vue jardin",
    "lounge_area": "Coin salon",
    "room_service_24h": "Room service 24h",
    "two_bedrooms": "2 chambres",
    "equipped_kitchen": "Cuisine équipée",
    "play_area": "Aire de jeux",
    
    // Dining Section
    "our_restaurants": "Expériences Culinaires",
    "dining_intro": "Une symphonie de saveurs algériennes et internationales",
    "reserve": "Réserver",
    "menu": "Menu",
    "room_service_24_24": "Room Service 24h/24",
    "room_service_info": "Profitez de notre service en chambre disponible à toute heure. Appelez le 9 depuis votre chambre.",
    "view_room_service_menu": "Voir le Menu Room Service",
    
    // Restaurant Names & Info
    "arabesque": "Arabesque",
    "arabesque_desc": "Découvrez les saveurs authentiques de la gastronomie orientale dans un cadre élégant.",
    "albustan_desc": "Dégustez notre buffet international aux influences méditerranéennes, proposant des spécialités du monde entier.",
    "rooftop_desc": "Savourez une cuisine orientale raffinée sur notre terrasse avec une vue imprenable sur les jardins luxuriants.",
    "hawzi_desc": "Un bar moderne offrant des cocktails exclusifs dans une décoration chaleureuse et contemporaine.",
    "alcazar_desc": "Un bar élégant proposant nos cocktails signature et une sélection d'entrées (starters) pour partager de bons moments.",
    "arabesque_specialty": "Couscous Royal • Tajine • Méchoui",
    "al_bustan": "Al Bustan",
    "international_buffet": "Buffet International",
    "al_bustan_specialty": "Petit-déjeuner • Brunch • Déjeuner",
    "le_jardin": "Le Jardin",
    "mediterranean_cuisine": "Cuisine Méditerranéenne",
    "le_jardin_desc": "Savourez des plats méditerranéens frais dans notre terrasse avec vue sur les jardins luxuriants.",
    "le_jardin_specialty": "Grillades • Poissons • Salades",
    "lounge_bar": "Lounge Bar",
    "cocktail_bar": "Bar à Cocktails",
    "lounge_bar_desc": "Détendez-vous avec nos cocktails signature et une sélection de thés marocains dans une ambiance feutrée.",
    "lounge_bar_specialty": "Cocktails • Thés • Pâtisseries",
    "floor": "Étage",
    "ground_floor": "Rez-de-chaussée",
    "terrace": "Terrasse",
    "lobby": "Lobby",
    
    // Spa Section
    "spa_wellness": "Wellness & Spa",
    "spa_intro": "Un sanctuaire de paix et de sérénité",
    "book_treatment": "Réserver ce Soin",
    "spa_hours": "Horaires du Spa",
    "monday_friday": "Lundi - Vendredi",
    "saturday_sunday": "Samedi - Dimanche",
    
    // Spa Facilities
    "indoor_pool": "Piscine Intérieure",
    "heated_28": "Chauffée à 28°C",
    "sauna": "Sauna",
    "finnish": "Finlandais",
    "jacuzzi": "Jacuzzi",
    "whirlpool": "Bain à remous",
    "fitness_room": "Salle de Fitness",
    "modern_equipment": "Équipements modernes",
    
    // Spa Treatments
    "traditional_hammam": "Hammam Traditionnel",
    "hammam_desc": "Vivez l'expérience authentique du hammam algérien avec gommage au savon noir et ghassoul.",
    "oriental_massage": "Massage Oriental",
    "massage_desc": "Un voyage sensoriel aux huiles d'argan et de rose pour une détente absolue.",
    "premium_facial": "Soin Visage Premium",
    "facial_desc": "Révélez l'éclat de votre peau avec notre soin signature aux actifs méditerranéens.",
    "royal_ritual": "Rituel Royal",
    "ritual_desc": "Notre expérience ultime combinant hammam, gommage, enveloppement et massage.",
    
    // Discover Section
    "discover_tlemcen": "Navigator Tlemcen",
    "discover_intro": "La perle du Maghreb vous attend",
    "tlemcen_description": "Tlemcen, surnommée la \"Perle du Maghreb\", vous invite à découvrir son patrimoine exceptionnel, ses paysages à couper le souffle et son artisanat millénaire.",
    "organize_visit": "Organiser une Visite",
    "excursion_service": "Service Excursions",
    "excursion_info": "Notre équipe de conciergerie organise des excursions personnalisées avec guide privé et transport.",
    "contact_concierge": "Contacter le Concierge",
    
    // Attraction Categories
    "heritage": "Patrimoine",
    "nature": "Nature",
    "history": "Histoire",
    "culture": "Culture",
    
    // Attractions
    "great_mosque": "Grande Mosquée de Tlemcen",
    "great_mosque_desc": "Chef-d'œuvre de l'architecture almoravide du XIe siècle, classée au patrimoine mondial.",
    "beni_add_caves": "Grottes de Beni Add",
    "caves_desc": "Découvrez ces grottes spectaculaires parmi les plus belles d'Afrique du Nord.",
    "mechouar_palace": "Palais El Mechouar",
    "mechouar_desc": "Ancien palais royal des Zianides, témoin de la grandeur de Tlemcen médiévale.",
    "lalla_setti": "Plateau de Lalla Setti",
    "lalla_setti_desc": "Point de vue panoramique offrant une vue imprenable sur toute la ville et ses environs.",
    "medina": "Médina de Tlemcen",
    "medina_desc": "Flânez dans les ruelles historiques et découvrez l'artisanat local traditionnel.",
    "mansourah": "Mansourah",
    "mansourah_desc": "Vestiges impressionnants de la cité mérinide avec son minaret emblématique de 38 mètres.",
    
    // Services Section
    "hotel_services": "Services Conciergerie",
    "services_intro": "À votre service 24h/24",
    "valet_parking": "Voiturier & Parking",
    "valet_desc": "Service de voiturier disponible 24h/24. Parking sécurisé couvert gratuit pour nos hôtes.",
    "request_valet": "Demander le voiturier",
    "laundry_service": "Pressing & Blanchisserie",
    "laundry_desc": "Service express disponible. Retrait avant 10h pour livraison le jour même.",
    "order": "Commander",
    "babysitting": "Service Baby-sitting",
    "babysitting_desc": "Personnel qualifié pour garder vos enfants pendant que vous profitez de votre séjour.",
    "book": "Réserver",
    "business_center": "Business Center",
    "business_desc": "Salles de réunion équipées, impression, fax et secrétariat disponibles.",
    "book_room": "Réserver une salle",
    "airport_transfer": "Transfert Aéroport",
    "transfer_desc": "Navette privée vers l'aéroport de Tlemcen-Zenata (30 min). Réservation recommandée.",
    "book_transfer": "Réserver un transfert",
    "gift_shop": "Boutique Cadeaux",
    "gift_desc": "Artisanat local, souvenirs et produits de luxe. Ouverte de 9h à 21h.",
    "view_shop": "Voir la boutique",
    "premium_wifi": "WiFi Premium",
    "wifi_desc": "Connexion haut débit gratuite dans tout l'hôtel. Support technique disponible.",
    "get_code": "Obtenir le code",
    "safe_deposit": "Coffre-fort",
    "safe_desc": "Coffres-forts individuels dans chaque chambre et à la réception.",
    "assistance": "Assistance",
    "concierge_desk": "Conciergerie",
    "call_from_room": "Appelez le 0 depuis votre chambre",
    "reception_24h": "Réception 24h/24",
    "at_your_service": "À votre service jour et nuit",
    "main_lobby": "Lobby Principal",
    
    // Activities Section
    "activities_title": "Activités & Événements",
    "activities_intro": "Des expériences inoubliables",
    "yoga_class": "Cours de Yoga",
    "yoga_desc": "Séance de yoga matinale sur notre terrasse panoramique avec vue sur les montagnes.",
    "every_day": "Tous les jours",
    "aquagym": "Aquagym",
    "aquagym_desc": "Cours d'aquagym dynamique dans notre piscine intérieure chauffée.",
    "mon_wed_fri": "Lun, Mer, Ven",
    "fitness_club": "Fitness Club",
    "fitness_club_desc": "Salle de sport équipée avec coach personnel disponible sur demande.",
    "free_access": "Accès libre",
    "unlimited": "Illimité",
    "music_nights": "Soirées Musicales",
    "music_desc": "Musique live au Lounge Bar chaque week-end avec artistes locaux.",
    "fri_sat": "Ven & Sam",
    "register": "S'inscrire",
    "upcoming_events": "Événements à Venir",
    "gala_dinner": "Dîner de Gala",
    "gala_desc": "Soirée exceptionnelle avec menu gastronomique et orchestre",
    "pastry_workshop": "Atelier Pâtisserie",
    "pastry_desc": "Apprenez les secrets de la pâtisserie algérienne",
    "wellness_day": "Journée Bien-être",
    "wellness_desc": "Forfait spa complet à prix spécial",
    "apr": "Avr",
    "may": "Mai",
    
    // NEW ONES
    "pilates": "Cours de Pilates",
    "pilates_desc": "Renforcez vos muscles en profondeur avec nos cours de Pilates adaptés à tous niveaux.",
    "tennis": "Tennis (Location de Matériel)",
    "tennis_desc": "Profitez de nos courts de tennis. Raquettes et balles sont disponibles à la location.",
    "body_summer": "Coaching Body Summer",
    "body_summer_desc": "Programme d'entraînement intensif avec un coach personnel pour préparer votre été.",
    "danse_orientale": "Danse Orientale",
    "danse_orientale_desc": "Apprenez les mouvements envoûtants de la danse orientale avec nos instructeurs expérimentés.",
    "massage_cranien": "Massage Crânien/visage",
    "massage_cranien_desc": "Détente crâne et aide à l’éclat du visage avec des manœuvres anti-âge.",
    "el_ourit": "Cascades d'El Ourit",
    "el_ourit_desc": "Des cascades naturelles spectaculaires nichées dans un paysage montagneux, offrant un lieu parfait pour se ressourcer.",
    "sidi_boumediene": "Complexe de Sidi Boumediene",
    "sidi_boumediene_desc": "Site exceptionnel abritant la mosquée et le mausolée du saint patron mystique de Tlemcen, chef-d'œuvre andalou.",
    "honaine": "Port de Honaine",
    "honaine_desc": "Ancienne cité portuaire riche en histoire (fondée par les Almohades) offrant de superbes paysages côtiers et plages de sable.",
    
    // Custom Additions
    "five_star_hotel": "Hôtel 5 Étoiles",
    "gastronomie_orientale": "Gastronomie orientale",
    "etage_1": "Étage 1",
    "etage_2": "Étage 2",
    "etage_3": "Étage 3",
    "houmus_harira": "Houmus • Harira • Cocktails",
    "petit_dej_dej_diner": "Petit-déjeuner • Déjeuner • Dîner",
    "cuisine_orientale": "Cuisine Orientale",
    "bar_cocktails": "Bar à Cocktails",
    "terrasse_lobby": "Terrasse and Lobby",
    "grillades_cocktails": "Grillades • Cocktails • Thés",

    
    // Contact Section
    "contact_us": "Contactez-Nous",
    "contact_intro": "Nous sommes à votre écoute",
    "phone": "Téléphone",
    "reception_24_24": "Réception 24h/24",
    "response_2h": "Réponse sous 2h",
    "email": "Email",
    "address": "Adresse",
    "hours": "Horaires",
    "at_service": "À votre service",
    "send_message": "Envoyez-nous un Message",
    "team_response": "Notre équipe vous répondra rapidement",
    "full_name": "Nom complet",
    "your_name": "Votre nom",
    "room_number": "Numéro de chambre",
    "ex_room": "Ex: 304",
    "your_email": "votre@email.com",
    "telephone": "Téléphone",
    "subject": "Objet",
    "how_can_help": "Comment pouvons-nous vous aider ?",
    "message": "Message",
    "describe_request": "Décrivez votre demande...",
    "send_the_message": "Envoyer le Message",
    "emergency": "Urgence ?",
    "emergency_info": "Contactez la réception au",
    "from_your_room": "depuis votre chambre",
    "medical_security": "Service médical et sécurité disponibles 24h/24",
    
    // Reviews Section
    "guest_reviews": "Votre Avis",
    "reviews_intro": "Aidez-nous à améliorer votre expérience",
    "based_on_reviews": "Basé sur 342 avis vérifiés",
    "share_experience": "Partagez Votre Expérience",
    "your_rating": "Votre note",
    "name": "Nom",
    "your_review": "Votre avis",
    "tell_us_stay": "Racontez-nous votre séjour...",
    "publish_review": "Publier mon Avis",
    "recent_reviews": "Avis Récents",
    "helpful": "Utile",
    
    // Review Comments
    "review_1_name": "Ahmed B.",
    "review_1_date": "Mars 2026",
    "review_1_comment": "Un séjour exceptionnel ! Le personnel est aux petits soins et la vue depuis notre suite était à couper le souffle. Le spa est un véritable havre de paix.",
    "review_2_name": "Marie L.",
    "review_2_date": "Février 2026",
    "review_2_comment": "Le restaurant Arabesque propose une cuisine algérienne authentique et raffinée. Le service en chambre est impeccable. Je recommande vivement !",
    "review_3_name": "Karim M.",
    "review_3_date": "Janvier 2026",
    "review_3_comment": "Très bel hôtel avec un emplacement idéal pour découvrir Tlemcen. Les excursions organisées par l'hôtel sont très bien préparées.",
    
    // Common
    "close": "Fermer",
    "back": "Retour",
    "loading": "Chargement...",
    "min": "min",
  },
  
  en: {
    // Intro
    "welcome": "Welcome",
    "digital_concierge": "Your Digital Concierge",
    
    // Services Menu
    "rooms": "Accommodation",
    "rooms_desc": "Luxury Suites & Rooms",
    "dining": "Dining",
    "dining_desc": "Restaurants & Bars",
    "spa": "Spa & Wellness",
    "spa_desc": "Relaxation & Treatments",
    "discover": "Navigator",
    "discover_desc": "Local Attractions",
    "services": "Services",
    "services_desc": "24/7 Concierge",
    "activities": "Activities",
    "activities_desc": "Sports & Leisure",
    "contact": "Contact",
    "contact_desc": "Get in Touch",
    "reviews": "Reviews",
    "reviews_desc": "Guest Testimonials",
    
    // Rooms Section
    "our_rooms": "Our Rooms & Suites",
    "rooms_intro": "Discover our luxury accommodations with views of Tlemcen",
    "per_night": "/night",
    "book_now": "Book Now",
    "view_details": "View Details",
    "standard_amenities": "Standard Amenities",
    "free_wifi": "Free WiFi",
    "smart_tv": "Smart TV",
    "coffee_machine": "Coffee Machine",
    "luxury_bathroom": "Luxury Bathroom",
    "persons": "pers.",
    
    // Room Names & Descriptions
    "royal_suite": "Royal Suite",
    "royal_suite_desc": "800m² of pure luxury with panoramic terrace offering breathtaking views of the Tlemcen mountains.",
    "mirage_suite": "Mirage Suite",
    "mirage_suite_desc": "Modern design and unparalleled comfort in a 120m² space with separate living area.",
    "deluxe_room": "Deluxe Room",
    "deluxe_room_desc": "The perfect blend of Algerian tradition and modernity in 45m² of comfort.",
    "family_suite": "Family Suite",
    "family_suite_desc": "Generous 200m² space ideal for families with two connecting bedrooms.",
    
    // Room Features
    "panoramic_view": "Panoramic View",
    "private_jacuzzi": "Private Jacuzzi",
    "butler_service": "Butler Service",
    "private_balcony": "Private Balcony",
    "premium_minibar": "Premium Minibar",
    "king_size_bed": "King Size Bed",
    "garden_view": "Garden View",
    "lounge_area": "Lounge Area",
    "room_service_24h": "24h Room Service",
    "two_bedrooms": "2 Bedrooms",
    "equipped_kitchen": "Equipped Kitchen",
    "play_area": "Play Area",
    
    // Dining Section
    "our_restaurants": "Culinary Experiences",
    "dining_intro": "A symphony of Algerian and international flavors",
    "reserve": "Reserve",
    "menu": "Menu",
    "room_service_24_24": "24/7 Room Service",
    "room_service_info": "Enjoy our in-room service available at any time. Call 9 from your room.",
    "view_room_service_menu": "View Room Service Menu",
    
    // Restaurant Names & Info
    "arabesque": "Arabesque",
    "arabesque_desc": "Discover the authentic flavors of Oriental gastronomy in an elegant setting.",
    "albustan_desc": "Enjoy our international buffet with Mediterranean influences, offering specialties from around the world.",
    "rooftop_desc": "Savor refined Oriental cuisine on our terrace with breathtaking views of lush gardens.",
    "hawzi_desc": "A modern bar offering exclusive cocktails in a warm and contemporary decoration.",
    "alcazar_desc": "An elegant bar offering our signature cocktails and a selection of starters to share good times.",
    "arabesque_specialty": "Royal Couscous • Tajine • Mechoui",
    "al_bustan": "Al Bustan",
    "international_buffet": "International Buffet",
    "al_bustan_specialty": "Breakfast • Brunch • Lunch",
    "le_jardin": "Le Jardin",
    "mediterranean_cuisine": "Mediterranean Cuisine",
    "le_jardin_desc": "Enjoy fresh Mediterranean dishes on our terrace overlooking the lush gardens.",
    "le_jardin_specialty": "Grills • Seafood • Salads",
    "lounge_bar": "Lounge Bar",
    "cocktail_bar": "Cocktail Bar",
    "lounge_bar_desc": "Relax with our signature cocktails and a selection of Moroccan teas in a cozy atmosphere.",
    "lounge_bar_specialty": "Cocktails • Teas • Pastries",
    "floor": "Floor",
    "ground_floor": "Ground Floor",
    "terrace": "Terrace",
    "lobby": "Lobby",
    
    // Spa Section
    "spa_wellness": "Wellness & Spa",
    "spa_intro": "A sanctuary of peace and serenity",
    "book_treatment": "Book This Treatment",
    "spa_hours": "Spa Hours",
    "monday_friday": "Monday - Friday",
    "saturday_sunday": "Saturday - Sunday",
    
    // Spa Facilities
    "indoor_pool": "Indoor Pool",
    "heated_28": "Heated to 28°C",
    "sauna": "Sauna",
    "finnish": "Finnish",
    "jacuzzi": "Jacuzzi",
    "whirlpool": "Whirlpool",
    "fitness_room": "Fitness Room",
    "modern_equipment": "Modern Equipment",
    
    // Spa Treatments
    "traditional_hammam": "Traditional Hammam",
    "hammam_desc": "Experience the authentic Algerian hammam with black soap scrub and ghassoul.",
    "oriental_massage": "Oriental Massage",
    "massage_desc": "A sensory journey with argan and rose oils for absolute relaxation.",
    "premium_facial": "Premium Facial",
    "facial_desc": "Reveal your skin's radiance with our signature treatment featuring Mediterranean ingredients.",
    "royal_ritual": "Royal Ritual",
    "ritual_desc": "Our ultimate experience combining hammam, scrub, body wrap and massage.",
    
    // Discover Section
    "discover_tlemcen": "Navigator Tlemcen",
    "discover_intro": "The pearl of the Maghreb awaits you",
    "tlemcen_description": "Tlemcen, known as the \"Pearl of the Maghreb\", invites you to discover its exceptional heritage, breathtaking landscapes and ancient craftsmanship.",
    "organize_visit": "Organize a Visit",
    "excursion_service": "Excursion Service",
    "excursion_info": "Our concierge team organizes personalized excursions with private guide and transportation.",
    "contact_concierge": "Contact Concierge",
    
    // Attraction Categories
    "heritage": "Heritage",
    "nature": "Nature",
    "history": "History",
    "culture": "Culture",
    
    // Attractions
    "great_mosque": "Great Mosque of Tlemcen",
    "great_mosque_desc": "Almoravid architectural masterpiece from the 11th century, UNESCO World Heritage Site.",
    "beni_add_caves": "Beni Add Caves",
    "caves_desc": "Discover these spectacular caves among the most beautiful in North Africa.",
    "mechouar_palace": "El Mechouar Palace",
    "mechouar_desc": "Former royal palace of the Zianids, witness to the grandeur of medieval Tlemcen.",
    "lalla_setti": "Lalla Setti Plateau",
    "lalla_setti_desc": "Panoramic viewpoint offering stunning views of the entire city and surroundings.",
    "medina": "Tlemcen Medina",
    "medina_desc": "Stroll through the historic alleys and discover traditional local craftsmanship.",
    "mansourah": "Mansourah",
    "mansourah_desc": "Impressive remains of the Marinid city with its iconic 38-meter minaret.",
    
    // Services Section
    "hotel_services": "Concierge Services",
    "services_intro": "At your service 24/7",
    "valet_parking": "Valet & Parking",
    "valet_desc": "Valet service available 24/7. Free covered secure parking for our guests.",
    "request_valet": "Request Valet",
    "laundry_service": "Dry Cleaning & Laundry",
    "laundry_desc": "Express service available. Pick up before 10am for same-day delivery.",
    "order": "Order",
    "babysitting": "Babysitting Service",
    "babysitting_desc": "Qualified staff to look after your children while you enjoy your stay.",
    "book": "Book",
    "business_center": "Business Center",
    "business_desc": "Equipped meeting rooms, printing, fax and secretarial services available.",
    "book_room": "Book a Room",
    "airport_transfer": "Airport Transfer",
    "transfer_desc": "Private shuttle to Tlemcen-Zenata Airport (30 min). Reservation recommended.",
    "book_transfer": "Book Transfer",
    "gift_shop": "Gift Shop",
    "gift_desc": "Local crafts, souvenirs and luxury products. Open 9am to 9pm.",
    "view_shop": "View Shop",
    "premium_wifi": "Premium WiFi",
    "wifi_desc": "Free high-speed connection throughout the hotel. Technical support available.",
    "get_code": "Get Code",
    "safe_deposit": "Safe Deposit",
    "safe_desc": "Individual safes in each room and at reception.",
    "assistance": "Assistance",
    "concierge_desk": "Concierge Desk",
    "call_from_room": "Call 0 from your room",
    "reception_24h": "24h Reception",
    "at_your_service": "At your service day and night",
    "main_lobby": "Main Lobby",
    
    // Activities Section
    "activities_title": "Activities & Events",
    "activities_intro": "Unforgettable experiences",
    "yoga_class": "Yoga Class",
    "yoga_desc": "Morning yoga session on our panoramic terrace with mountain views.",
    "every_day": "Every Day",
    "aquagym": "Aquagym",
    "aquagym_desc": "Dynamic aquagym class in our heated indoor pool.",
    "mon_wed_fri": "Mon, Wed, Fri",
    "fitness_club": "Fitness Club",
    "fitness_club_desc": "Equipped gym with personal trainer available on request.",
    "free_access": "Free Access",
    "unlimited": "Unlimited",
    "music_nights": "Music Nights",
    "music_desc": "Live music at the Lounge Bar every weekend with local artists.",
    "fri_sat": "Fri & Sat",
    "register": "Register",
    "upcoming_events": "Upcoming Events",
    "gala_dinner": "Gala Dinner",
    "gala_desc": "Exceptional evening with gourmet menu and orchestra",
    "pastry_workshop": "Pastry Workshop",
    "pastry_desc": "Learn the secrets of Algerian pastry",
    "wellness_day": "Wellness Day",
    "wellness_desc": "Full spa package at special price",
    "apr": "Apr",
    "may": "May",
    
    "pilates": "Pilates Class",
    "pilates_desc": "Deeply strengthen your muscles with our Pilates classes suitable for all levels.",
    "tennis": "Tennis (Equipment Rental)",
    "tennis_desc": "Enjoy our tennis courts. Rackets and balls are available for rent.",
    "body_summer": "Body Summer Coaching",
    "body_summer_desc": "Intensive training program with a personal trainer to prepare for your summer.",
    "danse_orientale": "Oriental Dance",
    "danse_orientale_desc": "Learn the mesmerizing movements of oriental dance with our experienced instructors.",
    "massage_cranien": "Head/Face Massage",
    "massage_cranien_desc": "Cranial relaxation and facial radiance boost with anti-aging maneuvers.",
    "el_ourit": "El Ourit Waterfalls",
    "el_ourit_desc": "Spectacular natural waterfalls nestled in a mountainous landscape, offering a perfect place to recharge.",
    "sidi_boumediene": "Sidi Boumediene Complex",
    "sidi_boumediene_desc": "Exceptional site housing the mosque and mausoleum of the mystical patron saint of Tlemcen, an Andalusian masterpiece.",
    "honaine": "Port of Honaine",
    "honaine_desc": "Ancient port city rich in history (founded by the Almohads) offering beautiful coastal landscapes and sandy beaches.",
    
    // Custom Additions
    "five_star_hotel": "5-Star Hotel",
    "gastronomie_orientale": "Oriental Gastronomy",
    "etage_1": "1st Floor",
    "etage_2": "2nd Floor",
    "etage_3": "3rd Floor",
    "houmus_harira": "Hummus • Harira • Cocktails",
    "petit_dej_dej_diner": "Breakfast • Lunch • Dinner",
    "cuisine_orientale": "Oriental Cuisine",
    "bar_cocktails": "Cocktail Bar",
    "terrasse_lobby": "Terrace and Lobby",
    "grillades_cocktails": "Grills • Cocktails • Teas",

    
    // Contact Section
    "contact_us": "Contact Us",
    "contact_intro": "We are here for you",
    "phone": "Phone",
    "reception_24_24": "24/7 Reception",
    "response_2h": "Response within 2h",
    "email": "Email",
    "address": "Address",
    "hours": "Hours",
    "at_service": "At your service",
    "send_message": "Send Us a Message",
    "team_response": "Our team will respond quickly",
    "full_name": "Full Name",
    "your_name": "Your Name",
    "room_number": "Room Number",
    "ex_room": "Ex: 304",
    "your_email": "your@email.com",
    "telephone": "Phone",
    "subject": "Subject",
    "how_can_help": "How can we help you?",
    "message": "Message",
    "describe_request": "Describe your request...",
    "send_the_message": "Send Message",
    "emergency": "Emergency?",
    "emergency_info": "Contact reception at",
    "from_your_room": "from your room",
    "medical_security": "Medical and security service available 24/7",
    
    // Reviews Section
    "guest_reviews": "Your Review",
    "reviews_intro": "Help us improve your experience",
    "based_on_reviews": "Based on 342 verified reviews",
    "share_experience": "Share Your Experience",
    "your_rating": "Your Rating",
    "name": "Name",
    "your_review": "Your Review",
    "tell_us_stay": "Tell us about your stay...",
    "publish_review": "Publish My Review",
    "recent_reviews": "Recent Reviews",
    "helpful": "Helpful",
    
    // Review Comments
    "review_1_name": "Ahmed B.",
    "review_1_date": "March 2026",
    "review_1_comment": "An exceptional stay! The staff is attentive and the view from our suite was breathtaking. The spa is a true haven of peace.",
    "review_2_name": "Marie L.",
    "review_2_date": "February 2026",
    "review_2_comment": "The Arabesque restaurant offers authentic and refined Algerian cuisine. The room service is impeccable. Highly recommended!",
    "review_3_name": "Karim M.",
    "review_3_date": "January 2026",
    "review_3_comment": "Beautiful hotel with an ideal location to discover Tlemcen. The excursions organized by the hotel are very well prepared.",
    
    // Common
    "close": "Close",
    "back": "Back",
    "loading": "Loading...",
    "min": "min",
  },
  
  ar: {
    // Intro
    "welcome": "مرحباً بكم",
    "digital_concierge": "خدمة الكونسيرج الرقمية",
    
    // Services Menu
    "rooms": "الإقامة",
    "rooms_desc": "أجنحة وغرف فاخرة",
    "dining": "المطاعم",
    "dining_desc": "مطاعم وبارات",
    "spa": "السبا والعافية",
    "spa_desc": "استرخاء وعلاجات",
    "discover": "Navigator",
    "discover_desc": "المعالم المحلية",
    "services": "الخدمات",
    "services_desc": "كونسيرج 24/7",
    "activities": "الأنشطة",
    "activities_desc": "رياضة وترفيه",
    "contact": "اتصل بنا",
    "contact_desc": "تواصل معنا",
    "reviews": "التقييمات",
    "reviews_desc": "آراء الضيوف",
    
    // Rooms Section
    "our_rooms": "غرفنا وأجنحتنا",
    "rooms_intro": "اكتشف إقامتنا الفاخرة مع إطلالات على تلمسان",
    "per_night": "/ليلة",
    "book_now": "احجز الآن",
    "view_details": "عرض التفاصيل",
    "standard_amenities": "المرافق الأساسية",
    "free_wifi": "واي فاي مجاني",
    "smart_tv": "تلفاز ذكي",
    "coffee_machine": "ماكينة قهوة",
    "luxury_bathroom": "حمام فاخر",
    "persons": "أشخاص",
    
    // Room Names & Descriptions
    "royal_suite": "الجناح الملكي",
    "royal_suite_desc": "800 متر مربع من الفخامة المطلقة مع شرفة بانورامية توفر إطلالات خلابة على جبال تلمسان.",
    "mirage_suite": "جناح ميراج",
    "mirage_suite_desc": "تصميم عصري وراحة لا مثيل لها في مساحة 120 متر مربع مع صالون منفصل.",
    "deluxe_room": "غرفة ديلوكس",
    "deluxe_room_desc": "المزيج المثالي بين التقاليد الجزائرية والحداثة في 45 متر مربع من الراحة.",
    "family_suite": "الجناح العائلي",
    "family_suite_desc": "مساحة واسعة 200 متر مربع مثالية للعائلات مع غرفتي نوم متصلتين.",
    
    // Room Features
    "panoramic_view": "إطلالة بانورامية",
    "arabesque_desc": "اكتشف النكهات الأصيلة لفن الطهو الشرقي في أجواء أنيقة.",
    "albustan_desc": "استمتع ببوفيهنا الدولي بلمسات البحر الأبيض المتوسط التي تقدم تخصصات من جميع أنحاء العالم.",
    "rooftop_desc": "تذوق المأكولات الشرقية الراقية على التراس الخاص بنا مع إطلالات خلابة على الحدائق المورقة.",
    "hawzi_desc": "بار حديث يقدم كوكتيلات حصرية بتصميم دافئ ومعاصر.",
    "alcazar_desc": "بار أنيق يقدم كوكتيلاتنا المميزة ومجموعة من المقبلات (ستارترز) لمشاركتها في أوقات ممتعة.",
    "private_jacuzzi": "جاكوزي خاص",
    "butler_service": "خدمة الخادم الشخصي",
    "private_balcony": "شرفة خاصة",
    "premium_minibar": "ميني بار فاخر",
    "king_size_bed": "سرير كينغ",
    "garden_view": "إطلالة على الحديقة",
    "lounge_area": "ركن الجلوس",
    "room_service_24h": "خدمة الغرف 24 ساعة",
    "two_bedrooms": "غرفتان",
    "equipped_kitchen": "مطبخ مجهز",
    "play_area": "منطقة لعب",
    
    // Dining Section
    "our_restaurants": "تجارب الطهي",
    "dining_intro": "سيمفونية من النكهات الجزائرية والعالمية",
    "reserve": "حجز",
    "menu": "القائمة",
    "room_service_24_24": "خدمة الغرف 24/7",
    "room_service_info": "استمتع بخدمتنا في الغرفة المتاحة في أي وقت. اتصل بـ 9 من غرفتك.",
    "view_room_service_menu": "عرض قائمة خدمة الغرف",
    
    // Restaurant Names & Info
    "arabesque": "أرابيسك",
    "algerian_gastronomy": "المطبخ الجزائري",
    "arabesque_desc": "اكتشف النكهات الأصيلة للمطبخ الجزائري في إطار أنيق مستوحى من العمارة الأندلسية.",
    "arabesque_specialty": "كسكس ملكي • طاجين • مشوي",
    "al_bustan": "البستان",
    "international_buffet": "بوفيه دولي",
    "al_bustan_desc": "رحلة طهي حول العالم مع بوفيهنا الراقي الذي يقدم تخصصات من كل قارة.",
    "al_bustan_specialty": "فطور • برانش • غداء",
    "le_jardin": "الحديقة",
    "mediterranean_cuisine": "المطبخ المتوسطي",
    "le_jardin_desc": "استمتع بالأطباق المتوسطية الطازجة على شرفتنا المطلة على الحدائق الخضراء.",
    "le_jardin_specialty": "مشويات • مأكولات بحرية • سلطات",
    "lounge_bar": "لاونج بار",
    "cocktail_bar": "بار كوكتيل",
    "lounge_bar_desc": "استرخِ مع كوكتيلاتنا المميزة ومجموعة مختارة من الشاي المغربي في أجواء مريحة.",
    "lounge_bar_specialty": "كوكتيلات • شاي • معجنات",
    "floor": "الطابق",
    "ground_floor": "الطابق الأرضي",
    "terrace": "الشرفة",
    "lobby": "اللوبي",
    
    // Spa Section
    "spa_wellness": "العافية والسبا",
    "spa_intro": "واحة سلام وسكينة",
    "book_treatment": "حجز هذا العلاج",
    "spa_hours": "ساعات السبا",
    "monday_friday": "الاثنين - الجمعة",
    "saturday_sunday": "السبت - الأحد",
    
    // Spa Facilities
    "indoor_pool": "مسبح داخلي",
    "heated_28": "مدفأ إلى 28 درجة",
    "sauna": "ساونا",
    "finnish": "فنلندي",
    "jacuzzi": "جاكوزي",
    "whirlpool": "حوض دوامة",
    "fitness_room": "غرفة اللياقة",
    "modern_equipment": "معدات حديثة",
    
    // Spa Treatments
    "traditional_hammam": "حمام تقليدي",
    "hammam_desc": "عش تجربة الحمام الجزائري الأصيل مع تقشير بالصابون الأسود والغاسول.",
    "oriental_massage": "مساج شرقي",
    "massage_desc": "رحلة حسية بزيوت الأرغان والورد للاسترخاء المطلق.",
    "premium_facial": "علاج الوجه الفاخر",
    "facial_desc": "أظهر إشراقة بشرتك مع علاجنا المميز بمكونات البحر المتوسط.",
    "royal_ritual": "الطقس الملكي",
    "ritual_desc": "تجربتنا المطلقة التي تجمع الحمام والتقشير واللفائف والمساج.",
    
    // Discover Section
    "discover_tlemcen": "Navigator تلمسان",
    "discover_intro": "لؤلؤة المغرب العربي في انتظارك",
    "tlemcen_description": "تلمسان، المعروفة بـ\"لؤلؤة المغرب العربي\"، تدعوك لاكتشاف تراثها الاستثنائي ومناظرها الخلابة وحرفها العريقة.",
    "organize_visit": "تنظيم زيارة",
    "excursion_service": "خدمة الرحلات",
    "excursion_info": "ينظم فريق الكونسيرج لدينا رحلات مخصصة مع مرشد خاص ووسائل النقل.",
    "contact_concierge": "اتصل بالكونسيرج",
    
    // Attraction Categories
    "heritage": "تراث",
    "nature": "طبيعة",
    "history": "تاريخ",
    "culture": "ثقافة",
    
    // Attractions
    "great_mosque": "الجامع الكبير بتلمسان",
    "great_mosque_desc": "تحفة معمارية مرابطية من القرن الحادي عشر، موقع تراث عالمي لليونسكو.",
    "beni_add_caves": "مغارات بني عاد",
    "caves_desc": "اكتشف هذه المغارات المذهلة من بين أجمل المغارات في شمال أفريقيا.",
    "mechouar_palace": "قصر المشور",
    "mechouar_desc": "القصر الملكي السابق للزيانيين، شاهد على عظمة تلمسان في العصور الوسطى.",
    "lalla_setti": "هضبة لالة ستي",
    "lalla_setti_desc": "نقطة مشاهدة بانورامية توفر إطلالات مذهلة على المدينة بأكملها ومحيطها.",
    "medina": "مدينة تلمسان القديمة",
    "medina_desc": "تجول في الأزقة التاريخية واكتشف الحرف المحلية التقليدية.",
    "mansourah": "المنصورة",
    "mansourah_desc": "بقايا مثيرة للإعجاب من المدينة المرينية مع مئذنتها الشهيرة بارتفاع 38 متراً.",
    
    // Services Section
    "hotel_services": "خدمات الكونسيرج",
    "services_intro": "في خدمتكم على مدار الساعة",
    "valet_parking": "خدمة صف السيارات والمواقف",
    "valet_desc": "خدمة صف السيارات متاحة 24/7. موقف سيارات مغطى وآمن مجاني لضيوفنا.",
    "request_valet": "طلب خدمة صف السيارات",
    "laundry_service": "التنظيف الجاف والغسيل",
    "laundry_desc": "خدمة سريعة متاحة. الاستلام قبل الساعة 10 صباحاً للتسليم في نفس اليوم.",
    "order": "طلب",
    "babysitting": "خدمة رعاية الأطفال",
    "babysitting_desc": "طاقم مؤهل لرعاية أطفالك أثناء استمتاعك بإقامتك.",
    "book": "حجز",
    "business_center": "مركز الأعمال",
    "business_desc": "قاعات اجتماعات مجهزة، طباعة، فاكس وخدمات السكرتارية متاحة.",
    "book_room": "حجز قاعة",
    "airport_transfer": "نقل المطار",
    "transfer_desc": "حافلة خاصة إلى مطار تلمسان-زناتة (30 دقيقة). يُنصح بالحجز.",
    "book_transfer": "حجز النقل",
    "gift_shop": "متجر الهدايا",
    "gift_desc": "حرف محلية، تذكارات ومنتجات فاخرة. مفتوح من 9 صباحاً إلى 9 مساءً.",
    "view_shop": "عرض المتجر",
    "premium_wifi": "واي فاي فاخر",
    "wifi_desc": "اتصال عالي السرعة مجاني في جميع أنحاء الفندق. دعم فني متاح.",
    "get_code": "الحصول على الرمز",
    "safe_deposit": "صندوق الأمانات",
    "safe_desc": "صناديق أمانات فردية في كل غرفة وفي الاستقبال.",
    "assistance": "مساعدة",
    "concierge_desk": "مكتب الكونسيرج",
    "call_from_room": "اتصل بـ 0 من غرفتك",
    "reception_24h": "استقبال 24 ساعة",
    "at_your_service": "في خدمتكم ليلاً ونهاراً",
    "main_lobby": "اللوبي الرئيسي",
    
    // Activities Section
    "activities_title": "الأنشطة والفعاليات",
    "activities_intro": "تجارب لا تُنسى",
    "yoga_class": "دروس اليوغا",
    "yoga_desc": "جلسة يوغا صباحية على شرفتنا البانورامية مع إطلالات على الجبال.",
    "every_day": "كل يوم",
    "aquagym": "أكواجيم",
    "aquagym_desc": "درس أكواجيم ديناميكي في مسبحنا الداخلي المدفأ.",
    "mon_wed_fri": "الإثنين، الأربعاء، الجمعة",
    "fitness_club": "نادي اللياقة",
    "fitness_club_desc": "صالة رياضية مجهزة مع مدرب شخصي متاح عند الطلب.",
    "free_access": "دخول مجاني",
    "unlimited": "غير محدود",
    "music_nights": "الليالي الموسيقية",
    "music_desc": "موسيقى حية في اللاونج بار كل عطلة نهاية أسبوع مع فنانين محليين.",
    "fri_sat": "الجمعة والسبت",
    "register": "تسجيل",
    "upcoming_events": "الفعاليات القادمة",
    "gala_dinner": "عشاء غالا",
    "gala_desc": "أمسية استثنائية مع قائمة طعام فاخرة وأوركسترا",
    "pastry_workshop": "ورشة الحلويات",
    "pastry_desc": "تعلم أسرار الحلويات الجزائرية",
    "wellness_day": "يوم العافية",
    "wellness_desc": "باقة سبا كاملة بسعر خاص",
    "apr": "أبريل",
    "may": "مايو",
    
    "pilates": "دروس بيلاتس",
    "pilates_desc": "قوّي عضلاتك بعمق مع دروس البيلاتس المناسبة لجميع المستويات.",
    "tennis": "تنس (تأجير معدات)",
    "tennis_desc": "استمتع بملاعب التنس لدينا. المضارب والكرات متاحة للإيجار.",
    "body_summer": "تدريب بودي سمر",
    "body_summer_desc": "برنامج تدريبي مكثف مع مدرب شخصي للتحضير لصيفك.",
    "danse_orientale": "رقص شرقي",
    "danse_orientale_desc": "تعلم الحركات الساحرة للرقص الشرقي مع مدربينا ذوي الخبرة.",
    "massage_cranien": "مساج للرأس والوجه",
    "massage_cranien_desc": "استرخاء للرأس وتعزيز إشراقة الوجه بحركات مضادة للشيخوخة.",
    "el_ourit": "شلالات الوريط",
    "el_ourit_desc": "شلالات طبيعية مذهلة تقع في مناظر جبلية، وتوفر مكاناً مثالياً للاسترخاء.",
    "sidi_boumediene": "مجمع سيدي بومدين",
    "sidi_boumediene_desc": "موقع استثنائي يضم المسجد وضريح الولي الصالح لتلمسان، وهو تحفة معمارية أندلسية.",
    "honaine": "ميناء هنين",
    "honaine_desc": "مدينة ساحلية قديمة غنية بالتاريخ (أسسها الموحدون) توفر مناظر ساحلية جميلة وشواطئ رملية.",
    
    // Custom Additions
    "five_star_hotel": "فندق 5 نجوم",
    "gastronomie_orientale": "فن الطهو الشرقي",
    "etage_1": "الطابق الأول",
    "etage_2": "الطابق الثاني",
    "etage_3": "الطابق الثالث",
    "houmus_harira": "حمص • حريرة • كوكتيلات",
    "petit_dej_dej_diner": "فطور • غداء • عشاء",
    "cuisine_orientale": "مطبخ شرقي",
    "bar_cocktails": "بار كوكتيلات",
    "terrasse_lobby": "تراس ولوبي",
    "grillades_cocktails": "مشويات • كوكتيلات • شاي",

    
    // Contact Section
    "contact_us": "اتصل بنا",
    "contact_intro": "نحن هنا من أجلك",
    "phone": "الهاتف",
    "reception_24_24": "استقبال 24/7",
    "response_2h": "الرد خلال ساعتين",
    "email": "البريد الإلكتروني",
    "address": "العنوان",
    "hours": "ساعات العمل",
    "at_service": "في خدمتك",
    "send_message": "أرسل لنا رسالة",
    "team_response": "سيرد فريقنا بسرعة",
    "full_name": "الاسم الكامل",
    "your_name": "اسمك",
    "room_number": "رقم الغرفة",
    "ex_room": "مثال: 304",
    "your_email": "بريدك@الإلكتروني.com",
    "telephone": "الهاتف",
    "subject": "الموضوع",
    "how_can_help": "كيف يمكننا مساعدتك؟",
    "message": "الرسالة",
    "describe_request": "صف طلبك...",
    "send_the_message": "إرسال الرسالة",
    "emergency": "حالة طوارئ؟",
    "emergency_info": "اتصل بالاستقبال على",
    "from_your_room": "من غرفتك",
    "medical_security": "الخدمة الطبية والأمن متاحة 24/7",
    
    // Reviews Section
    "guest_reviews": "تقييمك",
    "reviews_intro": "ساعدنا في تحسين تجربتك",
    "based_on_reviews": "بناءً على 342 تقييم موثق",
    "share_experience": "شارك تجربتك",
    "your_rating": "تقييمك",
    "name": "الاسم",
    "your_review": "تقييمك",
    "tell_us_stay": "أخبرنا عن إقامتك...",
    "publish_review": "نشر تقييمي",
    "recent_reviews": "التقييمات الأخيرة",
    "helpful": "مفيد",
    
    // Review Comments
    "review_1_name": "أحمد ب.",
    "review_1_date": "مارس 2026",
    "review_1_comment": "إقامة استثنائية! الموظفون يهتمون بأدق التفاصيل والإطلالة من جناحنا كانت خلابة. السبا واحة سلام حقيقية.",
    "review_2_name": "ماري ل.",
    "review_2_date": "فبراير 2026",
    "review_2_comment": "مطعم أرابيسك يقدم مطبخاً جزائرياً أصيلاً وراقياً. خدمة الغرف لا تشوبها شائبة. أوصي بشدة!",
    "review_3_name": "كريم م.",
    "review_3_date": "يناير 2026",
    "review_3_comment": "فندق جميل مع موقع مثالي لاكتشاف تلمسان. الرحلات التي ينظمها الفندق معدة بشكل جيد للغاية.",
    
    // Common
    "close": "إغلاق",
    "back": "رجوع",
    "loading": "جاري التحميل...",
    "min": "دقيقة",
  }
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined)

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<Language>('fr')
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    const saved = localStorage.getItem('hotel-language') as Language
    if (saved && ['fr', 'en', 'ar'].includes(saved)) {
      setLanguageState(saved)
    }
  }, [])

  const setLanguage = (lang: Language) => {
    setLanguageState(lang)
    localStorage.setItem('hotel-language', lang)
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr'
    document.documentElement.lang = lang
  }

  useEffect(() => {
    if (mounted) {
      document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr'
      document.documentElement.lang = language
    }
  }, [language, mounted])

  const t = (key: string): string => {
    return translations[language][key] || key
  }

  const dir = language === 'ar' ? 'rtl' : 'ltr'

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t, dir }}>
      {children}
    </LanguageContext.Provider>
  )
}

export function useLanguage() {
  const context = useContext(LanguageContext)
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider')
  }
  return context
}
