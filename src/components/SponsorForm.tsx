import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { toast } from "sonner";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogDescription,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const sponsorSchema = z.object({
  fullName: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Please enter a valid email address"),
  phone: z.string().min(10, "Please enter a valid phone number"),
  amount: z.string().min(1, "Please select a sponsorship amount"),
  message: z.string().optional(),
});

type SponsorFormData = z.infer<typeof sponsorSchema>;

interface SponsorFormProps {
  children: React.ReactNode;
}

const SponsorForm = ({ children }: SponsorFormProps) => {
  const [open, setOpen] = useState(false);

  const {
    register,
    handleSubmit,
    setValue,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<SponsorFormData>({
    resolver: zodResolver(sponsorSchema),
    defaultValues: {
      fullName: "",
      email: "",
      phone: "",
      amount: "",
      message: "",
    },
  });

  const onSubmit = (data: SponsorFormData) => {
    console.log("Sponsor form submitted:", data);
    toast.success("Thank you for your sponsorship!", {
      description: `We've received your details, ${data.fullName}. Our team will contact you shortly.`,
    });
    reset();
    setOpen(false);
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent className="sm:max-w-[500px] max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold text-charity-blue">
            Sponsor a Student
          </DialogTitle>
          <DialogDescription>
            Fill in your details below to sponsor a rag-picking student's education.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 mt-4">
          <div className="space-y-2">
            <Label htmlFor="sponsor-name">Full Name *</Label>
            <Input
              id="sponsor-name"
              placeholder="Enter your full name"
              {...register("fullName")}
            />
            {errors.fullName && (
              <p className="text-sm text-red-500">{errors.fullName.message}</p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="sponsor-email">Email Address *</Label>
            <Input
              id="sponsor-email"
              type="email"
              placeholder="you@example.com"
              {...register("email")}
            />
            {errors.email && (
              <p className="text-sm text-red-500">{errors.email.message}</p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="sponsor-phone">Phone Number *</Label>
            <Input
              id="sponsor-phone"
              type="tel"
              placeholder="Enter your phone number"
              {...register("phone")}
            />
            {errors.phone && (
              <p className="text-sm text-red-500">{errors.phone.message}</p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="sponsor-amount">Monthly Sponsorship Amount *</Label>
            <Select onValueChange={(value) => setValue("amount", value)}>
              <SelectTrigger id="sponsor-amount">
                <SelectValue placeholder="Select an amount" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="500">₹500 / month</SelectItem>
                <SelectItem value="1000">₹1,000 / month</SelectItem>
                <SelectItem value="2000">₹2,000 / month</SelectItem>
                <SelectItem value="5000">₹5,000 / month</SelectItem>
              </SelectContent>
            </Select>
            {errors.amount && (
              <p className="text-sm text-red-500">{errors.amount.message}</p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="sponsor-message">Message (Optional)</Label>
            <Textarea
              id="sponsor-message"
              placeholder="Share why you'd like to sponsor a student..."
              {...register("message")}
            />
          </div>

          <Button
            type="submit"
            disabled={isSubmitting}
            className="w-full bg-charity-orange hover:bg-charity-light-orange text-white"
          >
            {isSubmitting ? "Submitting..." : "Submit Sponsorship"}
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default SponsorForm;
