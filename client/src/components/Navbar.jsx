import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav className="bg-primary-600 text-white shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <Link to="/" className="text-2xl font-bold">
              TribeCommerce 💃
            </Link>
            <div className="hidden md:flex ml-10 space-x-4">
              <Link to="/listings" className="px-3 py-2 rounded-md hover:bg-primary-700">Explore</Link>
              {user && <Link to="/listings/create" className="px-3 py-2 rounded-md hover:bg-primary-700">List Event</Link>}
              {user && user.role === 'ARTIST' && <Link to="/artist/dashboard" className="px-3 py-2 rounded-md hover:bg-primary-700">Artist Dashboard</Link>}
              {user && <Link to="/bookings/my" className="px-3 py-2 rounded-md hover:bg-primary-700">My Bookings</Link>}
            </div>
          </div>
          <div className="flex items-center space-x-4">
            {user ? (
              <>
                <span className="text-sm">Hi, {user.username}</span>
                <button onClick={handleLogout} className="px-4 py-2 bg-primary-800 rounded hover:bg-primary-900">Logout</button>
              </>
            ) : (
              <>
                <Link to="/login" className="px-4 py-2 hover:bg-primary-700 rounded">Login</Link>
                <Link to="/register" className="px-4 py-2 bg-primary-800 rounded hover:bg-primary-900">Sign Up</Link>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;