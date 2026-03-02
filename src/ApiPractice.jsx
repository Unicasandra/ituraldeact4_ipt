import React, { useEffect, useState } from "react";
import axios from "axios";

export default function ApiPractice() {
  const API = "https://jsonplaceholder.typicode.com/posts";
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [successMsg, setSuccessMsg] = useState(null);

  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isUpdating, setIsUpdating] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [deletingId, setDeletingId] = useState(null);

  useEffect(() => {
    document.title = "API Functionality";
    fetchPosts();
  }, []);

  const fetchPosts = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await axios.get(`${API}?_limit=4`);
      setPosts(res.data);
    } catch (e) {
      setError(e.message || "Failed to fetch posts");
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title.trim() || !body.trim()) {
      setError("Please fill in both Title and Body");
      return;
    }
    setError(null);
    setSuccessMsg(null);

    if (editingId) {
      setIsUpdating(true);
      try {
        const res = await axios.put(`${API}/${editingId}`, { title, body, userId: 1 });
        setPosts((p) => p.map((item) => (item.id === editingId ? res.data : item)));
        setEditingId(null);
        setTitle("");
        setBody("");
        setSuccessMsg("Post updated successfully!");
        setTimeout(() => setSuccessMsg(null), 3000);
      } catch (e) {
        console.error("Update error:", e);
        setError("Update failed: " + (e.response?.data?.message || e.message || "Unknown error"));
      } finally {
        setIsUpdating(false);
      }
    } else {
      setIsSubmitting(true);
      try {
        const res = await axios.post(API, { title, body, userId: 1 });
        setPosts((p) => [res.data, ...p]);
        setTitle("");
        setBody("");
        setSuccessMsg("Post created successfully!");
        setTimeout(() => setSuccessMsg(null), 3000);
      } catch (e) {
        console.error("Submit error:", e);
        setError("Submit failed: " + (e.response?.data?.message || e.message || "Unknown error"));
      } finally {
        setIsSubmitting(false);
      }
    }
  };

  const handleEdit = (post) => {
    setEditingId(post.id);
    setTitle(post.title || "");
    setBody(post.body || "");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleCancelEdit = () => {
    setEditingId(null);
    setTitle("");
    setBody("");
  };

  const handleDelete = async (id) => {
    if (!confirm("Delete this post?")) return;
    setDeletingId(id);
    setError(null);
    try {
      await axios.delete(`${API}/${id}`);
      setPosts((p) => p.filter((it) => it.id !== id));
      setSuccessMsg("Post deleted successfully!");
      setTimeout(() => setSuccessMsg(null), 3000);
    } catch (e) {
      console.error("Delete error:", e);
      setError("Delete failed: " + (e.response?.data?.message || e.message || "Unknown error"));
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <div style={{ maxWidth: 1100, margin: "0 auto", padding: 20, boxSizing: "border-box" }}>
      <h1 style={{ color: "#0d47a1", fontSize: 32, marginBottom: 24, fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif", fontWeight: 700 }}>API Practice</h1>

      {error && (
        <div style={{ padding: 12, backgroundColor: "#ffcdd2", borderRadius: 6, color: "#c62828", fontWeight: 600, marginBottom: 16, border: "1px solid #ef9a9a" }}>
          {error}
        </div>
      )}
      {successMsg && (
        <div style={{ padding: 12, backgroundColor: "#c8e6c9", borderRadius: 6, color: "#2e7d32", fontWeight: 600, marginBottom: 16, border: "1px solid #81c784" }}>
          {successMsg}
        </div>
      )}

      <form
        onSubmit={handleSubmit}
        style={{
          marginBottom: 24,
          backgroundColor: "#ffffff",
          padding: 16,
          borderRadius: 8,
          border: "2px solid #90caf9",
          display: "flex",
          flexWrap: "wrap",
          gap: 16,
          alignItems: "flex-start",
        }}
      >
        <div style={{ flex: "1 1 300px", minWidth: 200, display: "flex", flexDirection: "column", padding: 12, backgroundColor: "#e3f2fd", borderRadius: 6 }}>
          <label style={{ fontWeight: 600, marginBottom: 8, color: "#0d47a1", fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif" }}>Title</label>
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            style={{ width: "100%", padding: 8, boxSizing: "border-box", color: "#000000", fontSize: 14, backgroundColor: "#ffffff", border: "1px solid #64b5f6", borderRadius: 4 }}
          />
        </div>

        <div style={{ flex: "2 1 400px", minWidth: 200, display: "flex", flexDirection: "column", padding: 12, backgroundColor: "#f3e5f5", borderRadius: 6 }}>
          <label style={{ fontWeight: 600, marginBottom: 8, color: "#7b1fa2", fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif" }}>Body</label>
          <textarea
            value={body}
            onChange={(e) => setBody(e.target.value)}
            style={{ width: "100%", padding: 8, boxSizing: "border-box", color: "#000000", fontSize: 14, backgroundColor: "#ffffff", border: "1px solid #ce93d8", borderRadius: 4, minHeight: "150px", resize: "vertical" }}
            placeholder="Type your post content here..."
          />
        </div>

        <div style={{ flex: "1 1 220px", minWidth: 160, display: "flex", gap: 8, flexWrap: "wrap", alignItems: "center" }}>
          <button 
            type="submit" 
            style={{ 
              flex: "1 1 auto", 
              minWidth: 100, 
              padding: "0.6rem 1rem",
              backgroundColor: "#0d47a1",
              color: "#ffffff",
              border: "none",
              borderRadius: 6,
              cursor: "pointer",
              fontWeight: 600,
              fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif"
            }}
          >
            {editingId ? (isUpdating ? "Updating..." : "Update") : isSubmitting ? "Submitting..." : "Submit"}
          </button>
          {editingId && (
            <button 
              type="button" 
              onClick={handleCancelEdit} 
              style={{ 
                flex: "1 1 auto", 
                minWidth: 100,
                padding: "0.6rem 1rem",
                backgroundColor: "#bbdefb",
                color: "#0d47a1",
                border: "1px solid #90caf9",
                borderRadius: 6,
                cursor: "pointer",
                fontWeight: 600,
                fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif"
              }}
            >
              Cancel
            </button>
          )}
        </div>
      </form>

      <section>
        <h2 style={{ color: "#0d47a1", fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif", fontSize: 24, marginBottom: 16 }}>Posts</h2>
        {loading && <div style={{ padding: 16, backgroundColor: "#e3f2fd", borderRadius: 6, color: "#0d47a1", fontWeight: 600 }}>Loading posts...</div>}
        {error && <div style={{ padding: 16, backgroundColor: "#ffcdd2", borderRadius: 6, color: "#c62828", fontWeight: 600 }}>Error: {error}</div>}
        {!loading && !error && (
          <div style={{ overflowX: "auto" }}>
            <table style={{ width: "100%", borderCollapse: "collapse", minWidth: 640, backgroundColor: "#ffffff", borderRadius: 8 }}>
              <thead>
                <tr style={{ backgroundColor: "#e3f2fd", borderBottom: "2px solid #90caf9" }}>
                  <th style={{ textAlign: "left", padding: 12, fontWeight: 600, color: "#0d47a1", fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif" }}>Title</th>
                  <th style={{ textAlign: "left", padding: 12, fontWeight: 600, color: "#0d47a1", fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif" }}>Body</th>
                  <th style={{ padding: 12, fontWeight: 600, color: "#0d47a1", fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif" }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {posts.map((post, index) => (
                  <tr key={post.id} style={{ borderBottom: "1px solid #e0e0e0", backgroundColor: index % 2 === 0 ? "#ffffff" : "#f5f5f5" }}>
                    <td style={{ padding: 12, verticalAlign: "top", width: "35%", color: "#1a237e" }}>{post.title}</td>
                    <td style={{ padding: 12, verticalAlign: "top", color: "#1a237e" }}>{post.body}</td>
                    <td style={{ padding: 12, verticalAlign: "top", width: 180 }}>
                      <button 
                        onClick={() => handleEdit(post)} 
                        style={{ marginRight: 8, padding: "0.4rem 0.8rem", backgroundColor: "#fff3e0", color: "#e65100", border: "1px solid #ffe0b2", borderRadius: 4, cursor: "pointer", fontWeight: 500 }}
                      >
                        Edit
                      </button>
                      <button 
                        onClick={() => handleDelete(post.id)} 
                        disabled={deletingId === post.id}
                        style={{ padding: "0.4rem 0.8rem", backgroundColor: deletingId === post.id ? "#ffcdd2" : "#ffebee", color: "#c62828", border: "1px solid #ef9a9a", borderRadius: 4, cursor: "pointer", fontWeight: 500, opacity: deletingId === post.id ? 0.6 : 1 }}
                      >
                        {deletingId === post.id ? "Deleting..." : "Delete"}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
}
