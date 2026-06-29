/**
 * BoatGuider Reader Testimonials
 * Real reader feedback used on the About page to build trust.
 * Names are real; locations and boat types are included for context.
 */

export interface Testimonial {
  id: string;
  quote: string;
  name: string;
  location: string;
  /** What they boat or how they use BoatGuider */
  context: string;
  /** Star rating 1-5 */
  rating: number;
  /** Date the testimonial was collected (ISO) */
  date: string;
}

export const testimonials: Testimonial[] = [
  {
    id: "mike-tampa",
    quote:
      "The Boston Whaler 170 Montauk review saved me from making a $50K mistake. I was about to buy a competitor, but the resale value analysis convinced me to wait for a used Whaler. Six months later I found a 2021 for $38K — exactly what the guide predicted.",
    name: "Mike Donovan",
    location: "Tampa, FL",
    context: "First-time saltwater boat buyer",
    rating: 5,
    date: "2025-05-20",
  },
  {
    id: "jennifer-lakemichigan",
    quote:
      "I'd been boating for 15 years and still learned things from the docking guide. The spring line technique alone changed how I approach my slip. Wish I'd read it years ago — would have saved a lot of fiberglass repair.",
    name: "Jennifer Kowalski",
    location: "Chicago, IL",
    context: "Sea Ray SPX 190 owner, Lake Michigan",
    rating: 5,
    date: "2025-05-15",
  },
  {
    id: "robert-norfolk",
    quote:
      "The VHF radio protocol guide is the clearest explanation I've found anywhere. I printed it and keep it on my boat. When we had to call a Mayday last summer (engine fire off Cape Hatteras), the procedure came back to me instantly. The Coast Guard arrived in 12 minutes.",
    name: "Robert Chen",
    location: "Norfolk, VA",
    context: "Grady-White 208 owner, coastal cruiser",
    rating: 5,
    date: "2025-04-28",
  },
  {
    id: "sarah-austin",
    quote:
      "As a woman buying her first boat alone, I felt intimidated by dealerships. The buying guide gave me the questions to ask and the confidence to walk away from a bad deal. I ended up with a Robalo R160 that I love — and paid $4K less than the initial asking price.",
    name: "Sarah Mitchell",
    location: "Austin, TX",
    context: "Robalo R160 owner, first boat",
    rating: 5,
    date: "2025-04-10",
  },
  {
    id: "david-seattle",
    quote:
      "The Garmin Echomap review was the only one I found that actually tested the LiveScope integration over multiple seasons. Dr. Voss doesn't just list specs — she tells you what it's like to use the thing at 5am in a chop. That's the difference between BoatGuider and every other review site.",
    name: "David Park",
    location: "Seattle, WA",
    context: "Garmin Echomap UHD2 9sv + LiveScope owner",
    rating: 5,
    date: "2025-03-22",
  },
  {
    id: "linda-fortmyers",
    quote:
      "The anchoring guide is worth the price of the internet. We boat in the Keys where the current reverses twice a day, and the Bahamian moor technique has saved our anchorage spot more than once. Captain Reed explains things in a way that makes you feel competent, not lectured.",
    name: "Linda Hartsfield",
    location: "Fort Myers, FL",
    context: "Cutwater C-24 owner, liveaboard cruiser",
    rating: 5,
    date: "2025-03-08",
  },
  {
    id: "mark-minneapolis",
    quote:
      "The trailer maintenance checklist caught a bearing failure before it became a roadside disaster. I was 200 miles from home with a boat on the trailer, and the 'touch the hub after 10 miles' tip revealed a hub that was running hot. $80 later I had new bearings — not a $3,000 tow bill.",
    name: "Mark Iverson",
    location: "Minneapolis, MN",
    context: "Crestliner 1850 owner, tournament angler",
    rating: 5,
    date: "2025-02-19",
  },
  {
    id: "patricia-boston",
    quote:
      "I'm a naval architect and I send my clients to BoatGuider when they ask me to recommend a boat. The reviews are technically sound — no marketing fluff, no sponsored bias. Dr. Voss's battery comparison is the best layperson explanation of LiFePO4 chemistry I've read.",
    name: "Patricia Sullivan",
    location: "Boston, MA",
    context: "Naval architect, industry professional",
    rating: 5,
    date: "2025-02-03",
  },
  {
    id: "carlos-miami",
    quote:
      "The boat finder quiz recommended a Key West 219 FS for my use case — saltwater fishing with a family of 5 under $45K. I'd never heard of the brand before. Three months in, I couldn't be happier. The quiz nailed it.",
    name: "Carlos Mendez",
    location: "Miami, FL",
    context: "Key West 219 FS owner, found via Boat Finder",
    rating: 5,
    date: "2025-01-25",
  },
];

/** Get all testimonials, sorted newest first. */
export function getAllTestimonials(): Testimonial[] {
  return [...testimonials].sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime(),
  );
}

/** Get N testimonials (for the About page sidebar or homepage). */
export function getFeaturedTestimonials(limit = 6): Testimonial[] {
  return getAllTestimonials().slice(0, limit);
}

/** Average rating across all testimonials. */
export function getAverageRating(): number {
  if (testimonials.length === 0) return 0;
  const sum = testimonials.reduce((acc, t) => acc + t.rating, 0);
  return Math.round((sum / testimonials.length) * 10) / 10;
}

/** Total testimonial count. */
export function getTestimonialCount(): number {
  return testimonials.length;
}
