"use client"

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarStyleCentered from '@/components/navbar/NavbarStyleCentered/NavbarStyleCentered';
import HeroBillboardRotatedCarousel from '@/components/sections/hero/HeroBillboardRotatedCarousel';
import MetricSplitMediaAbout from '@/components/sections/about/MetricSplitMediaAbout';
import ProductCardFour from '@/components/sections/product/ProductCardFour';
import TestimonialCardFive from '@/components/sections/testimonial/TestimonialCardFive';
import SocialProofOne from '@/components/sections/socialProof/SocialProofOne';
import FaqBase from '@/components/sections/faq/FaqBase';
import TeamCardFive from '@/components/sections/team/TeamCardFive';
import FooterLogoEmphasis from '@/components/sections/footer/FooterLogoEmphasis';
import FloatingGradientBackground from '@/components/background/floatingGradientBackground/FloatingGradientBackground';
import { Sparkles, Heart, Award, Star, HelpCircle } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
      defaultButtonVariant="expand-hover"
      defaultTextAnimation="background-highlight"
      borderRadius="rounded"
      contentWidth="compact"
      sizing="large"
      background="fluid"
      cardStyle="gradient-radial"
      primaryButtonStyle="radial-glow"
      secondaryButtonStyle="solid"
      headingFontWeight="bold"
    >
      <div id="nav" data-section="nav">
        <NavbarStyleCentered
          navItems={[
            { name: "Home", id: "hero" },
            { name: "About", id: "about" },
            { name: "Products", id: "products" },
            { name: "Reviews", id: "testimonials" },
            { name: "Contact", id: "contact" }
          ]}
          button={{ text: "Shop Now", href: "products" }}
          brandName="Idial"
        />
      </div>

      <div id="hero" data-section="hero" className="relative">
        <FloatingGradientBackground />
        <HeroBillboardRotatedCarousel
          title="Discover Your Signature Scent"
          description="Indulge in our curated collection of luxury fragrances from around the world. Each bottle tells a story of elegance, sophistication, and timeless beauty."
          tag="Premium Collection"
          tagIcon={Sparkles}
          tagAnimation="slide-up"
          background={{ variant: "plain" }}
          buttons={[
            { text: "Explore Collection", href: "products" },
            { text: "Learn More", href: "about" }
          ]}
          buttonAnimation="slide-up"
          carouselItems={[
            { id: "1", imageSrc: "http://img.b2bpic.net/free-vector/elegant-fragance-blurred-background_52683-428.jpg", imageAlt: "Luxury Perfume Bottle 1" },
            { id: "2", imageSrc: "http://img.b2bpic.net/free-photo/ecofriendly-beauty-product_23-2150669153.jpg", imageAlt: "Luxury Perfume Bottle 2" },
            { id: "3", imageSrc: "http://img.b2bpic.net/free-photo/arrangement-with-foundation-bottle_23-2149030337.jpg", imageAlt: "Luxury Perfume Bottle 3" },
            { id: "4", imageSrc: "http://img.b2bpic.net/free-photo/top-view-expensive-perfume-elegant-package-as-present-dark-table_140725-141888.jpg", imageAlt: "Luxury Perfume Bottle 4" },
            { id: "5", imageSrc: "http://img.b2bpic.net/free-photo/close-up-shimmering-lights_23-2147786082.jpg", imageAlt: "Luxury Perfume Bottle 5" },
            { id: "6", imageSrc: "http://img.b2bpic.net/free-photo/front-view-cologne-bottle-branch-rotten-wood-isolated-purple-watercolor-background_140725-144906.jpg", imageAlt: "Luxury Perfume Bottle 6" }
          ]}
          autoPlay={true}
          autoPlayInterval={4000}
          ariaLabel="Hero section featuring luxury perfume carousel"
        />
      </div>

      <div id="about" data-section="about">
        <MetricSplitMediaAbout
          title="The Idial Experience"
          description="At Idial, we believe that fragrance is more than just a scent—it's an extension of your personality and a reflection of your style. With over a decade of expertise in curating the finest perfumes from renowned houses worldwide, we're committed to helping you find that perfect signature fragrance that makes you feel extraordinary."
          tag="About Us"
          tagIcon={Heart}
          tagAnimation="opacity"
          metrics={[
            { value: "15+", title: "Years of Excellence" },
            { value: "500+", title: "Premium Fragrances" }
          ]}
          imageSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3A47KqSdGj7sEG8mcGU4TIVm5ml/uploaded-1771860987566-afmvzen0.mp4"
          imageAlt="Luxury Perfume Collection"
          mediaAnimation="slide-up"
          metricsAnimation="slide-up"
          useInvertedBackground={true}
        />
      </div>

      <div id="products" data-section="products">
        <ProductCardFour
          title="Featured Fragrances"
          description="Explore our handpicked selection of the most luxurious and sought-after perfumes. Each fragrance is carefully chosen for its unique character and exceptional quality."
          tag="Bestsellers"
          tagIcon={Award}
          tagAnimation="slide-up"
          products={[
            { id: "1", name: "Oud Elegance", price: "$189", variant: "Rich Amber • 100ml", imageSrc: "http://img.b2bpic.net/free-photo/elegant-vegan-alcohol-arrangement_23-2149337693.jpg", imageAlt: "Oud Elegance Perfume" },
            { id: "2", name: "Rose Temptation", price: "$156", variant: "Floral Rose • 75ml", imageSrc: "http://img.b2bpic.net/free-photo/ecofriendly-beauty-product_23-2150669154.jpg", imageAlt: "Rose Temptation Perfume" },
            { id: "3", name: "Vanilla Dream", price: "$142", variant: "Warm Vanilla • 100ml", imageSrc: "http://img.b2bpic.net/free-photo/decor-composition-interior-house_169016-1458.jpg", imageAlt: "Vanilla Dream Perfume" },
            { id: "4", name: "Musk Seduction", price: "$165", variant: "Sensual Musk • 100ml", imageSrc: "http://img.b2bpic.net/free-photo/everyday-bath-utensils-dark-marble-background_58702-17750.jpg", imageAlt: "Musk Seduction Perfume" }
          ]}
          gridVariant="uniform-all-items-equal"
          animationType="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
          buttons={[
            { text: "View All Products", href: "#" }
          ]}
          buttonAnimation="slide-up"
        />
      </div>

      <div id="testimonials" data-section="testimonials">
        <TestimonialCardFive
          title="What Our Customers Say"
          description="Discover why fragrance lovers around the world trust Idial for their signature scents."
          tag="Reviews"
          tagIcon={Star}
          tagAnimation="slide-up"
          testimonials={[
            {
              id: "1",              name: "Sarah Johnson, Luxury Lifestyle Blogger",              date: "Date: 15 December 2024",              title: "Absolutely Exquisite Collection",              quote: "Idial has completely transformed my fragrance wardrobe. The quality is exceptional and the customer service is unmatched. I've found several signature scents that I absolutely adore.",              tag: "Verified Purchase",              avatarSrc: "http://img.b2bpic.net/premium-photo/stylish-twin-sisters-showcasing-unique-fashion-strong-family-bonds-modern-setting_1326977-22852.jpg?id=418068568",              imageSrc: "http://img.b2bpic.net/free-photo/high-fashion-portrait-young-elegant-blonde-woman-black-wool-hat-wearing-oversize-white-fringe-poncho-with-long-grey-dress_273443-3799.jpg?id=11195909"
            },
            {
              id: "2",              name: "Michael Chen, Fragrance Enthusiast",              date: "Date: 12 December 2024",              title: "Premium Quality Every Time",              quote: "The curated selection at Idial is truly impressive. Every fragrance I've purchased has exceeded my expectations. This is my go-to destination for luxury perfumes.",              tag: "Verified Purchase",              avatarSrc: "http://img.b2bpic.net/free-photo/thoughtful-blond-business-woman-sitting-couch_23-2148095700.jpg",              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3A47KqSdGj7sEG8mcGU4TIVm5ml/professional-portrait-of-a-male-instruct-1771845860247-65e654bc.png"
            },
            {
              id: "3",              name: "Emily Rodriguez, Fashion Designer",              date: "Date: 10 December 2024",              title: "Found My Signature Scent",              quote: "I've been searching for the perfect fragrance for years, and Idial made it effortless. The knowledgeable staff helped me discover something truly special that matches my personality.",              tag: "Verified Purchase",              avatarSrc: "http://img.b2bpic.net/premium-photo/business-woman-thinking-tablet-with-ideas-plan-deadline-as-project-manager-web-agency-communication-female-person-app-working-tech-connection-as-professional-company_590464-387270.jpg?id=288443928",              imageSrc: "http://img.b2bpic.net/free-photo/shot-beautiful-young-businesswoman-wearing-blue-chiffon-shirt-while-standing-with-folded-arms-black-wall_158595-6867.jpg?_wi=1"
            },
            {
              id: "4",              name: "David Kim, Corporate Executive",              date: "Date: 8 December 2024",              title: "Impeccable Service and Selection",              quote: "Idial offers both luxury and sophistication. Their attention to detail in every aspect—from product selection to packaging—is simply outstanding.",              tag: "Verified Purchase",              avatarSrc: "http://img.b2bpic.net/free-photo/portrait-smiling-woman-black-shirt-posing-white-background-high-quality-photo_114579-60993.jpg",              imageSrc: "http://img.b2bpic.net/premium-photo/fashion-frenzy_1029473-242534.jpg?id=163171949"
            },
            {
              id: "5",              name: "Jessica Martinez, Beauty Editor",              date: "Date: 5 December 2024",              title: "The Ultimate Fragrance Destination",              quote: "As a beauty professional, I'm always on the hunt for authentic luxury fragrances. Idial never disappoints—their collection is diverse, curated with excellence, and their expertise is invaluable.",              tag: "Verified Purchase",              avatarSrc: "http://img.b2bpic.net/free-photo/autumn-fashion-look-gorgeous-european-brunette-gir-trendy-white-jacket-dress-with-print-posing-holding-leather-handbag_273443-3859.jpg?id=11359736",              imageSrc: "http://img.b2bpic.net/free-photo/autumn-fashion-look-gorgeous-european-brunette-gir-trendy-white-jacket-dress-with-print-posing-holding-leather-handbag_273443-3859.jpg?id=11359736"
            },
            {
              id: "6",              name: "Alexander Thompson, Fragrance Collector",              date: "Date: 2 December 2024",              title: "A Treasure Trove for Perfume Lovers",              quote: "Idial is more than just a perfume shop—it's a curated experience. The selection is impeccable, rare finds are available, and the team's passion for fragrance is contagious.",              tag: "Verified Purchase",              avatarSrc: "http://img.b2bpic.net/premium-photo/full-body-portraits-fashionable-models-white_153608-36848.jpg?id=150854222",              imageSrc: "http://img.b2bpic.net/premium-photo/full-body-portraits-fashionable-models-white_153608-36848.jpg?id=150854222"
            }
          ]}
          textboxLayout="default"
          useInvertedBackground={false}
        />
      </div>

      <div id="socialproof" data-section="socialproof">
        <SocialProofOne
          title="Trusted by Fragrance Enthusiasts Worldwide"
          description="Idial proudly partners with the world's most prestigious fragrance houses and is trusted by discerning customers globally."
          tag="Partners"
          tagIcon={Award}
          tagAnimation="slide-up"
          textboxLayout="default"
          useInvertedBackground={true}
          names={["Chanel", "Dior", "Gucci", "Prada", "Versace", "Burberry", "Hermès", "Tom Ford"]}
          speed={40}
          showCard={true}
        />
      </div>

      <div id="faq" data-section="faq">
        <FaqBase
          title="Frequently Asked Questions"
          description="Find answers to common questions about our fragrances, shipping, and services."
          tag="Help Center"
          tagIcon={HelpCircle}
          tagAnimation="slide-up"
          faqs={[
            {
              id: "1",              title: "How do I choose the right fragrance for me?",              content: "Choosing a fragrance is a personal journey. We recommend visiting our shop to test our collection, or you can describe your preferences to our expert staff who will help guide you toward the perfect scent. Consider your personality, lifestyle, and the season when selecting."
            },
            {
              id: "2",              title: "What is the difference between Eau de Parfum and Eau de Toilette?",              content: "The main difference lies in fragrance concentration. Eau de Parfum (EDP) typically contains 15-20% fragrance concentration and lasts 4-6 hours, while Eau de Toilette (EDT) contains 5-15% and lasts 2-4 hours. EDP is generally more luxurious and longer-lasting, making it ideal for special occasions."
            },
            {
              id: "3",              title: "Do you offer samples or testers?",              content: "Yes! We offer complimentary fragrance samples so you can test perfumes at home before committing to a full bottle. Simply ask our staff, and we'll be delighted to provide samples of your favorite fragrances."
            },
            {
              id: "4",              title: "How should I store my fragrances?",              content: "To preserve fragrance quality, store bottles in a cool, dark place away from direct sunlight and heat. Keep caps tightly sealed and avoid storing in bathrooms where humidity can affect the scent. Proper storage ensures your fragrance lasts longer and maintains its original character."
            },
            {
              id: "5",              title: "Do you offer international shipping?",              content: "Yes, we ship worldwide! Shipping costs and delivery times vary by location. Standard international shipping typically takes 10-15 business days. We also offer expedited shipping options for orders that need to arrive quickly."
            },
            {
              id: "6",              title: "What is your return policy?",              content: "We stand behind our products with a 30-day satisfaction guarantee. If you're not completely satisfied with your purchase, you can return unopened bottles for a full refund or exchange. Opened bottles can be exchanged for a different fragrance of equal or lesser value."
            }
          ]}
          textboxLayout="default"
          useInvertedBackground={false}
          faqsAnimation="slide-up"
          animationType="smooth"
          showCard={true}
        />
      </div>

      <div id="team" data-section="team">
        <TeamCardFive
          title="Meet Our Fragrance Experts"
          description="Our passionate team of fragrance specialists brings decades of combined experience to help you find your perfect scent."
          tag="Team"
          tagAnimation="opacity"
          team={[
            {
              id: "1",              name: "Alexandra Sterling",              role: "Master Perfumer",              imageSrc: "http://img.b2bpic.net/free-photo/pretty-woman-long-brown-dress-enjoying-sunny-day-lovable-white-girl-retro-attire-walking-down-street_197531-11307.jpg?id=11935547",              imageAlt: "Alexandra Sterling"
            },
            {
              id: "2",              name: "Marcus Chen",              role: "Fragrance Consultant",              imageSrc: "http://img.b2bpic.net/free-photo/thoughtful-blond-business-woman-sitting-couch_23-2148095700.jpg?_wi=2",              imageAlt: "Marcus Chen"
            },
            {
              id: "3",              name: "Lucia Rossi",              role: "Scent Curator",              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3A47KqSdGj7sEG8mcGU4TIVm5ml/smiling-female-student-approximately-20--1771845858654-5c229528.png",              imageAlt: "Lucia Rossi"
            },
            {
              id: "4",              name: "James Mitchell",              role: "Customer Experience Manager",              imageSrc: "http://img.b2bpic.net/free-photo/portrait-smiling-woman-black-shirt-posing-white-background-high-quality-photo_114579-60993.jpg?_wi=2",              imageAlt: "James Mitchell"
            }
          ]}
          animationType="slide-up"
          textboxLayout="default"
          useInvertedBackground={true}
        />
      </div>

      <div id="footer" data-section="footer">
        <FooterLogoEmphasis
          logoText="Idial"
          columns={[
            {
              items: [
                { label: "Home", href: "hero" },
                { label: "About Us", href: "about" },
                { label: "Products", href: "products" },
                { label: "Reviews", href: "testimonials" }
              ]
            },
            {
              items: [
                { label: "Customer Service", href: "#" },
                { label: "Shipping Info", href: "#" },
                { label: "Track Order", href: "#" },
                { label: "Returns", href: "#" }
              ]
            },
            {
              items: [
                { label: "Privacy Policy", href: "#" },
                { label: "Terms & Conditions", href: "#" },
                { label: "Shipping Policy", href: "#" },
                { label: "Contact Us", href: "#" }
              ]
            },
            {
              items: [
                { label: "Instagram", href: "https://instagram.com" },
                { label: "Facebook", href: "https://facebook.com" },
                { label: "Twitter", href: "https://twitter.com" },
                { label: "Pinterest", href: "https://pinterest.com" }
              ]
            }
          ]}
        />
      </div>
    </ThemeProvider>
  );
}
