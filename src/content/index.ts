import type { ContentPage } from "@/content/types";
import auctionYourArt from "@/content/pages/auction-your-art";
import certificateTemplate from "@/content/pages/certificate-of-authenticity-template";
import artistStatementExamples from "@/content/pages/guide-artist-statement-examples";
import etsyAlternatives from "@/content/pages/guide-etsy-alternatives-for-artists";
import getIntoAGallery from "@/content/pages/guide-how-to-get-your-art-in-a-gallery";
import makeMoneyAsAnArtist from "@/content/pages/guide-how-to-make-money-as-an-artist";
import marketYourArt from "@/content/pages/guide-how-to-market-your-art";
import priceArt from "@/content/pages/guide-how-to-price-art";
import howToSellArtOnline from "@/content/pages/guide-how-to-sell-art-online";
import shipArt from "@/content/pages/guide-how-to-ship-art";
import sellArtNearMe from "@/content/pages/guide-sell-art-near-me";
import whereToSellArt from "@/content/pages/guide-where-to-sell-art";
import openCall from "@/content/pages/open-call-for-artists";
import sellArtOnline from "@/content/pages/sell-art-online";
import sellArtPrints from "@/content/pages/sell-art-prints";
import sellDigitalArt from "@/content/pages/sell-digital-art";
import sellDrawings from "@/content/pages/sell-drawings";
import sellPaintings from "@/content/pages/sell-paintings";
import sellPhotography from "@/content/pages/sell-photography";

/** Pages about selling a particular kind of work on Artiq. */
export const sellPages: ContentPage[] = [
  sellArtOnline,
  sellPaintings,
  sellDrawings,
  sellPhotography,
  sellDigitalArt,
  sellArtPrints,
  auctionYourArt,
];

/** Standalone pages for artists that are neither a guide nor about one medium. */
export const artistPages: ContentPage[] = [openCall, certificateTemplate];

export const guidePages: ContentPage[] = [
  howToSellArtOnline,
  whereToSellArt,
  priceArt,
  marketYourArt,
  shipArt,
  makeMoneyAsAnArtist,
  getIntoAGallery,
  sellArtNearMe,
  etsyAlternatives,
  artistStatementExamples,
];

export const contentPages: ContentPage[] = [...sellPages, ...artistPages, ...guidePages];

export const getContentPage = (path: string): ContentPage | undefined =>
  contentPages.find((page) => page.path === path);
