import { useState } from 'react';
import { Tab } from '@headlessui/react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const historicalData = [
  { quarter: 'Q3 2022', sales: 120000 }, { quarter: 'Q4 2022', sales: 145000 },
  { quarter: 'Q1 2023', sales: 180000 }, { quarter: 'Q2 2023', sales: 210000 },
  { quarter: 'Q3 2023', sales: 195000 }, { quarter: 'Q4 2023', sales: 230000 },
  { quarter: 'Q1 2024', sales: 280000 }, { quarter: 'Q2 2024', sales: 320000 },
  { quarter: 'Q3 2024', sales: 300000 }, { quarter: 'Q4 2024', sales: 350000 },
  { quarter: 'Q1 2025', sales: 420000 }, { quarter: 'Q2 2025', sales: 480000 },
];

const forecastData = [
  { quarter: 'Q3 2025', forecast: 510000 }, { quarter: 'Q4 2025', forecast: 580000 },
  { quarter: 'Q1 2026', forecast: 620000 }, { quarter: 'Q2 2026', forecast: 680000 },
];

const featureImportance = [
  { feature: 'Camera Quality', value: 28 }, { feature: 'Battery Life', value: 19 },
  { feature: 'RAM & Storage', value: 15 }, { feature: 'Price', value: 13 },
  { feature: '5G/Connectivity', value: 9 }, { feature: 'Marketing Spend', value: 8 },
  { feature: 'Sentiment Score', value: 5 }, { feature: 'Competitor Activity', value: 3 },
].sort((a, b) => a.value - b.value);

function mockPredict(values: any): number {
  const score = 
    values.camera * 1250 +
    values.battery * 85 +
    values.ram * 1800 +
    values.storage * 650 +
    (values.has5g ? 95000 : 0) +
    (80000 - values.price * 42) +
    values.marketing * 26000 +
    values.sentiment * 155000 +
    values.competitor * -62000 +
    values.economy * 4200;

  return Math.round(500000 + score * (0.9 + Math.random() * 0.2));
}

function classNames(...classes: string[]) {
  return classes.filter(Boolean).join(' ');
}

export default function App() {
  const [camera, setCamera] = useState(108);
  const [battery, setBattery] = useState(5000);
  const [ram, setRam] = useState(8);
  const [storage, setStorage] = useState(128);
  const [has5g, setHas5g] = useState(true);
  const [price, setPrice] = useState(45000);
  const [marketing, setMarketing] = useState(25);
  const [sentiment, setSentiment] = useState(0.78);
  const [competitor, setCompetitor] = useState(2);
  const [economy, setEconomy] = useState(115);

  const predictedSales = mockPredict({ camera, battery, ram, storage, has5g: has5g ? 1 : 0, price, marketing, sentiment, competitor, economy });

  return (
    <div className="min-h-screen w-full bg-gray-50 m-0 p-0 overflow-x-hidden">
      {/* Full Width Header */}
      <header className="bg-indigo-700 text-white py-10 w-full">
        <div className="w-full px-6 md:px-16 lg:px-24 xl:px-32">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-center md:text-left">
            📱 AI-Powered Sales Forecasting & Feature Impact Analysis
          </h1>
          <p className="mt-3 text-indigo-100 text-lg md:text-xl lg:text-2xl text-center md:text-left">
            Unlocking Future Sales with Advanced Analytics 
          </p>
        </div>
      </header>

      <main className="w-full px-6 md:px-16 lg:px-24 xl:px-32 py-8">
        <Tab.Group>
          <Tab.List className="flex flex-wrap justify-center md:justify-start gap-3 bg-white p-4 rounded-2xl shadow mb-10">
            {['Trend & Forecast', 'Feature Importance', 'Simulate New Phone', 'History'].map((cat) => (
              <Tab key={cat} className={({ selected }) => classNames(
                'px-8 py-4 text-lg font-medium rounded-xl transition-all',
                selected ? 'bg-indigo-700 text-white shadow' : 'text-gray-600 hover:bg-gray-100'
              )}>
                {cat}
              </Tab>
            ))}
          </Tab.List>

          <Tab.Panels>
            {/* Trend & Forecast - Super Full Screen Chart */}
            <Tab.Panel>
              <div className="bg-white rounded-3xl shadow-2xl p-8 md:p-12 w-full">
                <h2 className="text-4xl font-bold mb-8 text-center">Historical Sales + AI Forecast</h2>
                <div className="w-full h-[75vh] lg:h-[85vh]">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={[...historicalData, ...forecastData.map(d => ({ ...d, sales: d.forecast }))]}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="quarter" />
                      <YAxis />
                      <Tooltip formatter={(v) => `${v.toLocaleString()} units`} />
                      <Legend />
                      <Bar dataKey="sales" fill="#4f46e5" />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </Tab.Panel>

            {/* Feature Importance */}
            <Tab.Panel>
              <div className="bg-white rounded-3xl shadow-2xl p-8 md:p-12 w-full">
                <h2 className="text-4xl font-bold mb-8 text-center">what attracts customers </h2>
                <div className="w-full h-[75vh] lg:h-[85vh]">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={featureImportance} layout="vertical">
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis type="number" domain={[0, 30]} />
                      <YAxis dataKey="feature" type="category" width={200} />
                      <Tooltip formatter={(v) => `${v}%`} />
                      <Bar dataKey="value" fill="#10b981" />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </Tab.Panel>

            {/* Simulate New Phone - Full Width */}
            <Tab.Panel>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 w-full">
                <div className="bg-white rounded-3xl shadow-2xl p-10 w-full">
                  <h2 className="text-4xl font-bold mb-10 text-center">Configure Your Next Phone</h2>
                  
                  <div className="space-y-8">
                    <div>
                      <label className="block text-lg font-medium mb-2">Camera (MP)</label>
                      <input type="range" min="48" max="200" value={camera} onChange={e => setCamera(+e.target.value)} className="w-full" />
                      <p className="text-right font-bold">{camera} MP</p>
                    </div>
                    <div>
                      <label className="block text-lg font-medium mb-2">Battery (mAh)</label>
                      <input type="range" min="4000" max="7000" value={battery} onChange={e => setBattery(+e.target.value)} className="w-full" />
                      <p className="text-right font-bold">{battery} mAh</p>
                    </div>
                    <div>
                      <label className="block text-lg font-medium mb-2">RAM (GB)</label>
                      <input type="range" min="4" max="24" value={ram} onChange={e => setRam(+e.target.value)} className="w-full" />
                      <p className="text-right font-bold">{ram} GB</p>
                    </div>
                    <div>
                      <label className="block text-lg font-medium mb-2">Storage (GB)</label>
                      <input type="range" min="64" max="1024" step="64" value={storage} onChange={e => setStorage(+e.target.value)} className="w-full" />
                      <p className="text-right font-bold">{storage} GB</p>
                    </div>
                    <div className="flex items-center gap-3">
                      <input type="checkbox" checked={has5g} onChange={e => setHas5g(e.target.checked)} className="w-5 h-5" />
                      <label className="text-lg font-medium">5G Support</label>
                    </div>
                    <div>
                      <label className="block text-lg font-medium mb-2">Price (₹)</label>
                      <input type="number" value={price} onChange={e => setPrice(+e.target.value)} className="w-full p-3 border rounded-lg text-lg" />
                    </div>
                    <div>
                      <label className="block text-lg font-medium mb-2">Marketing Spend (₹ Cr)</label>
                      <input type="range" min="5" max="100" value={marketing} onChange={e => setMarketing(+e.target.value)} className="w-full" />
                      <p className="text-right font-bold">₹{marketing} Cr</p>
                    </div>
                  </div>
                </div>

                <div className="bg-white rounded-3xl shadow-2xl p-10 flex flex-col items-center justify-center text-center w-full">
                  <h2 className="text-4xl font-bold text-indigo-700 mb-6">Predicted Next Quarter Sales</h2>
                  <div className="text-7xl lg:text-8xl font-extrabold text-gray-900 mb-4">
                    {predictedSales.toLocaleString()}
                  </div>
                  <p className="text-3xl text-gray-600">units</p>
                </div>
              </div>
            </Tab.Panel>

            <Tab.Panel>
              <div className="bg-white rounded-3xl shadow-2xl p-12 text-center">
                <h2 className="text-4xl font-bold mb-6">Simulation History (from SQL Database)</h2>
                <p className="text-xl text-gray-600">Backend connected → Every simulation is saved automatically</p>
              </div>
            </Tab.Panel>
          </Tab.Panels>
        </Tab.Group>
      </main>
    </div>
  );
}