"use client";

import { useState } from "react";
import { MapPin, Plus, Trash2 } from "lucide-react";

interface Address {
  id: string;
  label: string;
  fullName: string;
  line: string;
  city: string;
  postalCode: string;
  phone: string;
  isDefault?: boolean;
}

const INITIAL_ADDRESSES: Address[] = [
  {
    id: "addr-1",
    label: "Home",
    fullName: "Guest Customer",
    line: "123 Fashion Avenue, Al Olaya",
    city: "Riyadh",
    postalCode: "12211",
    phone: "+966 50 000 0000",
    isDefault: true,
  },
];

const inputClass =
  "w-full px-4 py-3 bg-midnight border border-border/50 rounded-xl text-pearl placeholder:text-pearl-muted/50 focus:outline-none focus:border-velvet transition-colors";

const labelClass = "block text-sm font-medium text-pearl-muted mb-2";

export function AddressesContent() {
  const [addresses, setAddresses] = useState<Address[]>(INITIAL_ADDRESSES);
  const [showForm, setShowForm] = useState(false);

  const handleAdd = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const newAddress: Address = {
      id: `addr-${Date.now()}`,
      label: String(form.get("label") || "Address"),
      fullName: String(form.get("fullName") || ""),
      line: String(form.get("line") || ""),
      city: String(form.get("city") || ""),
      postalCode: String(form.get("postalCode") || ""),
      phone: String(form.get("phone") || ""),
      isDefault: addresses.length === 0,
    };
    setAddresses((prev) => [...prev, newAddress]);
    setShowForm(false);
  };

  const handleRemove = (id: string) => {
    setAddresses((prev) => {
      const next = prev.filter((a) => a.id !== id);
      if (next.length > 0 && !next.some((a) => a.isDefault)) {
        next[0] = { ...next[0], isDefault: true };
      }
      return next;
    });
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="headline text-2xl">Saved Addresses</h2>
          <p className="text-sm text-pearl-muted mt-1">
            Manage where your orders are delivered.
          </p>
        </div>
        <button onClick={() => setShowForm((v) => !v)} className="btn btn--primary btn--small">
          <Plus className="h-4 w-4 mr-1" />
          {showForm ? "Cancel" : "Add New Address"}
        </button>
      </div>

      {showForm && (
        <form
          onSubmit={handleAdd}
          className="bg-midnight-soft/50 border border-border/50 rounded-2xl p-6 lg:p-8"
        >
          <h3 className="headline text-xl mb-6">New Address</h3>
          <div className="grid sm:grid-cols-2 gap-5">
            <div>
              <label htmlFor="addr-label" className={labelClass}>
                Label
              </label>
              <input
                id="addr-label"
                name="label"
                type="text"
                required
                placeholder="Home, Work, etc."
                className={inputClass}
              />
            </div>
            <div>
              <label htmlFor="addr-name" className={labelClass}>
                Full name
              </label>
              <input
                id="addr-name"
                name="fullName"
                type="text"
                required
                placeholder="Full name"
                className={inputClass}
              />
            </div>
            <div className="sm:col-span-2">
              <label htmlFor="addr-line" className={labelClass}>
                Street address
              </label>
              <input
                id="addr-line"
                name="line"
                type="text"
                required
                placeholder="Street address, building, apartment"
                className={inputClass}
              />
            </div>
            <div>
              <label htmlFor="addr-city" className={labelClass}>
                City
              </label>
              <input
                id="addr-city"
                name="city"
                type="text"
                required
                placeholder="City"
                className={inputClass}
              />
            </div>
            <div>
              <label htmlFor="addr-postal" className={labelClass}>
                Postal code
              </label>
              <input
                id="addr-postal"
                name="postalCode"
                type="text"
                required
                placeholder="Postal code"
                className={inputClass}
              />
            </div>
            <div className="sm:col-span-2">
              <label htmlFor="addr-phone" className={labelClass}>
                Phone number
              </label>
              <input
                id="addr-phone"
                name="phone"
                type="tel"
                required
                placeholder="+966 5X XXX XXXX"
                className={inputClass}
              />
            </div>
          </div>
          <button type="submit" className="btn btn--primary mt-6">
            Save Address
          </button>
        </form>
      )}

      {addresses.length === 0 ? (
        <div className="bg-midnight-soft/50 border border-border/50 rounded-2xl p-12 text-center">
          <div className="w-16 h-16 rounded-full bg-velvet/10 flex items-center justify-center mx-auto mb-6">
            <MapPin className="h-8 w-8 text-velvet" />
          </div>
          <h3 className="headline text-2xl mb-2">No saved addresses</h3>
          <p className="text-pearl-muted">
            Add an address to make checkout faster next time.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {addresses.map((address) => (
            <div
              key={address.id}
              className="bg-midnight-soft/50 border border-border/50 rounded-2xl p-6 flex flex-col"
            >
              <div className="flex items-start justify-between gap-4 mb-4">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-medium uppercase tracking-wider text-velvet-light">
                    {address.label}
                  </span>
                  {address.isDefault && (
                    <span className="text-[10px] font-semibold uppercase tracking-wider bg-velvet/15 text-velvet-light px-2 py-0.5 rounded-full">
                      Default
                    </span>
                  )}
                </div>
                <button
                  onClick={() => handleRemove(address.id)}
                  className="text-pearl-muted hover:text-velvet transition-colors"
                  aria-label={`Remove ${address.label} address`}
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
              <p className="font-medium text-pearl">{address.fullName}</p>
              <p className="text-sm text-pearl-muted mt-1">{address.line}</p>
              <p className="text-sm text-pearl-muted">
                {address.city} {address.postalCode}
              </p>
              <p className="text-sm text-pearl-muted mt-2">{address.phone}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
