import { TriangleAlert } from "lucide-react";
import { Button } from "@/components/ui/button";
import StateCard from "./StateCard";

export default function PropertiesError({ onRetry }: { onRetry: () => void }) {
  return (
    <StateCard
      icon={TriangleAlert}
      variant="destructive"
      header="Something went wrong"
      description="We couldn't load your properties. Please try again."
      action={
        <Button variant="outline" size="sm" onClick={onRetry}>
          Try again
        </Button>
      }
    />
  );
}
