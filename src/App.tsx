/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import SmoothScroll from './components/SmoothScroll';
import Home from './pages/Home';
import ClientGallery from './pages/ClientGallery';

export default function App() {
  return (
    <SmoothScroll>
      <Router>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/client/:id" element={<ClientGallery />} />
        </Routes>
      </Router>
    </SmoothScroll>
  );
}
