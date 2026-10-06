import React, { useState, useEffect, useRef } from 'react';
import { getNotes, createNote, updateNote, deleteNote } from '../services/notes.service';

const sampleImages = [
    { label: 'Work', url: 'https://images.unsplash.com/photo-1497215728101-856f4ea42174?w=800&auto=format&fit=crop&q=80' },
    { label: 'Ideas', url: 'https://images.unsplash.com/photo-1517842645767-c639042777db?w=800&auto=format&fit=crop&q=80' },
    { label: 'Design', url: 'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?w=800&auto=format&fit=crop&q=80' },
    { label: 'Nature', url: 'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=800&auto=format&fit=crop&q=80' },
];

const defaultDemoNotes = [
    {
        id: 'demo-1',
        _id: 'demo-1',
        title: 'Design System & UI Guidelines',
        content: 'Review the latest components, typography tokens, and responsive layout guidelines for the upcoming sprint.',
        image: 'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?w=800&auto=format&fit=crop&q=80',
        createdAt: new Date().toISOString(),
    },
    {
        id: 'demo-2',
        _id: 'demo-2',
        title: 'Team Brainstorming Session',
        content: 'Collected actionable user feedback and architectural ideas for the user management dashboard enhancements.',
        image: 'https://images.unsplash.com/photo-1517842645767-c639042777db?w=800&auto=format&fit=crop&q=80',
        createdAt: new Date(Date.now() - 86400000).toISOString(),
    },
];

export default function NotesPage() {
    const [notes, setNotes] = useState([]);
    const [totalNotes, setTotalNotes] = useState(0);
    const [page, setPage] = useState(1);
    const [search, setSearch] = useState('');
    const [sortBy, setSortBy] = useState('createdAt');
    const [sortOrder, setSortOrder] = useState('desc');
    const [loading, setLoading] = useState(false);

    // Modal State for Create / Edit Note
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingNoteId, setEditingNoteId] = useState(null);
    const [formData, setFormData] = useState({ title: '', content: '', image: '' });
    const [imageInputMode, setImageInputMode] = useState('upload'); // 'upload' | 'url'
    const [imageError, setImageError] = useState('');

    // Drag and Drop & Clipboard Paste states
    const [dragOverWindow, setDragOverWindow] = useState(false);
    const [isDropZoneHovered, setIsDropZoneHovered] = useState(false);
    const [toastMessage, setToastMessage] = useState('');
    const windowDragCounter = useRef(0);
    const isModalOpenRef = useRef(isModalOpen);

    // Lightbox State for Image Preview
    const [lightboxImage, setLightboxImage] = useState(null);

    const limit = 6;

    useEffect(() => {
        isModalOpenRef.current = isModalOpen;
    }, [isModalOpen]);

    const showToast = (msg) => {
        setToastMessage(msg);
        setTimeout(() => {
            setToastMessage('');
        }, 3000);
    };

    // Close modals on Escape key
    useEffect(() => {
        const handleKeyDown = (e) => {
            if (e.key === 'Escape') {
                if (lightboxImage) setLightboxImage(null);
                else if (isModalOpen) handleCloseModal();
            }
        };
        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [lightboxImage, isModalOpen]);

    // Unified Image File Processor (used for file browse, drag & drop, and clipboard paste)
    const processImageFile = (file, source = 'upload') => {
        if (!file) return;

        if (!file.type.startsWith('image/')) {
            setImageError('Please provide a valid image file (PNG, JPG, WEBP, GIF)');
            return;
        }

        if (file.size > 5 * 1024 * 1024) {
            setImageError('Image file is too large (maximum size is 5MB)');
            return;
        }

        setImageError('');
        const reader = new FileReader();
        reader.onload = () => {
            const base64Data = reader.result;

            if (!isModalOpenRef.current) {
                // If modal wasn't open, open Create modal with this image
                setEditingNoteId(null);
                setFormData({ title: '', content: '', image: base64Data });
                setIsModalOpen(true);
            } else {
                // Modal was already open, attach/replace image
                setFormData((prev) => ({ ...prev, image: base64Data }));
            }

            if (source === 'paste') {
                showToast('📋 Image pasted from clipboard!');
            } else if (source === 'drop') {
                showToast('📥 Image dropped and attached!');
            }
        };
        reader.onerror = () => {
            setImageError('Failed to read image file');
        };
        reader.readAsDataURL(file);
    };

    // Global Clipboard Paste Listener (Ctrl+V anywhere on the page or in form fields)
    useEffect(() => {
        const handleGlobalPaste = (e) => {
            const items = e.clipboardData?.items;
            if (!items) return;

            for (let i = 0; i < items.length; i++) {
                if (items[i].type.startsWith('image/')) {
                    const file = items[i].getAsFile();
                    if (file) {
                        e.preventDefault();
                        processImageFile(file, 'paste');
                        break;
                    }
                }
            }
        };

        window.addEventListener('paste', handleGlobalPaste);
        return () => window.removeEventListener('paste', handleGlobalPaste);
    }, []);

    // Global Drag & Drop Listener (Drop image anywhere on page)
    useEffect(() => {
        const handleDragEnter = (e) => {
            e.preventDefault();
            windowDragCounter.current += 1;
            if (e.dataTransfer?.types?.includes('Files')) {
                setDragOverWindow(true);
            }
        };

        const handleDragLeave = (e) => {
            e.preventDefault();
            windowDragCounter.current -= 1;
            if (windowDragCounter.current <= 0) {
                windowDragCounter.current = 0;
                setDragOverWindow(false);
            }
        };

        const handleDragOver = (e) => {
            e.preventDefault();
            if (e.dataTransfer) {
                e.dataTransfer.dropEffect = 'copy';
            }
        };

        const handleDrop = (e) => {
            e.preventDefault();
            windowDragCounter.current = 0;
            setDragOverWindow(false);

            const files = e.dataTransfer?.files;
            if (files && files.length > 0) {
                for (let i = 0; i < files.length; i++) {
                    if (files[i].type.startsWith('image/')) {
                        processImageFile(files[i], 'drop');
                        break;
                    }
                }
            }
        };

        window.addEventListener('dragenter', handleDragEnter);
        window.addEventListener('dragleave', handleDragLeave);
        window.addEventListener('dragover', handleDragOver);
        window.addEventListener('drop', handleDrop);

        return () => {
            window.removeEventListener('dragenter', handleDragEnter);
            window.removeEventListener('dragleave', handleDragLeave);
            window.removeEventListener('dragover', handleDragOver);
            window.removeEventListener('drop', handleDrop);
        };
    }, []);

    const fetchNotes = async () => {
        setLoading(true);
        try {
            const data = await getNotes(page, limit, search);
            if (data && (Array.isArray(data) || data.notes || data.data)) {
                const notesList = Array.isArray(data)
                    ? data
                    : data.notes || data.data?.notes || data.data || [];
                const total =
                    data.total ??
                    data.totalNotes ??
                    data.data?.total ??
                    (Array.isArray(data) ? data.length : notesList.length);

                setNotes(notesList);
                setTotalNotes(total);
                try {
                    localStorage.setItem('notes_storage_cache', JSON.stringify(notesList));
                } catch {
                    // ignore quota limits
                }
            } else {
                loadFromCache();
            }
        } catch (err) {
            console.error('Error fetching notes:', err);
            loadFromCache();
        } finally {
            setLoading(false);
        }
    };

    const loadFromCache = () => {
        try {
            const cached = localStorage.getItem('notes_storage_cache');
            if (cached) {
                const parsed = JSON.parse(cached);
                if (Array.isArray(parsed) && parsed.length > 0) {
                    const filtered = search
                        ? parsed.filter(
                              (n) =>
                                  (n.title || '').toLowerCase().includes(search.toLowerCase()) ||
                                  (n.content || '').toLowerCase().includes(search.toLowerCase())
                          )
                        : parsed;
                    setNotes(filtered);
                    setTotalNotes(filtered.length);
                    return;
                }
            }
        } catch (e) {
            console.warn('Failed to parse cached notes:', e);
        }

        // Default demo notes fallback
        setNotes(defaultDemoNotes);
        setTotalNotes(defaultDemoNotes.length);
        try {
            localStorage.setItem('notes_storage_cache', JSON.stringify(defaultDemoNotes));
        } catch {
            // ignore
        }
    };

    useEffect(() => {
        fetchNotes();
    }, [page, search]);

    const handleOpenCreateModal = () => {
        setEditingNoteId(null);
        setFormData({ title: '', content: '', image: '' });
        setImageError('');
        setIsModalOpen(true);
    };

    const handleOpenEditModal = (note) => {
        setEditingNoteId(note._id || note.id);
        setFormData({
            title: note.title || '',
            content: note.content || note.description || '',
            image: note.image || note.imageUrl || note.img || '',
        });
        setImageError('');
        setIsModalOpen(true);
    };

    const handleCloseModal = () => {
        setIsModalOpen(false);
        setEditingNoteId(null);
        setFormData({ title: '', content: '', image: '' });
        setImageError('');
    };

    const handleImageFileChange = (e) => {
        const file = e.target.files?.[0];
        if (file) {
            processImageFile(file, 'upload');
        }
    };

    const handleFormSubmit = async (e) => {
        e.preventDefault();
        if (!formData.title.trim()) return;

        const payload = {
            title: formData.title.trim(),
            content: formData.content.trim(),
            image: formData.image || '',
            imageUrl: formData.image || '',
        };

        try {
            if (editingNoteId) {
                const res = await updateNote(editingNoteId, payload);
                if (!res) {
                    setNotes((prev) => {
                        const updated = prev.map((n) =>
                            (n._id === editingNoteId || n.id === editingNoteId)
                                ? { ...n, ...payload, updatedAt: new Date().toISOString() }
                                : n
                        );
                        try {
                            localStorage.setItem('notes_storage_cache', JSON.stringify(updated));
                        } catch {
                            // ignore
                        }
                        return updated;
                    });
                }
            } else {
                const res = await createNote(payload);
                if (!res) {
                    const newNote = {
                        id: 'note_' + Date.now(),
                        _id: 'note_' + Date.now(),
                        ...payload,
                        createdAt: new Date().toISOString(),
                    };
                    setNotes((prev) => {
                        const updated = [newNote, ...prev];
                        try {
                            localStorage.setItem('notes_storage_cache', JSON.stringify(updated));
                        } catch {
                            // ignore
                        }
                        return updated;
                    });
                    setTotalNotes((prev) => prev + 1);
                }
            }
        } catch (err) {
            console.error('Error submitting note:', err);
        }

        handleCloseModal();
        fetchNotes();
    };

    const handleDelete = async (id) => {
        if (window.confirm('Are you sure you want to delete this note?')) {
            try {
                await deleteNote(id);
            } catch (err) {
                console.error('Error deleting note from API:', err);
            }
            setNotes((prev) => {
                const filtered = prev.filter((n) => n._id !== id && n.id !== id);
                try {
                    localStorage.setItem('notes_storage_cache', JSON.stringify(filtered));
                } catch {
                    // ignore
                }
                return filtered;
            });
            setTotalNotes((prev) => Math.max(0, prev - 1));
            fetchNotes();
        }
    };

    // Client-side sorting based on dropdown selection
    const sortedNotes = [...notes].sort((a, b) => {
        if (sortBy === 'title') {
            const titleA = (a.title || '').toLowerCase();
            const titleB = (b.title || '').toLowerCase();
            return sortOrder === 'asc'
                ? titleA.localeCompare(titleB)
                : titleB.localeCompare(titleA);
        } else {
            const dateA = new Date(a.createdAt || 0).getTime();
            const dateB = new Date(b.createdAt || 0).getTime();
            return sortOrder === 'asc' ? dateA - dateB : dateB - dateA;
        }
    });

    return (
        <div className="min-h-screen bg-[#f8f9fa] text-gray-800 py-10 px-4 sm:px-8 relative">
            {/* Global Drag & Drop Overlay */}
            {dragOverWindow && (
                <div className="fixed inset-0 z-50 bg-blue-600/20 backdrop-blur-[2px] border-4 border-dashed border-blue-500 flex flex-col items-center justify-center pointer-events-none transition-all">
                    <div className="bg-white/95 backdrop-blur-md px-10 py-8 rounded-2xl shadow-2xl flex flex-col items-center text-center max-w-sm mx-4 transform scale-105 transition-transform">
                        <div className="w-16 h-16 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center text-3xl mb-3 shadow-inner">
                            📥
                        </div>
                        <h3 className="text-xl font-bold text-gray-900 mb-1">
                            Drop image here
                        </h3>
                        <p className="text-sm text-gray-600">
                            Release anywhere to attach this image to your note!
                        </p>
                    </div>
                </div>
            )}

            {/* Toast Notification */}
            {toastMessage && (
                <div className="fixed bottom-6 right-6 z-50 bg-gray-900/90 text-white px-4 py-2.5 rounded-xl shadow-xl text-sm font-medium flex items-center gap-2 backdrop-blur-sm border border-gray-700 animate-bounce">
                    <span>{toastMessage}</span>
                </div>
            )}

            <div className="max-w-6xl mx-auto">
                {/* Header: Title and + New Note Button */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
                    <div>
                        <h1 className="text-2xl font-bold text-gray-900 tracking-tight">
                            My Notes ({totalNotes})
                        </h1>
                        <p className="text-sm text-gray-500 mt-0.5 flex items-center gap-1.5 flex-wrap">
                            <span>Organize your ideas, updates, and photos</span>
                            <span className="hidden sm:inline text-gray-300">•</span>
                            <span className="inline-flex items-center gap-1 text-xs bg-blue-50 text-blue-700 px-2 py-0.5 rounded-full border border-blue-200/60 font-medium">
                                💡 Tip: Drag & drop or paste (<kbd className="font-mono text-[10px]">Ctrl+V</kbd>) images anywhere!
                            </span>
                        </p>
                    </div>
                    <button
                        onClick={handleOpenCreateModal}
                        className="bg-[#0d6efd] hover:bg-blue-600 text-white text-sm font-medium px-4 py-2.5 rounded-lg shadow-sm transition-colors cursor-pointer flex items-center gap-1.5 self-start sm:self-auto"
                    >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4" />
                        </svg>
                        <span>New Note</span>
                    </button>
                </div>

                {/* Search & Filter Bar */}
                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 mb-10">
                    <div className="relative flex-1">
                        <svg
                            className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                        >
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                        </svg>
                        <input
                            type="text"
                            value={search}
                            onChange={(e) => {
                                setSearch(e.target.value);
                                setPage(1);
                            }}
                            placeholder="Search notes by title or content..."
                            className="w-full bg-white border border-gray-300 rounded-lg pl-10 pr-3.5 py-2 text-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 shadow-2xs"
                        />
                    </div>

                    <div className="flex items-center gap-2">
                        <select
                            value={sortBy}
                            onChange={(e) => setSortBy(e.target.value)}
                            className="bg-white border border-gray-300 rounded-lg px-3 py-2 text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 cursor-pointer shadow-2xs"
                        >
                            <option value="createdAt">Created Date</option>
                            <option value="title">Title</option>
                        </select>

                        <select
                            value={sortOrder}
                            onChange={(e) => setSortOrder(e.target.value)}
                            className="bg-white border border-gray-300 rounded-lg px-3 py-2 text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 cursor-pointer shadow-2xs"
                        >
                            <option value="desc">Descending</option>
                            <option value="asc">Ascending</option>
                        </select>
                    </div>
                </div>

                {/* Content Area */}
                <div className="relative">
                    {/* Circular Left Pagination Button */}
                    <div className="absolute -left-12 top-1/2 -translate-y-1/2 hidden md:block">
                        <button
                            onClick={() => setPage((prev) => Math.max(prev - 1, 1))}
                            disabled={page <= 1}
                            className="w-9 h-9 rounded-full bg-[#212529] hover:bg-black text-white flex items-center justify-center shadow disabled:opacity-30 disabled:cursor-not-allowed transition-colors cursor-pointer"
                            title="Previous page"
                        >
                            &larr;
                        </button>
                    </div>

                    {loading ? (
                        <div className="text-center py-20 text-gray-500 text-sm">
                            <div className="inline-block animate-spin rounded-full h-6 w-6 border-b-2 border-blue-600 mb-2"></div>
                            <div>Loading notes...</div>
                        </div>
                    ) : sortedNotes.length === 0 ? (
                        <div className="text-center py-20 bg-white border border-dashed border-gray-300 rounded-xl p-8">
                            <div className="text-4xl mb-3">📝</div>
                            <h3 className="text-lg font-medium text-gray-800 mb-1">No notes found</h3>
                            <p className="text-gray-500 text-sm mb-4">
                                Create a note, paste a screenshot (<kbd className="font-mono text-xs">Ctrl+V</kbd>), or drag an image here!
                            </p>
                            <button
                                onClick={handleOpenCreateModal}
                                className="bg-[#0d6efd] hover:bg-blue-600 text-white text-sm font-medium px-4 py-2 rounded-lg transition-colors cursor-pointer"
                            >
                                + Create Note
                            </button>
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {sortedNotes.map((note) => {
                                const noteImage = note.image || note.imageUrl || note.img;

                                return (
                                    <div
                                        key={note._id || note.id}
                                        className="bg-white border border-gray-200 rounded-xl overflow-hidden shadow-xs hover:shadow-md transition-all duration-200 flex flex-col justify-between group"
                                    >
                                        {/* Note Image Banner */}
                                        {noteImage ? (
                                            <div
                                                onClick={() =>
                                                    setLightboxImage({
                                                        url: noteImage,
                                                        title: note.title,
                                                    })
                                                }
                                                className="relative h-48 w-full overflow-hidden bg-gray-100 cursor-pointer group/img"
                                                title="Click to view full image"
                                            >
                                                <img
                                                    src={noteImage}
                                                    alt={note.title || 'Note image'}
                                                    loading="lazy"
                                                    decoding="async"
                                                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                                                    onError={(e) => {
                                                        e.currentTarget.style.display = 'none';
                                                    }}
                                                />
                                                <div className="absolute inset-0 bg-black/30 opacity-0 group-hover/img:opacity-100 transition-opacity flex items-center justify-center text-white text-xs font-medium gap-1.5 backdrop-blur-[1px]">
                                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v6m3-3H7" />
                                                    </svg>
                                                    <span>View Image</span>
                                                </div>
                                            </div>
                                        ) : null}

                                        {/* Note Body */}
                                        <div className="p-5 flex-1 flex flex-col justify-between">
                                            <div>
                                                <h3 className="font-semibold text-lg text-gray-900 mb-2 leading-snug">
                                                    {note.title}
                                                </h3>
                                                <p className="text-gray-600 text-sm whitespace-pre-wrap leading-relaxed line-clamp-4">
                                                    {note.content || note.description}
                                                </p>
                                            </div>

                                            {/* Note Footer */}
                                            <div className="flex items-center justify-between mt-5 pt-3 border-t border-gray-100 text-xs text-gray-400">
                                                <span>
                                                    {note.createdAt
                                                        ? new Date(note.createdAt).toLocaleDateString()
                                                        : ''}
                                                </span>
                                                <div className="flex items-center gap-3">
                                                    <button
                                                        onClick={() => handleOpenEditModal(note)}
                                                        className="text-blue-600 hover:text-blue-800 font-medium cursor-pointer"
                                                    >
                                                        Edit
                                                    </button>
                                                    <button
                                                        onClick={() => handleDelete(note._id || note.id)}
                                                        className="text-red-600 hover:text-red-800 font-medium cursor-pointer"
                                                    >
                                                        Delete
                                                    </button>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    )}
                </div>

                {/* Bottom Pagination */}
                <div className="flex items-center justify-center gap-4 mt-12">
                    <button
                        onClick={() => setPage((prev) => Math.max(prev - 1, 1))}
                        disabled={page <= 1}
                        className="px-4 py-2 bg-white border border-gray-300 rounded-lg text-sm text-gray-700 hover:bg-gray-50 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer shadow-2xs font-medium"
                    >
                        Previous
                    </button>
                    <span className="text-sm text-gray-600 font-medium">Page {page}</span>
                    <button
                        onClick={() => setPage((prev) => prev + 1)}
                        disabled={sortedNotes.length < limit}
                        className="px-4 py-2 bg-white border border-gray-300 rounded-lg text-sm text-gray-700 hover:bg-gray-50 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer shadow-2xs font-medium"
                    >
                        Next
                    </button>
                </div>
            </div>

            {/* Modal for Creating / Editing Note */}
            {isModalOpen && (
                <div
                    className="fixed inset-0 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4 z-50 overflow-y-auto"
                    onDragOver={(e) => {
                        e.preventDefault();
                        if (e.dataTransfer) e.dataTransfer.dropEffect = 'copy';
                    }}
                    onDrop={(e) => {
                        e.preventDefault();
                        const files = e.dataTransfer?.files;
                        if (files && files.length > 0) {
                            for (let i = 0; i < files.length; i++) {
                                if (files[i].type.startsWith('image/')) {
                                    processImageFile(files[i], 'drop');
                                    break;
                                }
                            }
                        }
                    }}
                >
                    <div
                        className="bg-white rounded-xl shadow-2xl max-w-lg w-full p-6 my-8"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <div className="flex items-center justify-between mb-5">
                            <div>
                                <h2 className="text-xl font-bold text-gray-900">
                                    {editingNoteId ? 'Edit Note' : 'Create New Note'}
                                </h2>
                                <p className="text-xs text-gray-400 mt-0.5">
                                    Paste (<kbd className="font-mono text-[10px]">Ctrl+V</kbd>) or drag an image anytime
                                </p>
                            </div>
                            <button
                                onClick={handleCloseModal}
                                className="text-gray-400 hover:text-gray-600 text-lg cursor-pointer p-1"
                                title="Close"
                            >
                                ✕
                            </button>
                        </div>

                        <form onSubmit={handleFormSubmit} className="space-y-4">
                            {/* Title Field */}
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">
                                    Title <span className="text-red-500">*</span>
                                </label>
                                <input
                                    type="text"
                                    required
                                    value={formData.title}
                                    onChange={(e) =>
                                        setFormData({ ...formData, title: e.target.value })
                                    }
                                    placeholder="Enter note title..."
                                    className="w-full bg-white border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                                />
                            </div>

                            {/* Content Field */}
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">
                                    Content
                                </label>
                                <textarea
                                    rows={4}
                                    value={formData.content}
                                    onChange={(e) =>
                                        setFormData({ ...formData, content: e.target.value })
                                    }
                                    onDrop={(e) => {
                                        const file = e.dataTransfer?.files?.[0];
                                        if (file && file.type.startsWith('image/')) {
                                            e.preventDefault();
                                            processImageFile(file, 'drop');
                                        }
                                    }}
                                    placeholder="Enter note content (you can also drop or paste images here)..."
                                    className="w-full bg-white border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                                />
                            </div>

                            {/* Image Attachment Section */}
                            <div className="border border-gray-200 rounded-xl p-3.5 bg-gray-50/70">
                                <div className="flex items-center justify-between mb-2.5">
                                    <label className="text-sm font-medium text-gray-700 flex items-center gap-1.5">
                                        <svg className="w-4 h-4 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                                        </svg>
                                        <span>Image Attachment</span>
                                    </label>
                                    <div className="flex rounded-md bg-gray-200 p-0.5 text-xs font-medium">
                                        <button
                                            type="button"
                                            onClick={() => setImageInputMode('upload')}
                                            className={`px-2.5 py-1 rounded transition-colors cursor-pointer ${
                                                imageInputMode === 'upload'
                                                    ? 'bg-white text-gray-900 shadow-xs'
                                                    : 'text-gray-600 hover:text-gray-900'
                                            }`}
                                        >
                                            Upload / Drop
                                        </button>
                                        <button
                                            type="button"
                                            onClick={() => setImageInputMode('url')}
                                            className={`px-2.5 py-1 rounded transition-colors cursor-pointer ${
                                                imageInputMode === 'url'
                                                    ? 'bg-white text-gray-900 shadow-xs'
                                                    : 'text-gray-600 hover:text-gray-900'
                                            }`}
                                        >
                                            Image URL
                                        </button>
                                    </div>
                                </div>

                                {imageInputMode === 'upload' ? (
                                    <div>
                                        <div
                                            onDragEnter={(e) => {
                                                e.preventDefault();
                                                setIsDropZoneHovered(true);
                                            }}
                                            onDragLeave={(e) => {
                                                e.preventDefault();
                                                setIsDropZoneHovered(false);
                                            }}
                                            onDragOver={(e) => {
                                                e.preventDefault();
                                                setIsDropZoneHovered(true);
                                            }}
                                            onDrop={(e) => {
                                                e.preventDefault();
                                                setIsDropZoneHovered(false);
                                                const file = e.dataTransfer?.files?.[0];
                                                if (file) processImageFile(file, 'drop');
                                            }}
                                            className={`border-2 border-dashed rounded-xl p-4 flex flex-col items-center justify-center cursor-pointer transition-all text-center relative ${
                                                isDropZoneHovered
                                                    ? 'border-blue-500 bg-blue-50/80 ring-4 ring-blue-500/10 scale-[1.01]'
                                                    : 'border-gray-300 hover:border-blue-400 bg-white'
                                            }`}
                                        >
                                            <input
                                                id="note-image-file"
                                                type="file"
                                                accept="image/*"
                                                onChange={handleImageFileChange}
                                                className="absolute inset-0 opacity-0 cursor-pointer w-full h-full"
                                            />
                                            <svg className="w-7 h-7 text-blue-500 mb-1.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                                            </svg>
                                            <span className="text-xs text-blue-600 font-semibold">
                                                {isDropZoneHovered ? 'Drop image here now!' : 'Drag & drop image here, or browse'}
                                            </span>
                                            <span className="text-[11px] text-gray-400 mt-1 flex items-center gap-1.5">
                                                <span>PNG, JPG, WEBP, GIF (up to 5MB)</span>
                                                <span>•</span>
                                                <span className="text-gray-600 font-medium">Or paste (<kbd className="font-mono text-[10px] bg-gray-100 px-1 py-0.5 rounded border border-gray-200">Ctrl+V</kbd>)</span>
                                            </span>
                                        </div>
                                    </div>
                                ) : (
                                    <div className="space-y-2">
                                        <input
                                            type="url"
                                            value={formData.image}
                                            onChange={(e) => {
                                                setFormData({ ...formData, image: e.target.value });
                                                setImageError('');
                                            }}
                                            placeholder="Paste image URL (e.g. https://images.unsplash.com/...)"
                                            className="w-full bg-white border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 placeholder-gray-400"
                                        />
                                        <div className="flex items-center gap-1.5 flex-wrap">
                                            <span className="text-[11px] text-gray-500">Presets:</span>
                                            {sampleImages.map((s) => (
                                                <button
                                                    key={s.label}
                                                    type="button"
                                                    onClick={() => {
                                                        setFormData({ ...formData, image: s.url });
                                                        setImageError('');
                                                    }}
                                                    className="text-[11px] bg-white border border-gray-300 hover:border-blue-400 hover:text-blue-600 px-2 py-0.5 rounded cursor-pointer transition-colors"
                                                >
                                                    {s.label}
                                                </button>
                                            ))}
                                        </div>
                                    </div>
                                )}

                                {imageError && (
                                    <p className="text-red-500 text-xs mt-1.5 font-medium">{imageError}</p>
                                )}

                                {/* Live Image Preview & Clear Button */}
                                {formData.image && (
                                    <div className="relative mt-3 rounded-xl overflow-hidden border border-gray-200 bg-gray-100 h-44 shadow-inner">
                                        <img
                                            src={formData.image}
                                            alt="Selected preview"
                                            className="w-full h-full object-cover"
                                            onError={() => setImageError('Could not load image from this source')}
                                        />
                                        <div className="absolute top-2 left-2 bg-black/60 backdrop-blur-xs text-white text-[11px] px-2 py-0.5 rounded font-medium">
                                            ✓ Image attached
                                        </div>
                                        <button
                                            type="button"
                                            onClick={() => setFormData({ ...formData, image: '' })}
                                            className="absolute top-2 right-2 bg-black/75 hover:bg-black text-white text-xs px-2.5 py-1 rounded-md shadow cursor-pointer transition-colors flex items-center gap-1"
                                            title="Remove image"
                                        >
                                            ✕ Remove Image
                                        </button>
                                    </div>
                                )}
                            </div>

                            {/* Action Buttons */}
                            <div className="flex justify-end gap-2.5 pt-3">
                                <button
                                    type="button"
                                    onClick={handleCloseModal}
                                    className="px-4 py-2 border border-gray-300 rounded-lg text-sm text-gray-700 hover:bg-gray-50 font-medium cursor-pointer transition-colors"
                                >
                                    Cancel
                                </button>
                                <button
                                    type="submit"
                                    className="px-5 py-2 bg-[#0d6efd] hover:bg-blue-600 text-white rounded-lg text-sm font-medium cursor-pointer shadow-sm transition-colors"
                                >
                                    {editingNoteId ? 'Update Note' : 'Save Note'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            {/* Lightbox / Fullscreen Image Viewer */}
            {lightboxImage && (
                <div
                    className="fixed inset-0 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4 z-50 animate-in fade-in duration-200"
                    onClick={() => setLightboxImage(null)}
                >
                    <div
                        className="relative max-w-4xl max-h-[90vh] flex flex-col items-center"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <div className="w-full flex items-center justify-between text-white mb-2 px-1">
                            <h3 className="text-sm font-medium truncate max-w-md">
                                {lightboxImage.title || 'Note Image'}
                            </h3>
                            <button
                                onClick={() => setLightboxImage(null)}
                                className="text-gray-300 hover:text-white bg-white/10 hover:bg-white/20 rounded-full w-8 h-8 flex items-center justify-center cursor-pointer transition-colors text-base"
                                title="Close"
                            >
                                ✕
                            </button>
                        </div>
                        <img
                            src={lightboxImage.url}
                            alt={lightboxImage.title || 'Note full preview'}
                            className="max-h-[80vh] max-w-full rounded-lg shadow-2xl object-contain border border-white/10"
                        />
                    </div>
                </div>
            )}
        </div>
    );
}
