// "English under each word": shown in place of the BSB link while reading the Greek.
export default function IlinToggle({ checked, onChange, className = '' }) {
  return (
    <label className={`ilin-tog ${className}`}>
      <input type="checkbox" checked={!!checked} onChange={(e) => onChange(e.target.checked)} />
      <span>English under words</span>
    </label>
  );
}
