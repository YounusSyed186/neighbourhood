import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "sonner";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import type { ListingItem } from "@/data/listingTypes";

const schema = z.object({
  price: z.coerce
    .number({ invalid_type_error: "Enter a valid price" })
    .int("Must be a whole number")
    .positive("Must be greater than 0")
    .max(50_000_000, "Must be ≤ 50,000,000"),
  source: z
    .string()
    .trim()
    .min(3, "At least 3 characters")
    .max(200, "Max 200 characters"),
  submitter_name: z
    .string()
    .trim()
    .min(2, "At least 2 characters")
    .max(100, "Max 100 characters"),
  submitter_email: z
    .string()
    .trim()
    .email("Invalid email")
    .max(255, "Max 255 characters"),
  submitter_phone: z
    .string()
    .trim()
    .max(30, "Max 30 characters")
    .optional()
    .or(z.literal("")),
});

type FormValues = z.input<typeof schema>;

interface Props {
  listing: ListingItem | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export const UpdatePriceModal = ({ listing, open, onOpenChange }: Props) => {
  const form = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      price: "" as unknown as number,
      source: "",
      submitter_name: "",
      submitter_email: "",
      submitter_phone: "",
    },
  });

  const onSubmit = (_values: FormValues) => {
    toast.success("Submitted for verification", {
      description: "Our team will review and publish if approved.",
    });
    form.reset();
    onOpenChange(false);
  };

  if (!listing) return null;
  const isSold = listing.propertyStatus === "Sold";

  return (
    <Dialog
      open={open}
      onOpenChange={(o) => {
        if (!o) form.reset();
        onOpenChange(o);
      }}
    >
      <DialogContent className="max-w-lg max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="font-display text-2xl">
            {isSold ? "Update sold price" : "Update price"}
          </DialogTitle>
          <DialogDescription>
            Help us complete this record. Submissions are reviewed before being published.
          </DialogDescription>
        </DialogHeader>

        {/* Property summary */}
        <div className="flex gap-3 rounded-xl border border-border bg-secondary/40 p-3">
          {listing.imageUrl && (
            <img
              src={listing.imageUrl}
              alt={listing.name}
              className="h-20 w-20 flex-shrink-0 rounded-lg object-cover"
            />
          )}
          <div className="min-w-0 text-sm">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-nv-red">
              {listing.suburb}
            </p>
            <p className="truncate font-medium text-foreground">{listing.name}</p>
            <p className="mt-1 text-xs text-muted-foreground">
              {listing.propertyType ?? "Property"}
              {listing.bedrooms != null
                ? ` · ${listing.bedrooms} bed${listing.bedrooms > 1 ? "s" : ""}`
                : ""}
              {listing.bathrooms != null
                ? ` · ${listing.bathrooms} bath${listing.bathrooms > 1 ? "s" : ""}`
                : ""}
            </p>
            {listing.propertyStatus && (
              <p className="text-xs text-muted-foreground">
                Status: {listing.propertyStatus}
              </p>
            )}
          </div>
        </div>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <FormField
              control={form.control}
              name="price"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>{isSold ? "Sold price (AUD)" : "Price (AUD)"}</FormLabel>
                  <FormControl>
                    <Input
                      type="number"
                      inputMode="numeric"
                      placeholder="e.g. 1850000"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="source"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Source</FormLabel>
                  <FormControl>
                    <Input
                      placeholder="e.g. domain.com listing, agent, neighbour"
                      maxLength={200}
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <FormField
                control={form.control}
                name="submitter_name"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Your name</FormLabel>
                    <FormControl>
                      <Input placeholder="Jane Doe" maxLength={100} {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="submitter_email"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Your email</FormLabel>
                    <FormControl>
                      <Input
                        type="email"
                        placeholder="jane@example.com"
                        maxLength={255}
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
            <FormField
              control={form.control}
              name="submitter_phone"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>
                    Phone <span className="text-muted-foreground">(optional)</span>
                  </FormLabel>
                  <FormControl>
                    <Input
                      type="tel"
                      placeholder="+61 4xx xxx xxx"
                      maxLength={30}
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <DialogFooter className="gap-2">
              <Button type="button" variant="ghost" onClick={() => onOpenChange(false)}>
                Cancel
              </Button>
              <Button type="submit">Send for verification</Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
};

export default UpdatePriceModal;
