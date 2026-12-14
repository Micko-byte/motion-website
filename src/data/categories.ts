import { PHOTOS, type Photo } from './photos';

export type Product = {
  name: string;
  brand: string;
  description: string;
  url: string; // official product page
  image: string; // official product photo from the brand's own store/CDN
  alt: string;
  /** product shots on transparent/white backgrounds look best contained */
  fit?: 'contain' | 'cover';
};

export type Category = {
  slug: string;
  title: string;
  sector: string;
  kicker: string;
  headline: string;
  overview: string[];
  photo: Photo;
  products: Product[];
};

const shop = (src: string, w = 800) => `${src}?width=${w}`;

export const CATEGORIES: Category[] = [
  {
    slug: 'beauty-and-care',
    title: 'Beauty & care',
    sector: 'Personal Care',
    kicker: 'CATEGORY 01 / PERSONAL CARE',
    headline: 'Care, made personal.',
    overview: [
      'Personal care is one of the fastest-moving categories for creator-led marketing. Audiences want routines they can see working on skin and hair like theirs, explained by people they trust rather than by a polished advert.',
      'The brands below are led or founded by Black and African entrepreneurs, and build products for textured hair, melanin-rich skin and everyday rituals. They are a starting point for creators pitching honest, routine-based content.',
    ],
    photo: PHOTOS.beautyProfile,
    products: [
      {
        name: 'Detox Shampoo',
        brand: 'Pattern Beauty',
        description: 'A deep-cleansing shampoo that lifts product build-up, hard-water minerals and chlorine from curls without stripping moisture.',
        url: 'https://patternbeauty.com/products/detox-shampoo',
        image: shop('https://cdn.shopify.com/s/files/1/0149/4794/2500/files/PATTERN_ECOMM_PDP_DetoxShampoo_1.jpg'),
        alt: 'Pattern Beauty Detox Shampoo in a black and cream bottle with a line-drawn face, on a warm brown backdrop',
        fit: 'cover',
      },
      {
        name: 'Pomegranate & Honey Curl Smoothie',
        brand: 'Mielle',
        description: 'A moisture-rich styling cream with pomegranate extract and honey that defines curls and coils while reducing frizz.',
        url: 'https://mielleorganics.com/products/pomegranate-honey-curl-smoothie',
        image: shop('https://cdn.shopify.com/s/files/1/0763/8199/files/Packshot.jpg'),
        alt: 'Pink pump bottle of Mielle Pomegranate & Honey Curl Smoothie beside pomegranate seeds and honeycomb',
      },
      {
        name: 'High Life Face Palette',
        brand: 'UOMA Beauty',
        description: 'Four full-size pans in one: two highlighters, a highlighting blush and a sculpting bronzer, shaded for deeper skin tones.',
        url: 'https://uomabeauty.com/products/high-life-face-palette',
        image: shop('https://cdn.shopify.com/s/files/1/0019/8839/5107/products/High-life-Vol-1-021.jpg'),
        alt: 'Open UOMA Beauty High Life Face Palette with a red lid and four bronze, blush and highlight shades',
      },
      {
        name: 'hair-wash',
        brand: 'Bread Beauty Supply',
        description: 'A gentle, low-lather cleanser made with aloe vera and argan oil that washes away build-up without drying out curls.',
        url: 'https://breadbeautysupply.com/products/hair-wash',
        image: shop('https://cdn.shopify.com/s/files/1/0419/3248/8863/files/hair-wash_pdp_1.png'),
        alt: 'Bread Beauty Supply hair-wash pouch printed with a portrait of a woman with long curly hair',
        fit: 'cover',
      },
      {
        name: 'Good Soap Body Wash, Vanilla Cloud',
        brand: 'Alaffia',
        description: 'A creamy vanilla body wash made with pure shea butter, from a brand that sources fair-trade shea from cooperatives in Togo.',
        url: 'https://alaffia.com/products/good-soap-body-wash-vanilla-cloud',
        image: shop('https://cdn.shopify.com/s/files/1/0041/0471/6386/files/GS-Body-Wash-Vanilla-Cloud-front-3000.jpg'),
        alt: 'Front of an Alaffia Good Soap Vanilla Cloud body wash bottle with a blush-pink label',
      },
      {
        name: 'Go To Balm',
        brand: 'The Lip Bar',
        description: 'An everyday conditioning lip balm in a slim twist-up stick, from the Black-owned beauty brand behind bold, inclusive lip colour.',
        url: 'https://thelipbar.com/products/go-to-balm',
        image: shop('https://cdn.shopify.com/s/files/1/1919/5103/files/1.webp'),
        alt: 'Black The Lip Bar Go To Balm stick resting on a swipe of creamy white balm',
        fit: 'cover',
      },
    ],
  },
  {
    slug: 'fashion',
    title: 'Fashion',
    sector: 'Style',
    kicker: 'CATEGORY 02 / STYLE',
    headline: 'Style with a point of view.',
    overview: [
      'African fashion has moved from niche to the global runway, driven by designers who treat craft, print and silhouette as a language. Creators who style and contextualise these pieces help audiences understand the story behind the label.',
      'Every piece below comes from an African-founded designer label selling directly through its own store, from Johannesburg knitwear to Lagos tailoring and Accra eveningwear.',
    ],
    photo: PHOTOS.fashionGroup,
    products: [
      {
        name: 'Tapeiti Pleated Tank Dress',
        brand: 'Thebe Magugu',
        description: 'A sleeveless, pleated dress in an all-over geometric diamond print with a fluid, asymmetric hem.',
        url: 'https://thebemagugu.com/products/tapeiti-pleated-tank-dress',
        image: shop('https://cdn.shopify.com/s/files/1/0473/9720/8220/files/TMEcomJpeg-21.jpg'),
        alt: 'Model wearing the Thebe Magugu Tapeiti pleated tank dress in a blue and white diamond print with a handkerchief hem',
        fit: 'cover',
      },
      {
        name: 'MLSK97.1 Ladies Skirt',
        brand: 'MaXhosa Africa',
        description: 'A knitted, pleated viscose skirt in MaXhosa’s signature bold Xhosa-inspired colour patterning, made in South Africa.',
        url: 'https://maxhosa.africa/products/maxhosa-mlsk97-1-ladies-skirt',
        image: shop('https://cdn.shopify.com/s/files/1/0118/9933/8810/files/MXS-orange-skirt.jpg'),
        alt: 'MaXhosa Africa pleated knit skirt in orange, lilac and white geometric patterning',
      },
      {
        name: 'Venti Dress, Vibra Jacquard',
        brand: 'Andrea Iyamah',
        description: 'A structured mini dress in the label’s exclusive Vibra jacquard, cut to hold its shape with depth and a subtle sheen.',
        url: 'https://andreaiyamah.com/products/venti-dress-vibra-jacquard',
        image: shop('https://cdn.shopify.com/s/files/1/0393/2741/files/VENTIJACQUARDDRESS-VIBRAPRINT.jpg'),
        alt: 'Andrea Iyamah Venti mini dress in a sculpted jacquard with a muted botanical print, shown on its own',
      },
      {
        name: 'Sefani Caftan, Eshe Noir',
        brand: 'lemlem',
        description: 'A relaxed, oversized caftan in black with ivory stripes and dots, finished with braided ties and hand-beaded tassels.',
        url: 'https://lemlem.com/products/sefani-caftan-eshe-noir',
        image: shop('https://cdn.shopify.com/s/files/1/0064/2582/files/lemlem_ESHE_Noir_SEFANI_Caftan_11_model_web_900x1200_jpg.jpg'),
        alt: 'Model by the sea in the lemlem Sefani caftan, black with ivory stripes',
        fit: 'cover',
      },
      {
        name: 'Alora Dress',
        brand: 'Christie Brown',
        description: 'A sleeveless fit-and-flare halter dress with hand-embroidered straps and back detail, from the Accra-based label.',
        url: 'https://christiebrownonline.com/products/alora',
        image: shop('https://cdn.shopify.com/s/files/1/0695/2927/files/CB_20EComm0019.jpg'),
        alt: 'Model wearing the Christie Brown Alora halter dress, a full blue midi skirt with a white floral print',
        fit: 'cover',
      },
      {
        name: 'Sight Blazer',
        brand: 'Orange Culture',
        description: 'A light, loose-fit blazer in a seasonal print, made from organza satin in Lagos, Nigeria.',
        url: 'https://orangeculture.com.ng/products/sight-blazer',
        image: shop('https://cdn.shopify.com/s/files/1/0733/0585/0154/files/1I5A6582_1__2_copy.jpg'),
        alt: 'Model in a cream Orange Culture blazer over a bold blue and orange printed shirt, against a magenta backdrop',
        fit: 'cover',
      },
    ],
  },
  {
    slug: 'food-and-living',
    title: 'Food & living',
    sector: 'Living',
    kicker: 'CATEGORY 03 / LIVING',
    headline: 'Made to be shared.',
    overview: [
      'Food and home are where culture is most lived-in. African pantry staples, coffees and textiles are reaching new kitchens and living rooms, and recipe creators and home stylists are the people introducing them.',
      'These picks pair ingredients with objects: ancient grains, single-origin coffee and spice blends alongside handwoven and knitted pieces for the home, each from a brand rooted in the continent.',
    ],
    photo: PHOTOS.livingKitchen,
    products: [
      {
        name: 'Fonio',
        brand: 'Yolélé',
        description: 'A fast-cooking, nutrient-dense ancient grain celebrated in West Africa for millennia, and a fluffy alternative to rice or couscous.',
        url: 'https://yolele.com/products/fonio',
        image: shop('https://cdn.shopify.com/s/files/1/0281/4109/2946/files/YoleleFonio.png'),
        alt: 'Yolélé Fonio pouch with an orange map of Africa and a bowl of cooked grain on the front',
      },
      {
        name: 'Lamu Blend, Dark Roast Coffee',
        brand: 'Kahawa 1893',
        description: 'A smooth, low-acid dark roast blended from African-grown coffee, named after the island of Lamu off Kenya’s coast.',
        url: 'https://kahawa1893.com/products/lamu-blend-dark-roast-coffee',
        image: shop('https://cdn.shopify.com/s/files/1/0576/0558/7127/files/LAMU12W_Side_4cf29616-2703-4b96-915c-2fea5230bea5.png'),
        alt: 'Bag of Kahawa 1893 Lamu Blend coffee illustrated with tropical leaves and birds in navy, orange and teal',
      },
      {
        name: 'Awaze',
        brand: 'Brundo',
        description: 'A full-bodied Ethiopian chilli blend to stir into a paste for dips and marinades, especially with grilled meats.',
        url: 'https://brundo.com/products/awaze',
        image: shop('https://cdn.shopify.com/s/files/1/0984/4296/files/brundo-awaze-shopify-optimized.jpg'),
        alt: 'Jar of Brundo Awaze spice surrounded by dried red chillies, cinnamon, cloves and nutmeg',
        fit: 'cover',
      },
      {
        name: 'Negus Pillow, Silver',
        brand: 'Bolé Road Textiles',
        description: 'A handwoven cushion made with Ethiopian artisans, named in homage to Negus Mikael of Wollo, a region known for its textiles.',
        url: 'https://boleroadtextiles.com/products/negus-pillow-silver',
        image: shop('https://cdn.shopify.com/s/files/1/0805/4245/products/Bole_Road_Textiles_Pillow_H1602_Negus_-_Silver.jpg'),
        alt: 'Square ivory Bolé Road Textiles Negus pillow with fine silver woven stripes',
      },
      {
        name: 'MCUSHION6 Cushion',
        brand: 'MaXhosa Africa',
        description: 'A 50 by 50 cm medium-weight cushion knitted from 100% wool in a graphic black-and-white pattern, made in South Africa.',
        url: 'https://maxhosa.africa/products/mcushion6-cushion',
        image: shop('https://cdn.shopify.com/s/files/1/0118/9933/8810/files/a0b1747b-95d6-4fdc-aed5-1aa2b72617e2.jpg'),
        alt: 'MaXhosa Africa knitted cushion with a bold black and white geometric pattern',
      },
      {
        name: 'Senegal: Modern Senegalese Recipes',
        brand: 'Yolélé',
        description: 'Chef Pierre Thiam’s signed cookbook on Senegalese cuisine, from the source of each ingredient to the bowl.',
        url: 'https://yolele.com/products/senegal-modern-senegalese-recipes-from-the-source-to-the-bowl',
        image: shop('https://cdn.shopify.com/s/files/1/0281/4109/2946/files/57_8f8e72e2-6e12-4aa9-9ecb-8b4870f7cf12.png'),
        alt: 'Cover of the cookbook Senegal by Pierre Thiam, showing a plated grain dish under the title',
      },
    ],
  },
  {
    slug: 'tech-and-culture',
    title: 'Tech & culture',
    sector: 'Digital',
    kicker: 'CATEGORY 04 / DIGITAL',
    headline: 'Room for the idea.',
    overview: [
      'Africa is a mobile-first market, and the devices people carry shape the content they make and watch. Brands built for the continent compete on battery life, cameras and value, and creators are the most credible reviewers.',
      'Culture travels the same way. Alongside creator-friendly hardware, this edit includes printed work that documents African design and drinks culture: the kind of reference material that inspires a good brief.',
    ],
    photo: PHOTOS.techDesk,
    products: [
      {
        name: 'OpenCirclet 2 Open-Ear Headphones',
        brand: 'oraimo',
        description: 'Open-ear sports headphones that keep you aware of your surroundings, with an IPX5 rating and step tracking.',
        url: 'https://ke.oraimo.com/product/opencirclet-2-ipx5-steps-tracking-open-ear-headphones-opn-672?ean=4894947058516',
        image: 'https://cdn-img.oraimo.com/fit-in/600x600/GH/product/2025/03/10/open-ear-headphones-open-circlet2-opn-672-0.png',
        alt: 'Graphite oraimo OpenCirclet 2 open-ear headphones with a wraparound neckband',
      },
      {
        name: 'SpaceBox Wireless Speaker',
        brand: 'oraimo',
        description: 'A compact 8W Bluetooth 5.4 speaker with FM radio, customisable EQ and lights, and up to 16 hours of playback.',
        url: 'https://ke.oraimo.com/product/fm-and-customizable-lights-and-eq-speaker-spacebox-obs-382?ean=4894947047947',
        image: 'https://cdn-img.oraimo.com/fit-in/600x600/KE/product/2024/11/29/OBS-382-1080.png',
        alt: 'Pill-shaped grey oraimo SpaceBox speaker with a wavy textured top and a rainbow light strip',
      },
      {
        name: 'S23',
        brand: 'itel',
        description: 'An affordable everyday smartphone from a brand built for African markets, with a large display and a bold circular camera module.',
        url: 'https://www.itel-life.com/products/phone/s-series/s23',
        image: 'https://www.itel-life.com/fileadmin/assets/img/plp/S23/SPEC/White.png',
        alt: 'Front and back of the white itel S23 smartphone with a large circular camera module',
      },
      {
        name: 'VistaTab 10',
        brand: 'itel',
        description: 'An affordable Android tablet for streaming, reading, video calls and planning content on a bigger screen.',
        url: 'https://www.itel-life.com/products/laptop-pad/vistatab/vistatab-10',
        image: 'https://www.itel-life.com/fileadmin/assets/img/plp/T10/SpaceGrey.png',
        alt: 'Space grey itel VistaTab 10 tablet shown from the back with a triple camera and from the front with a mountain wallpaper',
      },
      {
        name: 'The African Decor Edit',
        brand: 'Bolé Road Textiles',
        description: 'Nasozi Kakembo’s book on collecting and decorating with African heritage objects, featuring Bolé Road’s founder and artisans.',
        url: 'https://boleroadtextiles.com/products/african-decor-edit',
        image: shop('https://cdn.shopify.com/s/files/1/0805/4245/files/74BD36CE-1428-4984-A031-C9468C1C2C10.jpg'),
        alt: 'Hardcover of The African Decor Edit by Nasozi Kakembo, showing a bright living room with a striped rug',
        fit: 'cover',
      },
      {
        name: 'Spiced Spirits: Contemporary African Cocktail Zine',
        brand: 'Brundo',
        description: 'A cocktail zine made with three Black-owned African spirits brands, exploring how African spices meet modern drinks.',
        url: 'https://brundo.com/products/spiced-spirits-contemporary-african-cocktail-zine',
        image: shop('https://cdn.shopify.com/s/files/1/0984/4296/files/4_a829c26b-3cef-4e46-8377-47f5cad1a392.png'),
        alt: 'Open pages of the Spiced Spirits zine in pink, blue and orange, showing cocktails and bottles',
        fit: 'cover',
      },
    ],
  },
];

export const getCategory = (slug?: string) => CATEGORIES.find((c) => c.slug === slug);
