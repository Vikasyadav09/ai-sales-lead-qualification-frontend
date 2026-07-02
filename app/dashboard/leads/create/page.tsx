import CreateLeadForm from "@/components/leads/create-lead-form";

export default function CreateLeadPage() {
  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div>
        <h2 className="text-3xl font-bold tracking-tight">Create Lead</h2>
        <p className="text-muted-foreground mt-1">
          Add a new lead to your sales pipeline
        </p>
      </div>

      <div className="bg-card shadow-sm rounded-xl border p-6">
        <CreateLeadForm />
      </div>
    </div>
  );
}