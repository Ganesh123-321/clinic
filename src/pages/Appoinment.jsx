import React from "react";

const centers = [
  { name: "Unley", address: "90 Unley Road, Unley" },
  { name: "Morphett Vale", address: "359 Main South Road, Morphett Vale" },
  { name: "Walkerville", address: "104 Walkerville Terrace, Walkerville" },
  { name: "Golden Grove", address: "Golden Grove Shopping Centre, Shop G38" },
  { name: "West Lakes", address: "111 West Lakes Boulevard, West Lakes" },
  { name: "Glenelg", address: "Glenelg Centre" }
];

export default function KidSense() {
  return (
    <div className="bg-blue-50 min-h-screen">

      {/* HERO */}
      <div className="bg-gradient-to-r from-blue-500 to-cyan-400 text-white text-center py-14 px-5">
        <h1 className="text-3xl md:text-4xl font-bold">Kid Sense</h1>
        <p className="mt-4 max-w-3xl mx-auto text-lg">
          Turning <span className="font-semibold">“worry into wonderful”</span> for children and parents through
          Speech Therapy, Occupational Therapy and Functional Assessments.
        </p>
        <button className="mt-6 bg-white text-blue-600 px-6 py-3 rounded-full font-semibold shadow hover:bg-blue-100 transition">
          Book Now
        </button>
      </div>

      {/* SERVICES */}
      <div className="max-w-6xl mx-auto py-12 px-5">
        <h2 className="text-2xl font-bold text-center text-blue-800 mb-8">
          How Can We Help Your Child?
        </h2>

        <div className="grid md:grid-cols-3 gap-6">
          <div className="service-card">
            <h3>Initial Appointment</h3>
            <p>Assess your child’s needs and create the right therapy plan.</p>
            <button>Open Form</button>
          </div>

          <div className="service-card">
            <h3>Ongoing Therapy</h3>
            <p>For children who already had an assessment in last 12 months.</p>
            <button>Open Form</button>
          </div>

          <div className="service-card">
            <h3>Free 15-Minute Call</h3>
            <p>Talk to our therapists for guidance & support.</p>
            <button>Call 1800 543 736</button>
          </div>
        </div>
      </div>

      {/* THERAPY MODES */}
      <div className="bg-white py-12 px-5">
        <h2 className="text-2xl font-bold text-center text-blue-800 mb-8">
          Choose Your Therapy Style
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-5xl mx-auto text-center">
          {["In Clinic", "Tele-Therapy", "In Community", "Budget Therapy", "In-Education"].map((item, index) => (
            <div key={index} className="therapy-box">
              {item}
            </div>
          ))}
        </div>
      </div>

      {/* CENTERS */}
      <div className="max-w-6xl mx-auto py-12 px-5">
        <h2 className="text-2xl font-bold text-center text-blue-800 mb-8">
          Find a Kid Sense Centre Near You
        </h2>

        <div className="grid md:grid-cols-3 gap-6">
          {centers.map((center, index) => (
            <div key={index} className="center-card">
              <h3>{center.name}</h3>
              <p>{center.address}</p>
              <button>View Map</button>
            </div>
          ))}
        </div>
      </div>

      {/* FOOTER */}
      <div className="bg-blue-700 text-white text-center py-6">
        <p>Call for Free Assessment: <strong>1800 543 736</strong></p>
      </div>
    </div>
  );
}
