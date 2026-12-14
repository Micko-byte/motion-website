/**
 * Real, watermark-free photographs from Unsplash (Unsplash License, free to use).
 * Each entry credits the photographer's Unsplash profile. Alt text describes
 * only what is visible; captions avoid implying locations or details the
 * photographs do not show.
 */
export type Photo = {
  id: string;
  alt: string;
  handle: string; // Unsplash username, used for attribution
};

export const photoUrl = (p: Photo, w = 1200, h?: number) =>
  `https://images.unsplash.com/photo-${p.id}?auto=format&fit=crop&q=80&w=${w}${h ? `&h=${h}` : ''}`;

export const creditUrl = (p: Photo) =>
  `https://unsplash.com/@${p.handle}?utm_source=motion&utm_medium=referral`;

export const PHOTOS = {
  heroWide: {
    id: '1767396857204-3b077ff8db1f',
    alt: 'A young Black woman smiling softly outdoors, resting her chin on her hand beside a sunlit white wall and trees',
    handle: 'fotografiaeditorial',
  },
  heroAfro: {
    id: '1632765854612-9b02b6ec2b15',
    alt: 'Portrait of a Black woman with a full afro in a black top, looking directly at the camera against a soft grey backdrop',
    handle: 'goodfacesagency',
  },
  heroCollar: {
    id: '1531123897727-8f129e1688ce',
    alt: 'Close portrait of a Black woman resting her hand at the white collar of a patterned top, in front of a brown wall',
    handle: 'princearkman',
  },
  heroLaptop: {
    id: '1573496800440-5c9c48a8d0f0',
    alt: 'A Black woman with long braids working on a laptop while seated on a sofa beside a sunny window',
    handle: 'wocintechchat',
  },
  careCream: {
    id: '1693004923522-806dafe5a1a0',
    alt: 'Close-up of a Black woman smiling softly as she applies a dab of white cream to her cheek',
    handle: 'ohleighann',
  },
  cameraMan: {
    id: '1618142134777-233c1c07d32c',
    alt: 'Black-and-white photo of a Black man in a plaid shirt framing a shot with a DSLR camera',
    handle: 'dj_jpeg',
  },
  bakerChef: {
    id: '1709837167686-a2e33aad1bf0',
    alt: "A smiling Black woman in a white chef's jacket and hat mixing batter in a home kitchen",
    handle: 'official_umoh',
  },
  beautyProfile: {
    id: '1527203561188-dae1bc1a417f',
    alt: 'Side profile of a Black woman with a long braided ponytail against a warm tan background',
    handle: 'jekafe',
  },
  fashionGroup: {
    id: '1764593188189-71d5b94870d4',
    alt: 'A group of models in sculptural, statement outfits posing together under bright studio light',
    handle: 'spliff_dj_joe',
  },
  livingKitchen: {
    id: '1606787364406-a3cdf06c6d0c',
    alt: 'Two Black people cooking together at a stovetop, one in an orange turtleneck stirring a pan of food',
    handle: 'jimmydean',
  },
  techDesk: {
    id: '1604933762021-54a5858c9832',
    alt: 'A Black woman with long braids in a mustard cardigan working on a laptop at a desk',
    handle: 'spintracer',
  },
  portraitOrange: {
    id: '1570158268183-d296b2892211',
    alt: 'Dramatic portrait of a Black man in a black top lit against a deep orange background',
    handle: 'lucasgouvea',
  },
  smileMan: {
    id: '1522529599102-193c0d76b5b6',
    alt: 'A smiling Black man with a short beard in a navy T-shirt, photographed outdoors in daylight',
    handle: 'elishavision',
  },
  fieldWoman: {
    id: '1529245019870-59b249281fd3',
    alt: 'A Black woman in a patterned dress standing in a golden field, arms crossed above her head under a cloudy sky',
    handle: '_kiragu_',
  },
} satisfies Record<string, Photo>;
