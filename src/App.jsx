import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowDown, ArrowUpRight, Menu } from "lucide-react";

function App() {

  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <main className="min-h-screen bg-[#f5f3ed] text-[#202820]">

      {/* Navbar */}
      <nav className="absolute top-0 left-0 z-20 flex w-full items-center justify-between px-6 py-7 md:px-16">
        <a href="#" className="flex items-center">
          <img
            src="/beyond-spiti-logo.png"
            alt="Beyond Spiti"
            className="h-14 w-14 rounded-full object-cover"
          />
        </a>

        <div className="hidden items-center gap-10 text-sm text-white md:flex">
          <a href="#highlights" className="transition hover:text-[#d9a66f]">Discover</a>
          <a href="#travel-tip" className="transition hover:text-[#d9a66f]">Travel Guide</a>
          <a href="#about" className="transition hover:text-[#d9a66f]">About Spiti</a>
        </div>

        <a
          href="#highlights"
          className="hidden items-center gap-2 rounded-full border border-white/60 px-5 py-3 text-sm text-white transition hover:bg-white hover:text-black md:flex"
        >
          Explore Spiti <ArrowUpRight size={16} />
        </a>

        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="text-white md:hidden"
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
        >
          <Menu size={25} />
        </button>
      </nav>

      {menuOpen && (
        <div className="absolute left-0 top-20 z-30 w-full bg-[#202820] p-8 text-white md:hidden">
          <div className="flex flex-col gap-6 text-sm">
            <a href="#" onClick={() => setMenuOpen(false)}>Home</a>
            <a href="#highlights" onClick={() => setMenuOpen(false)}>Discover</a>
            <a href="#travel-tip" onClick={() => setMenuOpen(false)}>Travel Guide</a>
            <a href="#about" onClick={() => setMenuOpen(false)}>About Spiti</a>
          </div>
        </div>
      )}


      {/* Hero */}
      <section className="relative flex min-h-[90vh] items-end overflow-hidden bg-[#303b32] px-6 pb-16 pt-32 min-h-[100svh] md:min-h-screen md:px-16 md:pb-24">

        {/* Background Image */}
        <img
          src="/images/hero.webp"
          alt="Mountain landscape"
          fetchPriority="high"
          loading="eager"
          decoding="async"
          className="absolute inset-0 h-full w-full object-cover object-[center_35%] md:object-center"
        />

        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/35 via-black/15 to-black/65" />

        {/* Hero Content */}
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9 }}
          className="relative z-10 w-full max-w-6xl"
        >
          {/* Location */}
          <p className="mb-6 text-xs font-semibold uppercase tracking-[0.25em] text-[#f0d2ae] sm:tracking-[0.35em] md:text-sm">
            32.2460° N — 78.0349° E
            <span className="mx-3">/</span>
            Himachal Pradesh, India
          </p>

          {/* Main Heading */}
          <h1 className="max-w-5xl font-serif text-6xl leading-[0.95] tracking-tight text-white sm:text-7xl md:text-8xl lg:text-9xl">
            Find your
            <br />
            way to the
            <br />
            <span className="italic text-[#e6c49d]">
              extraordinary.
            </span>
          </h1>

          {/* Description and CTA */}
          <div className="mt-9 flex max-w-md flex-col items-start gap-6">

            <p className="text-sm leading-7 text-white md:text-base">
              Far beyond the ordinary lies Spiti — a land of ancient
              monasteries, endless mountains and unforgettable journeys.
            </p>

            <a
              href="#highlights"
              className="group flex w-fit items-center gap-4 rounded-full bg-[#e6c49d] px-7 py-4 text-sm font-semibold text-[#202820] transition duration-300 hover:-translate-y-1 hover:bg-white"
            >
              Discover the valley
              <ArrowDown
                size={17}
                className="transition-transform group-hover:translate-y-1"
              />
            </a>

          </div>
        </motion.div>

        {/* Bottom Right Label */}
        <div className="absolute bottom-5 right-5 z-10 text-[9px] uppercase tracking-[0.18em] text-white/80 sm:bottom-8 sm:right-8 sm:text-xs sm:tracking-[0.25em]">
          The Himalayas · 3,800m+
        </div>

      </section>

      {/* Destination Highlights */}
      <section id="highlights" className="px-6 py-24 md:px-16 md:py-32">

        {/* Section Heading */}
        <div className="mb-16 flex flex-col justify-between gap-6 md:flex-row md:items-end">

          <div>
            <p className="mb-5 text-xs font-semibold uppercase tracking-[0.3em] text-[#9A6B36]">
              The essence of Spiti
            </p>

            <h2 className="font-serif text-5xl leading-tight md:text-7xl">
              Places that stay
              <br />
              <span className="italic text-[#9A6B36]">with you.</span>
            </h2>
          </div>

          <p className="max-w-sm text-sm leading-7 text-[#59594f]">
            From centuries-old monasteries to surreal high-altitude lakes,
            discover the places that make Spiti an unforgettable destination.
          </p>

        </div>

        {/* Destination Cards */}
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">

          {/* Card 1 */}
          <motion.article
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="group"
          >
            <div className="relative h-[420px] overflow-hidden rounded-sm">
              <img
                src="/images/key-monastery.webp"
                alt="Himalayan Buddhist monastery"
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
              />

              <span className="absolute left-5 top-5 text-xs tracking-widest text-white">
                01 / CULTURE
              </span>
            </div>

            <div className="flex items-start justify-between border-b border-[#d8d4c9] py-6">
              <div>
                <h3 className="font-serif text-3xl">Key Monastery</h3>
                <p className="mt-2 text-sm text-[#59594f]">
                  A timeless spiritual sanctuary.
                </p>
              </div>
              <ArrowUpRight className="mt-2 transition group-hover:-translate-y-1 group-hover:translate-x-1" />
            </div>
          </motion.article>

          {/* Card 2 */}
          <motion.article
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="group md:mt-16"
          >
            <div className="relative h-[420px] overflow-hidden rounded-sm">
              <img
                src="/images/chandratal.webp"
                alt="Mountain lake surrounded by mountains"
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
              />

              <span className="absolute left-5 top-5 text-xs tracking-widest text-white">
                02 / NATURE
              </span>
            </div>

            <div className="flex items-start justify-between border-b border-[#d8d4c9] py-6">
              <div>
                <h3 className="font-serif text-3xl">Chandratal Lake</h3>
                <p className="mt-2 text-sm text-[#59594f]">
                  Where mountains meet the sky.
                </p>
              </div>
              <ArrowUpRight className="mt-2 transition group-hover:-translate-y-1 group-hover:translate-x-1" />
            </div>
          </motion.article>

          {/* Card 3 */}
          <motion.article
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="group"
          >
            <div className="relative h-[420px] overflow-hidden rounded-sm">
              <img
                src="/images/dhankar.webp"
                alt="Remote mountain village landscape"
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
              />

              <span className="absolute left-5 top-5 text-xs tracking-widest text-white">
                03 / HERITAGE
              </span>
            </div>

            <div className="flex items-start justify-between border-b border-[#d8d4c9] py-6">
              <div>
                <h3 className="font-serif text-3xl">Dhankar Village</h3>
                <p className="mt-2 text-sm text-[#59594f]">
                  History carved into the mountains.
                </p>
              </div>
              <ArrowUpRight className="mt-2 transition group-hover:-translate-y-1 group-hover:translate-x-1" />
            </div>
          </motion.article>

        </div>

      </section>

      {/* Travel Guide */}
      <section id="travel-tip" className="bg-[#e9e6dc] px-6 py-24 md:px-16 md:py-32">

        <div className="grid items-center gap-14 md:grid-cols-2 md:gap-24">

          {/* Image */}
          <div className="relative">
            <img
              src="/images/travel-guide.webp"
              alt="Snow-covered Himalayan mountains"
              loading="lazy"
              decoding="async"
              className="h-[450px] w-full object-cover md:h-[650px]"
            />

            <div className="absolute bottom-6 left-6 bg-[#f5f3ed] px-6 py-5">
              <p className="text-xs uppercase tracking-[0.2em] text-[#9A6B36]">
                Travel responsibly
              </p>
              <p className="mt-2 font-serif text-2xl">
                Leave only footprints.
              </p>
            </div>
          </div>

          {/* Content */}
          <div>
            <p className="mb-6 text-xs font-semibold uppercase tracking-[0.3em] text-[#9A6B36]">
              Before you go
            </p>

            <h2 className="font-serif text-5xl leading-tight md:text-7xl">
              A little
              <br />
              preparation.
              <br />
              <span className="italic text-[#9A6B36]">A lot of wonder.</span>
            </h2>

            <p className="mt-8 max-w-md text-sm leading-8 text-[#59594f]">
              Spiti sits at a high altitude, where the landscape is breathtaking
              but the conditions can be challenging. A little preparation will
              make your first journey safer and more enjoyable.
            </p>

            {/* Tips */}
            <div className="mt-10 space-y-7">

              <div className="flex gap-5 border-b border-[#ccc7ba] pb-6">
                <span className="font-serif text-2xl text-[#9A6B36]">01</span>
                <div>
                  <h3 className="font-semibold">Take time to acclimatize</h3>
                  <p className="mt-2 text-sm leading-6 text-[#59594f]">
                    Ascend gradually, rest properly and pay attention to
                    symptoms of altitude sickness.
                  </p>
                </div>
              </div>

              <div className="flex gap-5 border-b border-[#ccc7ba] pb-6">
                <span className="font-serif text-2xl text-[#9A6B36]">02</span>
                <div>
                  <h3 className="font-semibold">Pack for changing weather</h3>
                  <p className="mt-2 text-sm leading-6 text-[#59594f]">
                    Carry warm layers, sunscreen, sunglasses and comfortable shoes.
                  </p>
                </div>
              </div>

              <div className="flex gap-5 border-b border-[#ccc7ba] pb-6">
                <span className="font-serif text-2xl text-[#9A6B36]">03</span>
                <div>
                  <h3 className="font-semibold">Choose your season wisely</h3>
                  <p className="mt-2 text-sm leading-6 text-[#59594f]">
                    June to September is generally the most accessible
                    season for exploring Spiti, subject to road conditions.
                  </p>
                </div>
              </div>

            </div>

            <p className="mt-8 text-xs leading-6 text-[#59594f]">
              Altitude sickness can become serious. Ascend gradually and seek
              medical help if symptoms worsen. Do not continue ascending with symptoms.
            </p>

          </div>

        </div>
      </section>

      {/* Footer */}
      <footer id="about" className="bg-[#202820] px-6 pb-8 pt-20 text-white md:px-16">

        <div className="flex flex-col justify-between gap-12 border-b border-white/20 pb-16 md:flex-row md:items-end">

          <div>
            <p className="mb-5 text-xs uppercase tracking-[0.3em] text-[#d9ad7b]">
              The mountains are calling
            </p>

            <h2 className="font-serif text-6xl leading-tight md:text-8xl">
              Go beyond
              <br />
              <span className="italic text-[#d9ad7b]">ordinary.</span>
            </h2>
          </div>

          <a
            href="#"
            className="group flex w-fit items-center gap-4 rounded-full bg-[#e6c49d] px-7 py-4 text-sm font-semibold text-[#202820] transition hover:bg-white"
          >
            Back to top
            <ArrowUpRight size={18} className="transition group-hover:-translate-y-1 group-hover:translate-x-1" />
          </a>

        </div>

        <div className="flex flex-col justify-between gap-8 py-10 md:flex-row md:items-center">

          <div>
            <a href="#" className="text-2xl font-bold tracking-tight">
              beyond<span className="font-light">.</span>
            </a>
            <p className="mt-2 text-xs text-white/50">
              A journey through the heart of Spiti Valley.
            </p>
          </div>

          <div className="flex flex-wrap gap-7 text-sm text-white/70">
            <a href="#" className="transition hover:text-[#d9ad7b]">Home</a>
            <a href="#highlights" className="transition hover:text-[#d9ad7b]">Discover</a>
            <a href="#travel-tip" className="transition hover:text-[#d9ad7b]">Travel Guide</a>
          </div>

        </div>

        <div className="flex flex-col justify-between gap-3 border-t border-white/20 pt-6 text-xs text-white/40 sm:flex-row">
          <p>© 2026 Beyond Spiti. All rights reserved.</p>
          <p>Made for the love of mountains.</p>
        </div>

      </footer>

    </main>
  );
}

export default App;