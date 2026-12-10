import { useEffect, useState } from "react";

export default function UserSearch() {
  const [users, setUsers] = useState([]);
  const [query, setQuery] = useState("");
  const [debouncedQuery, setDebouncedQuery] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // 1. Debounce: user rukne ke 300ms baad debouncedQuery set karo
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedQuery(query.trim());
    }, 300);

    // Naya keystroke aaye ya component unmounts ho toh purana timer cancel karo
    return () => clearTimeout(timer);
  }, [query]);

  // 2. Mount par ek baar API se users fetch karo
  useEffect(() => {
    let isActive = true; // unmount ke baad setState avoid karne ke liye

    async function fetchUsers() {
      try {
        setLoading(true);
        setError("");

        const res = await fetch("https://jsonplaceholder.typicode.com/users");
        if (!res.ok) {
          throw new Error("Failed to fetch users");
        }

        const data = await res.json();
        if (isActive) {
          setUsers(data);
        }
      } catch (err) {
        if (isActive) {
          setError(err.message || "Something went wrong");
        }
      } finally {
        if (isActive) {
          setLoading(false);
        }
      }
    }

    fetchUsers();

    return () => {
      isActive = false;
    };
  }, []);

  // 3. Case-insensitive search on name aur email
  const normalizedQuery = debouncedQuery.toLowerCase();
  const filteredUsers = users.filter((user) => {
    if (!normalizedQuery) return true;
    return (
      user.name.toLowerCase().includes(normalizedQuery) ||
      user.email.toLowerCase().includes(normalizedQuery)
    );
  });

  const handleReset = () => {
    setQuery("");
    setDebouncedQuery("");
  };

  return (
    <div style={{ maxWidth: 520, margin: "2rem auto", fontFamily: "sans-serif" }}>
      <h2>Team Directory</h2>

      <div style={{ display: "flex", gap: 8, marginBottom: 16 }}>
        <input
          type="text"
          placeholder="Search by name or email..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          style={{ flex: 1, padding: 8 }}
        />
        <button type="button" onClick={handleReset} style={{ padding: "8px 12px" }}>
          Reset
        </button>
      </div>

      {/* 4. UI States: Loading -> Error -> Empty -> List */}
      {loading && <p>Loading users...</p>}

      {!loading && error && (
        <p style={{ color: "crimson" }}>Error: {error}</p>
      )}

      {!loading && !error && filteredUsers.length === 0 && (
        <p>No users found for "{debouncedQuery}".</p>
      )}

      {!loading && !error && filteredUsers.length > 0 && (
        <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
          {filteredUsers.map((user) => (
            <li
              key={user.id}
              style={{
                padding: 10,
                borderBottom: "1px solid #ddd",
              }}
            >
              <strong>{user.name}</strong>
              <div style={{ fontSize: 14, color: "#555" }}>{user.email}</div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}