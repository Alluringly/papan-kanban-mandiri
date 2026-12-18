// src/components/SearchBar.jsx (Iterasi 3 — Pencarian Tugas)
function SearchBar({ value, onChange }) {
  return (
    <div className="baris" style={{ margin: '12px 0 0' }}>
      <input
        className="input"
        type="text"
        placeholder="Cari tugas berdasarkan judul..."
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
      {value !== '' && (
        <button
          type="button"
          className="tombol tombol-filter"
          onClick={() => onChange('')}
        >
          Bersihkan
        </button>
      )}
    </div>
  );
}

export default SearchBar;
