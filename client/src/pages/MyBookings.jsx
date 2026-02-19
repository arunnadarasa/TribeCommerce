import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';

const MyBookings = () => {
  const { user } = useAuth();
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBookings = async () => {
      try {
        const res = await axios.get('/api/bookings/my');
        setBookings(res.data);
      } catch (error) {
        console.error('Failed to fetch bookings:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchBookings();
  }, []);

  if (loading) return <div className="p-8 text-center">Loading bookings...</div>;

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-6">My Bookings</h1>
      {bookings.length === 0 ? (
        <p className="text-gray-500">You haven't made any bookings yet.</p>
      ) : (
        <div className="space-y-4">
          {bookings.map(booking => (
            <div key={booking.id} className="bg-white p-6 rounded-lg shadow">
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="font-bold text-lg">{booking.listing?.title}</h3>
                  <p className="text-sm text-gray-600">{booking.listing?.location}</p>
                  <p className="text-sm text-gray-500">{new Date(booking.createdAt).toLocaleDateString()}</p>
                </div>
                <div className="text-right">
                  <span className={`px-2 py-1 text-xs font-semibold rounded ${
                    booking.status === 'CONFIRMED' ? 'bg-green-100 text-green-800' :
                    booking.status === 'PENDING' ? 'bg-yellow-100 text-yellow-800' :
                    booking.status === 'CANCELLED' ? 'bg-red-100 text-red-800' : 'bg-gray-100'
                  }`}>
                    {booking.status}
                  </span>
                  <p className="font-bold mt-1">${booking.totalPrice.toFixed(2)}</p>
                  <p className="text-sm text-gray-600">{booking.seats} seat(s)</p>
                </div>
              </div>
              {booking.notes && <p className="mt-2 text-sm text-gray-500">Notes: {booking.notes}</p>}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default MyBookings;