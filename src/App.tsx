/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { ContactSection } from './components/ContactSection';
import { FeaturesSection } from './components/FeaturesSection';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Hero } from './components/Hero';

export default function App() {
  return (
    <div className="min-h-screen flex flex-col bg-[#0b0f19] text-[#f3f6fc]">
      <Header />
      <main className="flex-1">
        <Hero />
        <FeaturesSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
