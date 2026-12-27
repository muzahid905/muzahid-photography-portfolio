// Muzahid's real photos. Order: Muzahid's favourite frames first (2026-12-27) — The Bride, Nuri Sir, then the new convocation cap-toss at #3 per his request — then the rest in their previous relative order.
import imgp_angry_girl from "./assets/photos/p-angry-girl.jpg";
import imgp_green_saree_veil from "./assets/photos/p-green-saree-veil.jpg";
import imgp_couple_maroon from "./assets/photos/p-couple-maroon.jpg";
import imgp_green_saree_campus from "./assets/photos/p-green-saree-campus.jpg";
import imgp_laughing_hijab from "./assets/photos/p-laughing-hijab.jpg";
import imgp_maroon_hand from "./assets/photos/p-maroon-hand.jpg";
import imgp_yellow_outfit from "./assets/photos/p-yellow-outfit.jpg";
import imgp_red_hijab_diu from "./assets/photos/p-red-hijab-diu.jpg";
import imgp_two_girls_campus from "./assets/photos/p-two-girls-campus.jpg";
import imgp_saree_group from "./assets/photos/p-saree-group.jpg";
import imgp_flower_girl from "./assets/photos/p-flower-girl.jpg";
import imgp_mustard_kid from "./assets/photos/p-mustard-kid.jpg";
import imgp_baby_tutu from "./assets/photos/p-baby-tutu.jpg";
import imgp_gold_outfit from "./assets/photos/p-gold-outfit.jpg";
import imgp_little_girl_white from "./assets/photos/p-little-girl-white.jpg";
import imgp_corridor from "./assets/photos/p-corridor.jpg";
import imgp_plaid_man from "./assets/photos/p-plaid-man.jpg";
import imgw_couple_close from "./assets/photos/w-couple-close.jpg";
import imgw_bride_closeup from "./assets/photos/w-bride-closeup.jpg";
import imgw_couple_wide from "./assets/photos/w-couple-wide.jpg";
import imgw_kabin_hands from "./assets/photos/w-kabin-hands.jpg";
import imgw_mehndi_bride from "./assets/photos/w-mehndi-bride.jpg";
import imge_hacker_mindset from "./assets/photos/e-hacker-mindset.jpg";
import imge_nuri_sir from "./assets/photos/e-nuri-sir.jpg";
import imge_agile_gift from "./assets/photos/e-agile-gift.jpg";
import imge_agile_audience from "./assets/photos/e-agile-audience.jpg";
import imge_agile_closeup from "./assets/photos/e-agile-closeup.jpg";
import imge_seminar_speaker from "./assets/photos/e-seminar-speaker.jpg";
import imge_audience from "./assets/photos/e-audience.jpg";
import imge_cpc_group from "./assets/photos/e-cpc-group.jpg";
import imge_speaker_laptop from "./assets/photos/e-speaker-laptop.jpg";
import imge_lab_session from "./assets/photos/e-lab-session.jpg";
import imge_diu252 from "./assets/photos/e-diu252.jpg";
import imge_iftar_group from "./assets/photos/e-iftar-group.jpg";
import imge_cpc_wreath from "./assets/photos/e-cpc-wreath.jpg";
import imge_ekushey_group from "./assets/photos/e-ekushey-group.jpg";
import imge_mega_group from "./assets/photos/e-mega-group.jpg";
import imgc_convocation from "./assets/photos/c-convocation.jpg";
import imgc_selfie_group from "./assets/photos/c-selfie-group.jpg";
import imgc_friends_group from "./assets/photos/c-friends-group.jpg";
import imgc_storyteller from "./assets/photos/c-storyteller.jpg";
import imgc_ekushey_kid from "./assets/photos/c-ekushey-kid.jpg";
import imgs_fishing from "./assets/photos/s-fishing.jpg";
import imgs_kashful_sun from "./assets/photos/s-kashful-sun.jpg";
import imgs_boat_tree from "./assets/photos/s-boat-tree.jpg";
import imgs_moon from "./assets/photos/s-moon.jpg";
import imgs_rice_macro from "./assets/photos/s-rice-macro.jpg";
import imgs_white_cat from "./assets/photos/s-white-cat.jpg";
import heroImg from "./assets/photos/hero.jpg";
import aboutImg from "./assets/photos/about-gimbal.jpg";
import contactImg from "./assets/photos/contact-camera.jpg";
import artisticImg from "./assets/photos/artistic-canon.jpg";
import cpcLogo from "./assets/logos/cpc-logo.png";
import skillJobsLogo from "./assets/logos/skilljobs-logo.webp";

export type Category = "Portrait" | "Wedding" | "Event/Seminar" | "Campus Life" | "Street/Life";
export interface Photo { id: string; src: string; category: Category; title: string; w: number; h: number }
export const PHOTOS: Photo[] = [
  { id: "w-bride-closeup", src: imgw_bride_closeup, category: "Wedding", title: "The Bride", w: 1280, h: 720 },
  { id: "e-nuri-sir", src: imge_nuri_sir, category: "Event/Seminar", title: "Nuri Sir, Head of CSE Department", w: 1280, h: 829 },
  { id: "c-convocation", src: imgc_convocation, category: "Campus Life", title: "Caps in the Air", w: 2048, h: 1248 },
  { id: "e-agile-audience", src: imge_agile_audience, category: "Event/Seminar", title: "Workshop Audience", w: 1280, h: 769 },
  { id: "s-kashful-sun", src: imgs_kashful_sun, category: "Street/Life", title: "Kashful Sunset", w: 1280, h: 853 },
  { id: "p-yellow-outfit", src: imgp_yellow_outfit, category: "Portrait", title: "Yellow Glow", w: 853, h: 1280 },
  { id: "p-angry-girl", src: imgp_angry_girl, category: "Portrait", title: "That Look", w: 960, h: 1280 },
  { id: "e-mega-group", src: imge_mega_group, category: "Event/Seminar", title: "The Whole Family", w: 1280, h: 571 },
  { id: "e-speaker-laptop", src: imge_speaker_laptop, category: "Event/Seminar", title: "Keynote Portrait", w: 1280, h: 881 },
  { id: "p-mustard-kid", src: imgp_mustard_kid, category: "Portrait", title: "Mustard Field Joy", w: 853, h: 1280 },
  { id: "e-seminar-speaker", src: imge_seminar_speaker, category: "Event/Seminar", title: "Seminar Session", w: 1280, h: 853 },
  { id: "e-hacker-mindset", src: imge_hacker_mindset, category: "Event/Seminar", title: "Hacker Mindset Seminar", w: 1280, h: 853 },
  { id: "e-agile-gift", src: imge_agile_gift, category: "Event/Seminar", title: "Token of Appreciation", w: 1280, h: 832 },
  { id: "e-audience", src: imge_audience, category: "Event/Seminar", title: "The Audience", w: 1280, h: 853 },
  { id: "e-agile-closeup", src: imge_agile_closeup, category: "Event/Seminar", title: "Listening In", w: 1280, h: 802 },
  { id: "e-lab-session", src: imge_lab_session, category: "Event/Seminar", title: "Lab Session", w: 1280, h: 853 },
  { id: "e-cpc-group", src: imge_cpc_group, category: "Event/Seminar", title: "DIU CPC Team", w: 1280, h: 722 },
  { id: "p-couple-maroon", src: imgp_couple_maroon, category: "Portrait", title: "Couple in Maroon", w: 1280, h: 853 },
  { id: "w-couple-close", src: imgw_couple_close, category: "Wedding", title: "Eye to Eye", w: 853, h: 1280 },
  { id: "p-laughing-hijab", src: imgp_laughing_hijab, category: "Portrait", title: "Can't Stop Laughing", w: 999, h: 1280 },
  { id: "p-maroon-hand", src: imgp_maroon_hand, category: "Portrait", title: "Maroon Portrait", w: 853, h: 1280 },
  { id: "p-green-saree-veil", src: imgp_green_saree_veil, category: "Portrait", title: "Green Saree, Soft Light", w: 899, h: 1280 },
  { id: "p-red-hijab-diu", src: imgp_red_hijab_diu, category: "Portrait", title: "In Front of DIU", w: 853, h: 1280 },
  { id: "w-couple-wide", src: imgw_couple_wide, category: "Wedding", title: "Just Married", w: 1280, h: 854 },
  { id: "p-green-saree-campus", src: imgp_green_saree_campus, category: "Portrait", title: "Saree on Campus", w: 1280, h: 954 },
  { id: "p-two-girls-campus", src: imgp_two_girls_campus, category: "Portrait", title: "Campus Smiles", w: 1280, h: 853 },
  { id: "p-saree-group", src: imgp_saree_group, category: "Portrait", title: "Saree Day", w: 2048, h: 1365 },
  { id: "w-kabin-hands", src: imgw_kabin_hands, category: "Wedding", title: "Signing the Kabin", w: 1280, h: 720 },
  { id: "w-mehndi-bride", src: imgw_mehndi_bride, category: "Wedding", title: "Mehndi Hands", w: 853, h: 1280 },
  { id: "e-diu252", src: imge_diu252, category: "Event/Seminar", title: "DIU 252", w: 1280, h: 701 },
  { id: "c-selfie-group", src: imgc_selfie_group, category: "Campus Life", title: "Group Selfie", w: 1280, h: 853 },
  { id: "c-friends-group", src: imgc_friends_group, category: "Campus Life", title: "Between Classes", w: 1280, h: 768 },
  { id: "p-flower-girl", src: imgp_flower_girl, category: "Portrait", title: "Flower Seller", w: 853, h: 1280 },
  { id: "p-baby-tutu", src: imgp_baby_tutu, category: "Portrait", title: "Little Princess", w: 853, h: 1280 },
  { id: "p-gold-outfit", src: imgp_gold_outfit, category: "Portrait", title: "Golden Hour Outfit", w: 853, h: 1280 },
  { id: "p-little-girl-white", src: imgp_little_girl_white, category: "Portrait", title: "Cheeks & Pearls", w: 853, h: 1280 },
  { id: "p-corridor", src: imgp_corridor, category: "Portrait", title: "Corridor Light", w: 853, h: 1280 },
  { id: "p-plaid-man", src: imgp_plaid_man, category: "Portrait", title: "Arms Crossed", w: 853, h: 1280 },
  { id: "e-iftar-group", src: imge_iftar_group, category: "Event/Seminar", title: "Iftar Together", w: 1280, h: 853 },
  { id: "e-cpc-wreath", src: imge_cpc_wreath, category: "Event/Seminar", title: "Amar Ekushey Wreath", w: 1280, h: 806 },
  { id: "e-ekushey-group", src: imge_ekushey_group, category: "Event/Seminar", title: "Ekushey Tribute", w: 1280, h: 853 },
  { id: "c-storyteller", src: imgc_storyteller, category: "Campus Life", title: "The Storyteller", w: 1280, h: 853 },
  { id: "c-ekushey-kid", src: imgc_ekushey_kid, category: "Campus Life", title: "Ekushey Morning", w: 853, h: 1280 },
  { id: "s-fishing", src: imgs_fishing, category: "Street/Life", title: "Cast at Dusk", w: 1280, h: 781 },
  { id: "s-boat-tree", src: imgs_boat_tree, category: "Street/Life", title: "River & Tree", w: 1280, h: 853 },
  { id: "s-white-cat", src: imgs_white_cat, category: "Street/Life", title: "The White Cat", w: 1280, h: 789 },
  { id: "s-moon", src: imgs_moon, category: "Street/Life", title: "Full Moon", w: 1140, h: 1140 },
  { id: "s-rice-macro", src: imgs_rice_macro, category: "Street/Life", title: "Rice in Macro", w: 725, h: 1280 },
];
export { heroImg, aboutImg, contactImg, artisticImg, cpcLogo, skillJobsLogo };
