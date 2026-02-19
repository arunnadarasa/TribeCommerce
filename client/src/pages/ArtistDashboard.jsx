import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';

const ArtistDashboard = () => {
  const { user } = useAuth();
  const [listings, setListings] = useState([]);
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [listingsRes, earningsRes] = await Promise.all([
          axios.get('/api/listings?artistId=' + user.id),
          axios.get('/api/artist/earnings'),
        ]);
        setListings(listingsRes.data);
        setStats(earningsRes.data);
      } catch (error) {
        console.error('Failed to fetch artist data:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [user]);

  const deleteListing = async (id) => {
    if (!window.confirm('Delete this listing?')) return;
    try {
      await axios.delete(`/api/listings/${id}`);
      setListings(listings.filter(l => l.id !== id));
    } catch (error) {
      alert('Failed to delete listing');
    }
  };

  if (loading) return <div className="p-8 text-center">Loading dashboard...</div>;

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-6">Artist Dashboard</h1>

      {/* Stats */}
      {stats && (
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white p-6 rounded-lg shadow">
            <h3 className="text-gray-500 text-sm font-medium">Listings</h3>
            <p className="text-3xl font-bold">{stats.listingsCount}</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow">
            <h3 className="text-gray-500 text-sm font-medium">Total Bookings</h3>
            <p className="text-3xl font-bold">{stats.totalBookings}</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow">
            <h3 className="text-gray-500 text-sm font-medium">Total Revenue</h3>
            <p className="text-3xl font-bold text-primary-600">${stats.totalRevenue.toFixed(2)}</p>
          </div>
        </div>
      )}

      {/* Listings Management */}
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-2xl font-bold">Your Listings</h2>
        <Link to="/listings/create" className="px-4 py-2 bg-primary-600 text-white rounded hover:bg-primary-700">Create New</Link>
      </div>

      {listings.length === 0 ? (
        <p className="text-gray-500">No listings yet. Create your first event!</p>
      ) : (
        <div className="overflow-x-auto bg-white rounded-lg shadow">
          <table className="min-w-full">
            <thead className="bg-gray-100">
              <tr>
                <th className="px-4 py-3 text-left">Title</th>
                <th className="px-4 py-3 text-left">Type</th>
                <th className="px-4 py-3 text-left">Price</th>
                <th className="px-4 py-3 text-left">Bookings</th>
                <th className="px-4 py-3 text-left">Actions</th>
              </tr>
            </thead>
            <tbody>
              {listings.map(listing => (
                <tr key={listing.id} className="border-t">
                  <td className="px-4 py-3">{listing.title}</td>
                  <td className="px-4 py-3">{listing.type}</td>
                  <td className="px-4 py-3">${listing.price.toFixed(2)}</td>
                  <td className="px-4 py-3">{listing._count?.bookings || 0}</td>
                  <td className="px-4 py-3 space-x-2">
                    <Link to={`/listings/${listing.id}`} className="text-primary-600 hover:underline">View</Link>
                    <button onClick={() => deleteListing(listing.id)} className="text-red-600 hover:underline">Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default ArtistDashboard;