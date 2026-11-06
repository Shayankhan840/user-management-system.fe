import React, { useState, useEffect } from 'react';
import { getNotes, createNote, updateNote } from '../services/home.service.js';

const Home = () => {

  const [notes, setNotes] = useState([]);
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState('');
  const limit = 5;


  const [title, setTitle] = useState('');

  const [content, setContent] = useState('');
  const [editingId, setEditingId] = useState(null);
  const [addNote, isAddNote] = useState(false);

  const fetchMyNotes = async () => {
    const res = await getNotes(page, limit, search);
    console.log("res", res);
    setNotes(res.notes.data || []);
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
    console.log(editingId);
    if (editingId) {

      await updateNote(editingId, payload);
      setEditingId(null);
    } else {
      await createNote(payload);
    }
    setTitle('');
    setContent('');
    isAddNote(false);
    fetchMyNotes();
  };

  const handleEditClick = (note) => {
    isAddNote(true);
    setEditingId(note.id);
    setTitle(note.title);
    isAddNote(true);
    setContent(note.content);
  };


  return (
    <main className="p-5 max-w-3xl mx-auto flex flex-col gap-8">


      <button onClick={() => isAddNote(true)} className="border ">
        Add Note
      </button>

      {addNote && (<section className=" p-5 border border-black">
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
            <button type="submit" onClick={() => { }} className="border px-4 py-2 flex-1">
              {editingId ? 'Save Changes' : 'Create Note'}
            </button>


            {editingId && (
              <button
                type="button"
                onClick={() => {
                  setEditingId(null);
                  setTitle('');
                  isAddNote(false);
                  setContent('');
                }}
                className="border px-4 py-2"
              >
                Cancel
              </button>
            )}
          </div>
        </form>
      </section>)}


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
            <div key={note.id} className="border border-black  p-4 bg-white">
              <h3 className="font-bold text-lg">{note.title}</h3>
              <p className="mb-3">{note.content}</p>
              <div className="flex  gap-1">
                <button
                  onClick={() => handleEditClick(note)}
                  className="bg-yellow-400 px-3 py-1 text-sm border border-black"
                >
                  Edit
                </button>
                <button
                  onClick={() => handleEditClick(note)}
                  className="bg-yellow-400 px-3 py-1 text-sm border border-black"
                >
                  share
                </button>
              </div>
            </div>
          ))
        )}
      </section>

      <section className="flex justify-between items-center p-3 ">
        <button
          disabled={page === 1}
          onClick={() => setPage(page - 1)}
          className="border px-4 py-2 disabled:opacity-50"
        >
          Previous
        </button>

        <span className="font-bold">Page {page}</span>

        <button
          disabled={notes.length < limit}
          onClick={() => setPage(page + 1)}
          className="border px-4 py-2 disabled:opacity-50"
        >
          Next
        </button>
      </section>

    </main>
  );
};

export default Home;
