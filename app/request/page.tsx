"use client";

import { useState } from "react";

export default function RequestPage() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: "",
    phone: "",
    city: "",
    hours: "",
    details: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In real version: send to API / WhatsApp / email
    console.log("Request:", form);
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="max-w-md mx-auto mt-20 p-6 bg-white rounded-xl shadow text-center">
        <h2 className="text-2xl font-bold mb-4">Cererea a fost trimisă!</h2>
        <p className="text-gray-600">
          Te contactăm în curând. Între timp, poți să ne scrii pe WhatsApp pentru răspuns mai rapid.
        </p>
      </div>
    );
  }

  return (
    <div className="max-w-md mx-auto mt-12 p-6 bg-white rounded-xl shadow">
      <h1 className="text-2xl font-bold mb-6">Cere îngrijire</h1>
      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          required
          placeholder="Numele tău"
          className="w-full border rounded-lg px-3 py-2"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
        />
        <input
          required
          placeholder="Telefon"
          className="w-full border rounded-lg px-3 py-2"
          value={form.phone}
          onChange={(e) => setForm({ ...form, phone: e.target.value })}
        />
        <input
          required
          placeholder="Oraș / Județ"
          className="w-full border rounded-lg px-3 py-2"
          value={form.city}
          onChange={(e) => setForm({ ...form, city: e.target.value })}
        />
        <input
          placeholder="Ore pe săptămână (ex: 20)"
          className="w-full border rounded-lg px-3 py-2"
          value={form.hours}
          onChange={(e) => setForm({ ...form, hours: e.target.value })}
        />
        <textarea
          placeholder="Detalii (stare de sănătate, cerințe speciale...)"
          rows={4}
          className="w-full border rounded-lg px-3 py-2"
          value={form.details}
          onChange={(e) => setForm({ ...form, details: e.target.value })}
        />
        <button type="submit" className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700">
          Trimite cererea
        </button>
      </form>
    </div>
  );
}
