"use client";

import { useState } from "react";
import { CheckCircle2, Save } from "lucide-react";

const inputClass =
  "w-full px-4 py-3 bg-midnight border border-border/50 rounded-xl text-pearl placeholder:text-pearl-muted/50 focus:outline-none focus:border-velvet transition-colors";

const labelClass = "block text-sm font-medium text-pearl-muted mb-2";

export function SettingsForm() {
  const [saved, setSaved] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSaved(true);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      {saved && (
        <div
          role="status"
          className="flex items-center gap-3 bg-velvet/10 border border-velvet/30 text-pearl rounded-2xl px-5 py-4 text-sm"
        >
          <CheckCircle2 className="h-5 w-5 text-velvet flex-shrink-0" />
          Your preferences have been saved.
        </div>
      )}

      <div className="bg-midnight-soft/50 border border-border/50 rounded-2xl p-6 lg:p-8">
        <h2 className="headline text-2xl mb-6">Profile Information</h2>
        <div className="grid sm:grid-cols-2 gap-5">
          <div>
            <label htmlFor="settings-first-name" className={labelClass}>
              First name
            </label>
            <input
              id="settings-first-name"
              type="text"
              placeholder="First name"
              className={inputClass}
            />
          </div>
          <div>
            <label htmlFor="settings-last-name" className={labelClass}>
              Last name
            </label>
            <input
              id="settings-last-name"
              type="text"
              placeholder="Last name"
              className={inputClass}
            />
          </div>
          <div>
            <label htmlFor="settings-email" className={labelClass}>
              Email address
            </label>
            <input
              id="settings-email"
              type="email"
              placeholder="name@domain.com"
              className={inputClass}
            />
          </div>
          <div>
            <label htmlFor="settings-phone" className={labelClass}>
              Phone number
            </label>
            <input
              id="settings-phone"
              type="tel"
              placeholder="+966 5X XXX XXXX"
              className={inputClass}
            />
          </div>
        </div>
      </div>

      <div className="bg-midnight-soft/50 border border-border/50 rounded-2xl p-6 lg:p-8">
        <h2 className="headline text-2xl mb-2">Password</h2>
        <p className="text-sm text-pearl-muted mb-6">
          Leave blank if you do not wish to change your password.
        </p>
        <div className="grid sm:grid-cols-2 gap-5">
          <div className="sm:col-span-2">
            <label htmlFor="settings-current-password" className={labelClass}>
              Current password
            </label>
            <input
              id="settings-current-password"
              type="password"
              autoComplete="current-password"
              placeholder="••••••••"
              className={inputClass}
            />
          </div>
          <div>
            <label htmlFor="settings-new-password" className={labelClass}>
              New password
            </label>
            <input
              id="settings-new-password"
              type="password"
              autoComplete="new-password"
              placeholder="••••••••"
              className={inputClass}
            />
          </div>
          <div>
            <label htmlFor="settings-confirm-password" className={labelClass}>
              Confirm new password
            </label>
            <input
              id="settings-confirm-password"
              type="password"
              autoComplete="new-password"
              placeholder="••••••••"
              className={inputClass}
            />
          </div>
        </div>
      </div>

      <div className="bg-midnight-soft/50 border border-border/50 rounded-2xl p-6 lg:p-8">
        <h2 className="headline text-2xl mb-6">Communication Preferences</h2>
        <div className="space-y-4">
          <label className="flex items-start gap-3 cursor-pointer">
            <input
              type="checkbox"
              defaultChecked
              className="mt-1 h-4 w-4 rounded border-border accent-velvet"
            />
            <span>
              <span className="block text-sm font-medium text-pearl">Order updates</span>
              <span className="block text-xs text-pearl-muted mt-0.5">
                Receive email notifications about your orders and deliveries.
              </span>
            </span>
          </label>
          <label className="flex items-start gap-3 cursor-pointer">
            <input
              type="checkbox"
              defaultChecked
              className="mt-1 h-4 w-4 rounded border-border accent-velvet"
            />
            <span>
              <span className="block text-sm font-medium text-pearl">The Velvet Circle</span>
              <span className="block text-xs text-pearl-muted mt-0.5">
                Early access to new collections, private sales, and styling inspiration.
              </span>
            </span>
          </label>
          <label className="flex items-start gap-3 cursor-pointer">
            <input
              type="checkbox"
              className="mt-1 h-4 w-4 rounded border-border accent-velvet"
            />
            <span>
              <span className="block text-sm font-medium text-pearl">SMS offers</span>
              <span className="block text-xs text-pearl-muted mt-0.5">
                Occasional promotional messages sent to your mobile number.
              </span>
            </span>
          </label>
        </div>
      </div>

      <div className="flex justify-end">
        <button type="submit" className="btn btn--primary">
          <Save className="h-4 w-4 mr-2" />
          Save Changes
        </button>
      </div>
    </form>
  );
}
