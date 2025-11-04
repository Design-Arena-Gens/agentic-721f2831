import { BusinessPerson, Flight, Hotel, Booking } from '../types';

class AgentMemory {
  private businessPeople: Map<string, BusinessPerson> = new Map();
  private flights: Map<string, Flight> = new Map();
  private hotels: Map<string, Hotel> = new Map();
  private bookings: Map<string, Booking> = new Map();

  constructor() {
    this.initializeSampleData();
  }

  private initializeSampleData() {
    // Sample Business People
    const people: BusinessPerson[] = [
      {
        id: '1',
        name: 'Elon Musk',
        company: 'Tesla, SpaceX',
        netWorth: '$200B+',
        preferredClass: 'First',
        dietaryPreferences: ['Vegan options'],
        hotelPreferences: ['5-star', 'Presidential Suite', 'Gym']
      },
      {
        id: '2',
        name: 'Warren Buffett',
        company: 'Berkshire Hathaway',
        netWorth: '$120B+',
        preferredClass: 'Business',
        dietaryPreferences: ['No restrictions'],
        hotelPreferences: ['Business Center', 'Conference Rooms']
      },
      {
        id: '3',
        name: 'Jeff Bezos',
        company: 'Amazon',
        netWorth: '$170B+',
        preferredClass: 'First',
        dietaryPreferences: ['Organic'],
        hotelPreferences: ['5-star', 'Spa', 'Privacy']
      }
    ];

    // Sample Flights
    const flights: Flight[] = [
      {
        id: 'f1',
        flightNumber: 'BA001',
        airline: 'British Airways',
        from: 'New York JFK',
        to: 'London Heathrow',
        departureTime: '2025-11-15T18:00:00',
        arrivalTime: '2025-11-16T06:00:00',
        availableSeats: { first: 12, business: 45, economy: 180 },
        price: { first: 8500, business: 4200, economy: 850 }
      },
      {
        id: 'f2',
        flightNumber: 'QR777',
        airline: 'Qatar Airways',
        from: 'Dubai',
        to: 'Singapore',
        departureTime: '2025-11-20T22:30:00',
        arrivalTime: '2025-11-21T10:15:00',
        availableSeats: { first: 8, business: 32, economy: 200 },
        price: { first: 6800, business: 3500, economy: 750 }
      },
      {
        id: 'f3',
        flightNumber: 'AA100',
        airline: 'American Airlines',
        from: 'Los Angeles',
        to: 'Tokyo',
        departureTime: '2025-11-18T11:00:00',
        arrivalTime: '2025-11-19T15:30:00',
        availableSeats: { first: 10, business: 40, economy: 220 },
        price: { first: 9200, business: 4800, economy: 950 }
      }
    ];

    // Sample Hotels
    const hotels: Hotel[] = [
      {
        id: 'h1',
        name: 'The Ritz-Carlton',
        location: 'London',
        rating: 5,
        amenities: ['Spa', 'Michelin Restaurant', 'Butler Service', 'Gym', 'Pool'],
        pricePerNight: 1200,
        availableRooms: 8,
        roomTypes: ['Presidential Suite', 'Executive Suite', 'Deluxe Room']
      },
      {
        id: 'h2',
        name: 'Marina Bay Sands',
        location: 'Singapore',
        rating: 5,
        amenities: ['Rooftop Pool', 'Casino', 'Shopping', 'Spa', 'Business Center'],
        pricePerNight: 950,
        availableRooms: 15,
        roomTypes: ['Sky Suite', 'Premier Room', 'Club Room']
      },
      {
        id: 'h3',
        name: 'Park Hyatt Tokyo',
        location: 'Tokyo',
        rating: 5,
        amenities: ['Spa', 'Gym', 'Fine Dining', 'Concierge', 'City Views'],
        pricePerNight: 1100,
        availableRooms: 12,
        roomTypes: ['Park Suite', 'Deluxe Room', 'Executive Suite']
      },
      {
        id: 'h4',
        name: 'Burj Al Arab',
        location: 'Dubai',
        rating: 5,
        amenities: ['Private Beach', 'Helipad', 'Butler Service', 'Spa', 'Multiple Restaurants'],
        pricePerNight: 2500,
        availableRooms: 5,
        roomTypes: ['Royal Suite', 'Panoramic Suite', 'Deluxe Suite']
      }
    ];

    people.forEach(p => this.businessPeople.set(p.id, p));
    flights.forEach(f => this.flights.set(f.id, f));
    hotels.forEach(h => this.hotels.set(h.id, h));
  }

  // Business People Methods
  getAllBusinessPeople(): BusinessPerson[] {
    return Array.from(this.businessPeople.values());
  }

  getBusinessPerson(id: string): BusinessPerson | undefined {
    return this.businessPeople.get(id);
  }

  addBusinessPerson(person: BusinessPerson): void {
    this.businessPeople.set(person.id, person);
  }

  // Flight Methods
  getAllFlights(): Flight[] {
    return Array.from(this.flights.values());
  }

  getFlight(id: string): Flight | undefined {
    return this.flights.get(id);
  }

  searchFlights(from?: string, to?: string): Flight[] {
    let results = this.getAllFlights();
    if (from) {
      results = results.filter(f => f.from.toLowerCase().includes(from.toLowerCase()));
    }
    if (to) {
      results = results.filter(f => f.to.toLowerCase().includes(to.toLowerCase()));
    }
    return results;
  }

  // Hotel Methods
  getAllHotels(): Hotel[] {
    return Array.from(this.hotels.values());
  }

  getHotel(id: string): Hotel | undefined {
    return this.hotels.get(id);
  }

  searchHotels(location?: string): Hotel[] {
    if (!location) return this.getAllHotels();
    return this.getAllHotels().filter(h =>
      h.location.toLowerCase().includes(location.toLowerCase())
    );
  }

  // Booking Methods
  createBooking(booking: Booking): void {
    this.bookings.set(booking.id, booking);
  }

  getBookingsForPerson(personId: string): Booking[] {
    return Array.from(this.bookings.values()).filter(b => b.personId === personId);
  }

  getAllBookings(): Booking[] {
    return Array.from(this.bookings.values());
  }
}

export const agentMemory = new AgentMemory();
