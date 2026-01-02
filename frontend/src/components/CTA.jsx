import React from 'react';
import { MessageCircle } from 'lucide-react';
import { Button } from './ui/button';

const CTA = () => {
  return (
    <section className="py-20 bg-gradient-to-br from-slate-800 to-slate-900 text-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-4xl md:text-5xl font-bold mb-6">
          Let's Connect!
        </h2>
        <p className="text-xl mb-8 opacity-90">
          We are always ready to assist you with your logistics needs. Contact us today!
        </p>
        <Button
          size="lg"
          className="bg-emerald-500 hover:bg-emerald-600 text-white px-8 py-6 text-lg"
          onClick={() => window.open('https://wa.me/9040170727?text=Hello,%20I%20would%20like%20to%20inquire%20about%20your%20services.', '_blank')}
        >
          <MessageCircle className="w-5 h-5 mr-2" />
          Get in Touch
        </Button>
      </div>
    </section>
  );
};

export default CTA;