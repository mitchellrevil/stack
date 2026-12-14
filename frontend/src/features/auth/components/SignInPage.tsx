import { PageHeader } from "@/components/patterns/Page";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

export function SignInPage({
  onSignIn,
  error,
}: {
  onSignIn: () => void;
  error?: string;
}) {
  return (
    <main className="grid min-h-dvh place-items-center p-4">
      <Card className="w-full max-w-md gap-4 p-6 shadow-none">
        <PageHeader
          title="Sign in to Stack"
          description="Use your work account to continue."
        />
        {error && (
          <p role="alert" className="text-destructive">
            {error}
          </p>
        )}
        <Button onClick={onSignIn}>Sign in with Microsoft</Button>
      </Card>
    </main>
  );
}
