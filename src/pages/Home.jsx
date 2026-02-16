import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";

function Home() {
  const navigate = useNavigate();
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setIsLoaded(true);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-lightGreen via-white to-blue-50 text-gray-800">

      {/* Hero */}
      <header className="container mx-auto px-6 md:px-12 mt-12">
        <div className="grid md:grid-cols-2 gap-8 items-center">
          <div className={`transition-all duration-1000 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <h1 className="text-5xl md:text-6xl font-extrabold leading-tight text-gradient mb-4">
              Make Better EV Decisions with Data
            </h1>
            <p className="mt-4 text-gray-700 text-lg max-w-xl leading-relaxed">
              Real-time and historical analytics for batteries, range, charging infrastructure, and adoption trends — built to help fleets, policymakers, and product teams accelerate electric mobility.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <button
                onClick={() => navigate('/module1')}
                className="btn-primary hover:shadow-2xl transition-all duration-300 flex items-center gap-2"
              >
                <span>🔋</span>
                Get Started — Battery Insights
              </button>

              <a href="#features" className="px-6 py-3 rounded-lg border-2 border-primary text-primary font-semibold hover:bg-primary hover:text-white transition-all duration-300 flex items-center gap-2">
                <span>📊</span>
                Explore Features
              </a>
            </div>

            <div className="mt-10 flex gap-8 flex-wrap">
              <div className="text-center group">
                <div className="text-3xl font-bold text-gradient group-hover:scale-110 transition-transform duration-300">120k+</div>
                <div className="text-sm text-gray-600 mt-1">Trips analyzed</div>
              </div>
              <div className="text-center group">
                <div className="text-3xl font-bold text-gradient group-hover:scale-110 transition-transform duration-300">45%</div>
                <div className="text-sm text-gray-600 mt-1">Range improvement</div>
              </div>
              <div className="text-center group">
                <div className="text-3xl font-bold text-gradient group-hover:scale-110 transition-transform duration-300">300+</div>
                <div className="text-sm text-gray-600 mt-1">Charging sites</div>
              </div>
            </div>
          </div>

          <div className={`flex justify-center md:justify-end transition-all duration-1000 delay-300 ${isLoaded ? 'opacity-100 scale-100' : 'opacity-0 scale-95'}`}>
            <div className="relative animate-float">
              <svg className="w-96 h-80 filter drop-shadow-2xl" viewBox="0 0 600 400" fill="none" xmlns="http://www.w3.org/2000/svg">
                <defs>
                  <linearGradient id="grad1" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" style={{stopColor: '#16a34a', stopOpacity: 0.1}} />
                    <stop offset="100%" style={{stopColor: '#065f46', stopOpacity: 0.05}} />
                  </linearGradient>
                </defs>
                <rect x="0" y="0" width="600" height="400" rx="20" fill="url(#grad1)" stroke="#16a34a" strokeWidth="2" opacity="0.9" />
                <g transform="translate(40,30)">
                  <rect x="0" y="0" width="240" height="140" rx="10" fill="#E6F8F2" filter="drop-shadow(0 4px 6px rgba(0,0,0,0.1))" />
                  <circle cx="50" cy="70" r="22" fill="#56CF9A" opacity="0.8" />
                  <rect x="78" y="36" width="130" height="10" rx="6" fill="#16a34a" />
                  <rect x="78" y="56" width="90" height="10" rx="6" fill="#86efac" />
                  <rect x="0" y="160" width="360" height="200" rx="12" fill="#F0FDF4" />
                  <path d="M24 190 L330 190" stroke="#E6F8F2" strokeWidth="4" opacity="0.5" />
                  <rect x="40" y="200" width="110" height="80" rx="8" fill="#CCFBF1" filter="drop-shadow(0 2px 4px rgba(0,0,0,0.05))" />
                  <rect x="160" y="200" width="160" height="80" rx="8" fill="#9EECD3" filter="drop-shadow(0 2px 4px rgba(0,0,0,0.05))" />
                </g>
              </svg>
            </div>
          </div>
        </div>
      </header>

      {/* Features */}
      <section id="features" className="container mx-auto px-6 md:px-12 mt-20 py-12">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gradient mb-4">What we offer</h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">Comprehensive modules designed for actionable EV insights at scale.</p>
        </div>

        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">
          <div className="card card-animated bg-white rounded-2xl shadow-lg p-8 border border-gray-100 hover:border-primary hover:shadow-2xl relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-primary rounded-full translate-x-8 -translate-y-8 group-hover:translate-x-4 group-hover:-translate-y-4 transition-transform duration-500"></div>
            <div className="text-4xl mb-3">🔋</div>
            <h4 className="font-bold text-lg text-primary mb-3">Battery Intelligence</h4>
            <p className="text-gray-600">State-of-health, degradation models, and optimized charging recommendations to extend battery life.</p>
          </div>

          <div className="card card-animated bg-white rounded-2xl shadow-lg p-8 border border-gray-100 hover:border-primary hover:shadow-2xl relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-primary rounded-full translate-x-8 -translate-y-8 group-hover:translate-x-4 group-hover:-translate-y-4 transition-transform duration-500"></div>
            <div className="text-4xl mb-3">🛣️</div>
            <h4 className="font-bold text-lg text-primary mb-3">Range & Efficiency</h4>
            <p className="text-gray-600">Context-aware range predictions using terrain, driving behavior, and ambient conditions.</p>
          </div>

          <div className="card card-animated bg-white rounded-2xl shadow-lg p-8 border border-gray-100 hover:border-primary hover:shadow-2xl relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-primary rounded-full translate-x-8 -translate-y-8 group-hover:translate-x-4 group-hover:-translate-y-4 transition-transform duration-500"></div>
            <div className="text-4xl mb-3">📈</div>
            <h4 className="font-bold text-lg text-primary mb-3">Adoption Analytics</h4>
            <p className="text-gray-600">Market trends, charging demand forecasts, and policy impact visualizations.</p>
          </div>

          <div className="card card-animated bg-white rounded-2xl shadow-lg p-8 border border-gray-100 hover:border-primary hover:shadow-2xl relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-primary rounded-full translate-x-8 -translate-y-8 group-hover:translate-x-4 group-hover:-translate-y-4 transition-transform duration-500"></div>
            <div className="text-4xl mb-3">⚡</div>
            <h4 className="font-bold text-lg text-primary mb-3">Charging Infrastructure</h4>
            <p className="text-gray-600">Identify optimal charger placement and utilization with geospatial analysis.</p>
          </div>

          <div className="card card-animated bg-white rounded-2xl shadow-lg p-8 border border-gray-100 hover:border-primary hover:shadow-2xl relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-primary rounded-full translate-x-8 -translate-y-8 group-hover:translate-x-4 group-hover:-translate-y-4 transition-transform duration-500"></div>
            <div className="text-4xl mb-3">🌱</div>
            <h4 className="font-bold text-lg text-primary mb-3">Sustainability Impact</h4>
            <p className="text-gray-600">CO₂ savings estimates, energy sourcing breakdowns, and lifecycle indicators.</p>
          </div>

          <div className="card card-animated bg-white rounded-2xl shadow-lg p-8 border border-gray-100 hover:border-primary hover:shadow-2xl relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-primary rounded-full translate-x-8 -translate-y-8 group-hover:translate-x-4 group-hover:-translate-y-4 transition-transform duration-500"></div>
            <div className="text-4xl mb-3">🔌</div>
            <h4 className="font-bold text-lg text-primary mb-3">APIs & Data Export</h4>
            <p className="text-gray-600">Download data, integrate with fleet tools, or access our APIs for automation.</p>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="container mx-auto px-6 md:px-12 mt-20 py-12">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gradient mb-4">Trusted by practitioners</h2>
          <p className="text-gray-600 text-lg">Real results from teams transforming EV logistics and policy</p>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          <div className="card card-animated bg-white p-8 rounded-2xl shadow-lg border border-gray-100 hover:border-primary">
            <div className="text-primary text-3xl mb-4">⭐⭐⭐⭐⭐</div>
            <p className="text-gray-700 italic mb-4">"Battery predictions helped our fleet reduce unexpected downtime by 38%."</p>
            <div className="text-sm font-semibold text-primary">Fleet Ops, EV Logistics</div>
          </div>

          <div className="card card-animated bg-white p-8 rounded-2xl shadow-lg border border-gray-100 hover:border-primary">
            <div className="text-primary text-3xl mb-4">⭐⭐⭐⭐⭐</div>
            <p className="text-gray-700 italic mb-4">"Charging site planning became evidence-based; rollout accelerated."</p>
            <div className="text-sm font-semibold text-primary">City Mobility Planner</div>
          </div>

          <div className="card card-animated bg-white p-8 rounded-2xl shadow-lg border border-gray-100 hover:border-primary">
            <div className="text-primary text-3xl mb-4">⭐⭐⭐⭐⭐</div>
            <p className="text-gray-700 italic mb-4">"Range models are impressively accurate across varied routes."</p>
            <div className="text-sm font-semibold text-primary">Product Manager, EV OEM</div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="container mx-auto px-6 md:px-12 mt-20 mb-12">
        <div className="bg-gradient-to-r from-primary to-darkGreen rounded-3xl p-12 text-white text-center relative overflow-hidden">
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-0 right-0 w-96 h-96 bg-white rounded-full -translate-y-1/2 translate-x-1/3"></div>
          </div>
          <div className="relative z-10">
            <h2 className="text-4xl font-bold mb-4">Ready to dive deeper?</h2>
            <p className="text-lg opacity-90 mb-8 max-w-2xl mx-auto">Explore our three comprehensive modules and unlock actionable insights for your EV strategy.</p>
            <div className="flex flex-wrap gap-4 justify-center">
              <button
                onClick={() => navigate('/module1')}
                className="bg-white text-primary px-8 py-3 rounded-lg font-bold hover:scale-105 transition-transform duration-300"
              >
                Start with Battery Module
              </button>
              <button
                onClick={() => navigate('/module2')}
                className="border-2 border-white text-white px-8 py-3 rounded-lg font-bold hover:bg-white hover:text-primary transition-all duration-300"
              >
                Explore All Modules
              </button>
            </div>
          </div>
        </div>
      </section>

      <footer className="bg-darkGreen text-white py-8">
        <div className="container mx-auto px-6 md:px-12 flex flex-col md:flex-row justify-between items-center gap-4 border-t border-white border-opacity-20">
          <div className="text-sm opacity-90">© 2026 EV Intelligence Capstone Project</div>
          <div className="text-sm opacity-90">Built for research & teaching — data anonymized</div>
        </div>
      </footer>

    </div>
  );
}

export default Home;
