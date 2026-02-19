import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';

const ListingDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [listing, setListing] = useState(null);
  const [loading, setLoading] = useState(true);
  const [seats, setSeats] = useState(1);
  const [bookingLoading, setBookingLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  useEffect(() => {
    const fetchListing = async () => {
      try {
        const res = await axios.get(`/api/listings/${id}`);
        setListing(res.data);
      } catch (err) {
        setError('Failed to load listing');
      } finally {
        setLoading(false);
      }
    };
    fetchListing();
  }, [id]);

  const handleBooking = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setBookingLoading(true);
    try {
      await axios.post('/api/bookings', {
        listingId: id,
        seats,
        notes: '',
      });
      setSuccess('Booking created! Check your bookings page.');
      setTimeout(() => navigate('/bookings/my'), 2000);
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to create booking');
    } finally {
      setBookingLoading(false);
    }
  };

  if (loading) return <div className="p-8 text-center">Loading...</div>;
  if (!listing) return <div className="p-8 text-center">Listing not found.</div>;

  const image = listing.mediaUrls?.[0] || 'https://via.placeholder.com/800x400?text=No+image';

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <Link to="/listings" className="text-primary-600 hover:underline mb-4 block">← Back to listings</Link>
      <div className="grid md:grid-cols-2 gap-8">
        <div>
          <img src={image} alt={listing.title} className="w-full rounded-lg shadow-md" />
        </div>
        <div>
          <h1 className="text-3xl font-bold mb-2">{listing.title}</h1>
          <div className="flex items-center mb-4">
            <span className="px-3 py-1 bg-primary-100 text-primary-800 rounded-full text-sm font-semibold">{listing.type}</span>
            <span className="ml-4 text-2xl font-bold text-primary-600">${listing.price.toFixed(2)}</span>
          </div>
          <p className="text-gray-700 mb-6">{listing.description}</p>
          <div className="bg-gray-50 p-4 rounded mb-6">
            <h3 className="font-bold mb-2">Hosted by {listing.artist?.username}</h3>
            <p className="text-sm text-gray-600">{listing.artist?.profile?.bio || 'No bio available'}</p>
            {listing.artist?.profile?.location && <p className="text-sm text-gray-500 mt-1">📍 {listing.artist?.profile?.location}</p>}
          </div>
          {listing.location && (
            <p className="mb-4"><span className="font-semibold">Location:</span> {listing.location}</p>
          )}
          {listing.schedule && (
            <div className="mb-4">
              <h3 className="font-semibold">Schedule</h3>
              <pre className="bg-gray-100 p-2 rounded text-sm">{JSON.stringify(listing.schedule, null, 2)}</pre>
            </div>
          )}
          <div className="border-t pt-4">
            <h3 className="font-bold text-lg mb-4">Book This Event</h3>
            {user ? (
              <form onSubmit={handleBooking}>
                {error && <div className="text-red-600 mb-2">{error}</div>}
                {success && <div className="text-green-600 mb-2">{success}</div>}
                <div className="mb-4">
                  <label className="block text-sm font-medium mb-1">Number of seats</label>
                  <input
                    type="number"
                    min="1"
                    max={listing.capacity || 10}
                    value={seats}
                    onChange={(e) => setSeats(parseInt(e.target.value) || 1)}
                    className="w-full border rounded px-3 py-2"
                  />
                  {listing.capacity && <p className="text-sm text-gray-500">Capacity: {listing.capacity}</p>}
                </div>
                <div className="mb-4 text-lg">
                  Total: <span className="font-bold">${(seats * listing.price).toFixed(2)}</span>
                </div>
                <button
                  type="submit"
                  disabled={bookingLoading}
                  className="w-full bg-primary-600 text-white py-3 rounded font-bold hover:bg-primary-700 disabled:opacity-50"
                >
                  {bookingLoading ? 'Processing...' : 'Book Now'}
                </button>
              </form>
            ) : (
              <div>
                <p className="mb-4">Please log in to book this event.</p>
                <Link to="/login" className="block w-full text-center bg-primary-600 text-white py-3 rounded font-bold hover:bg-primary-700">Login</Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ListingDetail;