export interface Post {
  id: number;
  type: "video" | "image" | "swipeable";
  mediaSrc: string;
  productImageSrc?: string; // second panel for swipeable posts
  displayAspect?: "fullscreen" | "4:3"; // for image posts; defaults to fullscreen
  muteAudio?: boolean; // keep album art UI but do not play background track
  audioSrc: string;
  albumArt: string;
  trackTitle: string;
  artistName: string;
  sellerName: string;
  description: string;
  likes: number;
  saves: number;
  shares: number;
}

export const posts: Post[] = [
  {
    id: 1,
    type: "video",
    mediaSrc: "/fyp-assets/cyber-bodysuit.mp4",
    audioSrc: "/fyp-assets/music/FEEL-GOOD-mishoangelo.mp3",
    albumArt: "/fyp-assets/music/feel-good-album-cover.jpg",
    trackTitle: "Feel Good",
    artistName: "mishoangelo",
    sellerName: "@void.kei",
    description: "Black Techwear Zipped Bodysuit w/ Detached Sleeves — Cyber-Grunge",
    likes: 18400,
    saves: 4200,
    shares: 2100,
  },
  {
    id: 2,
    type: "image",
    displayAspect: "4:3",
    mediaSrc: "/fyp-assets/Rhinestone-Butterfly-Crop-top.png",
    audioSrc: "/fyp-assets/music/ayesha-x-righteous.mp3",
    albumArt: "/fyp-assets/music/ayesha-album-cover.jpg",
    trackTitle: "ayesha erotica x righteous",
    artistName: "ayesha erotica",
    sellerName: "@rhine_hype",
    description: "Rhinestone Crop Top Vintage Distressed — Y2K / Rhinestone",
    likes: 5100,
    saves: 1800,
    shares: 920,
  },
  {
    id: 3,
    type: "image",
    mediaSrc: "/fyp-assets/Denim-Skirt.png",
    audioSrc: "/fyp-assets/music/new-jeans-jersey-remix-slowed.mp3",
    albumArt: "/fyp-assets/music/newjeans-album-cover.jpg",
    trackTitle: "New Jeans (Jersey Remix Slowed)",
    artistName: "NewJeans",
    sellerName: "@elamini.y2k",
    description: "Washed Frayed Hem A-Line Denim Skirt — Y2K / Denim",
    likes: 8200,
    saves: 3100,
    shares: 1400,
  },
  {
    id: 4,
    type: "swipeable",
    mediaSrc: "/fyp-assets/wgft-video.mp4",
    productImageSrc: "/fyp-assets/White-Off-Shoulder-Top.png",
    audioSrc: "/fyp-assets/music/gunna-wgft-feat-burna-boy_edit-audio.mp3",
    albumArt: "/fyp-assets/music/wgft-album-cover.jpg",
    trackTitle: "WGFT (feat. Burna Boy)",
    artistName: "Gunna",
    sellerName: "@acubi.seoul",
    description: "White Off-Shoulder Ribbed Knit Top — swipe to shop →",
    likes: 11900,
    saves: 5400,
    shares: 3200,
  },
  {
    id: 5,
    type: "image",
    mediaSrc: "/fyp-assets/Gothic-Cargo-Pants.png",
    audioSrc: "/fyp-assets/music/2hollis-jeans.mp3",
    albumArt: "/fyp-assets/music/jeans-album-cover.jpg",
    trackTitle: "jeans",
    artistName: "2hollis",
    sellerName: "@nocturne_fits",
    description: "Black Metal Buckle Cut-Off Cargo Pants — Subculture Punk",
    likes: 14100,
    saves: 6800,
    shares: 2900,
  },
];

export interface ExploreItem {
  id: string;
  itemName: string;
  price: number;
  mediaUrl: string;
  infoBg: string;
  imgHeight: number;
}

export const exploreData: ExploreItem[] = [
  {
    id: "exp-001",
    itemName: "Red Lace Gothic Top",
    price: 699,
    mediaUrl: "/explore-assets/Red-Lace-Gothic-Top.png",
    infoBg: "#1E0306",
    imgHeight: 224,
  },
  {
    id: "exp-002",
    itemName: "Vintage Y2K Denim",
    price: 1200,
    mediaUrl: "/explore-assets/Vintage-Y2K-Pants.png",
    infoBg: "#212126",
    imgHeight: 291,
  },
  {
    id: "exp-003",
    itemName: "Industrial Jacket",
    price: 1500,
    mediaUrl: "/explore-assets/Industrial-Jacket.png",
    infoBg: "#272727",
    imgHeight: 239,
  },
  {
    id: "exp-004",
    itemName: "White Cyberwear",
    price: 1800,
    mediaUrl: "/explore-assets/White-Cyberwear.png",
    infoBg: "#333A3F",
    imgHeight: 259,
  },
];
