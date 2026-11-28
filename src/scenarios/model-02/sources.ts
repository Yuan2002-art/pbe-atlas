import type { SourceRecord } from "@/scenarios/case-types";

/* ===========================================================================
   Model 02's source register.

   One register for all three cases, because all three read the same
   organiser sources and a register copied three times drifts three ways.
   Each case page prints only the records its own statements cite.

   TWO RECORDS HAVE NO URL, AND THAT IS NOT AN OMISSION

   Atlas case intelligence is a compilation of the Atlas's own records,
   whose underlying sources are listed on the case pages themselves. It is
   named as a compilation, with its class, rather than dressed as a single
   citable document.
   =========================================================================== */

const SRC: SourceRecord[] = [
  {
    id: "TLR-SRC-003",
    title:
      "UTMB World Series continues to support the growth of trail running in an extended partnership with HOKA",
    publisher: "UTMB World Series (event organiser)",
    url: "https://utmb.world/news/Hoka-title-partner-announcement",
    pageDate: "23 April 2024",
    fetched: "27 November 2026",
    publicClass: "First-party / Interested",
    official: "official",
  },
  {
    id: "TLR-SRC-013",
    title:
      "UTMB World Series welcomes HOKA as Premier level Footwear and Apparel Partner",
    publisher: "UTMB World Series (event organiser)",
    url: "https://utmb.world/get-excited/news/hoka-premier-partner",
    pageDate: "26 October 2021",
    fetched: "27 November 2026",
    publicClass: "First-party / Interested",
    official: "official",
  },
  {
    id: "TLR-SRC-014",
    title: "UTMB World Series Partners",
    publisher: "UTMB World Series (event organiser)",
    url: "https://utmb.world/utmb-world-series-partners",
    pageDate: "undated (current page)",
    fetched: "27 November 2026",
    publicClass: "First-party / Interested",
    official: "official",
  },
  {
    id: "TLR-SRC-015",
    title: "Ultra-Trail Village (2026)",
    publisher: "UTMB Mont-Blanc (event organiser)",
    url: "https://montblanc.utmb.world/get-involved/join-adventure/ultra-trail-village",
    pageDate: "undated (2026 edition page)",
    fetched: "27 November 2026",
    publicClass: "First-party / Interested",
    official: "official",
  },
  {
    id: "TLR-SRC-016",
    title:
      "Ultra-Trail Village — Guide d'installation / Logistic Guidelines 2026 (exhibitor guide, PDF)",
    publisher: "UTMB Mont-Blanc (event organiser)",
    url: "https://pdf.utmb.world/image/upload/v1785745399/montblanc/FAN%20EXPERIENCE%202026/EXHIBITOR_GUIDE_ULTRA_TRAIL_VILLAGE_MONT_BLANC_2026_b4f03ad492.pdf.pdf",
    pageDate: "PDF created 31 July 2026",
    fetched: "27 November 2026",
    publicClass: "First-party / Interested",
    official: "official",
  },
  {
    id: "TLR-SRC-017",
    title: "HOKA UTMB Mont-Blanc 2026 Animation Program",
    publisher: "UTMB Mont-Blanc (event organiser)",
    url: "https://montblanc.utmb.world/discover/the-event/animation",
    pageDate: "undated (2026 edition page)",
    fetched: "27 November 2026",
    publicClass: "First-party / Interested",
    official: "official",
  },
  {
    id: "TLR-SRC-019",
    title: "Arc'teryx Chamonix 74400 (store page)",
    publisher: "Arc'teryx",
    url: "https://stores.arcteryx.com/chamonix",
    pageDate: "undated (current page)",
    fetched: "27 November 2026",
    publicClass: "First-party / Interested",
    official: "official",
  },
  {
    id: "TLR-SRC-020",
    title: "Echoes (story page)",
    publisher: "Arc'teryx",
    url: "https://blog.arcteryx.com/stories/echoes/",
    pageDate: "undated (announces installations “later this summer”)",
    fetched: "27 November 2026",
    publicClass: "First-party / Interested",
    official: "official",
  },
  {
    id: "TLR-SRC-021",
    title: "DISTANCE X ARC'TERYX",
    publisher: "Distance (Paris running retailer; co-host of the activation)",
    url: "https://distance-store.com/en/pages/selection-running-trail",
    pageDate: "undated",
    fetched: "27 November 2026",
    publicClass: "First-party / Interested",
    official: "official (co-host)",
  },
  {
    id: "TLR-SRC-023",
    title:
      "ACG Unveils Picklejus: A Big-Mountain Trail Runner With GOATEK Traction Innovation",
    publisher: "NIKE, Inc. (newsroom)",
    url: "https://about.nike.com/en/newsroom/releases/acg-unveils-picklejus-big-mountain-trail-runner-with-goatek-traction-innovation",
    pageDate: "27 August 2026",
    fetched: "27 November 2026",
    publicClass: "First-party / Interested",
    official: "official",
  },
  {
    id: "TLR-SRC-024",
    title: "NIKE ACG EXPERIENCE: An immersive outdoor brand experience in Chamonix",
    publisher: "IS agency (event and experiential agency; portfolio page)",
    url: "https://www.agence-is.fr/en/realisations/NIKE_ACG_EXPERIENCE_2026",
    pageDate: "undated (project period stated as September 2026)",
    fetched: "27 November 2026",
    publicClass: "Industry-affiliated",
    official: "secondary (agency self-report)",
  },
  {
    id: "TLR-SRC-025",
    title: "UTMB 2026 with Nike ACG",
    publisher: "Run Store Zurich (retailer blog)",
    url: "https://www.runstorezurich.com/blogs/news/utmb-2026-with-nike-acg",
    pageDate: "undated",
    fetched: "27 November 2026",
    publicClass: "Industry-affiliated",
    official: "secondary (retailer self-report)",
  },
  {
    id: "TLR-SRC-026",
    title: "ACG GOAT 1000: Vertical Kilometre Chamonix (Race Report)",
    publisher: "Nike (nike.com UK)",
    url: "https://www.nike.com/gb/a/acg-goat-1000-vertical-kilometre",
    pageDate: "27 August 2026",
    fetched: "27 November 2026",
    publicClass: "First-party / Interested",
    official: "official",
  },
  {
    id: "TLR-SRC-027",
    title: "HOKA UTMB Mont-Blanc 2027: The Race Week Schedule Revealed",
    publisher: "UTMB World Series (event organiser)",
    url: "https://utmb.world/news/Schedule-Mont-Blanc",
    pageDate: "24 November 2026",
    fetched: "27 November 2026",
    publicClass: "First-party / Interested",
    official: "official",
  },
  {
    id: "TLR-SRC-028",
    title: "Tecton X 4 (men's product page, Black / Neon Green)",
    publisher: "HOKA (Deckers Brands), Australia store",
    url: "https://au.hoka.com/products/tecton-x-4-1176632-bnng-bnng",
    pageDate: "not stated (live product page)",
    fetched: "27 November 2026",
    publicClass: "First-party / Interested",
    official: "official",
  },
  {
    id: "TLR-SRC-029",
    title: "Sylan 2 Shoe Men's",
    publisher: "Arc'teryx (Amer Sports), U.S. store",
    url: "https://arcteryx.com/us/en/shop/mens/sylan-2-shoe-0155",
    pageDate: "not stated (live product page)",
    fetched: "27 November 2026",
    publicClass: "First-party / Interested",
    official: "official",
  },
  {
    id: "TLR-SRC-030",
    title: "How we made the Sylan 2 trail running shoe",
    publisher: "Arc'teryx (Amer Sports)",
    url: "https://arcteryx.com/us/en/product-advice/making-sylan-2-shoe",
    pageDate: "9 June 2026",
    fetched: "27 November 2026",
    publicClass: "First-party / Interested",
    official: "official",
  },
  {
    id: "TLR-SRC-031",
    title: "Nike ACG Ultrafly Trail (Trail-Racing Shoes)",
    publisher: "NIKE, Inc. (nike.com UK)",
    url: "https://www.nike.com/gb/t/acg-ultrafly-trail-racing-shoes-bddi5f1L",
    pageDate: "not stated (live product page)",
    fetched: "27 November 2026",
    publicClass: "First-party / Interested",
    official: "official",
  },
  {
    id: "TLR-SRC-032",
    title: "Behind the Design: ACG Ultrafly",
    publisher: "NIKE, Inc. (nike.com)",
    url: "https://www.nike.com/acg/acg-ultrafly-behind-design",
    pageDate: "not stated",
    fetched: "27 November 2026",
    publicClass: "First-party / Interested",
    official: "official",
  },
  {
    id: "Atlas case: ACG Bukchon Maru",
    title:
      "Atlas case intelligence: ACG Bukchon Maru, Seoul (opened 30 October 2026); non-event context",
    publisher: "TLR Atlas",
    url: null,
    pageDate: "Atlas record",
    publicClass: "Atlas case intelligence",
    official: "secondary compilation",
    note:
      "Underlying sources: the Nike Korea ACG page (official) and Yonhap, Financial News and Herald Business (editorial). Non-event context only; not evidence of Chamonix capability.",
  },
  {
    id: "Atlas case: UTMB Mont-Blanc Activation Ecosystem",
    title:
      "Atlas case intelligence: HOKA activation ecosystem at the 2026 edition",
    publisher: "TLR Atlas",
    url: null,
    pageDate: "Atlas record",
    publicClass: "Atlas case intelligence (underlying sources partly editorial)",
    official: "secondary compilation",
  },
];

const BY_ID = new Map(SRC.map((s) => [s.id, s]));

/** The records a case actually cites, in the order given. A register that
 *  lists sources a page never cites invites a reader to assume they were
 *  used. */
export function sourcesFor(ids: string[]): SourceRecord[] {
  return ids.map((id) => BY_ID.get(id)).filter((s): s is SourceRecord => !!s);
}

export const ALL_SOURCES = SRC;
