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
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import type { ListingItem } from "@/data/listingTypes";

const schema = z.object({
  quote: z
    .string()
    .trim()
    .min(3, "At least 3 characters")
    .max(200, "Max 200 characters"),
  scope: z
    .string()
    .trim()
    .max(500, "Max 500 characters")
    .optional()
    .or(z.literal("")),
  submitter_name: z.string().trim().min(2, "At least 2 characters").max(100),
  submitter_email: z.string().trim().email("Invalid email").max(255),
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

export const SubmitQuoteModal = ({ listing, open, onOpenChange }: Props) => {
  const form = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      quote: "",
      scope: "",
      submitter_name: "",
      submitter_email: "",
      submitter_phone: "",
    },
  });

  const onSubmit = (_values: FormValues) => {
    toast.success("Quote submitted", {
      description:
        "Thanks! Someone from the team will reach out shortly to verify your details.",
    });
    form.reset();
    onOpenChange(false);
  };

  if (!listing) return null;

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
          <DialogTitle className="font-display text-2xl">Submit a quote</DialogTitle>
          <DialogDescription>
            Share indicative pricing for this tradie. Submissions are verified by our team
            before going live.
          </DialogDescription>
        </DialogHeader>

        <div className="rounded-xl border border-border bg-secondary/40 p-3 text-sm">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-nv-red">
            {listing.suburb}
          </p>
          <p className="font-medium text-foreground">{listing.name}</p>
          {listing.trade && (
            <p className="text-xs text-muted-foreground">{listing.trade}</p>
          )}
        </div>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <FormField
              control={form.control}
              name="quote"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Quote / pricing</FormLabel>
                  <FormControl>
                    <Input
                      placeholder="e.g. $120/hr, Fixed $450 callout, From $2,500"
                      maxLength={200}
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="scope"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>
                    Scope of work <span className="text-muted-foreground">(optional)</span>
                  </FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder="What was this quote for? e.g. bathroom reno, switchboard upgrade…"
                      maxLength={500}
                      rows={3}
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
              <Button type="submit">Submit for verification</Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
};

export default SubmitQuoteModal;
