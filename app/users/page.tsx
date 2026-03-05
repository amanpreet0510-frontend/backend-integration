"use client";
import React, { useState, useEffect } from "react";
import { User } from "@/types/users";

const Users = () => {
  const [users, setUsers] = useState<User[]>([]);
  const [error, setError] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [editId, setEditId] = useState("");
  const [search, setSearch] = useState("");

  const fetchUsers = async () => {
    try {
      const res = await fetch("/api/users");
      if (!res.ok) {
        throw new Error("failed to fetch");
      }
      const data: User[] = await res.json();
      setUsers(data);
    } catch (err: any) {
      setError(err.message);
    } finally {
    }
  };
  useEffect(() => {
    fetchUsers();
  }, []);

  const addUser = async () => {
    const addData = { name, email };
    try {
      const res = await fetch("/api/users", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(addData),
      });
      if (!res.ok) {
        throw new Error("failed to fetch");
      }
      const result: User = await res.json();
      setUsers((prev) => [...prev, result]);
      setName("");
      setEmail("");
    } catch (err: any) {
      setError(err.message);
    } finally {
    }
  };

  const deleteUser = async (id: string) => {
    try {
      const res = await fetch(`api/users/${id}`, {
        method: "DELETE",
      });
      if (!res.ok) {
        throw new Error("failed to fetch");
      }
      const result: User = await res.json();
      setUsers((prev) => prev.filter((user) => user.id !== id));
      setName("");
      setEmail("");
    } catch (err: any) {
      setError(err.message);
    } finally {
    }
  };

  const editUser = async (id: string) => {
    try {
      const res = await fetch(`api/users/${id}`, {
        method: "PUT",
      });
      if (!res.ok) {
        throw new Error("failed to fetch");
      }
      const result: User = await res.json();
      setUsers((prevUsers) =>
        prevUsers.map((user) => (user.id === id ? result : user)),
      );

      setName("");
      setEmail("");
    } catch (err: any) {
      setError(err.message);
    } finally {
    }
  };
  const handleEdit = (user: User) => {
    setName(user.name);
    setEmail(user.email);
    setEditId(user.id);
  };
  const filteredUsers = users.filter((user) => {
    const query = search.toLowerCase();
    return user.name?.toLowerCase().includes(query);
  });

  return (
    <>
      <div>
        <input
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
          }}
          placeholder="search"
          className="h-10 w-30 bg-blue-100"
        />
        <button className="bg-black text-white h-10 w-20">Search</button>
        <table>
          <thead className="flex justify-between">
            <tr>Name</tr>
            <tr>Email</tr>
          </thead>
          {filteredUsers.map((item) => (
            <>
              <div key={item.id} className="flex justify-between">
                <tr>{item.name}</tr>
                <tr>{item.email}</tr>
                <button onClick={() => deleteUser(item.id)}>Delete</button>
                <button onClick={() => handleEdit(item)}>EDIT</button>
              </div>
            </>
          ))}
        </table>
        <form
          className=""
          onSubmit={(e) => {
            e.preventDefault();
            addUser();
          }}
        >
          <div className="flex gap-25">
            <label>Name</label>
            <input
              className="h-10 w-40 bg-blue-100"
              value={name}
              required
              onChange={(e) => {
                setName(e.target.value);
              }}
            ></input>
          </div>
          <div className="flex gap-25 mt-5">
            <label>Email</label>
            <input
              className="h-10 w-40 bg-blue-100"
              value={email}
              required
              onChange={(e) => {
                setEmail(e.target.value);
              }}
            ></input>
          </div>
          <button onClick={() => editUser}>
            {editId ? "Update User" : "Add User"}
          </button>
        </form>
      </div>
    </>
  );
};

export default Users;
