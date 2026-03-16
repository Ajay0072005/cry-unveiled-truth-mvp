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

const volunteerSchema = z.object({
  fullName: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Please enter a valid email address"),
  phone: z.string().min(10, "Please enter a valid phone number"),
  subject: z.string().min(1, "Please select your subject expertise"),
  availability: z.string().min(1, "Please select your availability"),
  motivation: z.string().optional(),
});

type VolunteerFormData = z.infer<typeof volunteerSchema>;

interface VolunteerFormProps {
  children: React.ReactNode;
}

const VolunteerForm = ({ children }: VolunteerFormProps) => {
  const [open, setOpen] = useState(false);

  const {
    register,
    handleSubmit,
    setValue,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<VolunteerFormData>({
    resolver: zodResolver(volunteerSchema),
    defaultValues: {
      fullName: "",
      email: "",
      phone: "",
      subject: "",
      availability: "",
      motivation: "",
    },
  });

  const onSubmit = (data: VolunteerFormData) => {
    console.log("Volunteer form submitted:", data);
    toast.success("Thank you for volunteering!", {
      description: `We've received your application, ${data.fullName}. Our team will reach out with next steps.`,
    });
    reset();
    setOpen(false);
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent className="sm:max-w-[500px] max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold text-charity-teal">
            Volunteer as a Teacher
          </DialogTitle>
          <DialogDescription>
            Fill in your details below to volunteer as a teacher at our learning centers.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 mt-4">
          <div className="space-y-2">
            <Label htmlFor="volunteer-name">Full Name *</Label>
            <Input
              id="volunteer-name"
              placeholder="Enter your full name"
              {...register("fullName")}
            />
            {errors.fullName && (
              <p className="text-sm text-red-500">{errors.fullName.message}</p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="volunteer-email">Email Address *</Label>
            <Input
              id="volunteer-email"
              type="email"
              placeholder="you@example.com"
              {...register("email")}
            />
            {errors.email && (
              <p className="text-sm text-red-500">{errors.email.message}</p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="volunteer-phone">Phone Number *</Label>
            <Input
              id="volunteer-phone"
              type="tel"
              placeholder="Enter your phone number"
              {...register("phone")}
            />
            {errors.phone && (
              <p className="text-sm text-red-500">{errors.phone.message}</p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="volunteer-subject">Subject Expertise *</Label>
            <Select onValueChange={(value) => setValue("subject", value)}>
              <SelectTrigger id="volunteer-subject">
                <SelectValue placeholder="Select your expertise" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="mathematics">Mathematics</SelectItem>
                <SelectItem value="english">English</SelectItem>
                <SelectItem value="science">Science</SelectItem>
                <SelectItem value="computer-skills">Computer Skills</SelectItem>
                <SelectItem value="arts-crafts">Arts & Crafts</SelectItem>
                <SelectItem value="other">Other</SelectItem>
              </SelectContent>
            </Select>
            {errors.subject && (
              <p className="text-sm text-red-500">{errors.subject.message}</p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="volunteer-availability">Availability *</Label>
            <Select onValueChange={(value) => setValue("availability", value)}>
              <SelectTrigger id="volunteer-availability">
                <SelectValue placeholder="Select your availability" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="weekdays">Weekdays</SelectItem>
                <SelectItem value="weekends">Weekends</SelectItem>
                <SelectItem value="both">Both (Weekdays & Weekends)</SelectItem>
              </SelectContent>
            </Select>
            {errors.availability && (
              <p className="text-sm text-red-500">{errors.availability.message}</p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="volunteer-motivation">Why do you want to volunteer? (Optional)</Label>
            <Textarea
              id="volunteer-motivation"
              placeholder="Tell us about your motivation to teach..."
              {...register("motivation")}
            />
          </div>

          <Button
            type="submit"
            disabled={isSubmitting}
            className="w-full bg-charity-teal hover:bg-charity-teal/90 text-white"
          >
            {isSubmitting ? "Submitting..." : "Submit Application"}
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default VolunteerForm;
