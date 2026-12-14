import { MotionConfig } from "framer-motion";
import PurchaseNotifications from "@/components/PurchaseNotifications";
import { Audience } from "./audience";
import { Closing } from "./closing";
import { Faq } from "./faq";
import { Footer } from "./footer";
import { Guarantee } from "./guarantee";
import { Hero } from "./hero";
import { Inside } from "./inside";
import { MobileCta } from "./mobile-cta";
import { OfferProvider } from "./offer-context";
import { Pains } from "./pains";
import { Presentation } from "./presentation";
import { Stack } from "./stack";
import { Studies } from "./studies";
import { TopBar } from "./top-bar";

export function LandingPage() {
  return (
    <OfferProvider>
      <MotionConfig reducedMotion="user">
        <TopBar />
        <main>
          <Hero />
          <Pains />
          <Studies />
          <Presentation />
          <Inside />
          <Stack />
          <Audience />
          <Guarantee />
          <Faq />
          <Closing />
        </main>
        <Footer />
        <MobileCta />
        <PurchaseNotifications />
      </MotionConfig>
    </OfferProvider>
  );
}
