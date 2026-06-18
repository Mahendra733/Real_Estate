import React, { useState } from 'react';
import axios from 'axios';
import { Home as HomeIcon, Map, DollarSign, Send } from 'lucide-react';

const Home = () => {
  const [formData, setFormData] = useState({ name: '', phone: '', purpose: 'Buying Land' });
  const [status, setStatus] = useState('');

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('Submitting...');
    try {
      await axios.post('http://localhost:5000/api/consultations', formData);
      setStatus('Consultation requested successfully! We will contact you soon.');
      setFormData({ name: '', phone: '', purpose: 'Buying Land' });
    } catch (error) {
      console.error(error);
      setStatus('Failed to submit. Please try again.');
    }
  };

  return (
    <div>
      {/* Hero Section */}
      <section className="container text-center" style={{ padding: '4rem 0' }}>
        <h1 className="animate-fade-in" style={{ fontSize: '3rem', marginBottom: '1rem' }}>
          Welcome to <span className="text-primary">Amaravati Estates</span>
        </h1>
        <p className="text-muted animate-fade-in" style={{ fontSize: '1.2rem', maxWidth: '600px', margin: '0 auto 2rem auto', animationDelay: '0.2s', opacity: 0, animationFillMode: 'forwards' }}>
          Your premier partner for finding the perfect land, plots, and real estate investments in Amaravati, Andhra Pradesh.
        </p>
        <a href="#services" className="btn btn-primary animate-fade-in" style={{ animationDelay: '0.4s', opacity: 0, animationFillMode: 'forwards' }}>
          Explore Services
        </a>
      </section>

      {/* Services Section */}
      <section id="services" className="container" style={{ padding: '4rem 0' }}>
        <h2 className="text-center mb-4">Our Services</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
          <div className="glass-card text-center">
            <HomeIcon size={48} color="var(--primary-color)" style={{ margin: '0 auto 1rem' }} />
            <h3>Buying Land</h3>
            <p className="text-muted mt-4">Discover prime agricultural and residential lands in Amaravati.</p>
          </div>
          <div className="glass-card text-center">
            <DollarSign size={48} color="var(--secondary-color)" style={{ margin: '0 auto 1rem' }} />
            <h3>Selling Land</h3>
            <p className="text-muted mt-4">Get the best value for your property with our expert valuation and network.</p>
          </div>
          <div className="glass-card text-center">
            <Map size={48} color="#f39c12" style={{ margin: '0 auto 1rem' }} />
            <h3>Plots</h3>
            <p className="text-muted mt-4">Invest in well-planned residential and commercial plots for high ROI.</p>
          </div>
        </div>
      </section>

      {/* Consultation Form Section */}
      <section id="consult" className="container" style={{ padding: '4rem 0', maxWidth: '600px' }}>
        <div className="glass-card">
          <h2 className="text-center mb-4">Request a Consultation</h2>
          {status && <div className="text-center mb-4 text-primary">{status}</div>}
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="name">Full Name</label>
              <input type="text" id="name" name="name" className="form-control" value={formData.name} onChange={handleChange} required />
            </div>
            <div className="form-group">
              <label htmlFor="phone">Phone Number</label>
              <input type="tel" id="phone" name="phone" className="form-control" value={formData.phone} onChange={handleChange} required />
            </div>
            <div className="form-group">
              <label htmlFor="purpose">Purpose</label>
              <select id="purpose" name="purpose" className="form-control" value={formData.purpose} onChange={handleChange}>
                <option value="Buying Land">Buying Land</option>
                <option value="Selling Land">Selling Land</option>
                <option value="Plots">Plots</option>
                <option value="Other">Other Query</option>
              </select>
            </div>
            <button type="submit" className="btn btn-primary" style={{ width: '100%', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '10px' }}>
              <Send size={20} /> Submit Request
            </button>
          </form>
        </div>
      </section>
    </div>
  );
};

export default Home;
