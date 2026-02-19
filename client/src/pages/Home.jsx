import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Home = () => {
  const { user } = useAuth();

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-primary-700 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-5xl font-bold mb-4">Your Dance Journey Starts Here</h1>
          <p className="text-xl mb-8">Discover classes, workshops, and performances from artists around the world. Book your spot and move with the tribe.</p>
          <div className="space-x-4">
            <Link to="/listings" className="px-8 py-3 bg-white text-primary-700 rounded-full font-bold hover:bg-gray-100">Explore Events</Link>
            {!user && <Link to="/register" className="px-8 py-3 bg-accent-500 rounded-full font-bold hover:bg-accent-600">Join as Artist</Link>}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">How TribeCommerce Works</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center p-6 border rounded-lg">
              <div className="text-4xl mb-4">🔍</div>
              <h3 className="text-xl font-bold mb-2">Discover</h3>
              <p className="text-gray-600">Find dance classes, workshops, and performances tailored to your style and level.</p>
            </div>
            <div className="text-center p-6 border rounded-lg">
              <div className="text-4xl mb-4">💰</div>
              <h3 className="text-xl font-bold mb-2">Book & Pay</h3>
              <p className="text-gray-600">Secure booking with instant payment confirmation. Support artists directly.</p>
            </div>
            <div className="text-center p-6 border rounded-lg">
              <div className="text-4xl mb-4">💃</div>
              <h3 className="text-xl font-bold mb-2">Dance</h3>
              <p className="text-gray-600">Attend your event, learn from pros, and connect with the community.</p>
            </div>
          </div>
        </div>
      </section>

      {/* For artists */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-4">For Artists & Studios</h2>
          <p className="text-center text-gray-600 mb-8">Monetize your craft, manage bookings, and grow your audience.</p>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white p-6 rounded-lg shadow">
              <h3 className="text-xl font-bold mb-2">Create Listings</h3>
              <p>Set up classes, workshops, or performances with custom pricing, schedules, and capacity.</p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow">
              <h3 className="text-xl font-bold mb-2">Earn & Track</h3>
              <p>Receive payments directly, view earnings analytics, and manage your calendar.</p>
            </div>
          </div>
          {user && user.role === 'USER' && (
            <div className="text-center mt-8">
              <p className="mb-4">Want to start teaching? Upgrade your account.</p>
              <button className="px-6 py-2 bg-primary-600 text-white rounded hover:bg-primary-700">Become an Artist</button>
            </div>
          )}
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-primary-600 text-white text-center">
        <h2 className="text-3xl font-bold mb-4">Ready to move?</h2>
        <p className="text-xl mb-8">Join thousands of dancers and artists on TribeCommerce.</p>
        <Link to="/listings" className="px-8 py-3 bg-white text-primary-700 rounded-full font-bold hover:bg-gray-100">Get Started</Link>
      </section>
    </div>
  );
};

export default Home;