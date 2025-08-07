export interface Property {
  id: string;
  title: string;
  address: string;
  city: string;
  state: string;
  zipCode: string;
  price: number;
  formattedPrice: string;
  bedrooms: number;
  bathrooms: number;
  sqft: number;
  yearBuilt: number;
  propertyType: 'house' | 'condo' | 'apartment' | 'townhouse';
  description: string;
  features: string[];
  images: string[];
  virtualTourUrl?: string;
  latitude: number;
  longitude: number;
  nearbyAmenities: {
    name: string;
    type: 'school' | 'restaurant' | 'park' | 'shopping' | 'transportation';
    distance: string;
  }[];
  walkScore?: number;
}

export const properties: Property[] = [
  {
    id: '1',
    title: 'Modern Luxury Home',
    address: '123 Main Street',
    city: 'San Francisco',
    state: 'CA',
    zipCode: '94105',
    price: 1250000,
    formattedPrice: '$1,250,000',
    bedrooms: 4,
    bathrooms: 3,
    sqft: 2800,
    yearBuilt: 2018,
    propertyType: 'house',
    description:
      'This stunning modern home features an open floor plan, gourmet kitchen with high-end appliances, and a spacious primary suite. The backyard includes a covered patio perfect for entertaining. Located in a highly desirable neighborhood with excellent schools.',
    features: [
      'Open floor plan',
      'Gourmet kitchen',
      'High-end appliances',
      'Primary suite',
      'Covered patio',
      'Smart home features',
      '2-car garage',
    ],
    images: [
      'https://images.pexels.com/photos/106399/pexels-photo-106399.jpeg',
      'https://images.pexels.com/photos/1396122/pexels-photo-1396122.jpeg',
      'https://images.pexels.com/photos/1643384/pexels-photo-1643384.jpeg',
    ],
    virtualTourUrl: 'https://www.matterport.com/discover/space/LmYWxsaHAja9',
    latitude: 37.7749,
    longitude: -122.4194,
    nearbyAmenities: [
      { name: 'Golden Gate Park', type: 'park', distance: '0.5 mi' },
      { name: 'Westfield Mall', type: 'shopping', distance: '1.2 mi' },
      { name: 'Lincoln High School', type: 'school', distance: '0.8 mi' },
      { name: 'BART Station', type: 'transportation', distance: '0.6 mi' },
      { name: 'Tartine Bakery', type: 'restaurant', distance: '0.3 mi' },
    ],
    walkScore: 85,
  },
  {
    id: '2',
    title: 'Downtown Luxury Condo',
    address: '789 Market Street, Unit 2501',
    city: 'San Francisco',
    state: 'CA',
    zipCode: '94103',
    price: 1750000,
    formattedPrice: '$1,750,000',
    bedrooms: 2,
    bathrooms: 2,
    sqft: 1800,
    yearBuilt: 2015,
    propertyType: 'condo',
    description:
      'Breathtaking luxury condo with floor-to-ceiling windows offering panoramic city views. This unit features premium finishes, an open concept living area, chef\'s kitchen, and two spacious bedrooms. Building amenities include a 24-hour concierge, fitness center, rooftop terrace, and pool.',
    features: [
      'Floor-to-ceiling windows',
      'Panoramic views',
      'Chef\'s kitchen',
      'Premium finishes',
      '24-hour concierge',
      'Fitness center',
      'Rooftop terrace',
      'Pool',
    ],
    images: [
      'https://images.pexels.com/photos/323780/pexels-photo-323780.jpeg',
      'https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg',
      'https://images.pexels.com/photos/1918291/pexels-photo-1918291.jpeg',
    ],
    virtualTourUrl: 'https://www.matterport.com/discover/space/VAXQd5qrv98',
    latitude: 37.7847,
    longitude: -122.4078,
    nearbyAmenities: [
      { name: 'Union Square', type: 'shopping', distance: '0.3 mi' },
      { name: 'Yerba Buena Gardens', type: 'park', distance: '0.2 mi' },
      { name: 'SFMOMA', type: 'shopping', distance: '0.4 mi' },
      { name: 'Powell St. Station', type: 'transportation', distance: '0.1 mi' },
      { name: 'Mourad Restaurant', type: 'restaurant', distance: '0.3 mi' },
    ],
    walkScore: 98,
  },
  {
    id: '3',
    title: 'Charming Victorian',
    address: '456 Divisadero St',
    city: 'San Francisco',
    state: 'CA',
    zipCode: '94117',
    price: 2200000,
    formattedPrice: '$2,200,000',
    bedrooms: 5,
    bathrooms: 3.5,
    sqft: 3200,
    yearBuilt: 1905,
    propertyType: 'house',
    description:
      'Beautifully restored Victorian home with original details and modern updates. Features include high ceilings, hardwood floors, ornate moldings, and a gourmet kitchen. The backyard garden offers a peaceful retreat in the city. Located in a vibrant neighborhood with shops and restaurants.',
    features: [
      'Original Victorian details',
      'High ceilings',
      'Hardwood floors',
      'Ornate moldings',
      'Gourmet kitchen',
      'Garden',
      'Wine cellar',
    ],
    images: [
      'https://images.pexels.com/photos/1029599/pexels-photo-1029599.jpeg',
      'https://images.pexels.com/photos/276724/pexels-photo-276724.jpeg',
      'https://images.pexels.com/photos/1080721/pexels-photo-1080721.jpeg',
    ],
    virtualTourUrl: 'https://www.matterport.com/discover/space/yf9yJQgGZdq',
    latitude: 37.7759,
    longitude: -122.4372,
    nearbyAmenities: [
      { name: 'Alamo Square Park', type: 'park', distance: '0.3 mi' },
      { name: 'Bi-Rite Market', type: 'shopping', distance: '0.7 mi' },
      { name: 'McKinley Elementary', type: 'school', distance: '0.5 mi' },
      { name: 'Divisadero Bus Line', type: 'transportation', distance: '0.1 mi' },
      { name: 'Nopa Restaurant', type: 'restaurant', distance: '0.2 mi' },
    ],
    walkScore: 92,
  },
  {
    id: '4',
    title: 'Waterfront Luxury Home',
    address: '789 Marina Blvd',
    city: 'San Francisco',
    state: 'CA',
    zipCode: '94123',
    price: 5800000,
    formattedPrice: '$5,800,000',
    bedrooms: 4,
    bathrooms: 4.5,
    sqft: 4500,
    yearBuilt: 2010,
    propertyType: 'house',
    description:
      'Extraordinary waterfront property with unobstructed views of the Golden Gate Bridge and Bay. This architectural masterpiece features an open floor plan, floor-to-ceiling windows, chef\'s kitchen, home theater, wine cellar, and spa-like bathrooms. The outdoor living space includes a deck and landscaped garden.',
    features: [
      'Waterfront location',
      'Golden Gate Bridge views',
      'Floor-to-ceiling windows',
      'Chef\'s kitchen',
      'Home theater',
      'Wine cellar',
      'Spa-like bathrooms',
      'Outdoor deck',
      'Landscaped garden',
    ],
    images: [
      'https://images.pexels.com/photos/1732414/pexels-photo-1732414.jpeg',
      'https://images.pexels.com/photos/2724748/pexels-photo-2724748.jpeg',
      'https://images.pexels.com/photos/1694360/pexels-photo-1694360.jpeg',
    ],
    virtualTourUrl: 'https://www.matterport.com/discover/space/RAm5Bwx2Bgs',
    latitude: 37.8025,
    longitude: -122.4382,
    nearbyAmenities: [
      { name: 'Marina Green', type: 'park', distance: '0.1 mi' },
      { name: 'Chestnut Street Shopping', type: 'shopping', distance: '0.4 mi' },
      { name: 'Claire Lilienthal Elementary', type: 'school', distance: '0.7 mi' },
      { name: 'Marina Bus Stop', type: 'transportation', distance: '0.3 mi' },
      { name: 'A16 Restaurant', type: 'restaurant', distance: '0.5 mi' },
    ],
    walkScore: 88,
  },
  {
    id: '5',
    title: 'Stylish SoMa Loft',
    address: '555 Folsom St, Unit 309',
    city: 'San Francisco',
    state: 'CA',
    zipCode: '94105',
    price: 925000,
    formattedPrice: '$925,000',
    bedrooms: 1,
    bathrooms: 1.5,
    sqft: 1100,
    yearBuilt: 2008,
    propertyType: 'condo',
    description:
      'Industrial-chic loft in the heart of SoMa featuring soaring ceilings, exposed concrete, and large windows. The open concept layout includes a modern kitchen with stainless steel appliances, a flexible living/dining area, and a separated bedroom area. Building amenities include a fitness center and roof deck.',
    features: [
      'Industrial-chic design',
      'Soaring ceilings',
      'Exposed concrete',
      'Large windows',
      'Modern kitchen',
      'Stainless steel appliances',
      'Fitness center access',
      'Roof deck access',
    ],
    images: [
      'https://images.pexels.com/photos/1457842/pexels-photo-1457842.jpeg',
      'https://images.pexels.com/photos/2079249/pexels-photo-2079249.jpeg',
      'https://images.pexels.com/photos/1090638/pexels-photo-1090638.jpeg',
    ],
    virtualTourUrl: 'https://www.matterport.com/discover/space/4JzFg6hnJVY',
    latitude: 37.7866,
    longitude: -122.3961,
    nearbyAmenities: [
      { name: 'Yerba Buena Gardens', type: 'park', distance: '0.5 mi' },
      { name: 'Westfield Mall', type: 'shopping', distance: '0.6 mi' },
      { name: 'Bessie Carmichael School', type: 'school', distance: '0.7 mi' },
      { name: 'Montgomery St. Station', type: 'transportation', distance: '0.4 mi' },
      { name: 'Zero Zero', type: 'restaurant', distance: '0.2 mi' },
    ],
    walkScore: 96,
  }
];

export const getFeaturedProperties = (): Property[] => {
  return properties.slice(0, 3);
};

export const getAllProperties = (): Property[] => {
  return properties;
};

export const getPropertyById = (id: string): Property | undefined => {
  return properties.find(property => property.id === id);
};

export const getFurnitureItems = () => {
  return [
    {
      id: 'furniture1',
      name: 'Modern Sofa',
      category: 'Living Room',
      image: 'https://images.pexels.com/photos/276583/pexels-photo-276583.jpeg',
    },
    {
      id: 'furniture2',
      name: 'Dining Table',
      category: 'Dining Room',
      image: 'https://images.pexels.com/photos/1395967/pexels-photo-1395967.jpeg',
    },
    {
      id: 'furniture3',
      name: 'King Bed',
      category: 'Bedroom',
      image: 'https://images.pexels.com/photos/1648768/pexels-photo-1648768.jpeg',
    },
    {
      id: 'furniture4',
      name: 'Office Desk',
      category: 'Office',
      image: 'https://images.pexels.com/photos/667838/pexels-photo-667838.jpeg',
    },
    {
      id: 'furniture5',
      name: 'Coffee Table',
      category: 'Living Room',
      image: 'https://images.pexels.com/photos/2988860/pexels-photo-2988860.jpeg',
    },
    {
      id: 'furniture6',
      name: 'Bookshelf',
      category: 'Living Room',
      image: 'https://images.pexels.com/photos/696218/pexels-photo-696218.jpeg',
    },
  ];
};