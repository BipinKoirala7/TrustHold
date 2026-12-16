import { Building2 } from "lucide-react";
import StateCard from "./StateCard";

export default function NoProperties() {
  return (
    <StateCard
      icon={Building2}
      header="No properties yet"
      description="Properties you add while creating a lease will appear here."
    />
  );
}
