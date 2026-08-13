import React, { useState } from 'react';
import {
  Megaphone,
  Plus,
  Send,
  MessageSquare,
  Mail,
  Smartphone,
  CheckCircle2,
  Calendar,
  Building2,
} from 'lucide-react';
import { Notice } from '../../types';

interface NoticeBoardViewProps {
  notices: Notice[];
  selectedPropertyId: string;
  onAddNotice: (n: Partial<Notice>) => void;
}

export const NoticeBoardView: React.FC<NoticeBoardViewProps> = ({
  notices,
  selectedPropertyId,
  onAddNotice,
}) => {
  const [showAddModal, setShowAddModal] = useState(false);
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [category, setCategory] = useState<'Maintenance' | 'Policy' | 'Event' | 'General'>('General');

  // Channels
  const [sendSms, setSendSms] = useState(true);
  const [sendWhatsapp, setSendWhatsapp] = useState(true);
  const [sendEmail, setSendEmail] = useState(true);
  const [sendPush, setSendPush] = useState(true);

  const filteredNotices = notices.filter(
    (n) => selectedPropertyId === 'all' || n.propertyId === selectedPropertyId
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onAddNotice({
      title: title || 'Important PG Notice',
      content: content || 'Please adhere to property guidelines.',
      category,
      propertyId: selectedPropertyId === 'all' ? 'prop-1' : selectedPropertyId,
      propertyName: 'Skyline Elite Boys PG',
      postedDate: new Date().toISOString().split('T')[0],
      channels: { sms: sendSms, whatsapp: sendWhatsapp, email: sendEmail, push: sendPush },
    });
    setShowAddModal(false);
    setTitle('');
    setContent('');
  };

  return (
    <div className="space-y-6 pb-8 animate-in fade-in duration-200">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold text-slate-900 dark:text-white">Notice Board & Broadcast Dispatch</h1>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Publish announcements with instant multi-channel delivery (WhatsApp, SMS, Email & App Push).
          </p>
        </div>

        <button
          onClick={() => setShowAddModal(true)}
          className="px-4 py-2 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 text-white text-xs font-semibold shadow-md flex items-center space-x-1.5 self-start sm:self-auto"
        >
          <Plus className="h-4 w-4" />
          <span>Publish New Notice</span>
        </button>
      </div>

      {/* Notices Feed */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filteredNotices.map((n) => (
          <div
            key={n.id}
            className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-xs space-y-3"
          >
            <div className="flex items-center justify-between">
              <span
                className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                  n.category === 'Maintenance'
                    ? 'bg-amber-100 text-amber-800'
                    : n.category === 'Policy'
                    ? 'bg-rose-100 text-rose-800'
                    : 'bg-indigo-100 text-indigo-800'
                }`}
              >
                {n.category}
              </span>
              <span className="text-[10px] text-slate-400">{n.postedDate}</span>
            </div>

            <div>
              <h3 className="font-bold text-base text-slate-900 dark:text-white">{n.title}</h3>
              <p className="text-xs text-slate-600 dark:text-slate-300 mt-1 leading-relaxed">{n.content}</p>
            </div>

            <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-[11px] text-slate-400">
              <span>{n.propertyName}</span>
              <div className="flex items-center space-x-2 text-emerald-600 font-semibold">
                <span>Broadcast Delivered via WhatsApp & App</span>
                <CheckCircle2 className="h-3.5 w-3.5" />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Add Notice Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="w-full max-w-lg bg-white dark:bg-slate-900 rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-800 p-6 space-y-4">
            <h3 className="font-bold text-base text-slate-900 dark:text-white border-b pb-2">Broadcast Notice</h3>

            <form onSubmit={handleSubmit} className="space-y-3 text-xs">
              <div>
                <label className="block font-medium text-slate-600 dark:text-slate-400 mb-1">Title</label>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g. Scheduled Generator Maintenance"
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-slate-100"
                  required
                />
              </div>

              <div>
                <label className="block font-medium text-slate-600 dark:text-slate-400 mb-1">Notice Category</label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value as any)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-slate-100"
                >
                  <option value="General">General</option>
                  <option value="Maintenance">Maintenance</option>
                  <option value="Policy">Policy Update</option>
                  <option value="Event">Community Event</option>
                </select>
              </div>

              <div>
                <label className="block font-medium text-slate-600 dark:text-slate-400 mb-1">Content / Body</label>
                <textarea
                  rows={4}
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  placeholder="Type full notice text..."
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-slate-100"
                  required
                />
              </div>

              {/* Multi Channel Toggles */}
              <div className="space-y-2 pt-1">
                <span className="font-bold text-slate-700 dark:text-slate-300 block">Dispatch Channels:</span>
                <div className="grid grid-cols-2 gap-2 text-xs">
                  <label className="flex items-center space-x-2 p-2 rounded-xl bg-slate-50 dark:bg-slate-800 cursor-pointer">
                    <input type="checkbox" checked={sendWhatsapp} onChange={(e) => setSendWhatsapp(e.target.checked)} />
                    <span className="font-semibold text-slate-800 dark:text-slate-200">WhatsApp Broadcast</span>
                  </label>
                  <label className="flex items-center space-x-2 p-2 rounded-xl bg-slate-50 dark:bg-slate-800 cursor-pointer">
                    <input type="checkbox" checked={sendPush} onChange={(e) => setSendPush(e.target.checked)} />
                    <span className="font-semibold text-slate-800 dark:text-slate-200">App Push Notification</span>
                  </label>
                  <label className="flex items-center space-x-2 p-2 rounded-xl bg-slate-50 dark:bg-slate-800 cursor-pointer">
                    <input type="checkbox" checked={sendSms} onChange={(e) => setSendSms(e.target.checked)} />
                    <span className="font-semibold text-slate-800 dark:text-slate-200">SMS Gateways</span>
                  </label>
                  <label className="flex items-center space-x-2 p-2 rounded-xl bg-slate-50 dark:bg-slate-800 cursor-pointer">
                    <input type="checkbox" checked={sendEmail} onChange={(e) => setSendEmail(e.target.checked)} />
                    <span className="font-semibold text-slate-800 dark:text-slate-200">Email Digest</span>
                  </label>
                </div>
              </div>

              <div className="pt-3 flex justify-end space-x-2">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="px-4 py-2 rounded-xl border text-slate-600 font-medium"
                >
                  Cancel
                </button>
                <button type="submit" className="px-5 py-2 rounded-xl bg-indigo-600 text-white font-semibold flex items-center space-x-1">
                  <Send className="h-3.5 w-3.5" />
                  <span>Broadcast Now</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
