import buildingImage from '../assets/scenes/building-outdoor.png'
import hallImage from '../assets/scenes/hall-indoor.png'
import hotelImage from '../assets/scenes/hotel-indoor.png'
import parkImage from '../assets/scenes/park-outdoor.png'
import streetImage from '../assets/scenes/street-outdoor.png'
import d0Image from '../assets/views/view-d0-left.png'
import d1Image from '../assets/views/view-d1-center.png'
import d2Image from '../assets/views/view-d2-right.png'
import setupSchematic from '../assets/figures/recording-setup-schematic.png'
import hotelRecordingScene from '../assets/figures/hotel-recording-scene.png'
import durationDistribution from '../assets/figures/duration-distribution.png'
import speakerDistribution from '../assets/figures/speaker-count-distribution.png'
import genderDistribution from '../assets/figures/gender-distribution.png'
import ageDistribution from '../assets/figures/age-distribution.png'

export const datasetUrl =
  'https://huggingface.co/datasets/SMIIP-lab/AISHELL8-RealScene'

export const heroMetrics = [
  { value: 102, decimals: 0, suffix: ' h', label: 'Synchronized data' },
  { value: 171, label: 'F-speakers' },
  { value: 5, label: 'Real-world locations' },
  { value: 3, label: 'Camera views' },
  { value: 8, suffix: '-ch', label: 'Far-field audio' },
]

export const scenes = [
  {
    id: 'L1',
    name: 'Building',
    setting: 'Outdoor',
    descriptor: 'Outside the office building',
    hours: '19.24',
    speakers: 34,
    groups: 14,
    image: buildingImage,
    position: '50% 43%',
  },
  {
    id: 'L2',
    name: 'Hall',
    setting: 'Indoor',
    descriptor: 'Residential hall',
    hours: '26.10',
    speakers: 43,
    groups: 15,
    image: hallImage,
    position: '50% 42%',
  },
  {
    id: 'L3',
    name: 'Hotel',
    setting: 'Indoor',
    descriptor: 'Hotel public area',
    hours: '20.95',
    speakers: 34,
    groups: 14,
    image: hotelImage,
    position: '50% 38%',
  },
  {
    id: 'L4',
    name: 'Park',
    setting: 'Outdoor',
    descriptor: 'Open park walkway',
    hours: '14.41',
    speakers: 23,
    groups: 10,
    image: parkImage,
    position: '50% 45%',
  },
  {
    id: 'L5',
    name: 'Street',
    setting: 'Outdoor',
    descriptor: 'Active street environment',
    hours: '21.49',
    speakers: 37,
    groups: 17,
    image: streetImage,
    position: '50% 46%',
  },
]

export const heroImages = {
  primary: scenes[0],
  secondary: scenes[3],
  tertiary: scenes[2],
}

export const views = [
  {
    id: 'D0',
    label: 'Left view',
    image: d0Image,
    alt: 'D0 left camera view of the same group of speakers in a park',
  },
  {
    id: 'D1',
    label: 'Center view',
    image: d1Image,
    alt: 'D1 center camera view of the same group of speakers in a park',
  },
  {
    id: 'D2',
    label: 'Right view',
    image: d2Image,
    alt: 'D2 right camera view of the same group of speakers in a park',
  },
]

export const splitRows = [
  ['Train', '79.84', '133', '56', '133', '61', '72'],
  ['Dev', '10.70', '18', '7', '18', '14', '4'],
  ['Eval', '11.65', '20', '7', '20', '11', '9'],
  ['Total', '102.19', '171', '70', '171', '86', '85'],
]

export const protocolRows = [
  ['P1', '1', '1-2', 'One F-speaker interacts with an intelligent device; B-speakers queue and interfere.'],
  ['P2', '1', '3-5', 'Same foreground interaction as P1, with more B-speakers.'],
  ['P3', '1', '3-5', 'One or two B-speakers queue; the remaining B-speakers provide interference.'],
  ['P4', '2', '3-5', 'The main F-speaker interacts with the device or the second F-speaker; B-speakers follow P3 behavior.'],
  ['P5', '3-5', '1-5', 'Multiple F-speakers; behavior otherwise follows P4.'],
]

export const acquisitionRows = [
  {
    acquisition:
      'Circular 16-omnidirectional-microphone array, 10 cm diameter, 16 kHz, 16-bit',
    release: 'Uniformly selected 8-channel far-field WAV audio, 16 kHz',
  },
  {
    acquisition:
      "Close-talking high-fidelity microphone near each F-speaker's chin, 16 kHz, 16-bit",
    release: 'Single-channel near-field WAV audio for each F-speaker, 16 kHz',
  },
  {
    acquisition:
      'Three synchronized HD RGB cameras, 1280x720, 25 fps, 86x57 degree field of view',
    release: 'Foreground-speaker face AVI video, 256x256, 25 fps, D0/D1/D2',
  },
  {
    acquisition: 'Cameras positioned at approximately 30-degree horizontal intervals',
    release: 'Three released views identified as D0 left, D1 center, and D2 right',
  },
  {
    acquisition:
      'Roland R-44 and computers synchronize device clocks; a prompt alignment sound supports post-processing',
    release: 'Audio, video, and TextGrid assets aligned by session naming fields',
  },
]

export const figureAssets = {
  setupSchematic,
  hotelRecordingScene,
  statistics: [
    {
      title: 'Duration by location',
      image: durationDistribution,
      alt: 'Pie chart showing duration distribution across Building, Hall, Hotel, Park, and Street',
    },
    {
      title: 'F-speakers by location',
      image: speakerDistribution,
      alt: 'Pie chart showing foreground-speaker count distribution across the five locations',
    },
    {
      title: 'Gender distribution',
      image: genderDistribution,
      alt: 'Pie chart showing 86 male and 85 female foreground speakers, approximately 51 and 49 percent',
    },
    {
      title: 'Age distribution',
      image: ageDistribution,
      alt: 'Bar chart showing foreground-speaker age distribution in the source age bins',
    },
  ],
}

export const namingPatterns = [
  {
    label: 'Far-field WAV',
    value:
      '<Location ID>_<Speaker IDs>_<Group ID>_<Permutation ID>_Far_<Channel ID>.wav',
  },
  {
    label: 'Near-field WAV',
    value:
      '<Location ID>_<Speaker IDs>_<Group ID>_<Permutation ID>_Near_<Speaker ID>.wav',
  },
  {
    label: 'Multi-view AVI',
    value:
      '<Location ID>_<Speaker IDs>_<Group ID>_<Permutation ID>_<View ID>_<Speaker ID>.avi',
  },
  {
    label: 'TextGrid transcription',
    value:
      '<Location ID>_<Speaker IDs>_<Group ID>_<Permutation ID>_Near_<Speaker ID>.TextGrid',
  },
]
