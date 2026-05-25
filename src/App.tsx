/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import Header from './components/Header';
import Hero, { PropertyFilter } from './components/Hero';
import FeaturedProperties from './components/FeaturedProperties';
import Testimonials from './components/Testimonials';
import CTA from './components/CTA';
import Footer from './components/Footer';
import FAB from './components/FAB';

export default function App() {
  return (
    <div className="min-h-screen flex flex-col selection:bg-primary/20 selection:text-primary">
      <Header />
      <main className="flex-grow">
        <Hero />
        <PropertyFilter />
        <FeaturedProperties />
        <Testimonials />
        <CTA />
      </main>
      <Footer />
      <FAB />
    </div>
  );
}
