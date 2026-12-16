export type Project = { src: string; title: string; category: string; alt: string };
export type Package = { name: string; slug: string; price: string; priceValue: string; tag: string; features: string[] };
export type SiteContent = {
  settings: { email: string; nav: string[]; footer: string; socials: { label: string; url: string }[] };
  projects: Project[];
  packages: Package[];
  faqs: { question: string; answer: string }[];
  pages: Record<string, Record<string, string>>;
  seo: Record<string, { title: string; description: string }>;
};

const photos = Object.values(import.meta.glob('/assets/*.jpg', { eager: true, query: '?url', import: 'default' })) as string[];
const sortedPhotos = photos.sort();
const titles = ['A softer kind of ordinary','The light between','Sunday, held still','Details that stay','At the edge of summer','Made to be remembered'];
const categories = ['Portrait','Wedding','Editorial','Portrait','Product','Wedding'];

export const defaultContent: SiteContent = {
  settings: { email: 'hello@dioramastudio.com', nav: ['Selected work','Photography','Websites','Start a project'], footer: 'Good work should make you feel something.', socials: [] },
  projects: sortedPhotos.map((src,i)=>({src,title:titles[i]??`Frame ${i+1}`,category:categories[i]??'Photography',alt:titles[i]??`Studio photograph ${i+1}`})),
  packages: [
    {name:'The One Pager',slug:'landing-page',price:'From Rp 4.500.000',priceValue:'4500000',tag:'A focused first impression',features:['One custom-designed page','Mobile-first responsive build','Contact form or WhatsApp link','Two rounds of revisions','7–10 day delivery']},
    {name:'The Studio Site',slug:'company-profile',price:'From Rp 8.500.000',priceValue:'8500000',tag:'A home for your whole story',features:['Up to five custom pages','CMS-ready project structure','On-page SEO foundations','Three rounds of revisions','14–21 day delivery']},
    {name:'The Shopfront',slug:'online-store',price:'From Rp 15.000.000',priceValue:'15000000',tag:'A considered way to sell online',features:['Up to eight pages','Product catalogue setup','Commerce-ready architecture','Payment setup consultation','21–30 day delivery']}
  ],
  faqs: [
    {question:'What is included in the price?',answer:'Each package includes a custom design and build based on the scope above. Hosting, domain, copywriting and specialist integrations are scoped separately after we learn what you need.'},
    {question:'How does payment work?',answer:'We confirm the project scope and schedule together first. Deposit and payment milestones are agreed in your proposal before work begins.'},
    {question:'Can you make something outside these packages?',answer:'Absolutely. These are starting points. Share your idea and we will put together a custom scope and quote.'}
  ],
  pages: {
    home: {heroEyebrow:'INDEPENDENT CREATIVE STUDIO · INDONESIA',heroTitle:'Make it feel real.',heroLead:'Photography with feeling. Websites with purpose.',intro:'We are a small studio for big-feeling photographs and thoughtful digital spaces. Two disciplines, one point of view.',workEyebrow:'A FEW THINGS WE HAVE MADE',workTitle:'Stories, in their best light.',workBody:'A collection of moments and digital places, made with care from the first frame to the last detail.',manifestoTitle:'Capture the image. Build its world.',manifestoBody:'We bring the patience of photography to the way brands show up online. Every image, interface and interaction belongs to the same story.',servicesTitle:'Two ways to make something matter.',servicesBody:'Pick the medium that fits your moment. We will bring the same care to both.',quote:'We make things people stop for a second.'},
    photography: {eyebrow:'PHOTOGRAPHY / SELECTED STORIES',title:'Hold on to how it felt.',description:'People, places and little details, photographed with room to breathe.',cta:'Planning a day worth remembering?'},
    work: {eyebrow:'SELECTED WORK / IMAGE & INTERFACE',title:'Different frames. Same feeling.',description:'A growing collection of the stories we have helped shape.',digitalTitle:'Good things are in progress.'},
    packages: {eyebrow:'WEBSITE DESIGN / STARTING POINTS',title:'A good website starts with you.',description:'Choose a starting point. We will shape the details around your business, your audience and the way you want people to feel.',faqEyebrow:'A FEW THINGS PEOPLE ASK'},
    about: {eyebrow:'A SMALL STUDIO, A PERSONAL POINT OF VIEW',title:'Good work comes from paying attention.',description:'DioRamaStudio brings photography and website design into one small, thoughtful practice in Indonesia.',storyTitle:'A little world, made with care.',storyBody:'We believe the best work begins by noticing. The warmth in a room. The thing someone almost missed. The detail that makes a brand unmistakably itself.',storyBody2:'We make photographs and websites with that same attention: clear, considered, and full of character.',process:'Listen,Imagine,Make,Refine'},
    contact: {eyebrow:'A GOOD PLACE TO BEGIN',title:'Tell us a little about it.',description:'A few details are all we need to start a thoughtful conversation. We will get back to you within two working days.',submit:'Send your note'}
  },
  seo: {
    home:{title:'Make it feel real. — DioRamaStudio',description:'Photography with feeling. Websites with purpose.'},
    photography:{title:'Photography — DioRamaStudio',description:'People, places and little details, photographed with room to breathe.'},
    work:{title:'Selected Work — DioRamaStudio',description:'A growing collection of stories we have helped shape.'},
    packages:{title:'Website Design — DioRamaStudio',description:'Thoughtful website design packages from DioRamaStudio.'},
    about:{title:'About — DioRamaStudio',description:'A small, thoughtful creative practice in Indonesia.'},
    contact:{title:'Contact — DioRamaStudio',description:'Start a conversation with DioRamaStudio.'}
  }
};

export function mergeContent(value: unknown): SiteContent {
  if (!value || typeof value !== 'object') return structuredClone(defaultContent);
  const incoming=value as Partial<SiteContent>;
  return {
    ...structuredClone(defaultContent), ...incoming,
    settings:{...defaultContent.settings,...incoming.settings},
    projects:Array.isArray(incoming.projects)?incoming.projects:defaultContent.projects,
    packages:Array.isArray(incoming.packages)?incoming.packages:defaultContent.packages,
    faqs:Array.isArray(incoming.faqs)?incoming.faqs:defaultContent.faqs,
    pages:{...defaultContent.pages,...incoming.pages}, seo:{...defaultContent.seo,...incoming.seo}
  };
}
