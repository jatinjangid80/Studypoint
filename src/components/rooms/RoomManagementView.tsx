import React, { useState } from 'react';
import {
  BedDouble,
  SlidersHorizontal,
  UserPlus,
  Lock,
  Unlock,
  RefreshCw,
  CheckCircle2,
  XCircle,
  Building2,
  X,
  Plus,
} from 'lucide-react';
import { Room, Bed, SharingType } from '../../types';

interface RoomManagementViewProps {
  rooms: Room[];
  selectedPropertyId: string;
  onUpdateBedStatus: (roomId: string, bedId: string, status: any, residentName?: string) => void;
}

export const RoomManagementView: React.FC<RoomManagementViewProps> = ({
  rooms,
  selectedPropertyId,
  onUpdateBedStatus,
}) => {
  const [selectedFloor, setSelectedFloor] = useState<number | 'all'>('all');
  const [sharingFilter, setSharingFilter] = useState<string>('all');
  const [acFilter, setAcFilter] = useState<string>('all');
  const [activeBedAction, setActiveBedAction] = useState<{ room: Room; bed: Bed } | null>(null);
  const [showAddRoomModal, setShowAddRoomModal] = useState(false);

  // Form states for Bed Actions
  const [newResidentName, setNewResidentName] = useState('');
  const [actionType, setActionType] = useState<'assign' | 'block' | 'release'>('assign');

  const filteredRooms = rooms.filter((r) => {
    const matchesProperty = selectedPropertyId === 'all' || r.propertyId === selectedPropertyId;
    const matchesFloor = selectedFloor === 'all' || r.floorNumber === selectedFloor;
    const matchesSharing = sharingFilter === 'all' || r.sharingType === sharingFilter;
    const matchesAc = acFilter === 'all' || (acFilter === 'ac' ? r.isAc : !r.isAc);
    return matchesProperty && matchesFloor && matchesSharing && matchesAc;
  });

  const handleBedActionSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeBedAction) return;

    if (actionType === 'assign') {
      onUpdateBedStatus(
        activeBedAction.room.id,
        activeBedAction.bed.id,
        'Occupied',
        newResidentName || 'Assigned Resident'
      );
    } else if (actionType === 'block') {
      onUpdateBedStatus(activeBedAction.room.id, activeBedAction.bed.id, 'Blocked');
    } else if (actionType === 'release') {
      onUpdateBedStatus(activeBedAction.room.id, activeBedAction.bed.id, 'Available');
    }

    setActiveBedAction(null);
    setNewResidentName('');
  };

  return (
    <div className="space-y-6 pb-8 animate-in fade-in duration-200">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div>
            <h1 className="text-xl font-bold text-slate-900 dark:text-white">Room & Bed Visualizer</h1>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Interactive floor-wise bed matrix. Manage bed assignments, block beds for maintenance, or release vacant beds.
            </p>
          </div>
          <button 
            onClick={() => setShowAddRoomModal(true)}
            className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg text-xs font-bold shadow-md shadow-indigo-500/20 flex items-center space-x-1.5 transition-all flex-shrink-0"
          >
            <Plus className="w-4 h-4" />
            <span>Add New Room</span>
          </button>
        </div>

        <div className="flex items-center space-x-2 text-xs font-semibold">
          <span className="flex items-center space-x-1.5 px-3 py-1.5 rounded-lg bg-emerald-50 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300">
            <span className="h-2 w-2 rounded-full bg-emerald-500" />
            <span>Occupied</span>
          </span>
          <span className="flex items-center space-x-1.5 px-3 py-1.5 rounded-lg bg-blue-50 text-blue-700 dark:bg-blue-950 dark:text-blue-300">
            <span className="h-2 w-2 rounded-full bg-blue-500" />
            <span>Available</span>
          </span>
          <span className="flex items-center space-x-1.5 px-3 py-1.5 rounded-lg bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300">
            <span className="h-2 w-2 rounded-full bg-slate-400" />
            <span>Blocked</span>
          </span>
        </div>
      </div>

      {/* Filters Bar */}
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-3 p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-xs text-xs">
        <div>
          <label className="block text-slate-500 font-medium mb-1">Floor Level</label>
          <select
            value={selectedFloor}
            onChange={(e) => setSelectedFloor(e.target.value === 'all' ? 'all' : Number(e.target.value))}
            className="w-full px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-slate-100"
          >
            <option value="all">All Floors</option>
            <option value={0}>Basement</option>
            <option value={1}>Floor 1</option>
            <option value={2}>Floor 2</option>
            <option value={3}>Floor 3</option>
          </select>
        </div>

        <div>
          <label className="block text-slate-500 font-medium mb-1">Sharing Type</label>
          <select
            value={sharingFilter}
            onChange={(e) => setSharingFilter(e.target.value)}
            className="w-full px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-slate-100"
          >
            <option value="all">All Sharing Types</option>
            <option value="Single">Single Sharing</option>
            <option value="Double">Double Sharing</option>
            <option value="Triple">Triple Sharing</option>
            <option value="Four Sharing">Four Sharing</option>
          </select>
        </div>

        <div>
          <label className="block text-slate-500 font-medium mb-1">Air Conditioning</label>
          <select
            value={acFilter}
            onChange={(e) => setAcFilter(e.target.value)}
            className="w-full px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-slate-100"
          >
            <option value="all">AC & Non-AC</option>
            <option value="ac">AC Only</option>
            <option value="non-ac">Non-AC Only</option>
          </select>
        </div>

        <div className="flex items-end">
          <button
            onClick={() => {
              setSelectedFloor('all');
              setSharingFilter('all');
              setAcFilter('all');
            }}
            className="w-full py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 font-semibold hover:bg-slate-200"
          >
            Reset Filters
          </button>
        </div>
      </div>

      {/* Rooms Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredRooms.map((room) => {
          const occupiedCount = room.beds.filter((b) => b.status === 'Occupied').length;
          const totalBedCount = room.beds.length;

          return (
            <div
              key={room.id}
              className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-xs hover:shadow-md transition-all p-5 space-y-4"
            >
              {/* Room Top Bar */}
              <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
                <div className="flex items-center space-x-2">
                  <div className="h-9 w-9 rounded-xl bg-indigo-50 dark:bg-indigo-950 flex items-center justify-center text-indigo-600 dark:text-indigo-400 font-bold text-sm">
                    {room.roomNumber}
                  </div>
                  <div>
                    <h3 className="font-bold text-sm text-slate-900 dark:text-white">Room {room.roomNumber}</h3>
                    <p className="text-[10px] text-slate-400">Floor {room.floorNumber} • {room.sharingType}</p>
                  </div>
                </div>

                <div className="flex items-center space-x-1.5 text-[10px] font-bold">
                  {room.isAc ? (
                    <span className="px-2 py-0.5 rounded-full bg-cyan-100 text-cyan-700 dark:bg-cyan-950 dark:text-cyan-300">
                      ❄️ AC
                    </span>
                  ) : (
                    <span className="px-2 py-0.5 rounded-full bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-400">
                      Non-AC
                    </span>
                  )}
                  {room.hasAttachedBathroom && (
                    <span className="px-2 py-0.5 rounded-full bg-purple-100 text-purple-700 dark:bg-purple-950 dark:text-purple-300">
                      🚿 Attached
                    </span>
                  )}
                </div>
              </div>

              {/* Beds Matrix */}
              <div className="space-y-2.5">
                <div className="flex items-center justify-between text-[11px] font-semibold text-slate-500">
                  <span>Beds Allocation ({occupiedCount}/{totalBedCount})</span>
                  <span>Rent: ₹{room.beds[0]?.monthlyRent.toLocaleString('en-IN')}/mo</span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {room.beds.map((bed) => (
                    <div
                      key={bed.id}
                      className={`p-2.5 rounded-xl border transition-all flex flex-col justify-between space-y-2 ${
                        bed.status === 'Occupied'
                          ? 'bg-emerald-50/60 dark:bg-emerald-950/20 border-emerald-200 dark:border-emerald-800'
                          : bed.status === 'Available'
                          ? 'bg-blue-50/60 dark:bg-blue-950/20 border-blue-200 dark:border-blue-800'
                          : 'bg-slate-100 dark:bg-slate-800 border-slate-200 dark:border-slate-700'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-xs text-slate-800 dark:text-slate-100">{bed.bedNumber}</span>
                        <span
                          className={`text-[9px] font-bold px-1.5 py-0.5 rounded ${
                            bed.status === 'Occupied'
                              ? 'bg-emerald-200 text-emerald-800'
                              : bed.status === 'Available'
                              ? 'bg-blue-200 text-blue-800'
                              : 'bg-slate-200 text-slate-700'
                          }`}
                        >
                          {bed.status}
                        </span>
                      </div>

                      {bed.status === 'Occupied' ? (
                        <div className="flex items-center space-x-2">
                          <img
                            src={bed.residentPhoto || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&q=80'}
                            alt={bed.residentName}
                            className="h-6 w-6 rounded-full object-cover"
                          />
                          <span className="text-[11px] font-semibold text-slate-800 dark:text-slate-200 truncate">
                            {bed.residentName}
                          </span>
                        </div>
                      ) : (
                        <p className="text-[10px] text-slate-400 italic">No resident assigned</p>
                      )}

                      {/* Action Button */}
                      <button
                        onClick={() => {
                          setActiveBedAction({ room, bed });
                          setActionType(bed.status === 'Occupied' ? 'release' : 'assign');
                        }}
                        className="w-full mt-1 py-1 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-[10px] font-bold text-slate-700 dark:text-slate-200 hover:bg-slate-50 transition-colors"
                      >
                        {bed.status === 'Occupied' ? 'Manage / Release' : 'Assign Bed'}
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Bed Action Modal */}
      {activeBedAction && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="w-full max-w-md bg-white dark:bg-slate-900 rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-800 p-6 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
              <div>
                <h3 className="font-bold text-base text-slate-900 dark:text-white">
                  Bed {activeBedAction.bed.bedNumber} Action
                </h3>
                <p className="text-xs text-slate-400">Room {activeBedAction.room.roomNumber}</p>
              </div>
              <button onClick={() => setActiveBedAction(null)} className="p-1 text-slate-400 hover:text-slate-600">
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="flex rounded-xl bg-slate-100 dark:bg-slate-800 p-1 text-xs font-semibold">
              <button
                onClick={() => setActionType('assign')}
                className={`flex-1 py-1.5 rounded-lg transition-all ${
                  actionType === 'assign' ? 'bg-white dark:bg-slate-900 text-indigo-600 shadow-xs' : 'text-slate-500'
                }`}
              >
                Assign Resident
              </button>
              <button
                onClick={() => setActionType('block')}
                className={`flex-1 py-1.5 rounded-lg transition-all ${
                  actionType === 'block' ? 'bg-white dark:bg-slate-900 text-amber-600 shadow-xs' : 'text-slate-500'
                }`}
              >
                Block Bed
              </button>
              <button
                onClick={() => setActionType('release')}
                className={`flex-1 py-1.5 rounded-lg transition-all ${
                  actionType === 'release' ? 'bg-white dark:bg-slate-900 text-emerald-600 shadow-xs' : 'text-slate-500'
                }`}
              >
                Release / Vacant
              </button>
            </div>

            <form onSubmit={handleBedActionSubmit} className="space-y-3 text-xs">
              {actionType === 'assign' && (
                <div>
                  <label className="block font-medium text-slate-600 dark:text-slate-400 mb-1">Resident Name</label>
                  <input
                    type="text"
                    value={newResidentName}
                    onChange={(e) => setNewResidentName(e.target.value)}
                    placeholder="Enter resident full name..."
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-slate-100"
                    required
                  />
                </div>
              )}

              {actionType === 'block' && (
                <p className="text-slate-500">This will mark Bed {activeBedAction.bed.bedNumber} as Blocked/Under Maintenance.</p>
              )}

              {actionType === 'release' && (
                <p className="text-slate-500">This will release Bed {activeBedAction.bed.bedNumber} back to Available status.</p>
              )}

              <div className="pt-3 flex justify-end space-x-2">
                <button
                  type="button"
                  onClick={() => setActiveBedAction(null)}
                  className="px-4 py-2 rounded-xl border border-slate-200 text-slate-600 font-medium hover:bg-slate-100"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold"
                >
                  Confirm Bed Update
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Add New Room Modal */}
      {showAddRoomModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="w-full max-w-md bg-white dark:bg-slate-900 rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-800 p-6 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
              <h3 className="font-bold text-base text-slate-900 dark:text-white">Add New Room</h3>
              <button onClick={() => setShowAddRoomModal(false)} className="p-1 text-slate-400 hover:text-slate-600">
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={(e) => { e.preventDefault(); setShowAddRoomModal(false); }} className="space-y-4 text-xs">
              <div>
                <label className="block font-medium text-slate-600 dark:text-slate-400 mb-1">Room Number</label>
                <input
                  type="text"
                  placeholder="e.g. 104"
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-slate-100"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-medium text-slate-600 dark:text-slate-400 mb-1">Floor Level</label>
                  <select className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-slate-100">
                    <option value="0">Basement</option>
                    <option value="1">Floor 1</option>
                    <option value="2">Floor 2</option>
                    <option value="3">Floor 3</option>
                  </select>
                </div>
                <div>
                  <label className="block font-medium text-slate-600 dark:text-slate-400 mb-1">Sharing Type</label>
                  <select className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-slate-100">
                    <option value="Single">Single</option>
                    <option value="Double">Double</option>
                    <option value="Triple">Triple</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-medium text-slate-600 dark:text-slate-400 mb-1">Base Rent (₹)</label>
                  <input
                    type="number"
                    placeholder="e.g. 15000"
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-slate-100"
                    required
                  />
                </div>
                <div className="flex items-center space-x-2 pt-5">
                  <input type="checkbox" id="isAc" className="rounded text-indigo-600 w-4 h-4" />
                  <label htmlFor="isAc" className="font-medium text-slate-600 dark:text-slate-400 cursor-pointer">AC Available</label>
                </div>
              </div>

              <div className="pt-3 flex justify-end space-x-2">
                <button
                  type="button"
                  onClick={() => setShowAddRoomModal(false)}
                  className="px-4 py-2 rounded-xl border border-slate-200 text-slate-600 font-medium hover:bg-slate-100"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold"
                >
                  Save Room
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
