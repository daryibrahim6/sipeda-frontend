'use client';

import { useState } from 'react';
import type { PencatatanDonor, BloodType, StatusDonor } from '@/lib/types';
import {
    Loader2, Check, X, AlertTriangle, Trash2, Edit3,
} from 'lucide-react';

const GOLDAR_OPTIONS: (BloodType | 'Tidak Tahu')[] = [
    'A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-', 'Tidak Tahu',
];

const STATUS_OPTIONS: { value: StatusDonor; label: string; icon: typeof Check; color: string }[] = [
    { value: 'berhasil', label: 'Berhasil', icon: Check, color: 'bg-green-600 hover:bg-green-700 border-green-600' },
    { value: 'gagal', label: 'Gagal', icon: X, color: 'bg-red-600 hover:bg-red-700 border-red-600' },
    { value: 'tidak_memenuhi_syarat', label: 'Tidak Memenuhi Syarat', icon: AlertTriangle, color: 'bg-yellow-600 hover:bg-yellow-700 border-yellow-600' },
];

const STATUS_BADGE: Record<StatusDonor, string> = {
    berhasil: 'bg-green-500/10 text-green-400 border-green-500/20',
    gagal: 'bg-red-500/10 text-red-400 border-red-500/20',
    tidak_memenuhi_syarat: 'bg-yellow-500/10 text-yellow-400 border-yellow-500/20',
};
const STATUS_LABEL: Record<StatusDonor, string> = {
    berhasil: 'Berhasil',
    gagal: 'Gagal',
    tidak_memenuhi_syarat: 'Tidak Memenuhi Syarat',
};

type PencatatanListProps = {
    pencatatan: PencatatanDonor[];
    loading: boolean;
    onUpdate: (id: number, data: {
        nama_pendonor: string;
        golongan_darah: BloodType | 'Tidak Tahu';
        status_donor: StatusDonor;
        catatan?: string;
    }) => Promise<unknown>;
    onDelete: (id: number) => Promise<unknown>;
    onRefresh: () => void;
};

export function PencatatanList({ pencatatan, loading, onUpdate, onDelete, onRefresh }: PencatatanListProps) {
    const [editingId, setEditingId] = useState<number | null>(null);
    const [deleteId, setDeleteId] = useState<number | null>(null);
    const [deleting, setDeleting] = useState(false);
    const [editForm, setEditForm] = useState({
        nama_pendonor: '',
        golongan_darah: 'Tidak Tahu' as BloodType | 'Tidak Tahu',
        status_donor: 'berhasil' as StatusDonor,
        catatan: '',
    });
    const [editSaving, setEditSaving] = useState(false);

    function startEdit(p: PencatatanDonor) {
        setEditingId(p.id);
        setEditForm({
            nama_pendonor: p.nama_pendonor,
            golongan_darah: p.golongan_darah as BloodType | 'Tidak Tahu',
            status_donor: p.status_donor,
            catatan: p.catatan ?? '',
        });
    }

    async function handleEditSave() {
        if (!editingId) return;
        setEditSaving(true);
        try {
            await onUpdate(editingId, {
                nama_pendonor: editForm.nama_pendonor.trim(),
                golongan_darah: editForm.golongan_darah,
                status_donor: editForm.status_donor,
                catatan: editForm.catatan.trim() || undefined,
            });
            setEditingId(null);
            onRefresh();
        } catch { /* handled by parent */ }
        setEditSaving(false);
    }

    async function handleDelete(id: number) {
        setDeleting(true);
        try {
            await onDelete(id);
            setDeleteId(null);
            onRefresh();
        } catch { /* handled by parent */ }
        setDeleting(false);
    }

    return (
        <div>
            <h3 className="text-xs font-bold text-[var(--color-text-secondary)] uppercase tracking-wide mb-2 mt-2">
                Pencatatan ({pencatatan.length})
            </h3>

            {loading ? (
                <div className="flex items-center justify-center py-8">
                    <Loader2 className="w-5 h-5 text-[var(--color-primary)] animate-spin" />
                </div>
            ) : pencatatan.length === 0 ? (
                <div className="bg-white rounded-2xl shadow-[var(--shadow-card)] border border-[var(--color-border-muted)] p-8 text-center text-sm font-medium text-[var(--color-text-muted)]">
                    Belum ada pencatatan untuk jadwal ini.
                </div>
            ) : (
                <div className="space-y-2">
                    {pencatatan.map((p, idx) => (
                        <div key={p.id}>
                            {editingId === p.id ? (
                                <div className="bg-[var(--color-primary-subtle)] rounded-2xl border border-red-200 p-4 space-y-3 shadow-[var(--shadow-card)]">
                                    <div className="flex items-center justify-between">
                                        <span className="text-xs font-bold text-[var(--color-primary)] flex items-center gap-1.5">
                                            <Edit3 className="w-4 h-4" /> Edit Pencatatan
                                        </span>
                                        <button onClick={() => setEditingId(null)} className="p-2 text-[var(--color-text-muted)] hover:text-[var(--color-text-primary)] bg-white rounded-md shadow-[var(--shadow-card)]">
                                            <X className="w-4 h-4" />
                                        </button>
                                    </div>
                                    <input
                                        type="text"
                                        value={editForm.nama_pendonor}
                                        onChange={e => setEditForm(f => ({ ...f, nama_pendonor: e.target.value }))}
                                        className="w-full px-4 py-3 bg-white border-2 border-[var(--color-border-muted)] rounded-xl text-sm font-bold text-[var(--color-text-primary)] focus:outline-none focus:ring-4 focus:ring-red-500/10 focus:border-[var(--color-primary)] transition-all"
                                    />
                                    <div className="grid grid-cols-5 gap-1.5">
                                        {GOLDAR_OPTIONS.map(g => (
                                            <button
                                                key={g}
                                                type="button"
                                                onClick={() => setEditForm(f => ({ ...f, golongan_darah: g }))}
                                                className={`py-2 rounded-lg text-[10px] font-bold border-2 transition-all ${editForm.golongan_darah === g
                                                    ? 'bg-[var(--color-primary)] border-[var(--color-primary)] text-white shadow-[var(--shadow-card)]'
                                                    : 'bg-white border-[var(--color-border-muted)] text-[var(--color-text-muted)] hover:text-[var(--color-text-primary)] hover:border-[var(--color-border)]'
                                                    } ${g === 'Tidak Tahu' ? 'col-span-2' : ''}`}
                                            >
                                                {g}
                                            </button>
                                        ))}
                                    </div>
                                    <div className="grid grid-cols-3 gap-1.5">
                                        {STATUS_OPTIONS.map(s => (
                                            <button
                                                key={s.value}
                                                type="button"
                                                onClick={() => setEditForm(f => ({ ...f, status_donor: s.value }))}
                                                className={`py-2 rounded-lg text-[10px] font-bold border-2 transition-all flex items-center justify-center gap-1 ${editForm.status_donor === s.value
                                                    ? `${s.color.replace('hover:bg', 'text-white border')} text-white shadow-[var(--shadow-card)]`
                                                    : 'bg-white border-[var(--color-border-muted)] text-[var(--color-text-muted)] hover:text-[var(--color-text-primary)] hover:border-[var(--color-border)]'
                                                    }`}
                                            >
                                                <s.icon className="w-3.5 h-3.5" />{s.label}
                                            </button>
                                        ))}
                                    </div>
                                    <textarea
                                        value={editForm.catatan}
                                        onChange={e => setEditForm(f => ({ ...f, catatan: e.target.value }))}
                                        rows={2}
                                        placeholder="Catatan..."
                                        className="w-full px-4 py-2 bg-white border-2 border-[var(--color-border-muted)] rounded-xl text-xs font-medium text-[var(--color-text-primary)] placeholder:text-[var(--color-text-muted)] focus:outline-none focus:ring-4 focus:ring-red-500/10 focus:border-[var(--color-primary)] transition-all resize-none"
                                    />
                                    <button
                                        onClick={handleEditSave}
                                        disabled={editSaving || !editForm.nama_pendonor.trim()}
                                        className="w-full py-3 bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 disabled:from-[var(--color-border-muted)] disabled:to-[var(--color-border-muted)] text-white text-xs font-bold rounded-xl flex items-center justify-center gap-2 transition-all shadow-lg shadow-red-600/20 active:scale-95"
                                    >
                                        {editSaving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Check className="w-4 h-4" />}
                                        {editSaving ? 'Menyimpan...' : 'Simpan Perubahan'}
                                    </button>
                                </div>
                            ) : (
                                <div className="bg-white rounded-2xl shadow-[var(--shadow-card)] border border-[var(--color-border-muted)] px-4 py-3.5 flex items-center gap-4 transition-all hover:shadow-[var(--shadow-elevated)]">
                                    <div className="w-10 h-10 bg-[var(--color-section-alt)] rounded-full flex items-center justify-center flex-shrink-0 text-sm font-extrabold text-[var(--color-text-muted)]">
                                        {pencatatan.length - idx}
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <div className="text-sm font-bold text-[var(--color-text-primary)] truncate">{p.nama_pendonor}</div>
                                        <div className="flex items-center gap-2 mt-1">
                                            <span className="text-xs font-bold text-[var(--color-text-muted)]">{p.golongan_darah}</span>
                                            <span className={`text-[10px] px-2 py-0.5 rounded-full border font-bold ${STATUS_BADGE[p.status_donor]}`}>
                                                {STATUS_LABEL[p.status_donor]}
                                            </span>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-1">
                                        <button
                                            onClick={() => startEdit(p)}
                                            className="p-2 rounded-xl text-[var(--color-text-muted)] hover:text-blue-600 hover:bg-blue-50 transition-colors"
                                            aria-label="Edit"
                                        >
                                            <Edit3 className="w-4 h-4" />
                                        </button>
                                        <button
                                            onClick={() => setDeleteId(p.id)}
                                            className="p-2 rounded-xl text-[var(--color-text-muted)] hover:text-red-600 hover:bg-red-50 transition-colors"
                                            aria-label="Hapus"
                                        >
                                            <Trash2 className="w-4 h-4" />
                                        </button>
                                    </div>
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            )}

            {deleteId !== null && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-4"
                    role="dialog" aria-modal="true" aria-labelledby="delete-dialog-title"
                    onClick={() => setDeleteId(null)}
                    onKeyDown={e => { if (e.key === 'Escape') setDeleteId(null); }}>
                    <div className="bg-white rounded-2xl max-w-sm w-full p-6 shadow-xl" onClick={e => e.stopPropagation()}>
                        <h3 id="delete-dialog-title" className="text-lg font-bold text-gray-900 mb-2">Hapus Pencatatan?</h3>
                        <p className="text-sm text-gray-500 mb-6">Data pencatatan ini akan dihapus permanen. Tindakan ini tidak dapat dibatalkan.</p>
                        <div className="flex gap-3">
                            <button onClick={() => setDeleteId(null)} disabled={deleting}
                                className="flex-1 py-2.5 border border-gray-200 rounded-xl text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors">
                                Batal
                            </button>
                            <button onClick={() => deleteId !== null && handleDelete(deleteId)} disabled={deleting}
                                className="flex-1 py-2.5 bg-red-600 rounded-xl text-sm font-semibold text-white hover:bg-red-700 transition-colors disabled:opacity-50 flex items-center justify-center gap-2">
                                {deleting ? <Loader2 className="w-4 h-4 animate-spin" /> : 'Ya, Hapus'}
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
