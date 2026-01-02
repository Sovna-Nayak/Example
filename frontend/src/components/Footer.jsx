import React from 'react';
import { MapPin, Phone, Mail, Facebook, Twitter, Linkedin, Instagram } from 'lucide-react';

const Footer = () => {
  return (
    <footer id="contact" className="bg-slate-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          {/* Company Info */}
          <div>
            <div className="flex items-center space-x-2 mb-6">
              <div className="w-12 h-12 bg-emerald-500 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-xl">FT</span>
              </div>
              <div className="text-white">
                <div className="font-bold text-lg leading-tight">FIRST TRACK</div>
              </div>
            </div>
            <p className="text-slate-400 leading-relaxed">
              First Track delivers fast, reliable, and seamless logistics solutions, ensuring timely and secure shipments worldwide.
            </p>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-bold mb-6">Contact Us</h3>
            <div className="space-y-4">
              <div className="flex gap-3 text-slate-400">
                <MapPin className="w-5 h-5 flex-shrink-0 text-emerald-500" />
                <span>BMC Bhawani Mall, Saheed Nagar Bhubaneswar, Odisha-751007.</span>
              </div>
              <div className="flex gap-3 text-slate-400">
                <Phone className="w-5 h-5 flex-shrink-0 text-emerald-500" />
                <div>
                  <div>+91-8240742313</div>
                  <div>+91-9040170727</div>
                </div>
              </div>
              <div className="flex gap-3 text-slate-400">
                <Mail className="w-5 h-5 flex-shrink-0 text-emerald-500" />
                <span>info@firsttrack.site</span>
              </div>
            </div>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-lg font-bold mb-6">Our Services</h3>
            <ul className="space-y-3">
              <li>
                <a href="#" className="text-slate-400 hover:text-emerald-400 transition-colors">
                  Pick & Drop
                </a>
              </li>
              <li>
                <a href="#" className="text-slate-400 hover:text-emerald-400 transition-colors">
                  Packaging
                </a>
              </li>
              <li>
                <a href="#" className="text-slate-400 hover:text-emerald-400 transition-colors">
                  International & Domestic Services
                </a>
              </li>
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-bold mb-6">Quick Links</h3>
            <ul className="space-y-3">
              <li>
                <a href="#" className="text-slate-400 hover:text-emerald-400 transition-colors">
                  FAQ
                </a>
              </li>
              <li>
                <a href="#about" className="text-slate-400 hover:text-emerald-400 transition-colors">
                  About Us
                </a>
              </li>
              <li>
                <a href="#blogs" className="text-slate-400 hover:text-emerald-400 transition-colors">
                  Blog
                </a>
              </li>
              <li>
                <a href="#" className="text-slate-400 hover:text-emerald-400 transition-colors">
                  Privacy & Policy
                </a>
              </li>
              <li>
                <a href="#" className="text-slate-400 hover:text-emerald-400 transition-colors">
                  Terms of Use
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Social Links */}
        <div className="mt-12 pt-8 border-t border-slate-800">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="flex gap-4">
              <a
                href="#"
                className="w-10 h-10 bg-slate-800 rounded-full flex items-center justify-center hover:bg-emerald-500 transition-colors"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-slate-800 rounded-full flex items-center justify-center hover:bg-emerald-500 transition-colors"
              >
                <Twitter className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-slate-800 rounded-full flex items-center justify-center hover:bg-emerald-500 transition-colors"
              >
                <Linkedin className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-slate-800 rounded-full flex items-center justify-center hover:bg-emerald-500 transition-colors"
              >
                <Instagram className="w-5 h-5" />
              </a>
            </div>
            <p className="text-slate-400 text-sm">
              Copyright © 2024 First Track Solution Technologies. All rights reserved
            </p>
          </div>
        </div>

        {/* Bottom Links */}
        <div className="mt-6 text-center">
          <div className="flex flex-wrap justify-center gap-4 text-sm text-slate-400">
            <a href="#home" className="hover:text-emerald-400 transition-colors">
              Home
            </a>
            <span>|</span>
            <a href="#contact" className="hover:text-emerald-400 transition-colors">
              Contact Us
            </a>
            <span>|</span>
            <a href="#about" className="hover:text-emerald-400 transition-colors">
              About Us
            </a>
            <span>|</span>
            <a href="#" className="hover:text-emerald-400 transition-colors">
              Privacy Policy
            </a>
            <span>|</span>
            <a href="#" className="hover:text-emerald-400 transition-colors">
              Terms Of Use
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;