// /reviews के सारे cards, दिखने के क्रम में। pages/reviews.astro पहले 20 दिखाता है, बाकी pages/reviews/[page].astro से आते हैं
// testimonials.json ashishshukla.dev/reviews से आया है, जैसा था वैसा ही; photos public/images/testimonials में हैं
import testimonials from './testimonials.json';
import type { Voice } from './voices';

type Testimonial = { name: string; quote: string; source: string; photo?: string; role?: string };

// role पता न हो तो लिखते हैं कि बात कहाँ लिखी गई थी। Trustpilot के review पर लिंक नहीं, ashishshukla.dev की तरह
const toVoice = ({ name, quote, source, photo, role }: Testimonial): Voice => {
  const handle = source.match(/^https:\/\/x\.com\/(\w+)\//)?.[1];
  const platform = handle ? 'X' : source.includes('trustpilot.com') ? 'Trustpilot' : 'LinkedIn';
  return { name, quote, photo, role: role ?? (handle ? `@${handle}` : platform === 'Trustpilot' ? 'Review on Trustpilot' : 'Post on LinkedIn'), platform, url: platform === 'Trustpilot' ? undefined : source };
};

// एक row के दोनों cards बराबर ऊँचे हैं। छोटे card में खाली जगह कम रहे, इसलिए हर card का साथी अगले 8 में से वह है जिसकी लंबाई सबसे पास है; बाकी क्रम json वाला ही
const rest: Testimonial[] = [...testimonials];
const cards: { v: Voice; order: number }[] = [];
const add = (t: Testimonial) => cards.push({ v: toVoice(t), order: cards.length + 1 });
while (rest.length) {
  const first = rest.shift()!;
  add(first);
  const gaps = rest.slice(0, 8).map((t) => Math.abs(t.quote.length - first.quote.length));
  if (gaps.length) add(rest.splice(gaps.indexOf(Math.min(...gaps)), 1)[0]);
}

const perPage = 20; // सम संख्या, ताकि batch के बीच में row न टूटे
export const batches = Array.from({ length: Math.ceil(cards.length / perPage) }, (_, i) => cards.slice(i * perPage, (i + 1) * perPage));
