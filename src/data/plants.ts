import macadamiaImg from '@/assets/plant-macadamia.jpg';
import mangoImg from '@/assets/plant-mango.jpg';
import arecaImg from '@/assets/plant-areca.jpg';
import roseImg from '@/assets/plant-rose.jpg';
import coconutImg from '@/assets/plant-coconut.jpg';
import guavaImg from '@/assets/plant-guava.jpg';
import jasmineImg from '@/assets/plant-jasmine.jpg';
import teakImg from '@/assets/plant-teak.jpg';

export interface Plant {
  id: string;
  name: string;
  nameKn: string;
  price: number;
  category: 'fruit' | 'flower' | 'plantation' | 'garden';
  image: string;
  description: string;
  descriptionKn: string;
  benefits: string[];
  benefitsKn: string[];
  careTips: string[];
  careTipsKn: string[];
  featured: boolean;
}

export const plants: Plant[] = [
  {
    id: 'macadamia',
    name: 'Macadamia Grafted Plant',
    nameKn: 'ಮೆಕಡೇಮಿಯಾ ಕಸಿ ಸಸ್ಯ',
    price: 850,
    category: 'plantation',
    image: macadamiaImg,
    description: 'Premium grafted macadamia plants known for high-quality nut production. Ideal for commercial plantations in Karnataka climate.',
    descriptionKn: 'ಉನ್ನತ ಗುಣಮಟ್ಟದ ಬೀಜ ಉತ್ಪಾದನೆಗೆ ಹೆಸರುವಾಸಿಯಾದ ಪ್ರೀಮಿಯಂ ಕಸಿ ಮೆಕಡೇಮಿಯಾ ಸಸ್ಯಗಳು.',
    benefits: ['High nut yield', 'Drought tolerant', 'Long productive life', 'Premium market price'],
    benefitsKn: ['ಹೆಚ್ಚಿನ ಬೀಜ ಇಳುವರಿ', 'ಬರ ಸಹಿಷ್ಣು', 'ದೀರ್ಘ ಉತ್ಪಾದಕ ಜೀವನ', 'ಪ್ರೀಮಿಯಂ ಮಾರುಕಟ್ಟೆ ಬೆಲೆ'],
    careTips: ['Plant in well-drained soil', 'Water regularly for first 2 years', 'Apply organic fertilizer quarterly', 'Prune dead branches annually'],
    careTipsKn: ['ಉತ್ತಮ ಬರಿದಾದ ಮಣ್ಣಿನಲ್ಲಿ ನೆಡಿ', 'ಮೊದಲ 2 ವರ್ಷ ನಿಯಮಿತವಾಗಿ ನೀರು ಹಾಕಿ', 'ತ್ರೈಮಾಸಿಕವಾಗಿ ಸಾವಯವ ಗೊಬ್ಬರ ಹಾಕಿ', 'ವಾರ್ಷಿಕವಾಗಿ ಒಣ ಕೊಂಬೆಗಳನ್ನು ಕತ್ತರಿಸಿ'],
    featured: true,
  },
  {
    id: 'mango',
    name: 'Mango Sapling',
    nameKn: 'ಮಾವಿನ ಸಸಿ',
    price: 250,
    category: 'fruit',
    image: mangoImg,
    description: 'Healthy grafted mango saplings of popular varieties. Bears fruit within 3-4 years with proper care.',
    descriptionKn: 'ಜನಪ್ರಿಯ ತಳಿಗಳ ಆರೋಗ್ಯಕರ ಕಸಿ ಮಾವಿನ ಸಸಿಗಳು. ಸರಿಯಾದ ಆರೈಕೆಯೊಂದಿಗೆ 3-4 ವರ್ಷಗಳಲ್ಲಿ ಹಣ್ಣು ಬಿಡುತ್ತದೆ.',
    benefits: ['Early fruiting', 'Disease resistant', 'High yield variety', 'Excellent fruit quality'],
    benefitsKn: ['ಆರಂಭಿಕ ಹಣ್ಣು', 'ರೋಗ ನಿರೋಧಕ', 'ಹೆಚ್ಚಿನ ಇಳುವರಿ ತಳಿ', 'ಉತ್ತಮ ಹಣ್ಣಿನ ಗುಣಮಟ್ಟ'],
    careTips: ['Requires full sunlight', 'Water deeply once a week', 'Mulch around the base', 'Protect from frost in winter'],
    careTipsKn: ['ಪೂರ್ಣ ಸೂರ್ಯನ ಬೆಳಕು ಬೇಕು', 'ವಾರಕ್ಕೊಮ್ಮೆ ಆಳವಾಗಿ ನೀರು ಹಾಕಿ', 'ಬುಡದ ಸುತ್ತ ಹೊದಿಕೆ ಹಾಕಿ', 'ಚಳಿಗಾಲದಲ್ಲಿ ಹಿಮದಿಂದ ರಕ್ಷಿಸಿ'],
    featured: true,
  },
  {
    id: 'areca',
    name: 'Areca Plant',
    nameKn: 'ಅಡಿಕೆ ಸಸ್ಯ',
    price: 180,
    category: 'plantation',
    image: arecaImg,
    description: 'Quality areca nut plants suitable for commercial plantation. Well-suited for Karnataka\'s tropical climate.',
    descriptionKn: 'ವಾಣಿಜ್ಯ ತೋಟಕ್ಕೆ ಸೂಕ್ತವಾದ ಗುಣಮಟ್ಟದ ಅಡಿಕೆ ಸಸ್ಯಗಳು.',
    benefits: ['Steady income source', 'Low maintenance', 'Intercropping possible', 'Good market demand'],
    benefitsKn: ['ಸ್ಥಿರ ಆದಾಯ ಮೂಲ', 'ಕಡಿಮೆ ನಿರ್ವಹಣೆ', 'ಅಂತರ ಬೆಳೆ ಸಾಧ್ಯ', 'ಉತ್ತಮ ಮಾರುಕಟ್ಟೆ ಬೇಡಿಕೆ'],
    careTips: ['Needs partial shade initially', 'Regular irrigation essential', 'Apply red soil and compost', 'Protect from strong winds'],
    careTipsKn: ['ಆರಂಭದಲ್ಲಿ ಭಾಗಶಃ ನೆರಳು ಬೇಕು', 'ನಿಯಮಿತ ನೀರಾವರಿ ಅಗತ್ಯ', 'ಕೆಮ್ಮಣ್ಣು ಮತ್ತು ಕಾಂಪೋಸ್ಟ್ ಹಾಕಿ', 'ಬಲವಾದ ಗಾಳಿಯಿಂದ ರಕ್ಷಿಸಿ'],
    featured: true,
  },
  {
    id: 'rose',
    name: 'Rose Plant',
    nameKn: 'ಗುಲಾಬಿ ಸಸ್ಯ',
    price: 120,
    category: 'flower',
    image: roseImg,
    description: 'Beautiful flowering rose plants in multiple colors. Perfect for gardens, landscaping, and commercial flower cultivation.',
    descriptionKn: 'ಹಲವಾರು ಬಣ್ಣಗಳಲ್ಲಿ ಸುಂದರ ಹೂಬಿಡುವ ಗುಲಾಬಿ ಸಸ್ಯಗಳು.',
    benefits: ['Year-round blooming', 'Multiple color varieties', 'Commercial value', 'Low water needs'],
    benefitsKn: ['ವರ್ಷವಿಡೀ ಹೂಬಿಡುವಿಕೆ', 'ಹಲವು ಬಣ್ಣದ ತಳಿಗಳು', 'ವಾಣಿಜ್ಯ ಮೌಲ್ಯ', 'ಕಡಿಮೆ ನೀರಿನ ಅಗತ್ಯ'],
    careTips: ['6 hours of sunlight daily', 'Prune regularly for more blooms', 'Use rose-specific fertilizer', 'Watch for aphids and treat early'],
    careTipsKn: ['ದಿನಕ್ಕೆ 6 ಗಂಟೆ ಸೂರ್ಯನ ಬೆಳಕು', 'ಹೆಚ್ಚು ಹೂವುಗಳಿಗಾಗಿ ನಿಯಮಿತವಾಗಿ ಕತ್ತರಿಸಿ', 'ಗುಲಾಬಿ-ನಿರ್ದಿಷ್ಟ ಗೊಬ್ಬರ ಬಳಸಿ', 'ಹೇನುಗಳನ್ನು ಗಮನಿಸಿ ಮತ್ತು ಬೇಗ ಚಿಕಿತ್ಸೆ ನೀಡಿ'],
    featured: true,
  },
  {
    id: 'coconut',
    name: 'Coconut Palm',
    nameKn: 'ತೆಂಗಿನ ಮರ',
    price: 200,
    category: 'plantation',
    image: coconutImg,
    description: 'Hardy coconut palm varieties suited for Karnataka climate. High yield and disease-resistant varieties available.',
    descriptionKn: 'ಕರ್ನಾಟಕ ಹವಾಮಾನಕ್ಕೆ ಸೂಕ್ತವಾದ ಗಟ್ಟಿಮುಟ್ಟಾದ ತೆಂಗಿನ ಮರದ ತಳಿಗಳು.',
    benefits: ['Multiple uses', 'Year-round income', 'Long lifespan', 'Copra and oil production'],
    benefitsKn: ['ಬಹು ಬಳಕೆಗಳು', 'ವರ್ಷವಿಡೀ ಆದಾಯ', 'ದೀರ್ಘ ಜೀವಿತಾವಧಿ', 'ಕೊಪ್ರಾ ಮತ್ತು ಎಣ್ಣೆ ಉತ್ಪಾದನೆ'],
    careTips: ['Plant in sandy loam soil', 'Regular watering in dry season', 'Apply salt around base yearly', 'Space plants 25 feet apart'],
    careTipsKn: ['ಮರಳು ಮಿಶ್ರಿತ ಮಣ್ಣಿನಲ್ಲಿ ನೆಡಿ', 'ಒಣ ಋತುವಿನಲ್ಲಿ ನಿಯಮಿತ ನೀರು', 'ವಾರ್ಷಿಕವಾಗಿ ಬುಡಕ್ಕೆ ಉಪ್ಪು ಹಾಕಿ', 'ಸಸ್ಯಗಳ ನಡುವೆ 25 ಅಡಿ ಅಂತರ'],
    featured: false,
  },
  {
    id: 'guava',
    name: 'Guava Plant',
    nameKn: 'ಪೇರಲ ಸಸ್ಯ',
    price: 150,
    category: 'fruit',
    image: guavaImg,
    description: 'High-quality guava plants that produce sweet, aromatic fruits. Quick growing and suitable for all soil types.',
    descriptionKn: 'ಸಿಹಿ, ಸುಗಂಧ ಹಣ್ಣುಗಳನ್ನು ಉತ್ಪಾದಿಸುವ ಉತ್ತಮ ಗುಣಮಟ್ಟದ ಪೇರಲ ಸಸ್ಯಗಳು.',
    benefits: ['Quick fruiting', 'Rich in Vitamin C', 'Hardy plant', 'Good commercial value'],
    benefitsKn: ['ಬೇಗ ಹಣ್ಣು ಬಿಡುವಿಕೆ', 'ವಿಟಮಿನ್ C ಸಮೃದ್ಧ', 'ಗಟ್ಟಿಮುಟ್ಟಾದ ಸಸ್ಯ', 'ಉತ್ತಮ ವಾಣಿಜ್ಯ ಮೌಲ್ಯ'],
    careTips: ['Adaptable to most soils', 'Prune to maintain shape', 'Protect fruits from birds', 'Water moderately'],
    careTipsKn: ['ಹೆಚ್ಚಿನ ಮಣ್ಣಿಗೆ ಹೊಂದಿಕೊಳ್ಳುತ್ತದೆ', 'ಆಕಾರ ಕಾಪಾಡಲು ಕತ್ತರಿಸಿ', 'ಹಣ್ಣುಗಳನ್ನು ಪಕ್ಷಿಗಳಿಂದ ರಕ್ಷಿಸಿ', 'ಮಧ್ಯಮವಾಗಿ ನೀರು ಹಾಕಿ'],
    featured: false,
  },
  {
    id: 'jasmine',
    name: 'Jasmine Plant',
    nameKn: 'ಮಲ್ಲಿಗೆ ಸಸ್ಯ',
    price: 100,
    category: 'flower',
    image: jasmineImg,
    description: 'Fragrant jasmine plants perfect for home gardens and commercial flower production. Blooms profusely in warm weather.',
    descriptionKn: 'ಮನೆ ತೋಟ ಮತ್ತು ವಾಣಿಜ್ಯ ಹೂವು ಉತ್ಪಾದನೆಗೆ ಸೂಕ್ತವಾದ ಸುಗಂಧ ಮಲ್ಲಿಗೆ ಸಸ್ಯಗಳು.',
    benefits: ['Highly fragrant', 'Daily harvest possible', 'Good market price', 'Easy to grow'],
    benefitsKn: ['ಹೆಚ್ಚು ಸುಗಂಧಭರಿತ', 'ದೈನಂದಿನ ಕೊಯ್ಲು ಸಾಧ್ಯ', 'ಉತ್ತಮ ಮಾರುಕಟ್ಟೆ ಬೆಲೆ', 'ಬೆಳೆಸಲು ಸುಲಭ'],
    careTips: ['Full to partial sunlight', 'Regular pruning after blooming', 'Organic compost monthly', 'Train on trellis for best results'],
    careTipsKn: ['ಪೂರ್ಣ ಅಥವಾ ಭಾಗಶಃ ಸೂರ್ಯನ ಬೆಳಕು', 'ಹೂಬಿಟ್ಟ ನಂತರ ನಿಯಮಿತ ಕತ್ತರಿಸುವಿಕೆ', 'ಮಾಸಿಕ ಸಾವಯವ ಕಾಂಪೋಸ್ಟ್', 'ಉತ್ತಮ ಫಲಿತಾಂಶಕ್ಕಾಗಿ ಹಂದರದ ಮೇಲೆ ಬೆಳೆಸಿ'],
    featured: false,
  },
  {
    id: 'teak',
    name: 'Teak Plant',
    nameKn: 'ತೇಗದ ಸಸ್ಯ',
    price: 350,
    category: 'plantation',
    image: teakImg,
    description: 'Premium teak wood plants for long-term investment. Teak wood commands high prices in timber markets.',
    descriptionKn: 'ದೀರ್ಘಕಾಲೀನ ಹೂಡಿಕೆಗೆ ಪ್ರೀಮಿಯಂ ತೇಗದ ಮರದ ಸಸ್ಯಗಳು.',
    benefits: ['High timber value', 'Long-term investment', 'Low maintenance', 'Termite resistant wood'],
    benefitsKn: ['ಹೆಚ್ಚಿನ ಮರದ ಮೌಲ್ಯ', 'ದೀರ್ಘಕಾಲೀನ ಹೂಡಿಕೆ', 'ಕಡಿಮೆ ನಿರ್ವಹಣೆ', 'ಗೆದ್ದಲು ನಿರೋಧಕ ಮರ'],
    careTips: ['Well-drained fertile soil', 'Regular watering for first year', 'Space 10-12 feet apart', 'Thin plantation after 5 years'],
    careTipsKn: ['ಉತ್ತಮ ಬರಿದಾದ ಫಲವತ್ತಾದ ಮಣ್ಣು', 'ಮೊದಲ ವರ್ಷ ನಿಯಮಿತ ನೀರು', '10-12 ಅಡಿ ಅಂತರದಲ್ಲಿ ನೆಡಿ', '5 ವರ್ಷಗಳ ನಂತರ ತೋಟ ತೆಳುಗೊಳಿಸಿ'],
    featured: false,
  },
];
