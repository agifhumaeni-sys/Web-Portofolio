import { Suspense } from "react";
import Link from "next/link";
import { prisma } from "@/lib/prisma";

const KEBUTUHAN_LABEL: Record<string, string> = {
  "custom-furniture": "Custom Furniture Lab (Island & Wall Bench)",
  "fume-hood": "Fume Hood / Lemari Asam Rekayasa",
  bsc: "Biosafety Cabinet (BSC) & Cleanroom LAF",
  "chemical-storage": "Flammable & Corrosive Storage Cabinet",
  ductwork: "Ducting, Scrubber & Exhaust Airflow System",
  "service-maintenance": "Maintenance, Relokasi & Sertifikasi Kalibrasi",
  lainnya: "Lainnya",
};

function formatWhatsAppLink(
  rawPhone: string,
  nama: string,
  perusahaan: string,
) {
  const digits = rawPhone.replace(/\D/g, "");
  const normalized = digits.startsWith("0") ? `62${digits.slice(1)}` : digits;
  const text = encodeURIComponent(
    `Halo ${nama} (${perusahaan}), kami dari tim teknis ingin menindaklanjuti inquiry laboratorium Anda.`,
  );
  return `https://wa.me/${normalized}?text=${text}`;
}

async function ContactsTable() {
  const contacts = await prisma.contact.findMany({
    orderBy: { createdAt: "desc" },
  });

  if (contacts.length === 0) {
    return (
      <div className="rounded-xl border border-dashed border-slate-300 bg-slate-50 p-10 text-center text-sm text-slate-500">
        Belum ada data masuk dari Contact Form.
      </div>
    );
  }

  return (
    <div className="w-full min-w-0 overflow-x-auto rounded-xl border border-slate-200 bg-white">
      <table className="w-full table-fixed text-left border-collapse text-sm">
        <colgroup>
          <col className="w-[95px]" />
          <col className="w-[17%]" />
          <col className="w-[20%]" />
          <col className="w-[18%]" />
          <col className="w-[23%]" />
          <col className="w-[130px]" />
        </colgroup>
        <thead>
          <tr className="border-b border-slate-200 bg-slate-50 text-[11px] uppercase tracking-wider text-slate-600">
            <th className="py-3 px-3">Tanggal</th>
            <th className="py-3 px-3">Pengirim</th>
            <th className="py-3 px-3">Kontak</th>
            <th className="py-3 px-3">Klasifikasi</th>
            <th className="py-3 px-3">Pesan</th>
            <th className="py-3 px-3">Denah</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100 align-top">
          {contacts.map((item) => (
            <tr key={item.id} className="hover:bg-slate-50/70">
              <td className="py-3 px-3 text-xs text-slate-500 whitespace-nowrap">
                {new Date(item.createdAt).toLocaleDateString("id-ID", {
                  day: "2-digit",
                  month: "short",
                  year: "numeric",
                })}
              </td>
              <td className="py-3 px-3 min-w-0">
                <div
                  className="font-semibold text-slate-900 truncate"
                  title={item.name}
                >
                  {item.name}
                </div>
                <div
                  className="text-xs text-slate-600 mt-0.5 truncate"
                  title={item.perusahaan}
                >
                  {item.perusahaan}
                </div>
              </td>
              <td className="py-3 px-3 min-w-0 space-y-1 text-xs">
                <div className="text-slate-700 break-all">{item.email}</div>
                <a
                  href={formatWhatsAppLink(
                    item.whatsapp,
                    item.name,
                    item.perusahaan,
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-medium text-emerald-700 hover:underline truncate max-w-full"
                >
                  WA: {item.whatsapp} ↗
                </a>
              </td>
              <td className="py-3 px-3 min-w-0">
                {item.kebutuhan ? (
                  <span className="inline-block rounded-md bg-orange-50 border border-orange-200 px-2 py-1 text-xs font-medium text-orange-800 leading-snug break-words">
                    {KEBUTUHAN_LABEL[item.kebutuhan] ?? item.kebutuhan}
                  </span>
                ) : (
                  <span className="text-xs text-slate-400">-</span>
                )}
              </td>
              <td className="py-3 px-3 min-w-0 text-slate-700">
                <p className="line-clamp-3 break-words" title={item.message}>
                  {item.message}
                </p>
              </td>
              <td className="py-3 px-3 min-w-0">
                {item.denahUrl ? (
                  <Link
                    href={item.denahUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 rounded-md border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-800 hover:bg-slate-100 max-w-full"
                  >
                    <span className="shrink-0">Buka</span>
                    <span className="text-slate-400 truncate">
                      ({item.denahName ?? "denah"})
                    </span>
                  </Link>
                ) : (
                  <span className="text-xs text-slate-400">Tidak ada</span>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function AdminContactsPage() {
  return (
    <div>
      <Suspense
        fallback={<div className="w-full min-w-0">Memuat data inquiry...</div>}
      >
        <ContactsTable />
      </Suspense>
    </div>
  );
}
