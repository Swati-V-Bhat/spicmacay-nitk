"use client";

import React from 'react';
import Image from 'next/image';
import { Calendar, MapPin, Mail, Music, Users, ArrowRight } from 'lucide-react';

export default function Home() {
  return (
    <div className="min-h-screen bg-stone-50 text-stone-900 font-sans">
      {/* Navigation */}
      <nav className="fixed w-full bg-white/90 backdrop-blur-md z-50 border-b border-stone-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <div className="flex items-center gap-2">
              <span className="text-2xl font-bold text-orange-700 tracking-tighter">SPIC MACAY</span>
              <span className="text-sm font-medium text-stone-500 border-l border-stone-300 pl-2">NITK Chapter</span>
            </div>
            <div className="hidden md:flex space-x-8 text-sm font-medium text-stone-600">
              <a href="#about" className="hover:text-orange-700 transition">About</a>
              <a href="#events" className="hover:text-orange-700 transition">Virasat 2026</a>
              <a href="#contact" className="hover:text-orange-700 transition">Contact</a>
            </div>
            <button className="bg-orange-700 text-white px-5 py-2 rounded-full text-sm font-medium hover:bg-orange-800 transition">
              Donate / Support
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src="/sitar_musician.png"
            alt="Indian classical musician"
            fill
            className="object-cover opacity-20"
            priority
          />
        </div>
        <div className="absolute inset-0 z-0 bg-gradient-to-b from-stone-50/80 to-stone-50"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <span className="inline-block py-1 px-3 rounded-full bg-orange-100 text-orange-800 text-xs font-semibold tracking-wide uppercase mb-6">
            Preserving Indian Heritage
          </span>
          <h1 className="text-5xl md:text-7xl font-bold text-stone-900 tracking-tight mb-8">
            Experience the <span className="text-orange-700">Mystic</span> <br />
            of Indian Classical Art.
          </h1>
          <p className="mt-4 max-w-2xl mx-auto text-xl text-stone-600 mb-10">
            Society for the Promotion of Indian Classical Music And Culture Amongst Youth.
            Join us at NITK Surathkal to celebrate the intangible heritage of India.
          </p>
          <div className="flex justify-center gap-4">
            <a href="#events" className="flex items-center gap-2 bg-stone-900 text-white px-8 py-3 rounded-full font-medium hover:bg-stone-800 transition">
              Upcoming Events <ArrowRight size={18} />
            </a>
            <a href="#about" className="flex items-center gap-2 bg-white border border-stone-300 text-stone-700 px-8 py-3 rounded-full font-medium hover:bg-stone-50 transition">
              Our Mission
            </a>
          </div>
        </div>
      </section>

      {/* Stats / Info Strip */}
      <section className="bg-orange-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
          <div className="p-4">
            <Music className="w-8 h-8 mx-auto mb-4 opacity-80" />
            <h3 className="text-3xl font-bold">500+</h3>
            <p className="text-orange-200">Events Conducted</p>
          </div>
          <div className="p-4">
            <Users className="w-8 h-8 mx-auto mb-4 opacity-80" />
            <h3 className="text-3xl font-bold">Active</h3>
            <p className="text-orange-200">Student Community</p>
          </div>
          <div className="p-4">
            <Calendar className="w-8 h-8 mx-auto mb-4 opacity-80" />
            <h3 className="text-3xl font-bold">48 Years</h3>
            <p className="text-orange-200">Legacy of Movement</p>
          </div>
        </div>
      </section>

      {/* Upcoming Event Section (Crucial for Sponsors) */}
      <section id="events" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-stone-900">Upcoming Major Event</h2>
            <p className="mt-4 text-lg text-stone-600">Be a part of our flagship cultural extravaganza.</p>
          </div>

          <div className="bg-stone-50 rounded-2xl overflow-hidden border border-stone-200 shadow-sm md:flex">
            <div className="md:w-1/2 relative h-64 md:h-auto">
              <Image
                src="/classical_concert.png"
                alt="Classical music concert"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-orange-900/80 to-transparent flex items-end justify-center p-8">
                <div className="text-center text-white">
                  <h3 className="text-4xl font-serif font-bold mb-2">VIRASAT</h3>
                  <h4 className="text-2xl font-serif">2026</h4>
                </div>
              </div>
            </div>
            <div className="md:w-1/2 p-12 flex flex-col justify-center">
              <span className="text-orange-700 font-semibold mb-2">Flagship Festival</span>
              <h3 className="text-3xl font-bold text-stone-900 mb-6">VIRASAT 2026</h3>
              <p className="text-stone-600 mb-8">
                A week-long celebration of Indian classical music, dance, folk arts, and workshops.
                Virasat brings the maestros of Indian heritage to the NITK campus.
              </p>

              <div className="space-y-4 mb-8">
                <div className="flex items-center gap-4 text-stone-700">
                  <Calendar className="text-orange-600" size={20} />
                  <span>February 5th - 8th, 2026</span>
                </div>
                <div className="flex items-center gap-4 text-stone-700">
                  <MapPin className="text-orange-600" size={20} />
                  <span>NITK Surathkal Campus</span>
                </div>
              </div>

              <a href="https://drive.google.com/file/d/17TbS2U1qjJC37H4HVMPbve1QEn6q4deG/view?usp=sharing" target="_blank" rel="noopener noreferrer" className="w-fit bg-stone-900 text-white px-6 py-3 rounded-lg text-sm font-medium hover:bg-stone-800 transition inline-block">
                Download Sponsorship Brochure
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* About/Mission */}
      <section id="about" className="py-24 bg-stone-50">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-stone-900 mb-8">Our Mission</h2>
          <p className="text-xl text-stone-700 leading-relaxed">
            "To have every child experience the inspiration and mysticism embodied in Indian
            and World Heritage."
          </p>
          <p className="mt-6 text-stone-600">
            We facilitate the awareness of the deeper and subtler values of the cultural heritage
            of India, in order to conserve and promote them amongst the youth.
          </p>
        </div>
      </section>

      {/* Gallery Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-stone-900">Celebrating Our Heritage</h2>
            <p className="mt-4 text-lg text-stone-600">Glimpses of Indian classical music and dance</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="relative h-80 rounded-2xl overflow-hidden group">
              <Image
                src="/classical_dancer.png"
                alt="Classical dancer performing"
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-6">
                <p className="text-white font-semibold">Classical Dance</p>
              </div>
            </div>
            <div className="relative h-80 rounded-2xl overflow-hidden group">
              <Image
                src="/sitar_musician.png"
                alt="Sitar musician"
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-6">
                <p className="text-white font-semibold">Instrumental Music</p>
              </div>
            </div>
            <div className="relative h-80 rounded-2xl overflow-hidden group">
              <Image
                src="/classical_concert.png"
                alt="Concert performance"
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-6">
                <p className="text-white font-semibold">Live Concerts</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 bg-white border-t border-stone-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-stone-900 mb-12">Contact Us</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-2xl mx-auto">
            <div className="flex flex-col items-center p-6 bg-stone-50 rounded-xl">
              <Mail className="w-8 h-8 text-orange-700 mb-4" />
              <h3 className="font-semibold mb-2">Email</h3>
              <p className="text-stone-600">spicmacay@nitk.edu.in</p>
            </div>
            <div className="flex flex-col items-center p-6 bg-stone-50 rounded-xl">
              <MapPin className="w-8 h-8 text-orange-700 mb-4" />
              <h3 className="font-semibold mb-2">Address</h3>
              <p className="text-stone-600">NITK Surathkal</p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-stone-900 text-stone-400 py-12 border-t border-stone-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-center md:text-left">
            <p className="font-bold text-stone-200">SPIC MACAY NITK</p>
            <p className="text-sm mt-2">© 2025 All rights reserved.</p>
          </div>
          <div className="flex gap-6">
            <a href="https://www.instagram.com/spicmacaymangalore" target="_blank" rel="noopener noreferrer" className="hover:text-white transition">Instagram</a>
            <a href="https://www.linkedin.com/company/spicmacay-mangalore/" target="_blank" rel="noopener noreferrer" className="hover:text-white transition">LinkedIn</a>
            <a href="https://www.youtube.com/@nitk_spicmacay" target="_blank" rel="noopener noreferrer" className="hover:text-white transition">YouTube</a>
          </div>
        </div>
      </footer>
    </div>
  );
}