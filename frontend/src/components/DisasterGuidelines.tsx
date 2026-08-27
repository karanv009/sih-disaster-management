'use client';

import Image from 'next/image';

const disasterGuidelines = [
  {
    title: 'Flood',
    image: '/pictures/flood.jpg',
    dos: [
      'Move to higher ground when water levels rise.',
      'Keep important documents and medicines safe.',
      'Follow official evacuation instructions.',
    ],
    donts: [
      'Do not walk or drive through moving flood water.',
      'Do not touch exposed electrical wires.',
    ],
  },
  {
    title: 'Fire',
    image: '/pictures/fire.jpg',
    dos: [
      'Raise the alarm and alert people nearby.',
      'Use the nearest safe exit.',
      'Call emergency services immediately.',
    ],
    donts: [
      'Do not use elevators during a fire.',
      'Do not return inside a burning building.',
      'Do not attempt to extinguish large fires on your own.',
    ],
  },
  {
    title: 'Earthquake',
    image: '/pictures/earthquake.jpg',
    dos: [
      'Drop, cover and hold during shaking.',
      'Stay away from windows and heavy objects.',
      'Move to an open area after shaking stops.',
    ],
    donts: [
      'Do not run outside during strong shaking.',
      'Do not use lifts during an earthquake.',
    ],
  },
  {
    title: 'Cyclone',
    image: '/pictures/cyclone.jpg',
    dos: [
      'Secure doors, windows and loose objects.',
      'Keep emergency supplies and batteries ready.',
      'Monitor official weather alerts.',
    ],
    donts: [
      'Do not go outside during severe winds.',
      'Do not ignore evacuation warnings.',
      'Do not drive through flooded roads.',
    ],
  },
  {
    title: 'Landslide',
    image: '/pictures/landslide.jpg',
    dos: [
      'Move away from steep slopes and unstable areas.',
      'Follow evacuation instructions immediately.',
      'Keep emergency supplies ready.',
    ],
    donts: [
      'Do not approach an active landslide area.',
      'Do not cross debris-covered roads.',
    ],
  },
  {
    title: 'Heat Wave',
    image: '/pictures/heatwave.jpg',
    dos: [
      'Stay hydrated throughout the day.',
      'Avoid direct sunlight during peak hours.',
      'Wear light and loose clothing.',
    ],
    donts: [
      'Do not leave children or pets inside parked vehicles.',
      'Do not perform strenuous outdoor activities at peak heat.',
    ],
  },
  {
    title: 'Thunderstorm',
    image: '/pictures/thunderstorm.jpg',
    dos: [
      'Stay indoors during lightning activity.',
      'Unplug sensitive electrical equipment.',
      'Monitor official weather alerts.',
    ],
    donts: [
      'Do not stand under isolated trees.',
      'Do not use wired electrical equipment during lightning.',
      'Do not take shelter in open fields or near water bodies.',
    ],
  },
  {
    title: 'Tsunami',
    image: '/pictures/tsunami.jpg',
    dos: [
      'Move immediately to higher ground.',
      'Follow coastal evacuation routes.',
      'Listen to official emergency announcements.',
    ],
    donts: [
      'Do not go to the shore to watch the waves.',
      'Do not return until authorities declare it safe.',
    ],
  },
];

function DisasterCard({
  disaster,
}: {
  disaster: (typeof disasterGuidelines)[number];
}) {
  return (
    <article className="group w-[320px] shrink-0 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
      
      {/* Image */}
      <div className="relative h-48 overflow-hidden">
        <Image
          src={disaster.image}
          alt={disaster.title}
          fill
          sizes="320px"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />

        <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/80 to-transparent" />

        <h3 className="absolute bottom-4 left-5 text-2xl font-bold text-white">
          {disaster.title}
        </h3>
      </div>

      {/* Content */}
      <div className="p-5">
        <div className="space-y-3">
          {disaster.dos.map((item, index) => (
            <div key={index} className="flex items-start gap-3">
              <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-xs font-bold text-emerald-700">
                ✓
              </span>

              <p className="text-sm leading-6 text-slate-700">
                {item}
              </p>
            </div>
          ))}
        </div>

        <div className="my-5 border-t border-dashed border-slate-300" />

        <div className="space-y-3">
          {disaster.donts.map((item, index) => (
            <div key={index} className="flex items-start gap-3">
              <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-red-100 text-xs font-bold text-red-600">
                ×
              </span>

              <p className="text-sm leading-6 text-slate-700">
                {item}
              </p>
            </div>
          ))}
        </div>

        <button
          type="button"
          className="mt-6 w-full text-right text-sm font-bold text-slate-800 transition-colors hover:text-blue-600"
        >
          View More →
        </button>
      </div>
    </article>
  );
}

export default function DisasterGuidelines() {
  return (
    <section className="overflow-hidden bg-slate-50 px-6 py-16">
      <div className="mx-auto max-w-7xl">

        {/* Heading */}
        <div className="mb-10">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-blue-600">
            Emergency Preparedness
          </p>

          <h2 className="mt-2 text-4xl font-black tracking-tight text-slate-900">
            Know What To Do
          </h2>

          <p className="mt-3 max-w-2xl text-slate-600">
            Learn essential safety actions for common disasters and
            emergencies.
          </p>
        </div>

        {/* Marquee */}
        <div className="relative">

          {/* Left fade */}
          <div className="pointer-events-none absolute left-0 top-0 z-10 h-full w-24 bg-gradient-to-r from-slate-50 to-transparent" />

          {/* Right fade */}
          <div className="pointer-events-none absolute right-0 top-0 z-10 h-full w-24 bg-gradient-to-l from-slate-50 to-transparent" />

          <div className="marquee-wrapper">
            <div className="marquee-track">

              {/* First copy */}
              <div className="flex gap-6">
                {disasterGuidelines.map((disaster) => (
                  <DisasterCard
                    key={`first-${disaster.title}`}
                    disaster={disaster}
                  />
                ))}
              </div>

              {/* Duplicate copy */}
              <div className="flex gap-6">
                {disasterGuidelines.map((disaster) => (
                  <DisasterCard
                    key={`second-${disaster.title}`}
                    disaster={disaster}
                  />
                ))}
              </div>

            </div>
          </div>

        </div>
      </div>

      {/* Animation */}
      <style jsx>{`
        .marquee-wrapper {
          overflow: hidden;
          width: 100%;
        }

        .marquee-track {
          display: flex;
          width: max-content;
          animation: marquee 45s linear infinite;
        }

        .marquee-track:hover {
          animation-play-state: paused;
        }

        @keyframes marquee {
          from {
            transform: translateX(0);
          }

          to {
            transform: translateX(-50%);
          }
        }
      `}</style>
    </section>
  );
}