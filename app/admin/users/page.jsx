"use client";

import { useState } from "react";
import { FiPlus, FiTrash2 } from "react-icons/fi";

export default function UsersPage() {
  const [users, setUsers] = useState([
    { name: "Agency Owner", email: "owner@demo.example", role: "Owner" },
    { name: "Demo Admin", email: "admin@demo.example", role: "Admin" },
  ]);

  return (
    <div>
      <div className="flex items-end justify-between">
        <div><p className="text-[13px] font-medium text-[#20B15A]">Access control</p><h2 className="mt-1 text-[26px] font-bold sm:text-[32px]">Admin Users</h2></div>
        <button className="grid h-[46px] w-[46px] place-items-center rounded-xl bg-[#20B15A] text-white sm:flex sm:w-auto sm:gap-2 sm:px-5"><FiPlus /><span className="hidden sm:inline">Add Admin</span></button>
      </div>
      <div className="mt-6 overflow-hidden rounded-2xl border border-black/[0.05] bg-white">
        {users.map((user, index) => (
          <div key={user.email} className="flex items-center gap-3 border-b border-black/[0.05] p-5 last:border-0">
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-[#D7F5DC] font-bold">{user.name[0]}</span>
            <div className="min-w-0 flex-1">
              <p className="truncate font-semibold">{user.name}</p>
              <p className="truncate text-[12px] text-black/45">{user.email}</p>
            </div>
            <select defaultValue={user.role} className="hidden rounded-lg border border-black/10 px-3 py-2 text-[13px] sm:block"><option>Owner</option><option>Admin</option></select>
            {index > 0 && <button onClick={() => setUsers((current) => current.filter((_, itemIndex) => itemIndex !== index))} className="grid h-9 w-9 place-items-center rounded-lg text-red-500 hover:bg-red-50"><FiTrash2 /></button>}
          </div>
        ))}
      </div>
    </div>
  );
}
