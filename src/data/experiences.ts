export interface TimeSlot {
  id: string;
  date: string;
  time: string;
  status: 'available' | 'booked';
  capacity: number;
  booked_count: number;
}

export interface Experience {
  id: string;
  name: string;
  description: string;
  image_url: string;
  price: number;
  location?: string;
  duration_minutes?: number;
  max_participants?: number;
  category?: string;
  slots?: TimeSlot[];
}

// Fallback data for development (if API is unavailable)
// These IDs match the database UUIDs
const fallbackExperiences: Experience[] = [
  {
    id: "123e4567-e89b-12d3-a456-426614174000",
    name: "Kayaking",
    location: "Udupi",
    price: 999,
    image_url: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=500&h=300&fit=crop",
    description: "Curated small-group experience. Certified guide. Safety first with gear included.",
    duration_minutes: 180,
    max_participants: 6,
    category: "water-sports",
    slots: [
      { id: '11111111-1111-1111-1111-111111111111', date: '2025-11-08', time: '08:00:00', status: 'available', capacity: 6, booked_count: 0 },
      { id: '22222222-2222-2222-2222-222222222222', date: '2025-11-09', time: '09:30:00', status: 'available', capacity: 6, booked_count: 0 },
      { id: '33333333-3333-3333-3333-333333333333', date: '2025-11-10', time: '07:00:00', status: 'available', capacity: 6, booked_count: 0 },
      { id: '44444444-4444-4444-4444-444444444444', date: '2025-11-11', time: '16:00:00', status: 'available', capacity: 6, booked_count: 0 },
    ],
  },
  {
    id: "223e4567-e89b-12d3-a456-426614174001",
    name: "Nandi Hills Sunrise",
    location: "Bangalore",
    price: 899,
    image_url: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=500&h=300&fit=crop",
    description: "Curated small-group experience. Certified guide. Safety first with gear included.",
    duration_minutes: 240,
    max_participants: 10,
    category: "adventure",
    slots: [
      { id: '55555555-5555-5555-5555-555555555555', date: '2025-11-08', time: '05:30:00', status: 'available', capacity: 10, booked_count: 0 },
      { id: '66666666-6666-6666-6666-666666666666', date: '2025-11-09', time: '05:30:00', status: 'available', capacity: 10, booked_count: 0 },
      { id: '77777777-7777-7777-7777-777777777777', date: '2025-11-10', time: '05:30:00', status: 'available', capacity: 10, booked_count: 0 },
      { id: '88888888-8888-8888-8888-888888888888', date: '2025-11-12', time: '05:30:00', status: 'available', capacity: 10, booked_count: 0 },
    ],
  },
  {
    id: "323e4567-e89b-12d3-a456-426614174002",
    name: "Coffee Trail",
    location: "Coorg",
    price: 1299,
    image_url: "https://images.unsplash.com/photo-1447933601403-0c6688de566e?w=500&h=300&fit=crop",
    description: "Curated small-group experience. Certified guide. Safety first with gear included.",
    duration_minutes: 360,
    max_participants: 8,
    category: "culinary",
    slots: [
      { id: '99999999-9999-9999-9999-999999999999', date: '2025-11-07', time: '09:00:00', status: 'available', capacity: 8, booked_count: 0 },
      { id: 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa', date: '2025-11-09', time: '09:00:00', status: 'available', capacity: 8, booked_count: 0 },
      { id: 'bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb', date: '2025-11-11', time: '09:00:00', status: 'available', capacity: 8, booked_count: 0 },
      { id: 'cccccccc-cccc-cccc-cccc-cccccccccccc', date: '2025-11-14', time: '09:00:00', status: 'available', capacity: 8, booked_count: 0 },
    ],
  },
  {
    id: "423e4567-e89b-12d3-a456-426614174003",
    name: "Scuba Diving Certification",
    location: "Tropical Paradise Beach",
    price: 2999,
    image_url: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=500&h=300&fit=crop",
    description: "Get certified and explore vibrant coral reefs. All equipment provided by certified instructors.",
    duration_minutes: 360,
    max_participants: 6,
    category: "water-sports",
    slots: [
      { id: 'dddddddd-dddd-dddd-dddd-dddddddddddd', date: '2025-11-08', time: '09:00:00', status: 'available', capacity: 6, booked_count: 0 },
      { id: 'eeeeeeee-eeee-eeee-eeee-eeeeeeeeeeee', date: '2025-11-10', time: '09:00:00', status: 'available', capacity: 6, booked_count: 0 },
      { id: 'ffffffff-ffff-ffff-ffff-ffffffffffff', date: '2025-11-15', time: '09:00:00', status: 'available', capacity: 6, booked_count: 0 },
    ],
  },
  {
    id: "523e4567-e89b-12d3-a456-426614174004",
    name: "Wine Tasting Tour",
    location: "Wine Valley",
    price: 1599,
    image_url: "https://images.unsplash.com/photo-1569718776122-bf7e2aca69e4?w=500&h=300&fit=crop",
    description: "Visit local wineries and taste premium selections. Includes sommelier guidance and cheese pairings.",
    duration_minutes: 240,
    max_participants: 15,
    category: "culinary",
    slots: [
      { id: '00000000-0000-0000-0000-000000000016', date: '2025-11-09', time: '14:00:00', status: 'available', capacity: 15, booked_count: 0 },
      { id: '00000000-0000-0000-0000-000000000017', date: '2025-11-12', time: '14:00:00', status: 'available', capacity: 15, booked_count: 0 },
      { id: '00000000-0000-0000-0000-000000000018', date: '2025-11-14', time: '14:00:00', status: 'available', capacity: 15, booked_count: 0 },
    ],
  },
  {
    id: "623e4567-e89b-12d3-a456-426614174005",
    name: "Boat Cruise",
    location: "Sunderban",
    price: 999,
    image_url: "https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=500&h=300&fit=crop",
    description: "Curated small-group experience. Certified guide. Safety first with gear included.",
    duration_minutes: 180,
    max_participants: 12,
    category: "water-sports",
    slots: [
      { id: '00000000-0000-0000-0000-000000000019', date: '2025-11-08', time: '10:00:00', status: 'available', capacity: 12, booked_count: 0 },
      { id: '00000000-0000-0000-0000-000000000020', date: '2025-11-09', time: '10:00:00', status: 'available', capacity: 12, booked_count: 0 },
      { id: '00000000-0000-0000-0000-000000000021', date: '2025-11-10', time: '10:00:00', status: 'available', capacity: 12, booked_count: 0 },
      { id: '00000000-0000-0000-0000-000000000022', date: '2025-11-12', time: '14:00:00', status: 'available', capacity: 12, booked_count: 0 },
    ],
  },
  {
    id: "723e4567-e89b-12d3-a456-426614174006",
    name: "Bunjee Jumping",
    location: "Manali",
    price: 999,
    image_url: "https://images.unsplash.com/photo-1602088113235-229c19758e9f?w=500&h=300&fit=crop",
    description: "Curated small-group experience. Certified guide. Safety first with gear included.",
    duration_minutes: 60,
    max_participants: 10,
    category: "adventure",
    slots: [
      { id: '00000000-0000-0000-0000-000000000023', date: '2025-11-07', time: '08:00:00', status: 'available', capacity: 10, booked_count: 0 },
      { id: '00000000-0000-0000-0000-000000000024', date: '2025-11-09', time: '08:00:00', status: 'available', capacity: 10, booked_count: 0 },
      { id: '00000000-0000-0000-0000-000000000025', date: '2025-11-11', time: '08:00:00', status: 'available', capacity: 10, booked_count: 0 },
      { id: '00000000-0000-0000-0000-000000000026', date: '2025-11-13', time: '15:00:00', status: 'available', capacity: 10, booked_count: 0 },
    ],
  },
  {
    id: "823e4567-e89b-12d3-a456-426614174007",
    name: "Kayaking",
    location: "Udupi, Karnataka",
    price: 999,
    image_url: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=500&h=300&fit=crop",
    description: "Curated small-group experience. Certified guide. Safety first with gear included.",
    duration_minutes: 180,
    max_participants: 6,
    category: "water-sports",
    slots: [
      { id: '00000000-0000-0000-0000-000000000027', date: '2025-11-08', time: '08:00:00', status: 'available', capacity: 6, booked_count: 0 },
      { id: '00000000-0000-0000-0000-000000000028', date: '2025-11-09', time: '08:00:00', status: 'available', capacity: 6, booked_count: 0 },
      { id: '00000000-0000-0000-0000-000000000029', date: '2025-11-10', time: '08:00:00', status: 'available', capacity: 6, booked_count: 0 },
      { id: '00000000-0000-0000-0000-000000000030', date: '2025-11-11', time: '16:00:00', status: 'available', capacity: 6, booked_count: 0 },
    ],
  },
];

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000/api';

/**
 * Fetch all experiences from backend API
 */
export const fetchExperiences = async (): Promise<Experience[]> => {
  try {
    const response = await fetch(`${API_URL}/experiences`);
    
    if (!response.ok) {
      console.error('Failed to fetch experiences:', response.statusText);
      return fallbackExperiences;
    }
    
    const data = await response.json();
    return data.data || data || fallbackExperiences;
  } catch (error) {
    console.error('Error fetching experiences:', error);
    return fallbackExperiences;
  }
};

/**
 * Fetch a specific experience by ID with its available slots
 */
export const fetchExperienceById = async (id: string): Promise<Experience | null> => {
  try {
    const response = await fetch(`${API_URL}/experiences/${id}`);
    
    if (!response.ok) {
      console.error('Failed to fetch experience:', response.statusText);
      return null;
    }
    
    const data = await response.json();
    return data.data || null;
  } catch (error) {
    console.error('Error fetching experience:', error);
    return null;
  }
};

/**
 * Fetch available slots for an experience
 */
export const fetchSlots = async (
  experienceId: string,
  date?: string,
  status?: 'available' | 'booked'
): Promise<TimeSlot[]> => {
  try {
    let url = `${API_URL}/experiences/${experienceId}/slots`;
    const params = new URLSearchParams();
    
    if (date) params.append('date', date);
    if (status) params.append('status', status);
    
    if (params.toString()) {
      url += `?${params.toString()}`;
    }
    
    const response = await fetch(url);
    
    if (!response.ok) {
      console.error('Failed to fetch slots:', response.statusText);
      return [];
    }
    
    const data = await response.json();
    return data.data || [];
  } catch (error) {
    console.error('Error fetching slots:', error);
    return [];
  }
};

export { fallbackExperiences as experiences };
