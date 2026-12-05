import React from 'react';
import { useNavigate } from 'react-router-dom';
import { FileText, ArrowRight, MapPin } from 'lucide-react';
import Hero from '../components/Hero';
import VideoShowcase from '../components/VideoShowcase';
import Journey from '../components/Journey';
import WhyChooseUs from '../components/WhyChooseUs';
import Testimonials from '../components/Testimonials';
import Reveal from '../components/Reveal';

const Home = () => {
  const navigate = useNavigate();

  return (
    <main className="bg-white">
      <Hero />

      <section className="py-16 bg-teal-50 border-t border-teal-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="max-w-3xl mx-auto text-center">
            <p className="text-xs font-bold tracking-[0.18em] uppercase text-teal-600 mb-3">
              Explore our app
            </p>
            <h2 className="font-display text-2xl md:text-3xl font-extrabold text-ink mt-2">
              Download the Jelcos App
            </h2>
            <p className="text-ink-soft text-[15px] mt-3 max-w-xl mx-auto">
              Book vetted caregivers, track visits, and chat with your coordinator
              — all from one private, secure place.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="/app"
                className="group inline-flex items-center gap-2 rounded-xl bg-slate-900 px-7 py-4 text-white font-bold shadow-lg hover:bg-slate-800 hover:-translate-y-1 transition-all"
              >
                <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-teal-600 shadow-sm">
                  <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z"></path>
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                  </svg>
                </span>
                Explore our App
              </a>
            </div>
          </Reveal>
        </div>
      </section>
      <section className="py-12 bg-white border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="max-w-3xl mx-auto text-center">
            <p className="text-xs font-bold tracking-[0.18em] uppercase text-teal-600">Who we are</p>
            <h2 className="font-display text-2xl md:text-3xl font-extrabold text-ink mt-2">
              Kollam&apos;s home healthcare team, trusted by 5,000+ families
            </h2>
            <p className="text-ink-soft mt-3">
              From our Ayathil head office to our Kalluvathukkal and Karunagappally branches — verified
              nurses, honest pricing, and a coordinator who answers.
            </p>
            <button
              onClick={() => navigate('/about')}
              className="mt-5 inline-flex items-center gap-2 text-teal-700 font-bold hover:gap-3 transition-all"
            >
              More about us <ArrowRight size={17} />
            </button>
          </Reveal>
        </div>
      </section>
      <VideoShowcase />
      <Journey />
      <WhyChooseUs />
      <Testimonials />

      <section className="py-16 bg-sand border-t border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="text-center mb-12">
            <p className="text-xs font-bold tracking-[0.18em] uppercase text-teal-600">Our Branches</p>
            <h2 className="font-display text-2xl md:text-3xl font-extrabold text-ink mt-2">
              Visit Our Branches Near You
            </h2>
            <p className="text-ink-soft mt-3 max-w-2xl mx-auto leading-relaxed">
              Jelcos has branches across Kerala to bring trusted home nursing, elderly care, and
              house help closer to your family. Choose your nearest branch to get started.
            </p>
          </Reveal>
          <div className="grid md:grid-cols-3 gap-6">
            <Reveal delay={60}>
              <a
                href="/ayathil"
                className="block rounded-3xl border border-slate-200 bg-white p-8 hover:border-teal-200 hover:shadow-xl transition-all group"
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-xl bg-teal-50 text-teal-600 flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform">
                    <MapPin size={22} />
                  </div>
                  <div>
                    <h3 className="font-display font-bold text-ink text-xl">Ayathil — Head Office</h3>
                    <p className="text-xs font-bold text-teal-600">Head Office · Kollam</p>
                  </div>
                </div>
                <p className="text-ink-soft text-[15px] mb-4 line-clamp-2">
                  Jelcos Home Nursing, Ayathil, Kollam - 691021, Near Meditrina Hospital
                </p>
                <p className="text-ink-faint text-sm mb-5">
                  Serving Kollam city and surrounding areas, all Kerala and outside Kerala
                  consultation — responsible for service quality and training
                </p>
                <div className="flex items-center gap-2 text-teal-700 font-bold text-sm">
                  <ArrowRight size={16} /> View Branch
                </div>
              </a>
            </Reveal>
            <Reveal delay={100}>
              <a
                href="/kalluvathukkal"
                className="block rounded-3xl border border-slate-200 bg-white p-8 hover:border-teal-200 hover:shadow-xl transition-all group"
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-xl bg-teal-50 text-teal-600 flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform">
                    <MapPin size={22} />
                  </div>
                  <h3 className="font-display font-bold text-ink text-xl">Kalluvathukkal Branch</h3>
                </div>
                <p className="text-ink-soft text-[15px] mb-4 line-clamp-2">
                  Nadakkal Road, Kalluvathukkal, Kollam, Kerala
                </p>
                <p className="text-ink-faint text-sm mb-5">
                  Serving Parippally, Chathanoor, Paravoor, Varkala, Kallambalam, Attingal, and Kazhakoottam
                </p>
                <div className="flex items-center gap-2 text-teal-700 font-bold text-sm">
                  <ArrowRight size={16} /> View Branch
                </div>
              </a>
            </Reveal>
            <Reveal delay={140}>
              <a
                href="/karunagappally"
                className="block rounded-3xl border border-slate-200 bg-white p-8 hover:border-teal-200 hover:shadow-xl transition-all group"
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-xl bg-teal-50 text-teal-600 flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform">
                    <MapPin size={22} />
                  </div>
                  <h3 className="font-display font-bold text-ink text-xl">Karunagappally Branch</h3>
                </div>
                <p className="text-ink-soft text-[15px] mb-4 line-clamp-2">
                  Near KIMS Valiyath Hospital, Market Road, Karunagappally, Kerala - 690518
                </p>
                <p className="text-ink-faint text-sm mb-5">
                  Serving Kayamkulam, Haripad, Karunagappally, Oachira, Chavara, Sasthamkotta and all areas within 50 km
                </p>
                <div className="flex items-center gap-2 text-teal-700 font-bold text-sm">
                  <ArrowRight size={16} /> View Branch
                </div>
              </a>
            </Reveal>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Home;
