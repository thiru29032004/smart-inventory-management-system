import { Construction } from "lucide-react";
import EmptyState from "../components/EmptyState.jsx";

export default function ComingSoonPage({ moduleName }) {
  return (
    <EmptyState
      icon={Construction}
      title={`${moduleName} isn't built yet`}
      description="This module is scheduled for a later development phase. The navigation link is real; the page content will follow."
    />
  );
}
