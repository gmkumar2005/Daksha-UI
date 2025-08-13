// src/components/HelloReact.jsx
import React from 'react';

const HelloReact = ({ name }) => {
  return (
    <div>
      <h1>Hello from React, {name}!</h1>
      <p>This is a component rendered inside an Astro page.</p>
    </div>
  );
};

export default HelloReact;
