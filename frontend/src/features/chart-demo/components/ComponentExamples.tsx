import { useState } from "react";
import { Check, Plus } from "lucide-react";
import { PageHeader, StatusBadge } from "@/components/patterns/Page";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { NativeSelect } from "@/components/ui/native-select";
import { Textarea } from "@/components/ui/textarea";
import { ComponentCatalogue } from "./ComponentCatalogue";
import { Label } from "@/components/ui/label";

export function ComponentExamples() {
  const [saved, setSaved] = useState(false);

  return (
    <>
      <PageHeader
        title="Components"
        description="Compare styles and find the controls available in Stack."
        actions={
          <>
            <Label htmlFor="style-preview">Style</Label>
            <NativeSelect
              id="style-preview"
              defaultValue={document.documentElement.dataset.theme ?? "school"}
              onChange={(event) => {
                document.documentElement.dataset.theme = event.target.value;
              }}
            >
              <option value="school">School Portal</option>
              <option value="employee">Employee Portal</option>
            </NativeSelect>
          </>
        }
      />
      <div className="grid items-start gap-4 md:grid-cols-2">
        <Card className="gap-4 p-5 shadow-none">
          <h2>Example form</h2>
          <form
            className="space-y-4"
            onSubmit={(event) => {
              event.preventDefault();
              setSaved(true);
            }}
            onReset={() => setSaved(false)}
          >
            <div className="grid gap-2">
              <Label htmlFor="example-name">Example name</Label>
              <Input
                id="example-name"
                aria-describedby="example-hint"
                defaultValue="Monthly report"
                required
                onChange={() => setSaved(false)}
              />
              <p className="text-sm text-muted-foreground" id="example-hint">
                Changes only last while this page is open.
              </p>
            </div>
            <div className="grid gap-2">
              <Label htmlFor="example-notes">Notes (optional)</Label>
              <Textarea id="example-notes" onChange={() => setSaved(false)} />
            </div>
            <div className="flex flex-wrap gap-2">
              <Button type="submit">
                {saved ? <Check /> : <Plus />}
                {saved ? "Saved" : "Save example"}
              </Button>
              <Button type="reset" variant="outline">
                Reset
              </Button>
              <Button type="button" disabled>
                Disabled
              </Button>
            </div>
            <span role="status" className="sr-only">
              {saved ? "Example saved for this visit." : ""}
            </span>
          </form>
        </Card>
        <Card className="gap-4 p-5 shadow-none">
          <h2>Status badges</h2>
          <div className="flex flex-wrap gap-2">
            <StatusBadge tone="neutral" label="Draft" />
            <StatusBadge tone="info" label="In review" />
            <StatusBadge tone="success" label="Active" />
            <StatusBadge tone="warning" label="Due soon" />
            <StatusBadge tone="danger" label="Needs attention" />
          </div>
        </Card>
      </div>
      <ComponentCatalogue />
    </>
  );
}
