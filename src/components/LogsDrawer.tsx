import React, { useState } from 'react';
import { BrevoEmailLog, DiscordWebhookLog } from '../types';
import { Mail, Bell, X, ExternalLink, Send, Check } from 'lucide-react';

interface LogsDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  brevoLogs: BrevoEmailLog[];
  discordLogs: DiscordWebhookLog[];
}

export const LogsDrawer: React.FC<LogsDrawerProps> = ({
  isOpen,
  onClose,
  brevoLogs,
  discordLogs
}) => {
  const [activeTab, setActiveTab] = useState<'brevo' | 'discord'>('brevo');

  if (!isOpen) return null;

  return (
    <div className="fixed inset-y-0 right-0 z-50 w-full max-w-md bg-white shadow-2xl border-l border-slate-200 flex flex-col">
      {/* Drawer Header */}
      <div className="p-4 border-b border-slate-200 flex items-center justify-between bg-slate-50">
        <div>
          <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
            <Send className="w-4 h-4 text-emerald-600" /> API Integration Live-Monitor
          </h3>
          <p className="text-[11px] text-slate-500">
            Echtzeit-Protokoll der Brevo REST API & Discord Webhook Dispatches
          </p>
        </div>
        <button
          onClick={onClose}
          className="p-1 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-200/50"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Tab Switcher */}
      <div className="flex border-b border-slate-200 bg-white text-xs font-bold">
        <button
          onClick={() => setActiveTab('brevo')}
          className={`flex-1 py-3 text-center border-b-2 flex items-center justify-center gap-1.5 transition-colors ${
            activeTab === 'brevo'
              ? 'border-emerald-600 text-emerald-600 bg-emerald-50/30'
              : 'border-transparent text-slate-500 hover:text-slate-800'
          }`}
        >
          <Mail className="w-3.5 h-3.5" />
          <span>Brevo E-Mails ({brevoLogs.length})</span>
        </button>
        <button
          onClick={() => setActiveTab('discord')}
          className={`flex-1 py-3 text-center border-b-2 flex items-center justify-center gap-1.5 transition-colors ${
            activeTab === 'discord'
              ? 'border-indigo-600 text-indigo-600 bg-indigo-50/30'
              : 'border-transparent text-slate-500 hover:text-slate-800'
          }`}
        >
          <i className="fa-brands fa-discord text-sm"></i>
          <span>Discord Webhooks ({discordLogs.length})</span>
        </button>
      </div>

      {/* Content Area */}
      <div className="flex-1 overflow-y-auto p-4 space-y-3">
        {activeTab === 'brevo' ? (
          brevoLogs.length === 0 ? (
            <div className="py-12 text-center text-xs text-slate-400">
              Noch keine ausgehenden Brevo E-Mails protokolliert.
            </div>
          ) : (
            brevoLogs.map((log) => (
              <div
                key={log.id}
                className="p-3.5 rounded-xl border border-slate-200 bg-slate-50 text-xs space-y-2"
              >
                <div className="flex items-center justify-between text-[11px] text-slate-400">
                  <span className="font-mono">{log.timestamp}</span>
                  <span className="px-2 py-0.5 rounded bg-emerald-100 text-emerald-800 font-bold uppercase text-[10px]">
                    {log.type}
                  </span>
                </div>
                <div className="font-bold text-slate-900">{log.subject}</div>
                <div className="text-[11px] text-slate-600">
                  Empfänger: <strong>{log.recipientName}</strong> &lt;{log.recipientEmail}&gt;
                </div>
                <div 
                  className="p-2.5 bg-white rounded-lg border border-slate-200 text-slate-700 text-[11px]"
                  dangerouslySetInnerHTML={{ __html: log.htmlPreview }}
                />
              </div>
            ))
          )
        ) : (
          discordLogs.length === 0 ? (
            <div className="py-12 text-center text-xs text-slate-400">
              Noch keine Discord Webhooks abgesetzt. Schalte eine Mod im Admin-Panel frei!
            </div>
          ) : (
            discordLogs.map((wh) => (
              <div
                key={wh.id}
                className="p-3.5 rounded-xl border border-indigo-200 bg-indigo-50/40 text-xs space-y-2.5"
              >
                <div className="flex items-center justify-between text-[11px] text-slate-400">
                  <span className="font-mono">{wh.timestamp}</span>
                  <span className="px-2 py-0.5 rounded bg-indigo-100 text-indigo-800 font-bold text-[10px]">
                    POSTED TO DISCORD
                  </span>
                </div>

                <div className="bg-[#313338] text-white p-3.5 rounded-xl shadow-xs space-y-2 border-l-4 border-emerald-500">
                  <div className="font-bold text-sm text-emerald-400">{wh.title}</div>
                  <p className="text-slate-300 text-xs">{wh.description}</p>
                  
                  {wh.fields && (
                    <div className="grid grid-cols-2 gap-2 pt-2 border-t border-slate-700/60 text-[11px]">
                      {wh.fields.map((f, i) => (
                        <div key={i}>
                          <div className="text-slate-400 uppercase text-[9px] font-bold">{f.name}</div>
                          <div className="text-slate-200 font-semibold">{f.value}</div>
                        </div>
                      ))}
                    </div>
                  )}

                  {wh.imageUrl && (
                    <div className="mt-2 rounded-lg overflow-hidden h-28 bg-slate-900">
                      <img src={wh.imageUrl} alt="Mod" className="w-full h-full object-cover" />
                    </div>
                  )}
                </div>
              </div>
            ))
          )
        )}
      </div>

      <div className="p-3 border-t border-slate-200 bg-slate-50 text-[11px] text-slate-400 text-center">
        CloudPit easyname Shared Hosting Ready · PHP 8.x + cURL
      </div>
    </div>
  );
};
