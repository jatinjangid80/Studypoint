import React, { useState } from 'react';
import {
  Building2,
  MapPin,
  Phone,
  Mail,
  User,
  Plus,
  BedDouble,
  IndianRupee,
  ShieldCheck,
  Search,
  ExternalLink,
  X,
} from 'lucide-react';
import { Property, PropertyType } from '../../types';

interface MultiPropertyViewProps {
  properties: Property[];
  onAddProperty: (p: Partial<Property>) => void;
  onSelectPropertyScope: (id: string) => void;
}

export const MultiPropertyView: React.FC<MultiPropertyViewProps> = ({
  properties = [],
  onAddProperty,
  onSelectPropertyScope,
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState<string>('all');
  const [showMapModal, setShowMapModal] = useState<Property | null>(null);
  const [showAddModal, setShowAddModal] = useState(false);

  // Add Property Form state
  const [name, setName] = useState('');
  const [type, setType] = useState<PropertyType>('Boys PG');
  const [address, setAddress] = useState('');
  const [city, setCity] = useState('Bengaluru');
  const [pincode, setPincode] = useState('560034');
  const [ownerName, setOwnerName] = useState('Vikramaditya Sharma');
  const [managerName, setManagerName] = useState('Rajesh Kumar');
  const [contactNumber, setContactNumber] = useState('+91 98765 43210');
  const [imageUrl, setImageUrl] = useState('https://images.unsplash.com/photo-1555854877-bab0e564b8d5?auto=format&fit=crop&w=800&q=80');

  const safeProperties = properties || [];
  const filteredProperties = safeProperties.filter((p) => {
    const matchesSearch =
      p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.city.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.address.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = filterType === 'all' || p.type === filterType;
    return matchesSearch && matchesType;
  });

  const handleCreateProperty = (e: React.FormEvent) => {
    e.preventDefault();
    onAddProperty({
      name: name || 'New StudyPilot Property',
      type,
      address: address || '100 Feet Rd, Indiranagar',
      city,
      pincode,
      ownerName,
      managerName,
      contactNumber,
      imageUrl: imageUrl || 'https://images.unsplash.com/photo-1555854877-bab0e564b8d5?auto=format&fit=crop&w=800&q=80',
      floorsCount: 4,
      amenities: ['High-Speed WiFi', 'Daily Housekeeping', 'Biometric Entry', 'Power Backup'],
      stats: {
        occupancyRate: 0,
        monthlyRevenue: 0,
        monthlyExpenses: 0,
        monthlyProfit: 0,
        totalRooms: 16,
        totalBeds: 32,
        occupiedBeds: 0,
        vacantBeds: 32,
        pendingRent: 0,
        securityDepositHeld: 0,
        inspectionScore: 92,
      },
    });
    setShowAddModal(false);
  };

  return (
    <div className="space-y-6 pb-8 animate-in fade-in duration-200">
      {/* View Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold text-slate-900 dark:text-white">Multi-Property PG Portfolio</h1>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Manage unlimited Boys PG, Girls PG, Co-Living spaces, and Hostels across cities.
          </p>
        </div>

        <button
          onClick={() => setShowAddModal(true)}
          className="px-4 py-2 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white text-xs font-semibold shadow-md shadow-indigo-500/20 flex items-center space-x-1.5 self-start sm:self-auto"
        >
          <Plus className="h-4 w-4" />
          <span>Add New Property</span>
        </button>
      </div>

      {/* Filter & Search Controls */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-3 p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-xs">
        <div className="relative w-full sm:w-80">
          <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search property name, address, or city..."
            className="w-full pl-9 pr-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </div>

        <div className="flex items-center space-x-2 w-full sm:w-auto overflow-x-auto">
          {['all', 'Boys PG', 'Girls PG', 'Co-Living', 'Hostel'].map((t) => (
            <button
              key={t}
              onClick={() => setFilterType(t)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${
                filterType === t
                  ? 'bg-slate-900 dark:bg-white text-white dark:text-slate-900 shadow-xs'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200'
              }`}
            >
              {t === 'all' ? 'All Types' : t}
            </button>
          ))}
        </div>
      </div>

      {/* Property Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filteredProperties.map((p) => (
          <div
            key={p.id}
            className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-xs hover:shadow-xl transition-all overflow-hidden flex flex-col justify-between group"
          >
            <div>
              {/* Image & Type Badge */}
              <div className="relative h-48 w-full overflow-hidden bg-slate-100 dark:bg-slate-800">
                <img
                  src={p.imageUrl}
                  alt={p.name}
                  className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent" />

                <div className="absolute top-3 left-3 flex items-center space-x-2">
                  <span
                    className={`px-2.5 py-1 rounded-full text-[10px] font-bold shadow-md ${
                      p.type === 'Boys PG'
                        ? 'bg-blue-600 text-white'
                        : p.type === 'Girls PG'
                        ? 'bg-pink-600 text-white'
                        : p.type === 'Co-Living'
                        ? 'bg-purple-600 text-white'
                        : 'bg-emerald-600 text-white'
                    }`}
                  >
                    {p.type}
                  </span>
                  <span className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-slate-900/80 text-white backdrop-blur-md">
                    {p.city}
                  </span>
                </div>

                <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-white">
                  <div>
                    <h3 className="font-bold text-base leading-tight drop-shadow-md">{p.name}</h3>
                    <p className="text-[11px] text-slate-200 flex items-center space-x-1 mt-0.5">
                      <MapPin className="h-3 w-3 text-rose-400" />
                      <span className="truncate">{p.address}</span>
                    </p>
                  </div>
                  <button
                    onClick={() => setShowMapModal(p)}
                    className="p-2 rounded-xl bg-white/20 hover:bg-white/30 backdrop-blur-md text-white transition-colors"
                    title="View Google Map Location"
                  >
                    <ExternalLink className="h-4 w-4" />
                  </button>
                </div>
              </div>

              {/* Property Details & Contacts */}
              <div className="p-4 space-y-3 text-xs">
                <div className="grid grid-cols-2 gap-2 text-slate-600 dark:text-slate-400">
                  <div className="flex items-center space-x-2">
                    <User className="h-3.5 w-3.5 text-indigo-500" />
                    <span>Owner: <strong className="text-slate-800 dark:text-slate-200">{p.ownerName}</strong></span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <ShieldCheck className="h-3.5 w-3.5 text-emerald-500" />
                    <span>Manager: <strong className="text-slate-800 dark:text-slate-200">{p.managerName}</strong></span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Phone className="h-3.5 w-3.5 text-blue-500" />
                    <span>{p.contactNumber}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Mail className="h-3.5 w-3.5 text-purple-500" />
                    <span className="truncate">{p.email}</span>
                  </div>
                </div>

                {/* Key Metrics Row */}
                <div className="grid grid-cols-4 gap-2 p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-800 text-center">
                  <div>
                    <span className="block text-[10px] text-slate-400 font-medium">Occupancy</span>
                    <span className="font-bold text-slate-900 dark:text-white">{p.stats.occupancyRate}%</span>
                  </div>
                  <div>
                    <span className="block text-[10px] text-slate-400 font-medium">Occupied Beds</span>
                    <span className="font-bold text-slate-900 dark:text-white">{p.stats.occupiedBeds}/{p.stats.totalBeds}</span>
                  </div>
                  <div>
                    <span className="block text-[10px] text-slate-400 font-medium">Monthly Rev</span>
                    <span className="font-bold text-emerald-600">₹{(p.stats.monthlyRevenue / 1000).toFixed(0)}k</span>
                  </div>
                  <div>
                    <span className="block text-[10px] text-slate-400 font-medium">Profit</span>
                    <span className="font-bold text-purple-600">₹{(p.stats.monthlyProfit / 1000).toFixed(0)}k</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom Actions */}
            <div className="px-4 py-3 bg-slate-50/50 dark:bg-slate-800/30 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
              <span className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                Score: <strong className="text-emerald-600">{p.stats.inspectionScore}/100</strong>
              </span>
              <button
                onClick={() => onSelectPropertyScope(p.id)}
                className="px-3.5 py-1.5 rounded-xl bg-slate-900 dark:bg-white text-white dark:text-slate-900 hover:bg-slate-800 text-xs font-semibold transition-all"
              >
                Manage Property Scope →
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Google Maps Location Preview Modal */}
      {showMapModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="w-full max-w-lg bg-white dark:bg-slate-900 rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-800 overflow-hidden">
            <div className="flex items-center justify-between px-4 py-3 border-b border-slate-200 dark:border-slate-800">
              <h3 className="font-bold text-sm text-slate-800 dark:text-slate-100">{showMapModal.name} Location</h3>
              <button onClick={() => setShowMapModal(null)} className="p-1 rounded-lg text-slate-400 hover:text-slate-600">
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="p-4 space-y-3">
              <div className="h-64 rounded-xl bg-slate-100 dark:bg-slate-800 flex flex-col items-center justify-center text-center p-6 border border-slate-200 dark:border-slate-700">
                <MapPin className="h-10 w-10 text-rose-500 animate-bounce mb-2" />
                <p className="font-bold text-sm text-slate-800 dark:text-slate-100">{showMapModal.address}</p>
                <p className="text-xs text-slate-500 mt-1">{showMapModal.city}, {showMapModal.pincode}</p>
                <a
                  href={showMapModal.googleMapEmbedUrl || `https://maps.google.com/?q=${encodeURIComponent(showMapModal.address)}`}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-4 px-4 py-2 rounded-xl bg-indigo-600 text-white font-semibold text-xs flex items-center space-x-1.5 hover:bg-indigo-700 transition-colors"
                >
                  <span>Open in Google Maps App</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Add Property Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="w-full max-w-lg bg-white dark:bg-slate-900 rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-800 p-6 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
              <h3 className="font-bold text-base text-slate-900 dark:text-white">Register New PG Property</h3>
              <button onClick={() => setShowAddModal(false)} className="p-1 text-slate-400 hover:text-slate-600">
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleCreateProperty} className="space-y-3 text-xs">
              <div>
                <label className="block font-medium text-slate-600 dark:text-slate-400 mb-1">Property Name</label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Skyline Luxury Co-Living"
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-slate-100"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-medium text-slate-600 dark:text-slate-400 mb-1">Property Type</label>
                  <select
                    value={type}
                    onChange={(e) => setType(e.target.value as PropertyType)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-slate-100"
                  >
                    <option value="Boys PG">Boys PG</option>
                    <option value="Girls PG">Girls PG</option>
                    <option value="Co-Living">Co-Living</option>
                    <option value="Hostel">Hostel</option>
                  </select>
                </div>
                <div>
                  <label className="block font-medium text-slate-600 dark:text-slate-400 mb-1">City</label>
                  <input
                    type="text"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-slate-100"
                  />
                </div>
              </div>

              <div>
                <label className="block font-medium text-slate-600 dark:text-slate-400 mb-1">Address</label>
                <input
                  type="text"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="Street, Landmark, Area"
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-slate-100"
                />
              </div>

              <div>
                <label className="block font-medium text-slate-600 dark:text-slate-400 mb-1">Property Image URL</label>
                <input
                  type="url"
                  value={imageUrl}
                  onChange={(e) => setImageUrl(e.target.value)}
                  placeholder="https://example.com/image.jpg"
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-slate-100"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-medium text-slate-600 dark:text-slate-400 mb-1">Manager Name</label>
                  <input
                    type="text"
                    value={managerName}
                    onChange={(e) => setManagerName(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-slate-100"
                  />
                </div>
                <div>
                  <label className="block font-medium text-slate-600 dark:text-slate-400 mb-1">Contact Phone</label>
                  <input
                    type="text"
                    value={contactNumber}
                    onChange={(e) => setContactNumber(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-slate-100"
                  />
                </div>
              </div>

              <div className="pt-3 flex justify-end space-x-2">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="px-4 py-2 rounded-xl border border-slate-200 text-slate-600 font-medium hover:bg-slate-100"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold"
                >
                  Save Property
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
