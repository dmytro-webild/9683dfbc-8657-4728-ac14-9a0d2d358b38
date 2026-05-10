"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import BlogCardOne from '@/components/sections/blog/BlogCardOne';
import ContactCenter from '@/components/sections/contact/ContactCenter';
import FaqSplitMedia from '@/components/sections/faq/FaqSplitMedia';
import FeatureCardTwelve from '@/components/sections/feature/FeatureCardTwelve';
import FooterBaseCard from '@/components/sections/footer/FooterBaseCard';
import HeroSplit from '@/components/sections/hero/HeroSplit';
import InlineImageSplitTextAbout from '@/components/sections/about/InlineImageSplitTextAbout';
import NavbarStyleFullscreen from '@/components/navbar/NavbarStyleFullscreen/NavbarStyleFullscreen';
import ProductCardTwo from '@/components/sections/product/ProductCardTwo';
import TestimonialCardFive from '@/components/sections/testimonial/TestimonialCardFive';

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="text-shift"
        defaultTextAnimation="entrance-slide"
        borderRadius="soft"
        contentWidth="small"
        sizing="mediumSizeLargeTitles"
        background="grid"
        cardStyle="gradient-mesh"
        primaryButtonStyle="radial-glow"
        secondaryButtonStyle="glass"
        headingFontWeight="light"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarStyleFullscreen
      navItems={[
        {
          name: "Home",
          id: "hero",
        },
        {
          name: "About",
          id: "about",
        },
        {
          name: "Menu",
          id: "features",
        },
        {
          name: "Testimonials",
          id: "testimonials",
        },
        {
          name: "FAQ",
          id: "faq",
        },
        {
          name: "Contact",
          id: "contact",
        },
      ]}
      brandName="Lavash"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroSplit
      background={{
        variant: "gradient-bars",
      }}
      title="Farm-to-Table, Hearty & Homey"
      description="Experience fresh, organic ingredients served in a rustic country-style setting. Enjoy dining under the open sky on our beautiful terrace."
      buttons={[
        {
          text: "Book a Table",
          href: "#contact",
        },
        {
          text: "View Our Menu",
          href: "#features",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/french-restaurant-scene-paris-france-sidewalk-cafe_1101-2310.jpg?_wi=1"
      imageAlt="Lavash Restaurant terrace and rustic atmosphere"
      mediaAnimation="slide-up"
      avatars={[
        {
          src: "http://img.b2bpic.net/free-photo/bird-city-sparrow-sitting-table-outdoor-cafe_1153-4661.jpg",
          alt: "Bird in city. Sparrow sitting on table in outdoor cafe",
        },
        {
          src: "http://img.b2bpic.net/free-photo/rustic-patio-with-deck-furniture-vegetation_23-2150698354.jpg",
          alt: "Rustic patio with deck furniture and vegetation",
        },
        {
          src: "http://img.b2bpic.net/free-photo/young-beautiful-girl-reading-sitting-cafe_176420-5935.jpg",
          alt: "Young beautiful girl reading, sitting in cafe.",
        },
        {
          src: "http://img.b2bpic.net/free-photo/therapist-taking-notes-mental-health-progress-with-adolescent_482257-124828.jpg",
          alt: "Therapist taking notes of the mental health progress with an adolescent",
        },
        {
          src: "http://img.b2bpic.net/free-photo/happy-couple-holding-each-other-s-hand_23-2147891266.jpg",
          alt: "Happy couple holding each other's hand",
        },
      ]}
      avatarText="Loved by 10,000+ local foodies"
      marqueeItems={[
        {
          type: "text",
          text: "Locally Sourced Ingredients",
        },
        {
          type: "text",
          text: "Rustic Dining Experience",
        },
        {
          type: "text",
          text: "Handcrafted Seasonal Cocktails",
        },
        {
          type: "text",
          text: "Romantic Terrace Ambience",
        },
        {
          type: "text",
          text: "Family-Friendly Atmosphere",
        },
      ]}
    />
  </div>

  <div id="about" data-section="about">
      <InlineImageSplitTextAbout
      useInvertedBackground={true}
      heading={[
        {
          type: "text",
          content: "Our farm-to-table",
        },
        {
          type: "image",
          src: "http://img.b2bpic.net/free-photo/farmer-holding-crate-freshly-harvested-vegetables_23-2151983628.jpg",
          alt: "Fresh farm produce",
        },
        {
          type: "text",
          content: "journey",
        },
      ]}
    />
  </div>

  <div id="features" data-section="features">
      <FeatureCardTwelve
      animationType="slide-up"
      textboxLayout="split"
      useInvertedBackground={false}
      features={[
        {
          id: "f1",
          label: "Atmosphere",
          title: "Cozy & Romantic",
          items: [
            "Romantic dining nooks",
            "Rustic country aesthetic",
            "Terrace with a view",
          ],
        },
        {
          id: "f2",
          label: "Menu",
          title: "Organic Offerings",
          items: [
            "Seasonal organic dishes",
            "Local farm produce",
            "Vegetarian & Vegan options",
          ],
        },
        {
          id: "f3",
          label: "Bar",
          title: "Expert Selection",
          items: [
            "Great wine list",
            "Craft cocktail menu",
            "Handpicked beer selection",
          ],
        },
      ]}
      title="Why Guests Love Us"
      description="From local ingredients to a romantic atmosphere, we serve up authentic experiences."
    />
  </div>

  <div id="products" data-section="products">
      <ProductCardTwo
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="three-columns-all-equal-width"
      useInvertedBackground={true}
      products={[
        {
          id: "p1",
          brand: "Organic",
          name: "Seasonal Farm Salad",
          price: "$18",
          rating: 5,
          reviewCount: "120",
          imageSrc: "http://img.b2bpic.net/free-photo/turkish-delight-rahat-lokum-with-hazelnuts-yellow-plate_114579-59339.jpg?_wi=1",
        },
        {
          id: "p2",
          brand: "Bar",
          name: "Signature Garden Cocktail",
          price: "$15",
          rating: 5,
          reviewCount: "85",
          imageSrc: "http://img.b2bpic.net/free-photo/daiquiri-cocktails-with-lime-slices_23-2149486837.jpg?_wi=1",
        },
        {
          id: "p3",
          brand: "Dessert",
          name: "Handmade Berry Tart",
          price: "$12",
          rating: 5,
          reviewCount: "92",
          imageSrc: "http://img.b2bpic.net/free-photo/top-view-yummy-honey-cake-different-slices-light_140725-129598.jpg?_wi=1",
        },
        {
          id: "p4",
          brand: "Organic",
          name: "Rustic Whole Grain Pizza",
          price: "$22",
          rating: 4,
          reviewCount: "78",
          imageSrc: "http://img.b2bpic.net/free-photo/female-fitness-holding-salad-dish-with-milk-eggs-dumbbells-table-healthy-lifestyle-concept_1428-627.jpg",
        },
        {
          id: "p5",
          brand: "Bar",
          name: "Organic Reserve Wine",
          price: "$45",
          rating: 5,
          reviewCount: "64",
          imageSrc: "http://img.b2bpic.net/free-photo/serving-platter-side-dish-served-with-white-wine_140725-8665.jpg",
        },
        {
          id: "p6",
          brand: "Organic",
          name: "Farmhouse Small Plate",
          price: "$20",
          rating: 5,
          reviewCount: "110",
          imageSrc: "http://img.b2bpic.net/free-photo/pumpkin-pie-festive-table_23-2147961423.jpg",
        },
      ]}
      title="Popular Bites & Drinks"
      description="Our chef's curated selection of seasonal favorites."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardFive
      textboxLayout="default"
      useInvertedBackground={false}
      testimonials={[
        {
          id: "1",
          name: "Sarah Miller",
          date: "Oct 2023",
          title: "Loved the atmosphere!",
          quote: "Truly a romantic escape.",
          tag: "Lunch",
          avatarSrc: "http://img.b2bpic.net/free-photo/adorable-lovely-woman-fashion-clothes-is-sitting-open-air-cafe-is-using-smartphone-waiting-friends-city-lights-background_291650-842.jpg",
          imageSrc: "http://img.b2bpic.net/free-photo/french-restaurant-scene-paris-france-sidewalk-cafe_1101-2310.jpg?_wi=2",
          imageAlt: "happy diner portrait restaurant",
        },
        {
          id: "2",
          name: "James Gordon",
          date: "Sep 2023",
          title: "Best organic food",
          quote: "The terrace is incredible.",
          tag: "Dinner",
          avatarSrc: "http://img.b2bpic.net/free-photo/front-view-smiley-woman-sitting-table_23-2149655596.jpg",
          imageSrc: "http://img.b2bpic.net/free-photo/farmer-holding-crate-freshly-harvested-vegetables_23-2151983628.jpg",
          imageAlt: "happy diner portrait restaurant",
        },
        {
          id: "3",
          name: "Lisa Chen",
          date: "Aug 2023",
          title: "Incredible cocktails",
          quote: "A hidden gem in the country.",
          tag: "Brunch",
          avatarSrc: "http://img.b2bpic.net/free-photo/portrait-woman-enjoying-fresh-cheese_52683-110429.jpg",
          imageSrc: "http://img.b2bpic.net/free-photo/turkish-delight-rahat-lokum-with-hazelnuts-yellow-plate_114579-59339.jpg?_wi=2",
          imageAlt: "happy diner portrait restaurant",
        },
        {
          id: "4",
          name: "Robert Smith",
          date: "Jul 2023",
          title: "Family friendly",
          quote: "Kids loved the garden vibe.",
          tag: "Dinner",
          avatarSrc: "http://img.b2bpic.net/free-photo/two-female-friends-cafe_23-2148721131.jpg",
          imageSrc: "http://img.b2bpic.net/free-photo/daiquiri-cocktails-with-lime-slices_23-2149486837.jpg?_wi=2",
          imageAlt: "happy diner portrait restaurant",
        },
        {
          id: "5",
          name: "Emily White",
          date: "Jun 2023",
          title: "Highly recommend",
          quote: "The wine list is top notch.",
          tag: "Lunch",
          avatarSrc: "http://img.b2bpic.net/free-photo/girl-sitting-table-holding-mobile-phone-indoors_171337-17097.jpg",
          imageSrc: "http://img.b2bpic.net/free-photo/top-view-yummy-honey-cake-different-slices-light_140725-129598.jpg?_wi=2",
          imageAlt: "happy diner portrait restaurant",
        },
      ]}
      title="Guest Stories"
      description="Read what our lovely guests have to say about their experience."
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqSplitMedia
      textboxLayout="split"
      useInvertedBackground={true}
      faqs={[
        {
          id: "q1",
          title: "Do I need a reservation?",
          content: "Yes, we highly recommend making reservations for brunch, lunch, and dinner to ensure a table.",
        },
        {
          id: "q2",
          title: "Is the restaurant wheelchair accessible?",
          content: "Yes, we offer accessible seating, entrance, and car parking facilities.",
        },
        {
          id: "q3",
          title: "Do you have vegan options?",
          content: "Absolutely! We pride ourselves on having a wide selection of vegetarian and vegan dishes.",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/front-view-delicious-thanksgiving-meal_23-2148629568.jpg"
      mediaAnimation="slide-up"
      title="Common Questions"
      description="Everything you need to know about dining at Lavash."
      faqsAnimation="slide-up"
    />
  </div>

  <div id="blog" data-section="blog">
      <BlogCardOne
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      title="Fresh Updates"
      description="Latest news from the farm to our table."
      blogs={[
        {
          id: "b1",
          category: "News",
          title: "Summer Menu Launch",
          excerpt: "Discover new seasonal dishes.",
          imageSrc: "http://img.b2bpic.net/free-photo/thanksgiving-turkey-cloth_23-2147709481.jpg",
          authorName: "Chef Maria",
          authorAvatar: "http://img.b2bpic.net/free-photo/beautiful-mature-woman-having-fun-time_23-2149232830.jpg",
          date: "June 1",
        },
        {
          id: "b2",
          category: "Farm",
          title: "Local Harvest Picks",
          excerpt: "Meet our local farm partners.",
          imageSrc: "http://img.b2bpic.net/free-photo/set-fresh-raw-vegetables-products-table-modern-kitchen-room-healthy-eating-organic-food_1157-41854.jpg",
          authorName: "Chef Maria",
          authorAvatar: "http://img.b2bpic.net/free-photo/portrait-waitress-standing-with-disposable-coffee-cup_107420-12311.jpg",
          date: "May 25",
        },
        {
          id: "b3",
          category: "Events",
          title: "Weekend Brunch Tips",
          excerpt: "Best time to visit for brunch.",
          imageSrc: "http://img.b2bpic.net/free-photo/top-view-delicious-chicken-salad-with-mayyonaise-vegetables-white-desk-snack-ripe-color-meat-fresh-meal-salad_140725-117728.jpg",
          authorName: "Manager John",
          authorAvatar: "http://img.b2bpic.net/free-photo/man-looking-shop-mirror-night-out_23-2149143997.jpg",
          date: "May 20",
        },
      ]}
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactCenter
      useInvertedBackground={true}
      background={{
        variant: "gradient-bars",
      }}
      tag="Stay Updated"
      title="Join Our Newsletter"
      description="Get exclusive updates on menu changes, events, and seasonal farm-to-table news."
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterBaseCard
      logoText="Lavash"
      columns={[
        {
          title: "Dine",
          items: [
            {
              label: "Breakfast",
              href: "#",
            },
            {
              label: "Lunch",
              href: "#",
            },
            {
              label: "Dinner",
              href: "#",
            },
          ],
        },
        {
          title: "Info",
          items: [
            {
              label: "Contact",
              href: "#contact",
            },
            {
              label: "FAQ",
              href: "#faq",
            },
            {
              label: "Privacy",
              href: "#",
            },
          ],
        },
      ]}
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
