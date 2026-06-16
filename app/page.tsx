"use client"
import { useState } from "react";
let nextId = 1;

export default function Home() {
  const [curNote, setCurNote] = useState(0);
  const [notes, setNotes] = useState([{id: 0, title: "New Note", content: "", active: true}]);

  function getAvailableIds(ls: typeof notes) {
    let arr = [];
    for (var i=0; i<ls.length; i++) {
      if (ls[i].active) {
        arr.push(i);
      }
    }
    return arr;
  }
  function handleTitleChange(e: React.ChangeEvent<HTMLInputElement>) {
    let note = {
      ...notes[curNote],
      title: e.target.value
    };
    setNotes([
      ...notes.slice(0, curNote),
      note,
      ...notes.slice(curNote+1)
    ]);
  }
  function handleContentChange(e: React.ChangeEvent<HTMLTextAreaElement>) {
    let note = {
      ...notes[curNote],
      content: e.target.value
    };
    setNotes([
      ...notes.slice(0, curNote),
      note,
      ...notes.slice(curNote+1)
    ]);
  }
  function addNote() {
    setNotes([
      ...notes,
      {id: nextId++, title: "New Note", content: "", active: true}
    ]);
    setCurNote(nextId-1);
  }
  function removeNote() {
    /* only enable note deleting if more than one note */
    if (getAvailableIds(notes).length > 1) {
      let note = {
        ...notes[curNote],
        active: false
      };
      let newNotes = [
        ...notes.slice(0, curNote),
        note,
        ...notes.slice(curNote+1)
      ];
      setNotes(newNotes);
      setCurNote(getAvailableIds(newNotes)[0]);
    }
    /* disabled button if only one note left so the conditional probably isn't needed */
  }

  return (
    <div>
      <h1>notes</h1>
      <div className="button-bar">
        <button className="new-note" onClick={addNote}>+ new note</button>
      </div>
      <div className="main">
        <div className="sidebar">
          <h3>my notes</h3>
          {
            notes.map(note => {
              if (note.active) {
                let cls = "note-btn"
                if (note.id == curNote) {
                  cls += " active";
                }
                return <button onClick={() => {setCurNote(note.id)}} key={note.id} className={cls}>{note.title}</button>;
              } else {
                return null;
              }
            })
          }
        </div>
        <div className="write-notes">
          <h3>edit notes</h3>
          <button className="remove-note" onClick={removeNote} disabled={getAvailableIds(notes).length==1}>- remove this note</button>
          <input type="text" id="edit-title" placeholder="Title" maxLength={50} value={notes[curNote].title} onChange={(e) => handleTitleChange(e)} />
          <textarea id="edit-description" placeholder="Write notes here..." rows={10} value={notes[curNote].content} onChange={(e) => handleContentChange(e)}/>
        </div>
      </div>
    </div>
  );
}
