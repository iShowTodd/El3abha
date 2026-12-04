import { useState, useRef } from "react";
import { getSportsCategoriesData } from "../../../services/adminService.js";

export default function useSportsCategories() {
  const [categories, setCategories] = useState(getSportsCategoriesData().categories);
  const [selectedId, setSelectedId] = useState(null);
  const [message, setMessage] = useState("");
  const editRef = useRef(null);

  const selected = categories.find((c) => c.id === selectedId);

  function updateCategory(id, changes) {
    setCategories(categories.map((c) => (c.id === id ? { ...c, ...changes } : c)));
    setMessage("");
  }

  function openEdit(id) {
    setSelectedId(id);
    setMessage("");
    setTimeout(() => {
      editRef.current?.scrollIntoView({ behavior: "smooth" });
    }, 50);
  }

  function addCategory() {
    const newId = Math.max(...categories.map((c) => c.id)) + 1;
    setCategories([
      ...categories,
      { id: newId, name: "New category", image: "", status: "Active", stadiums: 0, bookings: 0, description: "", order: newId, icon: "", venues: "" },
    ]);
    openEdit(newId);
  }

  function toggleStatus(c) {
    updateCategory(c.id, { status: c.status === "Active" ? "Archived" : "Active" });
  }

  function saveCategory() {
    setMessage("Category saved.");
  }

  return {
    categories, selected, selectedId, message, editRef,
    updateCategory, openEdit, addCategory, toggleStatus, saveCategory,
  };
}
