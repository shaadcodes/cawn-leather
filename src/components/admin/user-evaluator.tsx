"use client";

import { useState, useTransition } from "react";
import { Check, Loader2 } from "lucide-react";
import { updateUserEvaluationAction } from "@/actions/admin";

interface AdminUserRow {
  id: string;
  fullName: string;
  companyName: string;
  email: string;
  phoneWhatsapp: string | null;
  country: string;
  role: "ADMIN" | "UNVERIFIED_BUYER" | "VERIFIED_PARTNER";
  adminNotes: string | null;
}

function UserRowItem({ user }: { user: AdminUserRow }) {
  const [role, setRole] = useState(user.role);
  const [notes, setNotes] = useState(user.adminNotes ?? "");
  const [saved, setSaved] = useState(false);
  const [isPending, startTransition] = useTransition();

  function handleSave() {
    setSaved(false);
    startTransition(async () => {
      await updateUserEvaluationAction(user.id, role, notes);
      setSaved(true);
    });
  }

  return (
    <tr className="hover:bg-muted/30">
      <td className="p-4">
        <div className="font-medium">{user.fullName}</div>
        <div className="text-xs text-muted-foreground">{user.companyName}</div>
      </td>
      <td className="p-4 text-xs">
        <div>{user.email}</div>
        <div className="text-muted-foreground">{user.phoneWhatsapp || "—"}</div>
      </td>
      <td className="p-4 text-xs">{user.country}</td>
      <td className="p-4">
        <select
          value={role}
          onChange={(e) => setRole(e.target.value as AdminUserRow["role"])}
          className="bg-background border border-border px-2.5 py-1.5 text-xs focus:outline-none focus:border-primary"
        >
          <option value="UNVERIFIED_BUYER">Unverified Buyer</option>
          <option value="VERIFIED_PARTNER">Verified Partner</option>
          <option value="ADMIN">Admin</option>
        </select>
      </td>
      <td className="p-4">
        <input
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder="GST / Import vetting notes..."
          className="w-full min-w-45 bg-background border border-border px-2.5 py-1.5 text-xs focus:outline-none focus:border-primary"
        />
      </td>
      <td className="p-4 text-right">
        <button
          type="button"
          disabled={isPending}
          onClick={handleSave}
          className="bg-foreground text-background px-3.5 py-1.5 text-[0.7rem] font-semibold uppercase tracking-widest hover:bg-primary hover:text-primary-foreground transition-colors inline-flex items-center gap-1.5"
        >
          {isPending ? (
            <Loader2 className="w-3 h-3 animate-spin" />
          ) : saved ? (
            <Check className="w-3 h-3" />
          ) : null}
          {saved ? "Saved" : "Save"}
        </button>
      </td>
    </tr>
  );
}

export function UserEvaluator({ users }: { users: AdminUserRow[] }) {
  if (users.length === 0) {
    return (
      <div className="border border-border bg-card p-12 text-center text-sm text-muted-foreground">
        No signed-up buyers or enquiries logged yet.
      </div>
    );
  }

  return (
    <div className="border border-border bg-card overflow-x-auto">
      <table className="w-full text-left border-collapse text-sm">
        <thead>
          <tr className="border-b border-border text-[0.7rem] uppercase tracking-widest text-muted-foreground">
            <th className="p-4">Member / Company</th>
            <th className="p-4">Contact</th>
            <th className="p-4">Country</th>
            <th className="p-4">Partner Tier</th>
            <th className="p-4">Evaluation Notes</th>
            <th className="p-4 text-right">Update</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-border">
          {users.map((u) => (
            <UserRowItem key={u.id} user={u} />
          ))}
        </tbody>
      </table>
    </div>
  );
}
