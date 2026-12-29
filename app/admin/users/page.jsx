"use client";

import { useEffect, useState } from "react";
import { FiPlus, FiTrash2 } from "react-icons/fi";
import { supabase } from "../../../lib/supabase/client";

export default function UsersPage() {
  const [users, setUsers] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [role, setRole] = useState("admin");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  useEffect(() => {
    const loadUsers = async () => {
      const { data } = await supabase
        .from("admin_users")
        .select("name,email,role,active")
        .order("created_at", { ascending: false });
      setUsers(data || []);
    };
    loadUsers();
  }, []);

  const addUser = async (event) => {
    event.preventDefault();
    setError("");
    setSuccess("");

    const normalizedEmail = email.trim().toLowerCase();
    if (password.length < 8) {
      setError("Password must contain at least 8 characters.");
      return;
    }
    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    const response = await fetch("/api/admin/users", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: name.trim(),
        email: normalizedEmail,
        password,
        role,
      }),
    });
    const result = await response.json();

    if (!response.ok) {
      setError(result.error || "Unable to create admin user.");
      return;
    }

    setUsers((current) => [
      { name: name.trim(), email: normalizedEmail, role, active: true },
      ...current,
    ]);
    setName("");
    setEmail("");
    setPassword("");
    setConfirmPassword("");
    setShowForm(false);
    setSuccess(`Admin created. ${normalizedEmail} can now sign in with the password.`);
  };

  const removeUser = async (userEmail) => {
    if (userEmail === "moinkj33@gmail.com") return;
    setError("");

    const response = await fetch("/api/admin/users", {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email: userEmail }),
    });
    const result = await response.json();

    if (!response.ok) {
      setError(result.error || "Unable to remove admin user.");
      return;
    }

    setUsers((current) =>
      current.filter((user) => user.email !== userEmail)
    );
  };

  return (
    <div>
      <div className="flex items-end justify-between">
        <div><p className="text-[13px] font-medium text-[#20B15A]">Access control</p><h2 className="mt-1 text-[26px] font-bold sm:text-[32px]">Admin Users</h2></div>
        <button
          type="button"
          onClick={() => setShowForm((open) => !open)}
          className="grid h-[46px] w-[46px] place-items-center rounded-xl bg-[#20B15A] text-white sm:flex sm:w-auto sm:gap-2 sm:px-5"
        >
          <FiPlus /><span className="hidden sm:inline">Add Admin</span>
        </button>
      </div>

      {showForm && (
        <form onSubmit={addUser} className="mt-6 grid gap-4 rounded-2xl border border-black/[0.05] bg-white p-5 sm:grid-cols-2 lg:grid-cols-4 sm:items-end">
          <label className="text-[13px] font-semibold">
            Name
            <input required value={name} onChange={(event) => setName(event.target.value)} className="mt-2 h-[46px] w-full rounded-xl border border-black/10 px-4 font-normal outline-none focus:border-[#20B15A]" />
          </label>
          <label className="text-[13px] font-semibold">
            Email
            <input required type="email" value={email} onChange={(event) => setEmail(event.target.value)} className="mt-2 h-[46px] w-full rounded-xl border border-black/10 px-4 font-normal outline-none focus:border-[#20B15A]" />
          </label>
          <label className="text-[13px] font-semibold">
            Role
            <select value={role} onChange={(event) => setRole(event.target.value)} className="mt-2 h-[46px] w-full rounded-xl border border-black/10 px-3 font-normal outline-none">
              <option value="admin">Admin</option>
              <option value="owner">Owner</option>
            </select>
          </label>
          <label className="text-[13px] font-semibold">
            Password
            <input
              required
              type="password"
              minLength={8}
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              placeholder="Minimum 8 characters"
              autoComplete="new-password"
              className="mt-2 h-[46px] w-full rounded-xl border border-black/10 px-4 font-normal outline-none focus:border-[#20B15A]"
            />
          </label>
          <label className="text-[13px] font-semibold">
            Confirm Password
            <input
              required
              type="password"
              minLength={8}
              value={confirmPassword}
              onChange={(event) => setConfirmPassword(event.target.value)}
              placeholder="Repeat password"
              autoComplete="new-password"
              className="mt-2 h-[46px] w-full rounded-xl border border-black/10 px-4 font-normal outline-none focus:border-[#20B15A]"
            />
          </label>
          <button type="submit" className="h-[46px] rounded-xl bg-[#20B15A] px-5 text-[13px] font-semibold text-white sm:col-start-4">Create User</button>
        </form>
      )}

      {error && (
        <p className="mt-4 rounded-xl bg-red-50 px-4 py-3 text-[13px] text-red-700">{error}</p>
      )}
      {success && (
        <p className="mt-4 rounded-xl bg-[#D7F5DC] px-4 py-3 text-[13px] font-medium text-[#168445]">{success}</p>
      )}

      <div className="mt-6 overflow-hidden rounded-2xl border border-black/[0.05] bg-white">
        {users.map((user) => (
          <div key={user.email} className="flex items-center gap-3 border-b border-black/[0.05] p-5 last:border-0">
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-[#D7F5DC] font-bold">{user.name?.[0] || "A"}</span>
            <div className="min-w-0 flex-1">
              <p className="truncate font-semibold">{user.name}</p>
              <p className="truncate text-[12px] text-black/45">{user.email}</p>
            </div>
            <span className="hidden rounded-lg bg-[#D7F5DC] px-3 py-2 text-[12px] font-semibold capitalize sm:block">{user.role}</span>
            {user.email !== "moinkj33@gmail.com" && (
              <button
                type="button"
                onClick={() => removeUser(user.email)}
                className="grid h-9 w-9 place-items-center rounded-lg text-red-500 hover:bg-red-50"
                aria-label={`Remove ${user.name}`}
              >
                <FiTrash2 />
              </button>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
