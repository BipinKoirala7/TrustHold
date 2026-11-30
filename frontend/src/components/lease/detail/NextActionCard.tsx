import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { NextAction } from "@/lib/schema/leaseSchema";

type Copy = { title: string; description: string; button?: string };

const COPY: Record<NextAction, Copy> = {
  WAIT_FOR_TENANT: {
    title: "Waiting for your tenant",
    description: "The tenant hasn't accepted the invitation yet.",
  },
  PAY_DEPOSIT: {
    title: "Pay your deposit",
    description: "Your security deposit must be paid before move-in.",
    button: "Pay deposit",
  },
  VERIFYING_PAYMENT: {
    title: "Verifying payment",
    description: "We're confirming your payment with eSewa.",
  },
  WAIT_FOR_DEPOSIT: {
    title: "Waiting for the deposit",
    description: "The tenant hasn't paid the security deposit yet.",
  },
  UPLOAD_MOVE_IN_PHOTOS: {
    title: "Add move-in photos",
    description: "Record the property's condition before moving in.",
  },
  CONFIRM_MOVE_IN: {
    title: "Confirm move-in",
    description: "Review the photos, then confirm the move-in.",
  },
  WAIT_FOR_MOVE_IN_CONFIRMATION: {
    title: "Awaiting move-in confirmation",
    description: "The other party needs to confirm the move-in.",
  },
  START_MOVE_OUT: {
    title: "Planning to move out?",
    description: "Start the move-out when the tenancy is ending.",
  },
  UPLOAD_MOVE_OUT_PHOTOS: {
    title: "Add move-out photos",
    description: "Record the property's condition at move-out.",
  },
  CONFIRM_MOVE_OUT: {
    title: "Confirm move-out",
    description: "Review the photos, then confirm the move-out.",
  },
  WAIT_FOR_MOVE_OUT_CONFIRMATION: {
    title: "Awaiting move-out confirmation",
    description: "The other party needs to confirm the move-out.",
  },
  PROPOSE_SETTLEMENT: {
    title: "Propose a settlement",
    description: "Suggest how the deposit should be split.",
  },
  REVIEW_PROPOSAL: {
    title: "Review the proposal",
    description: "A deposit split is waiting for your response.",
  },
  WAIT_FOR_OTHER_PARTY: {
    title: "Waiting for a response",
    description: "The other party hasn't agreed to the proposal yet.",
  },
  WAIT_FOR_ADMIN: {
    title: "Awaiting final confirmation",
    description: "An admin will close the settlement.",
  },
  CLOSE_SETTLEMENT: {
    title: "Close the settlement",
    description: "Both parties have agreed to the split.",
  },
  VIEW_RELEASE: {
    title: "Deposit settled",
    description: "See how the deposit was released.",
  },
};

export function NextActionCard({ action }: { action: NextAction }) {
  const { title, description, button } = COPY[action];

  return (
    <Card className="h-fit">
      <CardHeader>
        <p className="text-xs font-semibold uppercase tracking-wide text-primary">
          Next action
        </p>
        <CardTitle className="text-xl">{title}</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <p className="text-sm text-muted-foreground">{description}</p>
        {/* Disabled until the feature behind it is built */}
        {button && (
          <Button className="w-full" disabled>
            {button}
          </Button>
        )}
      </CardContent>
    </Card>
  );
}
