import { ArrowRight, ClipboardList, Wallet } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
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
  const Icon = action.includes("DEPOSIT") ? Wallet : ClipboardList;

  return (
    <Card className="h-fit gap-0 overflow-hidden py-0">
      <div className="space-y-4 bg-primary p-6 text-primary-foreground">
        <Icon className="size-7" />
        <div className="space-y-1">
          <p className="text-xs font-semibold uppercase tracking-wide opacity-80">
            Next action
          </p>
          <h2 className="text-xl font-bold">{title}</h2>
        </div>
      </div>
      <div className="space-y-5 p-6">
        <p className="text-sm leading-relaxed text-muted-foreground">
          {description}
        </p>
        {button && (
          <Button size="lg" className="w-full" disabled>
            {button}
            <ArrowRight />
          </Button>
        )}
      </div>
    </Card>
  );
}
