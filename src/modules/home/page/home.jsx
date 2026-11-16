import { useState, useEffect } from 'react';
import {
  getNotes,
  createNote,
  updateNote,
  sharedNote as apiSharedNote,
} from '../services/home.service.js';
import { getFrnds } from '../../socail/services/request.service.js';
const Home = () => {
  const [notes, setNotes] = useState([]);
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState('');
  const limit = 5;

  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [editingId, setEditingId] = useState(null);
  const [addNote, setAddNote] = useState(false);

  // Friend list modal state
  const [isShareModalOpen, setIsShareModalOpen] = useState(false);
  const [activeShareNote, setActiveShareNote] = useState(null);
  const [friends, setFriends] = useState([]);

  // Permission modal state
  const [isPermissionModalOpen, setIsPermissionModalOpen] = useState(false);
  const [selectedFriend, setSelectedFriend] = useState(null);
  const [permission, setPermission] = useState('view');
  const [isSending, setIsSending] = useState(false);

  const fetchMyNotes = async () => {
    try {
      const res = await getNotes(page, limit, search);
      setNotes(res?.notes?.data || []);
    } catch (err) {
      console.error('Failed to fetch notes:', err);
    }
  };

  const fetchFriends = async () => {
    try {
      if (getFrnds) {
        const res = await getFrnds();
        setFriends(res?.data || res || []);
      } else {
        setFriends([
          { id: '1', name: 'Alex Johnson', email: 'alex@example.com' },
          { id: '2', name: 'Sarah Connor', email: 'sarah@example.com' }
        ]);
      }
    } catch (err) {
      console.error('Failed to fetch friends:', err);
    }
  };

  useEffect(() => {
    fetchMyNotes();
  }, [page]);

  useEffect(() => {
    const timer = setTimeout(() => {
      fetchMyNotes();
    }, 1000);
    return () => clearTimeout(timer);
  }, [search]);

  const handleSearchChange = (event) => {
    setSearch(event.target.value);
    setPage(1);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const payload = { title, content };

    if (editingId) {
      await updateNote(editingId, payload);
      setEditingId(null);
    } else {
      await createNote(payload);
    }
    setTitle('');
    setContent('');
    setAddNote(false);
    fetchMyNotes();
  };

  const handleEditClick = (note) => {
    setAddNote(true);
    setEditingId(note.id);
    setTitle(note.title);
    setContent(note.content);
  };

  // Step 1: Open friends modal
  const handleOpenShare = (note) => {
    setActiveShareNote(note);
    setIsShareModalOpen(true);
    fetchFriends();
  };

  const handleCloseShare = () => {
    setIsShareModalOpen(false);
    setActiveShareNote(null);
  };

  // Step 2: Open permission modal on "Send"
  const handleSelectFriendForPermission = (friend) => {
    setSelectedFriend(friend);
    setPermission('viewer'); // default selection
    setIsPermissionModalOpen(true);
  };

  const handleClosePermissionModal = () => {
    setIsPermissionModalOpen(false);
    setSelectedFriend(null);
  };

  // Step 3: Final submission with permission payload
  const handleConfirmShare = async () => {
    setIsSending(true);
    try {
      await apiSharedNote({
        noteId: activeShareNote.id,
        shared_with: selectedFriend.id,
        permission_level: permission // 'viewer' or 'editor'
      });
      alert(`Note successfully shared with ${selectedFriend.id} as ${permission}!`);
      handleClosePermissionModal();
      handleCloseShare();
    } catch (err) {
      console.error('Failed to share note:', err);
      alert('Could not share note.');
    } finally {
      setIsSending(false);
    }
  };

  return (
    <main className="p-5 max-w-3xl mx-auto flex flex-col gap-8">
      <button
        onClick={() => setAddNote(true)}
        className="border border-black px-4 py-2 self-start"
      >
        Add Note
      </button>

      {addNote && (
        <section className="p-5 border border-black">
          <h2 className="text-xl font-bold mb-3">
            {editingId ? 'Update Note' : 'Create a New Note'}
          </h2>
          <form onSubmit={handleSubmit} className="flex flex-col gap-3">
            <input
              type="text"
              placeholder="Note Title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
              className="border border-black p-2"
            />
            <textarea
              placeholder="Note Content"
              value={content}
              onChange={(e) => setContent(e.target.value)}
              required
              className="border border-black p-2 h-24"
            />
            <div className="flex gap-2">
              <button type="submit" className="border border-black px-4 py-2 flex-1">
                {editingId ? 'Save Changes' : 'Create Note'}
              </button>

              {editingId && (
                <button
                  type="button"
                  onClick={() => {
                    setEditingId(null);
                    setTitle('');
                    setContent('');
                    setAddNote(false);
                  }}
                  className="border border-black px-4 py-2"
                >
                  Cancel
                </button>
              )}
            </div>
          </form>
        </section>
      )}

      <section>
        <input
          type="text"
          placeholder="Search notes..."
          value={search}
          onChange={handleSearchChange}
          className="border border-black p-2 w-full"
        />
      </section>

      <section className="flex flex-col gap-4">
        {notes.length === 0 ? (
          <p>No notes found.</p>
        ) : (
          notes.map((note) => (
            <div key={note.id} className="border border-black p-4 bg-white">
              <h3 className="font-bold text-lg">{note.title}</h3>
              <p className="mb-3">{note.content}</p>
              <div className="flex gap-2">
                <button
                  onClick={() => handleEditClick(note)}
                  className="bg-yellow-400 px-3 py-1 text-sm border border-black"
                >
                  Edit
                </button>
                <button
                  onClick={() => handleOpenShare(note)}
                  className="bg-blue-400 px-3 py-1 text-sm border border-black text-white"
                >
                  Share
                </button>
              </div>
            </div>
          ))
        )}
      </section>

      <section className="flex justify-between items-center p-3">
        <button
          disabled={page === 1}
          onClick={() => setPage(page - 1)}
          className="border border-black px-4 py-2 disabled:opacity-50"
        >
          Previous
        </button>

        <span className="font-bold">Page {page}</span>

        <button
          disabled={notes.length < limit}
          onClick={() => setPage(page + 1)}
          className="border border-black px-4 py-2 disabled:opacity-50"
        >
          Next
        </button>
      </section>

      {/* Modal 1: Friend Selection */}
      {isShareModalOpen && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-40">
          <div className="bg-white border-2 border-black p-6 w-full max-w-md shadow-lg">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-bold">Share Note</h3>
              <button
                onClick={handleCloseShare}
                className="text-gray-600 hover:text-black font-bold text-xl"
              >
                ✕
              </button>
            </div>

            <p className="text-sm text-gray-600 mb-4">
              Sharing: <span className="font-semibold text-black">{activeShareNote?.title}</span>
            </p>

            <div className="flex flex-col gap-3 max-h-60 overflow-y-auto pr-1">
              {friends.length === 0 ? (
                <p className="text-sm text-gray-500">No friends found.</p>
              ) : (
                friends.map((friend) => (
                  <div
                    key={friend.id}
                    className="flex justify-between items-center border border-black p-2"
                  >
                    <div>
                      <p className="font-medium text-sm">{friend.name}</p>
                      {friend.email && (
                        <p className="text-xs text-gray-500">{friend.email}</p>
                      )}
                    </div>
                    <button
                      onClick={() => handleSelectFriendForPermission(friend)}
                      className="bg-black text-white px-3 py-1 text-xs hover:bg-gray-800"
                    >
                      Send
                    </button>
                  </div>
                ))
              )}
            </div>

            <button
              onClick={handleCloseShare}
              className="mt-5 w-full border border-black py-2 text-sm font-semibold hover:bg-gray-100"
            >
              Cancel
            </button>
          </div>
        </div>
      )}

      {/* Modal 2: Access Permission */}
      {isPermissionModalOpen && (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center p-4 z-50">
          <div className="bg-white border-2 border-black p-6 w-full max-w-sm shadow-2xl">
            <h3 className="text-lg font-bold mb-2">Set Permission</h3>
            <p className="text-sm text-gray-600 mb-4">
              Choose access rights for <span className="font-semibold text-black">{selectedFriend?.name}</span>:
            </p>

            <div className="flex flex-col gap-3 mb-6">
              <label className="flex items-center gap-3 border border-black p-3 cursor-pointer hover:bg-gray-50">
                <input
                  type="radio"
                  name="permission"
                  value="viewer"
                  checked={permission === 'view'}
                  onChange={(e) => setPermission(e.target.value)}
                  className="w-4 h-4 accent-black"
                />
                <div>
                  <span className="font-semibold text-sm block">Viewer</span>
                  <span className="text-xs text-gray-500">Can view and read the note only</span>
                </div>
              </label>

              <label className="flex items-center gap-3 border border-black p-3 cursor-pointer hover:bg-gray-50">
                <input
                  type="radio"
                  name="permission"
                  value="editor"
                  checked={permission === 'edit'}
                  onChange={(e) => setPermission(e.target.value)}
                  className="w-4 h-4 accent-black"
                />
                <div>
                  <span className="font-semibold text-sm block">Editor</span>
                  <span className="text-xs text-gray-500">Can view, edit, and update the note</span>
                </div>
              </label>
            </div>

            <div className="flex gap-2">
              <button
                onClick={handleConfirmShare}
                disabled={isSending}
                className="bg-black text-white px-4 py-2 flex-1 text-sm font-semibold disabled:opacity-50 hover:bg-gray-800"
              >
                {isSending ? 'Sending...' : 'Confirm & Send'}
              </button>
              <button
                type="button"
                onClick={handleClosePermissionModal}
                disabled={isSending}
                className="border border-black px-4 py-2 text-sm font-semibold hover:bg-gray-100 disabled:opacity-50"
              >
                Back
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
};

export default Home;