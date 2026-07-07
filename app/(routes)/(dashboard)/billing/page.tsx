import { ClerkLoaded, ClerkLoading, PricingTable } from "@clerk/nextjs"

const BillingPage = () => {
  return (
    <div className="w-full max-w-6xl px-6 py-6 mx-auto">
      <div className="mb-6">
        <h1 className="text-2xl font-semibold tracking-tight">Billing</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Manage your subscription and billing information.
        </p>
      </div>

      <ClerkLoading>
        <div className="flex items-center justify-center h-64">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
        </div>
      </ClerkLoading>

      <ClerkLoaded>
      {/* 
        NOTE: You must enable Billing in the Clerk Dashboard for this to work.
        Visit: https://dashboard.clerk.com/last-active?path=billing/settings 
      */}
      <div className="rounded-lg border border-dashed border-border p-8 text-center">
        <h3 className="mb-2 text-lg font-semibold">Billing is not enabled yet</h3>
        <p className="text-sm text-muted-foreground">
          To see the pricing table, please go to your Clerk Dashboard and enable billing.
        </p>
      </div>
      {/* 
        Once billing is enabled, you can uncomment this:
        <PricingTable for="user" newSubscriptionRedirectUrl="/billing" />
      */}
      </ClerkLoaded>
    </div>
  )
}

export default BillingPage