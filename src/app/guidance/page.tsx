import PersonalizedGuidanceForm from "@/components/personalized-guidance-form";

export default function GuidancePage() {
  return (
    <div className="flex flex-col gap-4">
      <div className="text-left">
        <h1 className="font-headline text-3xl font-bold">Personalized Guidance</h1>
        <p className="text-muted-foreground max-w-2xl">
          Describe your situation or questions about self-advocacy, legal rights, or personal development. Our AI assistant will provide tailored guidance and resources to support you.
        </p>
      </div>
      <PersonalizedGuidanceForm />
    </div>
  );
}
