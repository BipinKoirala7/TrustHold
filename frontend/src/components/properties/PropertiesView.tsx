"use client";

import { Filter, Search } from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import PropertiesTable from "./properties-table";
import { PropertyType, propertyTypeLabels } from "@/lib/schema/propertySchema";
import { useState } from "react";

export function PropertiesView() {
  const [search, setSearch] = useState("");
  const [type, setType] = useState<PropertyType | "ALL">("ALL");
  return (
    <>
      <div className="flex flex-col gap-3 rounded-xl border bg-card p-4 shadow-sm sm:flex-row">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by name, address or city..."
            className="pl-9"
          />
        </div>

        <Select
          value={type}
          onValueChange={(value) => setType(value as PropertyType | "ALL")}
        >
          <SelectTrigger className="sm:w-48">
            <Filter className="size-4" />
            <SelectValue>
              {type === "ALL" ? "All" : propertyTypeLabels[type]}
            </SelectValue>
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="ALL">All</SelectItem>
            <SelectItem value="APARTMENT">Apartment</SelectItem>
            <SelectItem value="HOUSE">House</SelectItem>
            <SelectItem value="LAND">Land</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <PropertiesTable search={search} type={type} />
    </>
  );
}
