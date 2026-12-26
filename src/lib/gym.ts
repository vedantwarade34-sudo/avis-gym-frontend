const name = "Fitness Club Gym";
const neighborhood = "Manish Nagar";
const address = [
  "1–4, Beltarodi Road, Jai Durga Society 3",
  "Shyam Nagar, Manish Nagar, Somalwada, Nagpur",
];

const mapsQuery = encodeURIComponent([name, ...address].join(", "));
const placeId = "ChIJj-G4iQu_1DsRQMmH63sTDeM";

export const gym = {
  name,
  neighborhood,
  address,
  phone: "+91 74474 48030",
  phoneUrl: "tel:+917447448030",
  whatsappUrl: "https://wa.link/70emvx",
  instagramHandle: "fitnessclub_gym_ngp",
  instagramUrl: "https://www.instagram.com/fitnessclub_gym_ngp/",
  mapsUrl: `https://www.google.com/maps/dir/?api=1&destination=${mapsQuery}&destination_place_id=${placeId}`,
  photoSourceUrl: "https://fitpass.co.in/studio/fitness-club-manish-nagar",
};

export const gymPhotos = {
  hero: `${import.meta.env.BASE_URL}images/fcg/training-floor.webp`,
  cardio: `${import.meta.env.BASE_URL}images/fcg/cardio.webp`,
  strength: `${import.meta.env.BASE_URL}images/fcg/weights.webp`,
};
