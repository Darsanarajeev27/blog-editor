import React, { useEffect, useState, useCallback } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addPost, updatePost } from "../store/postsSlice";
import { EditorContent, useEditor } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import Placeholder from "@tiptap/extension-placeholder";
import Image from "@tiptap/extension-image";
import Link from "@tiptap/extension-link";
import HorizontalRule from "@tiptap/extension-horizontal-rule";
import Heading from "@tiptap/extension-heading";
import Bold from "@tiptap/extension-bold";
import Italic from "@tiptap/extension-italic";
import Strike from "@tiptap/extension-strike";
import BlockMenu from "./BlockMenu";
import FloatingToolbar from "./FloatingToolbar";
import backIcon from "../assets/back.svg";
import menuIcon from "../assets/menu.svg";
import frameIcon from "../assets/frame.svg";
import "../styles/editor.css"; 
export default function PostEditor({ postId, onBack }) {
  const dispatch = useDispatch();
  const existingPost = useSelector((state) =>
    state.posts.posts.find((p) => p.id === postId)
  );

  const [title, setTitle] = useState(existingPost?.title || "");
  const [coverImage, setCoverImage] = useState("");

  function handleCoverChange(file) {
    if (file) {
      setCoverImage(URL.createObjectURL(file));
    }
  }


  const editor = useEditor({
    extensions: [
  StarterKit,
  Image,
  Link,
  Placeholder.configure({ placeholder: "Begin writing your post..." }),
],
    content: existingPost?.content || "",
    onUpdate: ({ editor }) => {
      saveContent(editor.getHTML());
    },
  });

  
  const saveContent = useCallback(
    debounce((content) => {
      if (postId) {
        dispatch(updatePost({ id: postId, title, content }));
      }
    }, 1000),
    [title, postId]
  );

  useEffect(() => {
    return () => {
      if (editor) editor.destroy();
    };
  }, []);

  const [preview, setPreview] = useState(false);

  const isEditing = !!postId;

  function handlePublish() {
    if (isEditing) {
      dispatch(updatePost({ id: postId, title, content: editor.getHTML() }));
    } else {
      const newId = Date.now().toString();
      dispatch(
        addPost({
          id: newId,
          title,
          content: editor.getHTML(),
          date: new Date().toISOString(),
        })
      );
      setEditId(newId);
    }
    alert("Post published! (Implement actual logic)");
  }

  if (preview) {
    return (
      <div className="editor-preview">
        <header className="editor-header">
          <button onClick={() => setPreview(false)}>← Back to Edit</button>
        </header>
        <h1>{title}</h1>
        <div dangerouslySetInnerHTML={{ __html: editor.getHTML() }} />
      </div>
    );
  }

  return (
    <div className="editor-page">

      <header className="editor-header">
        <div className="header-contents">
          <img src={backIcon} alt="Back" className="back-icon" />
          <button onClick={onBack}>Posts</button>
          <p>Draft - Saved</p>
        </div>

        <div className="editor-actions">
          <img src={menuIcon} alt="Menu" className="menu-icon" />
          <button className="preview-btn" onClick={() => setPreview(true)}>
            Preview
          </button>
          <button className="publish-btn" onClick={handlePublish}>
            Publish
          </button>
        </div>
      </header>

      <div className="cover-upload">
        <input
          type="file"
          id="cover-image"
          accept="image/*"
          style={{ display: "none" }}
          onChange={(e) => handleCoverChange(e.target.files[0])}
        />
        <label htmlFor="cover-image" className="cover-upload-label">
          {coverImage ? (
            <img src={coverImage} alt="cover" className="cover-preview" />
          ) : (
            <>
              <div className="cover-upload-box">
                <img src={frameIcon} alt="Frame" className="frame-icon" />
                <span className="cover-upload-text">
                  Click to upload post cover <span>or drag and drop</span>{" "}
                  <br />
                  <span className="cover-upload-note">
                    SVG, PNG, JPG or GIF (MAX. 800x400px)
                  </span>
                </span>
              </div>
            </>
          )}
        </label>
      </div>

      <input
        type="text"
        className="title-input"
        placeholder="Post title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <div className="editor-separator" />

      <div className="editor-main">
        {editor && (
          <>
            <FloatingToolbar editor={editor} />
            <BlockMenu editor={editor} />
            <EditorContent editor={editor} className="editor-content" />
          </>
        )}
      </div>
    </div>
  );
}

// debounce utility
function debounce(func, wait) {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
}
