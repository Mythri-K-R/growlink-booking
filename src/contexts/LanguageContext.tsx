import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  ReactNode,
} from "react";

type Lang = "en" | "kn";

interface LanguageContextType {
  lang: Lang;
  setLang: (l: Lang) => void;
  t: (key: string) => string;
}

const translations: Record<Lang, Record<string, string>> = {
  en: {
    // Nav
    "nav.home": "Home",
    "nav.about": "About",
    "nav.plants": "Plants",
    "nav.gallery": "Gallery",
    "nav.blog": "Blog",
    "nav.contact": "Contact",
    "nav.myBookings": "My Bookings",
    "nav.login": "Login",
    "nav.signup": "Sign Up",
    "nav.logout": "Logout",
    // Hero
    "hero.badge": "Trusted by 500+ Farmers",
    "hero.title": "Quality Plantation Plants for a Greener Future",
    "hero.subtitle":
      "Balaji Plantation Nursery provides premium grafted plants, fruit saplings, and plantation plants to farmers and gardeners across Karnataka.",
    "hero.viewPlants": "View Plants",
    "hero.contactNursery": "Contact Nursery",
    // Features
    "features.quality": "High Quality Plants",
    "features.qualityDesc":
      "Every plant is carefully nurtured with expert grafting techniques for optimal growth.",
    "features.guidance": "Expert Guidance",
    "features.guidanceDesc":
      "Get professional plantation advice from our experienced agricultural team.",
    "features.bulk": "Bulk Orders Available",
    "features.bulkDesc":
      "Special pricing and support for large-scale plantation and farming projects.",
    // Featured
    "featured.badge": "Popular Picks",
    "featured.title": "Featured Plants",
    "featured.subtitle":
      "Explore our most popular and in-demand plant varieties.",
    "featured.viewDetails": "View Details",
    // Services
    "services.badge": "What We Offer",
    "services.title": "Our Services",
    "services.subtitle":
      "Complete nursery solutions for farmers, gardeners, and plantation owners.",
    "services.grafting": "Plant Grafting",
    "services.graftingDesc":
      "Expert grafting services for fruit trees ensuring higher yield and disease resistance.",
    "services.landscaping": "Landscaping Plants",
    "services.landscapingDesc":
      "Beautiful ornamental and landscaping plants for gardens, parks, and commercial spaces.",
    "services.bulkSupply": "Bulk Plant Supply",
    "services.bulkSupplyDesc":
      "Large quantity orders for plantations with special pricing and doorstep delivery.",
    "services.consultation": "Farm Consultation",
    "services.consultationDesc":
      "One-on-one guidance from experienced horticulturists for your farming needs.",
    "services.delivery": "Plant Booking",
    "services.deliveryDesc":
      "Reliable and timely booking of plants across Karnataka and neighboring states.",
    "services.farmVisit": "Nursery Visit",
    "services.farmVisitDesc":
      "Visit our nursery in Tiptur to handpick plants and get expert advice in person.",
    // Why Choose
    "why.title": "Why Choose Balaji Nursery",
    "why.healthy": "Healthy Grafted Plants",
    "why.experienced": "Experienced Growers",
    "why.trusted": "Trusted by Farmers",
    "why.plantation": "Plantation Guidance",
    // Testimonials
    "testimonials.title": "What Our Customers Say",
    // CTA
    "cta.title": "Ready to Start Your Plantation?",
    "cta.subtitle":
      "Contact us today to discuss your plant requirements and get expert guidance.",
    "cta.whatsapp": "WhatsApp Enquiry",
    "cta.call": "Call Nursery",
    // Plants page
    "plants.badge": "Browse Collection",
    "plants.title": "Our Plant Collection",
    "plants.search": "Search plants by name...",
    "plants.all": "All Plants",
    "plants.fruit": "Fruit Plants",
    "plants.flower": "Flower Plants",
    "plants.plantation": "Plantation",
    "plants.garden": "Garden Plants",
    "plants.bookPlant": "Book Plant",
    "plants.requestQuote": "Request Quote",
    "plants.sortLowHigh": "Price: Low → High",
    "plants.sortHighLow": "Price: High → Low",
    "plants.sortName": "Name: A → Z",
    "plants.sortDefault": "Default",
    "plants.sortBy": "Sort By",
    "plants.filters": "Filters",
    "plants.filterOptions": "Filter Options",
    "plants.clearAll": "Clear All",
    "plants.priceRange": "Price Range (₹)",
    "plants.showing": "Showing",
    "plants.plantsFound": "plants",
    "plants.noResults": "No plants found matching your filters.",
    // Plant detail
    "detail.benefits": "Benefits",
    "detail.careTips": "Care Tips",
    "detail.bookPlant": "Book This Plant",
    "detail.whatsappQuote": "Request Quote via WhatsApp",
    // Bookings
    "bookings.title": "My Plant Bookings",
    "bookings.empty":
      "No plants booked yet. Browse our collection and add plants to your booking list.",
    "bookings.sendWhatsApp": "Send Booking via WhatsApp",
    "bookings.remove": "Remove",
    "bookings.quantity": "Quantity",
    "bookings.estimatedTotal": "Estimated Total",
    "bookings.loginRequired": "Please login to manage your bookings.",
    // About
    "about.title": "About Balaji Plantation Nursery",
    "about.story":
      "Established in Tiptur, Tumkur District, Karnataka, Balaji Plantation Nursery has been serving farmers and gardeners with premium quality plants. Our expertise in grafting and plant cultivation ensures every sapling you receive is healthy, robust, and ready to thrive.",
    "about.mission": "Our Mission",
    "about.missionText":
      "To provide the highest quality plantation plants and expert guidance to help farmers and gardeners across Karnataka build thriving, sustainable green spaces.",
    // Gallery
    "gallery.title": "Our Nursery Gallery",
    "gallery.subtitle":
      "A glimpse into our nursery and the beautiful plants we grow.",
    // Blog
    "blog.title": "Plant Guides & Tips",
    "blog.subtitle": "Learn about plant care, farming techniques, and more.",
    "blog.readMore": "Read More",
    // Contact
    "contact.title": "Contact Us",
    "contact.address": "Tiptur, Tumkur District, Karnataka, India",
    "contact.hours": "Mon - Sun: 9 AM – 6 PM",
    "contact.name": "Your Name",
    "contact.email": "Your Email",
    "contact.phone": "Phone Number",
    "contact.message": "Your Message",
    "contact.send": "Send Message",
    "contact.success": "Message sent successfully!",
    "contact.fail": "Unable to send message, please try again.",
    // Footer
    "footer.description":
      "Premium quality plantation plants for farmers and gardeners across Karnataka.",
    "footer.quickLinks": "Quick Links",
    "footer.contactInfo": "Contact Info",
    "footer.services": "Our Services",
    "footer.rights": "© 2024 Balaji Plantation Nursery. All rights reserved.",
    // General
    "price.from": "From",
    perPlant: "per plant",
  },
  kn: {
    "nav.home": "ಮುಖಪುಟ",
    "nav.about": "ನಮ್ಮ ಬಗ್ಗೆ",
    "nav.plants": "ಸಸ್ಯಗಳು",
    "nav.gallery": "ಗ್ಯಾಲರಿ",
    "nav.blog": "ಬ್ಲಾಗ್",
    "nav.contact": "ಸಂಪರ್ಕ",
    "nav.myBookings": "ನನ್ನ ಬುಕಿಂಗ್‌ಗಳು",
    "nav.login": "ಲಾಗಿನ್",
    "nav.signup": "ಸೈನ್ ಅಪ್",
    "nav.logout": "ಲಾಗ್ ಔಟ್",
    "hero.badge": "500+ ರೈತರ ನಂಬಿಕೆ",
    "hero.title": "ಹಸಿರು ಭವಿಷ್ಯಕ್ಕಾಗಿ ಗುಣಮಟ್ಟದ ತೋಟದ ಸಸ್ಯಗಳು",
    "hero.subtitle":
      "ಬಾಲಾಜಿ ಪ್ಲಾಂಟೇಶನ್ ನರ್ಸರಿ ಕರ್ನಾಟಕದಾದ್ಯಂತ ರೈತರು ಮತ್ತು ತೋಟಗಾರರಿಗೆ ಪ್ರೀಮಿಯಂ ಕಸಿ ಸಸ್ಯಗಳು, ಹಣ್ಣಿನ ಸಸಿಗಳು ಮತ್ತು ತೋಟದ ಸಸ್ಯಗಳನ್ನು ಒದಗಿಸುತ್ತದೆ.",
    "hero.viewPlants": "ಸಸ್ಯಗಳನ್ನು ನೋಡಿ",
    "hero.contactNursery": "ನರ್ಸರಿ ಸಂಪರ್ಕಿಸಿ",
    "features.quality": "ಉನ್ನತ ಗುಣಮಟ್ಟದ ಸಸ್ಯಗಳು",
    "features.qualityDesc":
      "ಪ್ರತಿಯೊಂದು ಸಸ್ಯವನ್ನು ಉತ್ತಮ ಬೆಳವಣಿಗೆಗಾಗಿ ತಜ್ಞ ಕಸಿ ತಂತ್ರಗಳೊಂದಿಗೆ ಎಚ್ಚರಿಕೆಯಿಂದ ಬೆಳೆಸಲಾಗುತ್ತದೆ.",
    "features.guidance": "ತಜ್ಞ ಮಾರ್ಗದರ್ಶನ",
    "features.guidanceDesc":
      "ನಮ್ಮ ಅನುಭವಿ ಕೃಷಿ ತಂಡದಿಂದ ವೃತ್ತಿಪರ ತೋಟ ಸಲಹೆ ಪಡೆಯಿರಿ.",
    "features.bulk": "ಬೃಹತ್ ಆರ್ಡರ್‌ಗಳು ಲಭ್ಯ",
    "features.bulkDesc":
      "ದೊಡ್ಡ ಪ್ರಮಾಣದ ತೋಟ ಮತ್ತು ಕೃಷಿ ಯೋಜನೆಗಳಿಗೆ ವಿಶೇಷ ಬೆಲೆ ಮತ್ತು ಬೆಂಬಲ.",
    "featured.badge": "ಜನಪ್ರಿಯ ಆಯ್ಕೆಗಳು",
    "featured.title": "ವೈಶಿಷ್ಟ್ಯ ಸಸ್ಯಗಳು",
    "featured.subtitle": "ನಮ್ಮ ಅತ್ಯಂತ ಜನಪ್ರಿಯ ಸಸ್ಯ ತಳಿಗಳನ್ನು ಅನ್ವೇಷಿಸಿ.",
    "featured.viewDetails": "ವಿವರಗಳನ್ನು ನೋಡಿ",
    "services.badge": "ನಾವು ಏನು ನೀಡುತ್ತೇವೆ",
    "services.title": "ನಮ್ಮ ಸೇವೆಗಳು",
    "services.subtitle":
      "ರೈತರು, ತೋಟಗಾರರು ಮತ್ತು ತೋಟದ ಮಾಲೀಕರಿಗೆ ಸಂಪೂರ್ಣ ನರ್ಸರಿ ಪರಿಹಾರಗಳು.",
    "services.grafting": "ಸಸ್ಯ ಕಸಿ",
    "services.graftingDesc":
      "ಹೆಚ್ಚಿನ ಇಳುವರಿ ಮತ್ತು ರೋಗ ನಿರೋಧಕತೆಗಾಗಿ ಹಣ್ಣಿನ ಮರಗಳ ತಜ್ಞ ಕಸಿ ಸೇವೆಗಳು.",
    "services.landscaping": "ಭೂದೃಶ್ಯ ಸಸ್ಯಗಳು",
    "services.landscapingDesc":
      "ತೋಟ, ಉದ್ಯಾನ ಮತ್ತು ವಾಣಿಜ್ಯ ಸ್ಥಳಗಳಿಗೆ ಸುಂದರ ಅಲಂಕಾರಿಕ ಸಸ್ಯಗಳು.",
    "services.bulkSupply": "ಬೃಹತ್ ಸಸ್ಯ ಪೂರೈಕೆ",
    "services.bulkSupplyDesc":
      "ವಿಶೇಷ ಬೆಲೆ ಮತ್ತು ಮನೆಬಾಗಿಲ ವಿತರಣೆಯೊಂದಿಗೆ ತೋಟಗಳಿಗೆ ದೊಡ್ಡ ಪ್ರಮಾಣದ ಆರ್ಡರ್.",
    "services.consultation": "ಕೃಷಿ ಸಮಾಲೋಚನೆ",
    "services.consultationDesc":
      "ನಿಮ್ಮ ಕೃಷಿ ಅಗತ್ಯಗಳಿಗಾಗಿ ಅನುಭವಿ ತೋಟಗಾರಿಕೆ ತಜ್ಞರಿಂದ ಒಂದೊಂದೇ ಮಾರ್ಗದರ್ಶನ.",
    "services.delivery": "ಸಸ್ಯ ವಿತರಣೆ",
    "services.deliveryDesc":
      "ಕರ್ನಾಟಕ ಮತ್ತು ನೆರೆ ರಾಜ್ಯಗಳಾದ್ಯಂತ ಸಸ್ಯಗಳ ಸುರಕ್ಷಿತ ಮತ್ತು ಸಕಾಲಿಕ ವಿತರಣೆ.",
    "services.farmVisit": "ನರ್ಸರಿ ಭೇಟಿ",
    "services.farmVisitDesc":
      "ಟಿಪಟೂರಿನ ನಮ್ಮ ನರ್ಸರಿಗೆ ಭೇಟಿ ನೀಡಿ ಸಸ್ಯಗಳನ್ನು ಆಯ್ಕೆ ಮಾಡಿ.",
    "why.title": "ಬಾಲಾಜಿ ನರ್ಸರಿ ಏಕೆ ಆಯ್ಕೆ ಮಾಡಿ",
    "why.healthy": "ಆರೋಗ್ಯಕರ ಕಸಿ ಸಸ್ಯಗಳು",
    "why.experienced": "ಅನುಭವಿ ಬೆಳೆಗಾರರು",
    "why.trusted": "ರೈತರ ನಂಬಿಕೆ",
    "why.plantation": "ತೋಟ ಮಾರ್ಗದರ್ಶನ",
    "testimonials.title": "ನಮ್ಮ ಗ್ರಾಹಕರು ಹೇಳುವುದು",
    "cta.title": "ನಿಮ್ಮ ತೋಟ ಪ್ರಾರಂಭಿಸಲು ಸಿದ್ಧರೇ?",
    "cta.subtitle":
      "ನಿಮ್ಮ ಸಸ್ಯ ಅಗತ್ಯಗಳನ್ನು ಚರ್ಚಿಸಲು ಮತ್ತು ತಜ್ಞ ಮಾರ್ಗದರ್ಶನ ಪಡೆಯಲು ಇಂದೇ ನಮ್ಮನ್ನು ಸಂಪರ್ಕಿಸಿ.",
    "cta.whatsapp": "WhatsApp ವಿಚಾರಣೆ",
    "cta.call": "ನರ್ಸರಿಗೆ ಕರೆ ಮಾಡಿ",
    "plants.badge": "ಸಂಗ್ರಹ ಬ್ರೌಸ್ ಮಾಡಿ",
    "plants.title": "ನಮ್ಮ ಸಸ್ಯ ಸಂಗ್ರಹ",
    "plants.search": "ಹೆಸರಿನಿಂದ ಸಸ್ಯಗಳನ್ನು ಹುಡುಕಿ...",
    "plants.all": "ಎಲ್ಲಾ ಸಸ್ಯಗಳು",
    "plants.fruit": "ಹಣ್ಣಿನ ಸಸ್ಯಗಳು",
    "plants.flower": "ಹೂವಿನ ಸಸ್ಯಗಳು",
    "plants.plantation": "ತೋಟದ ಸಸ್ಯಗಳು",
    "plants.garden": "ಉದ್ಯಾನ ಸಸ್ಯಗಳು",
    "plants.bookPlant": "ಸಸ್ಯ ಬುಕ್ ಮಾಡಿ",
    "plants.requestQuote": "ಉಲ್ಲೇಖ ಕೋರಿ",
    "plants.sortLowHigh": "ಬೆಲೆ: ಕಡಿಮೆ → ಹೆಚ್ಚು",
    "plants.sortHighLow": "ಬೆಲೆ: ಹೆಚ್ಚು → ಕಡಿಮೆ",
    "plants.sortName": "ಹೆಸರು: A → Z",
    "plants.sortDefault": "ಡೀಫಾಲ್ಟ್",
    "plants.sortBy": "ವಿಂಗಡಿಸಿ",
    "plants.filters": "ಫಿಲ್ಟರ್‌ಗಳು",
    "plants.filterOptions": "ಫಿಲ್ಟರ್ ಆಯ್ಕೆಗಳು",
    "plants.clearAll": "ಎಲ್ಲಾ ತೆರವುಗೊಳಿಸಿ",
    "plants.priceRange": "ಬೆಲೆ ಶ್ರೇಣಿ (₹)",
    "plants.showing": "ತೋರಿಸುತ್ತಿದೆ",
    "plants.plantsFound": "ಸಸ್ಯಗಳು",
    "plants.noResults": "ನಿಮ್ಮ ಫಿಲ್ಟರ್‌ಗಳಿಗೆ ಹೊಂದಿಕೆಯಾಗುವ ಸಸ್ಯಗಳು ಕಂಡುಬಂದಿಲ್ಲ.",
    "detail.benefits": "ಪ್ರಯೋಜನಗಳು",
    "detail.careTips": "ಆರೈಕೆ ಸಲಹೆಗಳು",
    "detail.bookPlant": "ಈ ಸಸ್ಯವನ್ನು ಬುಕ್ ಮಾಡಿ",
    "detail.whatsappQuote": "WhatsApp ಮೂಲಕ ಉಲ್ಲೇಖ ಕೋರಿ",
    "bookings.title": "ನನ್ನ ಸಸ್ಯ ಬುಕಿಂಗ್‌ಗಳು",
    "bookings.empty":
      "ಇನ್ನೂ ಯಾವುದೇ ಸಸ್ಯಗಳನ್ನು ಬುಕ್ ಮಾಡಿಲ್ಲ. ನಮ್ಮ ಸಂಗ್ರಹವನ್ನು ಬ್ರೌಸ್ ಮಾಡಿ.",
    "bookings.sendWhatsApp": "WhatsApp ಮೂಲಕ ಬುಕಿಂಗ್ ಕಳುಹಿಸಿ",
    "bookings.remove": "ತೆಗೆದುಹಾಕಿ",
    "bookings.quantity": "ಪ್ರಮಾಣ",
    "bookings.estimatedTotal": "ಅಂದಾಜು ಮೊತ್ತ",
    "bookings.loginRequired":
      "ನಿಮ್ಮ ಬುಕಿಂಗ್‌ಗಳನ್ನು ನಿರ್ವಹಿಸಲು ದಯವಿಟ್ಟು ಲಾಗಿನ್ ಮಾಡಿ.",
    "about.title": "ಬಾಲಾಜಿ ಪ್ಲಾಂಟೇಶನ್ ನರ್ಸರಿ ಬಗ್ಗೆ",
    "about.story":
      "ಟಿಪಟೂರ್, ತುಮಕೂರು ಜಿಲ್ಲೆ, ಕರ್ನಾಟಕದಲ್ಲಿ ಸ್ಥಾಪಿತವಾದ ಬಾಲಾಜಿ ಪ್ಲಾಂಟೇಶನ್ ನರ್ಸರಿ ರೈತರು ಮತ್ತು ತೋಟಗಾರರಿಗೆ ಪ್ರೀಮಿಯಂ ಗುಣಮಟ್ಟದ ಸಸ್ಯಗಳನ್ನು ಒದಗಿಸುತ್ತಿದೆ.",
    "about.mission": "ನಮ್ಮ ಧ್ಯೇಯ",
    "about.missionText":
      "ಕರ್ನಾಟಕದಾದ್ಯಂತ ರೈತರು ಮತ್ತು ತೋಟಗಾರರಿಗೆ ಅತ್ಯುನ್ನತ ಗುಣಮಟ್ಟದ ತೋಟದ ಸಸ್ಯಗಳು ಮತ್ತು ತಜ್ಞ ಮಾರ್ಗದರ್ಶನ ಒದಗಿಸುವುದು.",
    "gallery.title": "ನಮ್ಮ ನರ್ಸರಿ ಗ್ಯಾಲರಿ",
    "gallery.subtitle": "ನಮ್ಮ ನರ್ಸರಿ ಮತ್ತು ನಾವು ಬೆಳೆಸುವ ಸುಂದರ ಸಸ್ಯಗಳ ಒಂದು ನೋಟ.",
    "blog.title": "ಸಸ್ಯ ಮಾರ್ಗದರ್ಶಿಗಳು ಮತ್ತು ಸಲಹೆಗಳು",
    "blog.subtitle": "ಸಸ್ಯ ಆರೈಕೆ, ಕೃಷಿ ತಂತ್ರಗಳು ಮತ್ತು ಹೆಚ್ಚಿನ ಬಗ್ಗೆ ತಿಳಿಯಿರಿ.",
    "blog.readMore": "ಮತ್ತಷ್ಟು ಓದಿ",
    "contact.title": "ನಮ್ಮನ್ನು ಸಂಪರ್ಕಿಸಿ",
    "contact.address": "ಟಿಪಟೂರ್, ತುಮಕೂರು ಜಿಲ್ಲೆ, ಕರ್ನಾಟಕ, ಭಾರತ",
    "contact.hours": "ಸೋಮ - ಭಾನು: ಬೆಳಿಗ್ಗೆ 9 – ಸಂಜೆ 6",
    "contact.name": "ನಿಮ್ಮ ಹೆಸರು",
    "contact.email": "ನಿಮ್ಮ ಇಮೇಲ್",
    "contact.phone": "ಫೋನ್ ಸಂಖ್ಯೆ",
    "contact.message": "ನಿಮ್ಮ ಸಂದೇಶ",
    "contact.send": "ಸಂದೇಶ ಕಳುಹಿಸಿ",
    "contact.success": "ಸಂದೇಶ ಯಶಸ್ವಿಯಾಗಿ ಕಳುಹಿಸಲಾಗಿದೆ!",
    "contact.fail": "ಸಂದೇಶ ಕಳುಹಿಸಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ, ದಯವಿಟ್ಟು ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.",
    "footer.description":
      "ಕರ್ನಾಟಕದಾದ್ಯಂತ ರೈತರು ಮತ್ತು ತೋಟಗಾರರಿಗೆ ಪ್ರೀಮಿಯಂ ಗುಣಮಟ್ಟದ ತೋಟದ ಸಸ್ಯಗಳು.",
    "footer.quickLinks": "ತ್ವರಿತ ಲಿಂಕ್‌ಗಳು",
    "footer.contactInfo": "ಸಂಪರ್ಕ ಮಾಹಿತಿ",
    "footer.services": "ನಮ್ಮ ಸೇವೆಗಳು",
    "footer.rights":
      "© 2024 ಬಾಲಾಜಿ ಪ್ಲಾಂಟೇಶನ್ ನರ್ಸರಿ. ಎಲ್ಲಾ ಹಕ್ಕುಗಳನ್ನು ಕಾಯ್ದಿರಿಸಲಾಗಿದೆ.",
    "price.from": "ಬೆಲೆ",
    perPlant: "ಪ್ರತಿ ಸಸ್ಯ",
  },
};

const LanguageContext = createContext<LanguageContextType | undefined>(
  undefined,
);

export const LanguageProvider = ({ children }: { children: ReactNode }) => {
  const [lang, setLangState] = useState<Lang>(() => {
    const saved = localStorage.getItem("balaji-lang");
    if (saved === "kn" || saved === "en") return saved;
    if (navigator.language.startsWith("kn")) return "kn";
    return "en";
  });

  const setLang = (l: Lang) => {
    setLangState(l);
    localStorage.setItem("balaji-lang", l);
  };

  const t = (key: string) => translations[lang][key] || key;

  return (
    <LanguageContext.Provider value={{ lang, setLang, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useLanguage must be used within LanguageProvider");
  return ctx;
};
