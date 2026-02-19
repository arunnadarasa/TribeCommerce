import React, { useState, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import axios from 'axios';
import ListingCard from '../components/ListingCard';

const Listings = () => {
  const [listings, setListings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchParams, setSearchParams] = useSearchParams();
  const [filters, setFilters] = useState({
    type: searchParams.get('type') || '',
    location: searchParams.get('location') || '',
  });

  useEffect(() => {
    const fetchListings = async () => {
      setLoading(true);
      try {
        const params = new URLSearchParams();
        if (filters.type) params.append('type', filters.type);
        if (filters.location) params.append('location', filters.location);
        const res = await axios.get(`/api/listings?${params.toString()}`);
        setListings(res.data);
      } catch (error) {
        console.error('Failed to fetch listings:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchListings();
  }, [filters]);

  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    const newFilters = { ...filters, [name]: value };
    setFilters(newFilters);
    const params = new URLSearchParams();
    if (newFilters.type) params.append('type', newFilters.type);
    if (newFilters.location) params.append('location', newFilters.location);
    setSearchParams(params);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="flex flex-col md:flex-row justify-between items-center mb-8">
        <h1 className="text-3xl font-bold mb-4 md:mb-0">Explore Dance Events</h1>
        <div className="flex space-x-4">
          <select name="type" value={filters.type} onChange={handleFilterChange} className="border rounded px-3 py-2">
            <option value="">All Types</option>
            <option value="CLASS">Class</option>
            <option value="WORKSHOP">Workshop</option>
            <option value="PERFORMANCE">Performance</option>
            <option value="SERVICE">Service</option>
          </select>
          <input
            type="text"
            name="location"
            placeholder="Search location..."
            value={filters.location}
            onChange={handleFilterChange}
            className="border rounded px-3 py-2"
          />
        </div>
      </div>

      {loading ? (
        <div className="text-center py-12">Loading listings...</div>
      ) : listings.length === 0 ? (
        <div className="text-center py-12 text-gray-500">No events found matching your criteria.</div>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {listings.map(listing => (
            <ListingCard key={listing.id} listing={listing} />
          ))}
        </div>
      )}
    </div>
  );
};

export default Listings;