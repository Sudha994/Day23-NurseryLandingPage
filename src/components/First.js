import React from 'react';
import './First.css';

const First = () => {
  const cities = ['Chennai', 'Bangalore', 'Mumbai', 'Delhi'];
  const flowers = ['Rose', 'Lily', 'Tulip', 'Sunflower', 'Jasmine'];

  return (
    <div className="first-container">
      <h1>Creating the Nursery Page</h1>
      <p>Welcome to our nursery landing page. Explore our beautiful collection of flowers!</p>
      
      <div className="dropdown-container">
        <label htmlFor="location">Select your location: </label>
        <select id="location" name="location">
          {cities.map((city, index) => (
            <option key={index} value={city}>{city}</option>
          ))}
        </select>
      </div>
      
      <div className="flowers-list">
        <h3>Our Flowers:</h3>
        <ul>
          {flowers.map((flower, index) => (
            <li key={index}>{flower}</li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default First;