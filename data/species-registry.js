/**
 * Wolkite Digital Hub — Animal Anatomy 3D Explorer
 * Multi-Species Architecture Registry (Part 7)
 *
 * Scientific Integrity Rule:
 * Each farm animal species has its own independent anatomical dataset,
 * physiological pathways, quiz bank, and 3D model path.
 * Cattle (Bos taurus) anatomy must NEVER be reused for another species.
 */
export const SPECIES_REGISTRY = [
  {
    id: 'cattle',
    commonName: 'Cattle (Cow)',
    scientificName: 'Bos taurus',
    digestiveClass: 'Polygastric Ruminant (4-chamber stomach)',
    available: true,
    modelPath: './assets/models/cattle/cow_base.glb',
    anatomyDataModule: './data/learning-content.js',
    quizDataModule: './data/quiz-bank.js',
    distinctAnatomyNotes: '4-compartment stomach (rumen, reticulum, omasum, abomasum), lobulated kidneys, 13 rib pairs, no upper incisors.'
  },
  {
    id: 'goat',
    commonName: 'Goat (Planned)',
    scientificName: 'Capra hircus',
    digestiveClass: 'Polygastric Small Ruminant (Browser)',
    available: false,
    modelPath: './assets/models/goat/goat_base.glb',
    anatomyDataModule: './data/species/goat/learning-content.js',
    quizDataModule: './data/species/goat/quiz-bank.js',
    distinctAnatomyNotes: 'Smooth bean-shaped kidneys (NOT lobulated like cattle), 2-teat udder, mobile upper lip for browsing.'
  },
  {
    id: 'sheep',
    commonName: 'Sheep (Planned)',
    scientificName: 'Ovis aries',
    digestiveClass: 'Polygastric Small Ruminant (Grazer)',
    available: false,
    modelPath: './assets/models/sheep/sheep_base.glb',
    anatomyDataModule: './data/species/sheep/learning-content.js',
    quizDataModule: './data/species/sheep/quiz-bank.js',
    distinctAnatomyNotes: 'Smooth kidneys, philtrum (cleft upper lip), infraorbital & interdigital glands, 2-teat udder.'
  },
  {
    id: 'horse',
    commonName: 'Horse (Planned)',
    scientificName: 'Equus caballus',
    digestiveClass: 'Monogastric Hindgut Fermenter',
    available: false,
    modelPath: './assets/models/horse/horse_base.glb',
    anatomyDataModule: './data/species/horse/learning-content.js',
    quizDataModule: './data/species/horse/quiz-bank.js',
    distinctAnatomyNotes: 'Simple single-chamber stomach, massive cecum & ascending colon, NO gallbladder, 18 rib pairs, single-digit hoof.'
  },
  {
    id: 'poultry',
    commonName: 'Poultry / Chicken (Planned)',
    scientificName: 'Gallus gallus domesticus',
    digestiveClass: 'Avian (Crop, Proventriculus & Gizzard)',
    available: false,
    modelPath: './assets/models/poultry/chicken_base.glb',
    anatomyDataModule: './data/species/poultry/learning-content.js',
    quizDataModule: './data/species/poultry/quiz-bank.js',
    distinctAnatomyNotes: 'Beak (no teeth), crop, glandular proventriculus, muscular ventriculus (gizzard), paired ceca, cloaca, 9 air sacs, pneumatic bones.'
  }
];
