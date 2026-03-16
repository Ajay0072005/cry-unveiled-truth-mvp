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

const driveSchema = z.object({
  fullName: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Please enter a valid email address"),
  phone: z.string().min(10, "Please enter a valid phone number"),
  organization: z.string().optional(),
  driveType: z.string().min(1, "Please select a drive type"),
  details: z.string().optional(),
});

type DriveFormData = z.infer<typeof driveSchema>;

interface SchoolDriveFormProps {
  children: React.ReactNode;
}

const SchoolDriveForm = ({ children }: SchoolDriveFormProps) => {
  const [open, setOpen] = useState(false);

  const {
    register,
    handleSubmit,
    setValue,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<DriveFormData>({
    resolver: zodResolver(driveSchema),
    defaultValues: {
      fullName: "",
      email: "",
      phone: "",
      organization: "",
      driveType: "",
      details: "",
    },
  });

  const onSubmit = (data: DriveFormData) => {
    console.log("School drive form submitted:", data);
    toast.success("Thank you for starting a drive!", {
      description: `We've received your details, ${data.fullName}. Our team will coordinate with you soon.`,
    });
    reset();
    setOpen(false);
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent className="sm:max-w-[500px] max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold text-charity-orange">
            Start a School Drive
          </DialogTitle>
          <DialogDescription>
            Fill in your details below to organize a school supply drive for our learning centers.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 mt-4">
          <div className="space-y-2">
            <Label htmlFor="drive-name">Full Name *</Label>
            <Input
              id="drive-name"
              placeholder="Enter your full name"
              {...register("fullName")}
            />
            {errors.fullName && (
              <p className="text-sm text-red-500">{errors.fullName.message}</p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="drive-email">Email Address *</Label>
            <Input
              id="drive-email"
              type="email"
              placeholder="you@example.com"
              {...register("email")}
            />
            {errors.email && (
              <p className="text-sm text-red-500">{errors.email.message}</p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="drive-phone">Phone Number *</Label>
            <Input
              id="drive-phone"
              type="tel"
              placeholder="Enter your phone number"
              {...register("phone")}
            />
            {errors.phone && (
              <p className="text-sm text-red-500">{errors.phone.message}</p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="drive-org">Organization / Community Name (Optional)</Label>
            <Input
              id="drive-org"
              placeholder="Enter your organization or community name"
              {...register("organization")}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="drive-type">Drive Type *</Label>
            <Select onValueChange={(value) => setValue("driveType", value)}>
              <SelectTrigger id="drive-type">
                <SelectValue placeholder="Select drive type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="books">Books</SelectItem>
                <SelectItem value="stationery">Stationery</SelectItem>
                <SelectItem value="educational-materials">Educational Materials</SelectItem>
                <SelectItem value="mixed">Mixed (All of the above)</SelectItem>
              </SelectContent>
            </Select>
            {errors.driveType && (
              <p className="text-sm text-red-500">{errors.driveType.message}</p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="drive-details">Additional Details (Optional)</Label>
            <Textarea
              id="drive-details"
              placeholder="Share any additional details about your drive..."
              {...register("details")}
            />
          </div>

          <Button
            type="submit"
            disabled={isSubmitting}
            className="w-full bg-charity-orange hover:bg-charity-light-orange text-white"
          >
            {isSubmitting ? "Submitting..." : "Start My Drive"}
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default SchoolDriveForm;
