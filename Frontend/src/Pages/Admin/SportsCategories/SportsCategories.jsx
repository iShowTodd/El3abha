import Button from "../../../Components/Button.jsx";
import { FormField } from "../../../Components/Fields/FormField.jsx";
import InputField from "../../../Components/Fields/InputFields.jsx";
import Card from "../Components/Card.jsx";
import SportsCategoriesLogic from "./SportsCategoriesLogic.jsx";

export default function SportsCategories() {
  const {
    categories, selected, selectedId, message, editRef,
    updateCategory, openEdit, addCategory, toggleStatus, saveCategory,
  } = SportsCategoriesLogic();

  return (
    <div>
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Sports categories</h1>
          <p className="mt-1 text-sm text-slate-500">
            Organize discovery and keep stadium categories consistent.
          </p>
        </div>
        <Button
          onClick={addCategory}
          className="rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-medium text-white"
          title="Add category"
        />
      </div>

      <div className="mt-6 grid grid-cols-3 gap-4">
        {categories.map((c) => (
          <Card key={c.id} className={selectedId === c.id ? "border-blue-500" : ""}>
            {c.image ? (
              <img src={c.image} alt={c.name} className="h-40 w-full rounded-xl object-cover" />
            ) : (
              <div className="h-40 w-full rounded-xl bg-slate-200" />
            )}
            <p className="mt-4 text-lg font-semibold text-slate-900">{c.name}</p>
            <Button
              onClick={() => toggleStatus(c)}
              className={`mt-2 rounded-full px-3 py-1 text-xs font-medium ${
                c.status === "Active" ? "bg-green-50 text-green-700" : "bg-slate-100 text-slate-500"
              }`}
              title={c.status}
            />
            <p className="mt-3 text-xs text-slate-500">
              {c.stadiums} approved stadiums · {c.bookings} October bookings
            </p>
            <Button
              onClick={() => openEdit(c.id)}
              className={`mt-4 w-full rounded-lg border py-2 text-xs font-medium ${
                selectedId === c.id
                  ? "border-blue-500 bg-blue-50 text-blue-600"
                  : "border-slate-200 bg-white text-slate-900"
              }`}
              title={selectedId === c.id ? "Editing" : "Edit category"}
            />
          </Card>
        ))}
      </div>

      <div ref={editRef} className="mt-4 grid grid-cols-2 gap-4">
        {selected ? (
          <Card>
            <h2 className="text-sm font-semibold text-slate-900">
              Edit category · {selected.name}
            </h2>

            <FormField
              label="Category name"
              htmlFor={`admin-category-name-${selected.id}`}
              variant="compact"
              className="mt-4"
            >
              <InputField
                id={`admin-category-name-${selected.id}`}
                value={selected.name}
                onChange={(e) => updateCategory(selected.id, { name: e.target.value })}
                className="w-full text-sm text-slate-700 outline-none"
              />
            </FormField>

            <FormField
              label="Description"
              htmlFor={`admin-category-description-${selected.id}`}
              variant="compact"
              className="mt-3"
            >
              <InputField
                id={`admin-category-description-${selected.id}`}
                value={selected.description}
                onChange={(e) => updateCategory(selected.id, { description: e.target.value })}
                rows={2}
                className="w-full text-sm text-slate-700 outline-none"
              />
            </FormField>

            <FormField
              label="Discovery order"
              htmlFor={`admin-category-order-${selected.id}`}
              variant="compact"
              className="mt-3"
            >
              <InputField
                id={`admin-category-order-${selected.id}`}
                type="number"
                value={selected.order}
                onChange={(e) => updateCategory(selected.id, { order: Number(e.target.value) })}
                className="w-full text-sm text-slate-700 outline-none"
              />
            </FormField>

            <FormField
              label="Category icon"
              htmlFor={`admin-category-icon-${selected.id}`}
              variant="compact"
              className="mt-3"
            >
              <InputField
                id={`admin-category-icon-${selected.id}`}
                value={selected.icon}
                onChange={(e) => updateCategory(selected.id, { icon: e.target.value })}
                className="w-full text-sm text-slate-700 outline-none"
              />
            </FormField>

            <div className="mt-4 flex items-center gap-3">
              <Button
                onClick={saveCategory}
                className="rounded-lg bg-blue-600 px-4 py-2 text-xs font-medium text-white"
                title="Save category"
              />
              {message && <p className="text-xs text-green-700">{message}</p>}
            </div>
          </Card>
        ) : (
          <Card>
            <h2 className="text-sm font-semibold text-slate-900">Edit category</h2>
            <p className="mt-3 text-xs text-slate-500">
              Press "Edit category" on any card above to edit it here.
            </p>
          </Card>
        )}

        <Card>
          <h2 className="text-sm font-semibold text-slate-900">Category rules</h2>
          <div className="mt-3">
            {categories.map((c) => (
              <div
                key={c.id}
                className="border-b border-slate-200 py-3 text-xs last:border-b-0"
              >
                <p className="text-slate-900">{c.name}</p>
                <p className="mt-0.5 text-slate-600">
                  {c.venues || "No venue types yet"} · {c.status}
                </p>
              </div>
            ))}
          </div>
          <p className="mt-3 text-xs text-slate-500">
            Categories with existing stadiums cannot be deleted. Archive a
            category to hide it from new listing creation.
          </p>
        </Card>
      </div>
    </div>
  );
}
