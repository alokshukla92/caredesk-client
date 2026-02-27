import { Bell } from 'lucide-react';

export default function Header({ clinicName = 'CareDesk' }) {
  return (
    <header className="flex items-center justify-between border-b border-gray-200 bg-white px-6 py-3">
      <div>
        <h1 className="text-lg font-semibold text-gray-900">{clinicName}</h1>
        <p className="text-xs text-gray-500">Hospital Management System</p>
      </div>
      <div className="flex items-center gap-3">
        <button className="relative rounded-lg p-2 text-gray-400 hover:bg-gray-100 hover:text-gray-600">
          <Bell size={18} />
          <span className="absolute right-1 top-1 h-2 w-2 rounded-full bg-red-500" />
        </button>
      </div>
    </header>
  );
}
