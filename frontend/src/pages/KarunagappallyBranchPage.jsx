import React, { useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { MapPin, Phone, Clock, Star, ArrowRight, ShieldCheck, Check } from 'lucide-react';
import { contactInfo } from '../mockData';
import Reveal from '../components/Reveal';

const KarunagappallyBranchPage = () => {
  const navigate = useNavigate();
  useEffect(() => {
    document.title = 'Jelcos Karunagappally Branch | Home Nursing & Elderly Care Near KIMS Valiyath Hospital';
    const setMeta = (name, content) => { let el = document.querySelector(`meta[name="${name}"]`); if (!el) { el = document.createElement('meta'); el.setAttribute('name', name); document.head.appendChild(el); } el.setAttribute('content', content); };
    setMeta('description', 'Jelcos Karunagappally branch offers trusted home nursing, elderly care, hospital bystander, child care, post-delivery care and house help near KIMS Valiyath Hospital, Market Road, Karunagappally. Serving Kayamkulam, Haripad, Karunagappally, Oachira, Chavara, Sasthamkotta and all areas within 50 km.');
    setMeta('keywords', 'home nursing Karunagappally, elderly care Karunagappally, hospital bystander Karunagappally, child care Karunagappally, post delivery care Karunagappally, house help Karunagappally, home healthcare Karunagappally, KIMS Valiyath Hospital Karunagappally, Kayamkulam, Haripad, Oachira, Chavara, Sasthamkotta, Kollam, Kerala');
    let canon = document.querySelector('link[rel="canonical"]'); if (!canon) { canon = document.createElement('link'); canon.setAttribute('rel', 'canonical'); document.head.appendChild(canon); } canon.setAttribute('href', 'https://www.jelcos.com/karunagappally');
    const setOG = (property, content) => { let el = document.querySelector(`meta[property="${property}"]`); if (!el) { el = document.createElement('meta'); el.setAttribute('property', property); document.head.appendChild(el); } el.setAttribute('content', content); };
    setOG('og:title', 'Jelcos Karunagappally Branch | Home Nursing & Elderly Care Near KIMS Valiyath Hospital');
    setOG('og:description', 'Trusted home nursing, elderly care, hospital bystander and house help near KIMS Valiyath Hospital, Market Road, Karunagappally. Serving Kayamkulam, Haripad, Karunagappally, Oachira, Chavara, Sasthamkotta and areas within 50 km.');
    setOG('og:url', 'https://www.jelcos.com/karunagappally'); setOG('og:type', 'website'); setOG('og:image', 'https://www.jelcos.com/logo.png'); setOG('og:site_name', 'Jelcos Home Nursing'); setOG('og:locale', 'en_IN');
    setOG('twitter:card', 'summary_large_image'); setOG('twitter:title', 'Jelcos Karunagappally Branch | Home Nursing & Elderly Care Near KIMS Valiyath Hospital'); setOG('twitter:url', 'https://www.jelcos.com/karunagappally'); setOG('twitter:description', 'Trusted home nursing, elderly care, hospital bystander and house help near KIMS Valiyath Hospital, Karunagappally. Call +91 81368 23182.'); setOG('twitter:image', 'https://www.jelcos.com/logo.png');
    const existing = document.querySelector('script[type="application/ld+json"][data-branch="karunagappally"]'); if (existing) existing.remove();
    const ld = document.createElement('script'); ld.type = 'application/ld+json'; ld.setAttribute('data-branch', 'karunagappally');
    ld.textContent = JSON.stringify({ '@context': 'https://schema.org', '@type': 'MedicalOrganization', 'name': 'Jelcos Home Nursing — Karunagappally Branch', 'url': 'https://www.jelcos.com/karunagappally', 'logo': 'https://www.jelcos.com/logo.png', 'telephone': '+91-8136823182', 'address': { '@type': 'PostalAddress', 'streetAddress': 'Near KIMS Valiyath Hospital, Market Road', 'addressLocality': 'Karunagappally', 'addressRegion': 'Kerala', 'postalCode': '690518', 'addressCountry': 'IN' }, 'geo': { '@type': 'GeoCoordinates', 'latitude': 9.0749, 'longitude': 76.5333 }, 'serviceArea': { '@type': 'GeoCircle', 'geoMidpoint': { '@type': 'GeoCoordinates', 'latitude': 9.0749, 'longitude': 76.5333 }, 'geoRadius': '50000' }, 'aggregateRating': { '@type': 'AggregateRating', 'ratingValue': '5.0', 'reviewCount': '12' } });
    document.head.appendChild(ld);
    return () => { const script = document.querySelector('script[type="application/ld+json"][data-branch="karunagappally"]'); if (script) script.remove(); };
  }, []);
  const areas = ['Kayamkulam', 'Haripad', 'Karunagappally', 'Oachira', 'Chavara', 'Sasthamkotta'];
  const services = [ { title: 'Home Nursing', text: 'Trained, background-verified nurses for medication, wound care, injections and post-hospital recovery at home.' }, { title: 'Elderly Care', text: 'Companionship, daily assistance, medication supervision and bedridden care for senior citizens.' }, { title: 'Hospital Bystander', text: 'A trusted attendant by the bedside — full-time or part-time, day or night, in nearby hospitals.' }, { title: 'Child Care', text: 'Experienced caregivers for infants and children — feeding, hygiene, routines and a safe environment.' }, { title: 'Post Delivery Care', text: 'Post-partum support for mother and newborn — rest, nutrition, lactation guidance and baby care.' }, { title: 'House Help', text: 'Vetted help for cooking, cleaning, laundry and daily chores alongside caregiving.' } ];
  const faqs = [ { q: 'Where is your Karunagappally branch located?', a: 'We are located near KIMS Valiyath Hospital, Market Road, Karunagappally, Kerala - 690518.' }, { q: 'Which areas do you serve from Karunagappally?', a: 'We serve Kayamkulam, Haripad, Karunagappally, Oachira, Chavara, Sasthamkotta and all other areas within 50 km of Karunagappally.' }, { q: 'What is the Karunagappally branch phone number?', a: 'Call us directly at +91 81368 23182 for the Karunagappally branch.' }, { q: 'Are your caregivers background-verified?', a: 'Yes — every nurse and caregiver is ID-verified, reference-checked and supervised before placement.' }, { q: 'What are your operating hours?', a: 'We are open Monday to Sunday, 10:00 AM to 6:00 PM.' }, { q: 'Do you serve NRI families from this branch?', a: 'Yes. We provide daily WhatsApp/photo updates and a dedicated coordinator for NRI families with loved ones in the Karunagappally area.' } ];

  return (
    <main className="pt-20 bg-white">
      <section className="bg-gradient-to-b from-teal-50 to-white border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-18">
          <Reveal className="grid lg:grid-cols-2 gap-10 items-center">
            <div>
              <p className="text-xs font-bold tracking-[0.18em] uppercase text-teal-600">
                New Branch — Karunagappally
              </p>
              <h1 className="font-display text-3xl md:text-5xl font-extrabold text-ink tracking-tight mt-2 max-w-2xl leading-tight">
                Jelcos Home Nursing — Karunagappally Branch
              </h1>
              <p className="text-lg text-ink-soft mt-4 max-w-xl leading-relaxed">
                Trusted home nursing, elderly care and house help near <strong>KIMS Valiyath Hospital,
                Market Road, Karunagappally</strong>. Serving Kayamkulam, Haripad, Karunagappally, Oachira,
                Chavara, Sasthamkotta and all areas within 50 km.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 mt-8">
                <a
                  href="tel:+918136823182"
                  className="bg-teal-600 hover:bg-teal-700 text-white px-7 py-3.5 rounded-xl font-bold shadow-lg transition-all inline-flex items-center justify-center gap-2 text-center sm:text-left"
                >
                  <Phone size={18} className="text-teal-100" /> Call Karunagappally Branch
                </a>
                <Link
                  to="/book"
                  className="border border-slate-200 hover:border-teal-600 text-ink px-7 py-3.5 rounded-xl font-bold transition-all inline-flex items-center justify-center gap-2 text-center sm:text-left"
                >
                  Book a Visit <ArrowRight size={17} />
                </Link>
              </div>
              <div className="flex flex-wrap items-center gap-4 mt-6 text-sm font-semibold text-ink-faint">
                <span className="inline-flex items-center gap-1.5 bg-white border border-slate-200 rounded-full px-4 py-1.5">
                  <Star size={14} className="fill-amber-400 text-amber-400" /> {contactInfo.ratingBranch3} on Google
                </span>
                <span className="inline-flex items-center gap-1.5 bg-white border border-slate-200 rounded-full px-4 py-1.5">
                  <ShieldCheck size={14} className="text-teal-600" /> Verified staff
                </span>
                <span className="inline-flex items-center gap-1.5 bg-white border border-slate-200 rounded-full px-4 py-1.5">
                  <Clock size={14} className="text-teal-600" /> Mon–Sun 10:00–18:00
                </span>
              </div>
            </div>
            <div className="bg-white rounded-3xl border border-slate-200 shadow-xl overflow-hidden aspect-[4/3] md:aspect-auto h-[320px] md:h-auto">
              <iframe
                title="Jelcos Karunagappally branch location"
                src={`https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3925.43!2d76.5333!3d9.0749!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ba8e7e5c9e8f6a1%3a0x7c9f1e1a2b3c4d5e!2sJelcos%20Home%20Nursing%20Karunagappally!5e0!3m2!1sen!2sin!4v${Date.now()}!5m2!1sen!2sin`}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-full"
                allowFullScreen=""
                aria-label="Map showing Jelcos Home Nursing Karunagappally branch near KIMS Valiyath Hospital"
              />
              <a
                href={contactInfo.branch3Link}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 block inline-flex items-center gap-2 text-sm font-bold text-teal-600 underline hover:text-teal-700 transition-colors"
              >
                <MapPin size={14} /> Open in Google Maps
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="py-12 md:py-16 bg-sand border-y border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="text-center mb-10">
            <p className="text-xs font-bold tracking-[0.18em] uppercase text-teal-600">Areas We Serve</p>
            <h2 className="font-display text-2xl md:text-3xl font-extrabold text-ink mt-2">
              Care Across Karunagappally & Nearby Towns
            </h2>
            <p className="text-ink-soft mt-3 max-w-2xl mx-auto leading-relaxed">
              Our Karunagappally branch is positioned to reach families across Kayamkulam, Haripad,
              Karunagappally, Oachira, Chavara, Sasthamkotta and every locality within a 50 km radius.
            </p>
          </Reveal>
          <div className="grid md:grid-cols-3 lg:grid-cols-6 gap-3">
            {areas.map((a) => (
              <Reveal key={a} className="bg-white border border-slate-200 rounded-xl p-4 text-center hover:border-teal-200 hover:shadow-sm transition-all">
                <span className="text-sm font-semibold text-ink">{a}</span>
              </Reveal>
            ))}
            <Reveal className="bg-teal-600 text-white rounded-xl p-4 text-center shadow-lg">
              <span className="text-sm font-semibold">+ 50 km radius</span>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="py-12 md:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="flex items-end justify-between mb-10">
            <div>
              <p className="text-xs font-bold tracking-[0.18em] uppercase text-teal-600">Services</p>
              <h2 className="font-display text-2xl md:text-3xl font-extrabold text-ink mt-2">
                Services Available at Karunagappally Branch
              </h2>
            </div>
            <Link to="/services" className="text-sm font-bold text-teal-600 hover:gap-2 inline-flex items-center gap-1">
              View all services <ArrowRight size={15} />
            </Link>
          </Reveal>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {services.map((s, i) => (
              <Reveal key={s.title} delay={i * 70}>
                <div className="rounded-2xl p-6 border border-slate-200 bg-white hover:border-teal-200 hover:shadow-lg transition-all h-full">
                  <div className="w-10 h-10 rounded-xl bg-teal-50 text-teal-600 flex items-center justify-center shrink-0 mb-3">
                    <Check size={20} />
                  </div>
                  <h3 className="font-display font-bold text-ink">{s.title}</h3>
                  <p className="text-sm text-ink-soft mt-1 leading-relaxed line-clamp-2">{s.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12 md:py-16 bg-sand border-y border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-10 items-center">
          <Reveal>
            <div className="rounded-3xl overflow-hidden border-4 border-white shadow-xl h-full min-h-[300px]">
              <img
                src={require('../assets/fontStyle.png')}
                alt="Jelcos Home Nursing Karunagappally branch"
                className="absolute inset-0 w-full h-full object-cover"
                loading="lazy"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-teal-800/90 via-teal-800/30 to-transparent p-6 pt-16">
                <p className="text-teal-100 text-xs font-bold tracking-wider uppercase mb-1">Visit Us</p>
                <h3 className="text-white font-display font-bold text-xl leading-tight">
                  Jelcos Home Nursing — Karunagappally
                </h3>
                <p className="text-teal-100/90 text-sm mt-2 leading-relaxed">
                  Near KIMS Valiyath Hospital, Market Road, Karunagappally, Kerala - 690518
                </p>
              </div>
            </div>
          </Reveal>
          <Reveal delay={100}>
            <div className="space-y-5">
              <div className="bg-white border border-slate-200 rounded-2xl p-6">
                <div className="flex items-start gap-3">
                  <MapPin size={18} className="mt-1 shrink-0 text-teal-600" />
                  <div>
                    <h3 className="font-display font-bold text-ink">Address</h3>
                    <p className="text-ink-soft text-[15px] leading-relaxed mt-1">
                      {contactInfo.addressBranch3}
                    </p>
                  </div>
                </div>
              </div>
              <div className="bg-white border border-slate-200 rounded-2xl p-6">
                <div className="flex items-start gap-3">
                  <Phone size={18} className="mt-1 shrink-0 text-teal-600" />
                  <div>
                    <h3 className="font-display font-bold text-ink">Phone</h3>
                    <a
                      href="tel:+918136823182"
                      className="text-ink font-bold text-[17px] hover:text-teal-600 transition-colors"
                    >
                      {contactInfo.branch3Phone}
                    </a>
                  </div>
                </div>
              </div>
              <div className="bg-white border border-slate-200 rounded-2xl p-6">
                <div className="flex items-start gap-3">
                  <Clock size={18} className="mt-1 shrink-0 text-teal-600" />
                  <div>
                    <h3 className="font-display font-bold text-ink">Hours</h3>
                    <p className="text-ink-soft text-[15px] leading-relaxed mt-1">
                      {contactInfo.hours}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="py-12 md:py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <h2 className="font-display text-2xl md:text-3xl font-extrabold text-ink text-center mb-10">
              Common Questions — Karunagappally Branch
            </h2>
            <div className="space-y-3">
              {faqs.map((f) => (
                <details key={f.q} className="group bg-white border border-slate-200 rounded-xl overflow-hidden">
                  <summary className="cursor-pointer px-5 py-4 font-bold text-ink text-[15px] list-none flex items-center justify-between gap-3 hover:bg-slate-50">
                    {f.q}
                    <span className="text-teal-600 font-extrabold group-open:rotate-45 transition-transform text-lg leading-none">
                      +
                    </span>
                  </summary>
                  <p className="px-5 pb-5 text-ink-soft text-[15px] leading-relaxed">{f.a}</p>
                </details>
              ))}
            </div>
          </Reveal>
          <div className="text-center mt-10">
            <Link
              to="/book"
              className="bg-teal-600 hover:bg-teal-700 text-white px-8 py-3.5 rounded-xl font-bold shadow-lg transition-all inline-block"
            >
              Start with a Care Assessment <ArrowRight size={17} />
            </Link>
          </div>
        </div>
      </section>
    </main>

  );
};
export default KarunagappallyBranchPage;
