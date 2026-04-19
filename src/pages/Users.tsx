import { useEffect, useState } from "react";
import UserTable from "../components/UserTable";
import { fetchUsers, UserRecord } from "../services/api";

function Users() {
  const [users, setUsers] = useState<UserRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | undefined>();

  useEffect(() => {
    async function load() {
      try {
        const response = await fetchUsers();
        setUsers(response.map((user, index) => ({ ...user, rank: index + 1 })));
      } catch (err) {
        setError("Unable to load users.");
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);

  return (
    <div className="space-y-6">
      <div className="card-surface rounded-3xl border border-border/70 p-6 shadow-soft">
        <p className="text-sm uppercase tracking-[0.3em] text-slate-500">Users</p>
        <h2 className="mt-2 text-3xl font-semibold">Full contributor roster</h2>
        <p className="mt-3 max-w-2xl text-slate-400">Search, filter, and explore every linked user in the system.</p>
      </div>
      <UserTable users={users} loading={loading} error={error} />
    </div>
  );
}

export default Users;
