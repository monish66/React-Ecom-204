import React from 'react';

const SearchBar = ({ setSearchQuery }) => {
  return (
    <input
      type="text"
      placeholder="Search products..."
      className="form-control"
      onChange={(e) => setSearchQuery(e.target.value)}
    />
  );
};

export default SearchBar;
