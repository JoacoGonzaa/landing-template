export default function Input({ label, type = "text", value, onChange }) {
  return (
    <div className="flex flex-col mb-4">
      <label className="mb-1 font-medium">{label}</label>
      <input
        type={type}
        value={value}
        onChange={onChange}
        className="p-2 border rounded-lg dark:bg-gray-700 dark:border-gray-600"
      />
    </div>
  );
}
