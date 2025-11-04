'use client';

import { useState, useEffect } from 'react';
import { Plane, Hotel, Users, Calendar } from 'lucide-react';
import { BusinessPerson, Flight, Hotel as HotelType } from './types';

export default function Home() {
  const [activeTab, setActiveTab] = useState<'people' | 'flights' | 'hotels' | 'bookings'>('people');
  const [businessPeople, setBusinessPeople] = useState<BusinessPerson[]>([]);
  const [flights, setFlights] = useState<Flight[]>([]);
  const [hotels, setHotels] = useState<HotelType[]>([]);
  const [selectedPerson, setSelectedPerson] = useState<string | null>(null);

  useEffect(() => {
    fetchBusinessPeople();
    fetchFlights();
    fetchHotels();
  }, []);

  const fetchBusinessPeople = async () => {
    const res = await fetch('/api/people');
    const data = await res.json();
    setBusinessPeople(data);
  };

  const fetchFlights = async () => {
    const res = await fetch('/api/flights');
    const data = await res.json();
    setFlights(data);
  };

  const fetchHotels = async () => {
    const res = await fetch('/api/hotels');
    const data = await res.json();
    setHotels(data);
  };

  const createBooking = async (flightId?: string, hotelId?: string) => {
    if (!selectedPerson) {
      alert('Please select a business person first');
      return;
    }

    const booking = {
      id: `b${Date.now()}`,
      personId: selectedPerson,
      flightId,
      hotelId,
      status: 'confirmed',
      bookingDate: new Date().toISOString()
    };

    await fetch('/api/bookings', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(booking)
    });

    alert('Booking created successfully!');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      <div className="container mx-auto px-4 py-8">
        <header className="text-center mb-12">
          <h1 className="text-5xl font-bold text-white mb-4">
            🤖 Business Travel Agent System
          </h1>
          <p className="text-xl text-purple-200">
            AI-Powered Multi-Agent System for Elite Travel Management
          </p>
        </header>

        {/* Tab Navigation */}
        <div className="flex justify-center mb-8 gap-4">
          <button
            onClick={() => setActiveTab('people')}
            className={`flex items-center gap-2 px-6 py-3 rounded-lg font-semibold transition-all ${
              activeTab === 'people'
                ? 'bg-purple-600 text-white shadow-lg scale-105'
                : 'bg-white/10 text-white hover:bg-white/20'
            }`}
          >
            <Users size={20} /> Business People
          </button>
          <button
            onClick={() => setActiveTab('flights')}
            className={`flex items-center gap-2 px-6 py-3 rounded-lg font-semibold transition-all ${
              activeTab === 'flights'
                ? 'bg-purple-600 text-white shadow-lg scale-105'
                : 'bg-white/10 text-white hover:bg-white/20'
            }`}
          >
            <Plane size={20} /> Available Flights
          </button>
          <button
            onClick={() => setActiveTab('hotels')}
            className={`flex items-center gap-2 px-6 py-3 rounded-lg font-semibold transition-all ${
              activeTab === 'hotels'
                ? 'bg-purple-600 text-white shadow-lg scale-105'
                : 'bg-white/10 text-white hover:bg-white/20'
            }`}
          >
            <Hotel size={20} /> Required Hotels
          </button>
        </div>

        {/* Selected Person Bar */}
        {selectedPerson && (
          <div className="bg-green-600 text-white p-4 rounded-lg mb-6 text-center">
            <strong>Selected:</strong> {businessPeople.find(p => p.id === selectedPerson)?.name}
            <button
              onClick={() => setSelectedPerson(null)}
              className="ml-4 px-3 py-1 bg-white/20 rounded hover:bg-white/30"
            >
              Clear
            </button>
          </div>
        )}

        {/* Business People Tab */}
        {activeTab === 'people' && (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {businessPeople.map((person) => (
              <div
                key={person.id}
                onClick={() => setSelectedPerson(person.id)}
                className={`bg-white/10 backdrop-blur-lg rounded-xl p-6 cursor-pointer transition-all hover:scale-105 ${
                  selectedPerson === person.id ? 'ring-4 ring-green-500' : ''
                }`}
              >
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="text-2xl font-bold text-white mb-1">{person.name}</h3>
                    <p className="text-purple-200">{person.company}</p>
                  </div>
                  <span className="bg-yellow-500 text-black px-3 py-1 rounded-full text-sm font-bold">
                    💰 {person.netWorth}
                  </span>
                </div>
                <div className="space-y-2 text-white/80">
                  <p><strong>Preferred Class:</strong> {person.preferredClass}</p>
                  <p><strong>Dietary:</strong> {person.dietaryPreferences.join(', ')}</p>
                  <p><strong>Hotel Preferences:</strong></p>
                  <div className="flex flex-wrap gap-2 mt-1">
                    {person.hotelPreferences.map((pref, i) => (
                      <span key={i} className="bg-purple-600 px-2 py-1 rounded text-xs">
                        {pref}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Flights Tab */}
        {activeTab === 'flights' && (
          <div className="space-y-4">
            {flights.map((flight) => (
              <div key={flight.id} className="bg-white/10 backdrop-blur-lg rounded-xl p-6">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="text-2xl font-bold text-white mb-1">
                      ✈️ {flight.airline} - {flight.flightNumber}
                    </h3>
                    <p className="text-purple-200 text-lg">
                      {flight.from} → {flight.to}
                    </p>
                  </div>
                  <button
                    onClick={() => createBooking(flight.id)}
                    disabled={!selectedPerson}
                    className="bg-green-600 hover:bg-green-700 disabled:bg-gray-600 text-white px-6 py-2 rounded-lg font-semibold transition-all"
                  >
                    Book Flight
                  </button>
                </div>
                <div className="grid grid-cols-2 gap-4 text-white/80">
                  <div>
                    <p><strong>Departure:</strong> {new Date(flight.departureTime).toLocaleString()}</p>
                    <p><strong>Arrival:</strong> {new Date(flight.arrivalTime).toLocaleString()}</p>
                  </div>
                  <div>
                    <p><strong>First Class:</strong> {flight.availableSeats.first} seats - ${flight.price.first}</p>
                    <p><strong>Business:</strong> {flight.availableSeats.business} seats - ${flight.price.business}</p>
                    <p><strong>Economy:</strong> {flight.availableSeats.economy} seats - ${flight.price.economy}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Hotels Tab */}
        {activeTab === 'hotels' && (
          <div className="grid md:grid-cols-2 gap-6">
            {hotels.map((hotel) => (
              <div key={hotel.id} className="bg-white/10 backdrop-blur-lg rounded-xl p-6">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="text-2xl font-bold text-white mb-1">🏨 {hotel.name}</h3>
                    <p className="text-purple-200">{hotel.location}</p>
                    <p className="text-yellow-400">{'⭐'.repeat(hotel.rating)}</p>
                  </div>
                  <button
                    onClick={() => createBooking(undefined, hotel.id)}
                    disabled={!selectedPerson}
                    className="bg-green-600 hover:bg-green-700 disabled:bg-gray-600 text-white px-6 py-2 rounded-lg font-semibold transition-all"
                  >
                    Book Hotel
                  </button>
                </div>
                <div className="space-y-2 text-white/80">
                  <p><strong>Price:</strong> ${hotel.pricePerNight}/night</p>
                  <p><strong>Available Rooms:</strong> {hotel.availableRooms}</p>
                  <p><strong>Room Types:</strong> {hotel.roomTypes.join(', ')}</p>
                  <p><strong>Amenities:</strong></p>
                  <div className="flex flex-wrap gap-2 mt-2">
                    {hotel.amenities.map((amenity, i) => (
                      <span key={i} className="bg-blue-600 px-3 py-1 rounded-full text-sm">
                        {amenity}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Agent Memory Info */}
        <div className="mt-12 bg-white/5 backdrop-blur-lg rounded-xl p-8 text-white">
          <h2 className="text-3xl font-bold mb-4">🧠 Agent Memory System</h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-purple-600/30 p-4 rounded-lg">
              <h3 className="text-xl font-bold mb-2">Business Person Agent</h3>
              <p className="text-white/80">Remembers {businessPeople.length} wealthy individuals with their preferences and requirements</p>
            </div>
            <div className="bg-blue-600/30 p-4 rounded-lg">
              <h3 className="text-xl font-bold mb-2">Flight Agent</h3>
              <p className="text-white/80">Tracks {flights.length} available flights with real-time seat availability</p>
            </div>
            <div className="bg-green-600/30 p-4 rounded-lg">
              <h3 className="text-xl font-bold mb-2">Hotel Agent</h3>
              <p className="text-white/80">Manages {hotels.length} luxury hotels with amenities and room availability</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
