import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const CreateListing = () => {
  const [form, setForm] = useState({
    title: '',
    description: '',
    type: 'CLASS',
    price: '',
    location: '',
    capacity: '',
    mediaUrls: '',
    schedule: '',
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const payload = {
        ...form,
        price: parseFloat(form.price),
        capacity: form.capacity ? parseInt(form.capacity) : null,
        mediaUrls: form.mediaUrls ? form.mediaUrls.split('\n').filter(Boolean) : [],
        schedule: form.schedule ? JSON.parse(form.schedule) : null,
        address: form.location ? { city: form.location.split(',')[0].trim(), country: 'UK' } : null,
      };
      await axios.post('/api/listings', payload);
      navigate('/artist/dashboard');
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to create listing');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-6">Create New Listing</h1>
      {error && <div className="text-red-600 mb-4">{error}</div>}
      <form onSubmit={handleSubmit} className="space-y-4 bg-white p-6 rounded-lg shadow">
        <div>
          <label className="block text-sm font-medium mb-1">Title</label>
          <input name="title" value={form.title} onChange={handleChange} required className="w-full border rounded px-3 py-2" />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Description</label>
          <textarea name="description" value={form.description} onChange={handleChange} required rows="4" className="w-full border rounded px-3 py-2"></textarea>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium mb-1">Type</label>
            <select name="type" value={form.type} onChange={handleChange} className="w-full border rounded px-3 py-2">
              <option value="CLASS">Class</option>
              <option value="WORKSHOP">Workshop</option>
              <option value="PERFORMANCE">Performance</option>
              <option value="SERVICE">Service</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Price (USD)</label>
            <input type="number" step="0.01" name="price" value={form.price} onChange={handleChange} required className="w-full border rounded px-3 py-2" />
          </div>
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Location (e.g., "London, UK" or "Online")</label>
          <input name="location" value={form.location} onChange={handleChange} className="w-full border rounded px-3 py-2" />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Capacity (optional)</label>
          <input type="number" name="capacity" value={form.capacity} onChange={handleChange} className="w-full border rounded px-3 py-2" />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Media URLs (one per line)</label>
          <textarea name="mediaUrls" value={form.mediaUrls} onChange={handleChange} rows="2" className="w-full border rounded px-3 py-2" placeholder="https://example.com/image1.jpg&#10;https://example.com/image2.jpg"></textarea>
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Schedule (JSON)</label>
          <textarea name="schedule" value={form.schedule} onChange={handleChange} rows="3" className="w-full border rounded px-3 py-2" placeholder='{"recurring": false, "date": "2026-02-25", "startTime": "18:00", "endTime": "20:00", "timezone": "Europe/London"}'></textarea>
        </div>
        <button type="submit" disabled={loading} className="w-full bg-primary-600 text-white py-3 rounded font-bold hover:bg-primary-700 disabled:opacity-50">
          {loading ? 'Creating...' : 'Create Listing'}
        </button>
      </form>
    </div>
  );
};

export default CreateListing;