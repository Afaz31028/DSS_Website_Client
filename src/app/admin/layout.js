import AdminNabvar from "@/Components/AdminNavbar";

export default function AdminLayout({ children }) {
  return (
      <div className="font-bangla min-h-full flex flex-col">
        <div>
            <AdminNabvar></AdminNabvar>
        </div>
        <div>
          {children}
        </div>
      </div>
  );
}
