import { useLocation } from "react-router-dom";
import { Construction } from "lucide-react";

const pageDetails: Record<string, { title: string; description: string }> = {
  "/settings": {
    title: "Settings",
    description: "Workspace settings will be added in a future update.",
  },
};

export default function ComingSoonPage() {
  const location = useLocation();

  const page = pageDetails[location.pathname] ?? {
    title: "Coming soon",
    description: "This section is not available yet.",
  };

  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center rounded-2xl border border-slate-200 bg-white px-6 text-center">
      <div className="rounded-2xl bg-brand-50 p-4 text-brand-600">
        <Construction size={30} />
      </div>

      <h1 className="mt-5 text-2xl font-bold text-slate-900">
        {page.title}
      </h1>

      <p className="mt-2 max-w-md text-sm leading-6 text-slate-500">
        {page.description}
      </p>
    </div>
  );
}