import React from 'react';
import { Link } from 'react-router-dom';

const ListingCard = ({ listing }) => {
  const { title, description, type, price, location, mediaUrls, artist, _count } = listing;
  const image = mediaUrls?.[0] || 'https://via.placeholder.com/400x200?text=No+image';

  const typeColors = {
    CLASS: 'bg-green-100 text-green-800',
    WORKSHOP: 'bg-blue-100 text-blue-800',
    PERFORMANCE: 'bg-purple-100 text-purple-800',
    SERVICE: 'bg-orange-100 text-orange-800',
  };

  return (
    <div className="bg-white rounded-lg shadow overflow-hidden hover:shadow-md transition">
      <img src={image} alt={title} className="w-full h-48 object-cover" />
      <div className="p-4">
        <div className="flex justify-between items-start mb-2">
          <span className={`px-2 py-1 text-xs font-semibold rounded ${typeColors[type] || 'bg-gray-100'}`}>{type}</span>
          <span className="text-lg font-bold text-primary-600">${price.toFixed(2)}</span>
        </div>
        <h3 className="text-xl font-bold mb-2 truncate">{title}</h3>
        <p className="text-gray-600 text-sm mb-4 line-clamp-2">{description}</p>
        <div className="flex items-center text-sm text-gray-500 mb-4">
          <span>{location || 'Online'}</span>
          <span className="mx-2">•</span>
          <span>{_count?.bookings || 0} bookings</span>
        </div>
        <div className="flex items-center mb-4">
          <img src={artist?.profile?.avatar || `https://ui-avatars.com/api/?name=${artist?.username}`} alt={artist?.username} className="w-8 h-8 rounded-full mr-2" />
          <span className="text-sm text-gray-700">{artist?.username}</span>
        </div>
        <Link to={`/listings/${listing.id}`} className="block w-full text-center bg-primary-600 text-white py-2 rounded hover:bg-primary-700">
          View Details
        </Link>
      </div>
    </div>
  );
};

export default ListingCard;