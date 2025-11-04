export interface BusinessPerson {
  id: string;
  name: string;
  company: string;
  netWorth: string;
  preferredClass: 'First' | 'Business';
  dietaryPreferences: string[];
  hotelPreferences: string[];
}

export interface Flight {
  id: string;
  flightNumber: string;
  airline: string;
  from: string;
  to: string;
  departureTime: string;
  arrivalTime: string;
  availableSeats: {
    first: number;
    business: number;
    economy: number;
  };
  price: {
    first: number;
    business: number;
    economy: number;
  };
}

export interface Hotel {
  id: string;
  name: string;
  location: string;
  rating: number;
  amenities: string[];
  pricePerNight: number;
  availableRooms: number;
  roomTypes: string[];
}

export interface Booking {
  id: string;
  personId: string;
  flightId?: string;
  hotelId?: string;
  status: 'pending' | 'confirmed' | 'cancelled';
  bookingDate: string;
}
