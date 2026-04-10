import type { InfoField } from '../types';

interface InfoTableProps {
  fields: InfoField[];
}

export default function InfoTable({ fields }: InfoTableProps) {
  const visible = fields.filter((f) => f.visible && f.value);
  if (visible.length === 0) return null;

  return (
    <div className="rounded-xl overflow-hidden border border-kborder shadow-card">
      <table className="wiki-table">
        <tbody>
          {visible.map((field) => (
            <tr key={field.id}>
              <td className="label">{field.label}</td>
              <td className="value">{field.value}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
