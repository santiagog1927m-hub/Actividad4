/*import React from 'react'*/

import { Route, Routes } from 'react-router-dom';

import Nav from './Components/Nav';
import Contact from './Components/Contact';
import Contact6 from './Components/Contact6';

const App = () => {
  return (
    <Routes>
      <Route path='/' element={<Nav />} />
      <Route path='/contact' element={<Contact />} />
      <Route path='/contact6' element={<Contact6 />} />
    </Routes>
  );
};

export default App;