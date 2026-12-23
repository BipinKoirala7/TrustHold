import { Metadata } from "next";
import CreatePropertyDialog from "@/components/properties/create-property-dialog";
import { PropertiesView } from "@/components/properties/PropertiesView";

export const metadata: Metadata = {
  title: "Properties",
  description: "Manage your properties",
};

export default function PropertiesPage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col items-start justify-between gap-2 sm:flex-row sm:items-center">
        <div className="flex flex-col">
          <h1 className="text-2xl font-bold tracking-tight">Properties</h1>
          <p className="text-muted-foreground">
            View the properties linked to your leases.
          </p>
        </div>
        <CreatePropertyDialog />
      </div>

      <PropertiesView />
    </div>
  );
}
