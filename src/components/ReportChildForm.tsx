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
import { useData } from "@/lib/DataContext";

const reportSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  age: z.string().min(1, "Please enter an age"),
  location: z.string().min(2, "Please enter a location/area"),
  ragpickingStatus: z.enum(["Active", "Former"], { required_error: "Please select status" }),
  schoolStatus: z.enum(["Needs Enrollment", "Enrolled", "Needs Support"], { required_error: "Please select status" }),
  parentIncome: z.string().optional(),
  notes: z.string().optional(),
});

type ReportFormData = z.infer<typeof reportSchema>;

interface ReportChildFormProps {
  children: React.ReactNode;
}

const ReportChildForm = ({ children }: ReportChildFormProps) => {
  const [open, setOpen] = useState(false);
  const { addChildReport } = useData();

  const {
    register,
    handleSubmit,
    setValue,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ReportFormData>({
    resolver: zodResolver(reportSchema),
    defaultValues: {
      name: "",
      age: "",
      location: "",
      parentIncome: "",
      notes: "",
    },
  });

  const onSubmit = (data: ReportFormData) => {
    addChildReport({
      name: data.name,
      age: data.age,
      location: data.location,
      ragpickingStatus: data.ragpickingStatus,
      schoolStatus: data.schoolStatus,
      parentIncome: data.parentIncome || "Not provided",
      notes: data.notes || "None",
    });
    
    toast.success("Child Reported Successfully", {
      description: `Thank you for reporting. This information will help us connect ${data.name} to education.`,
    });
    reset();
    setOpen(false);
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent className="sm:max-w-[500px] max-h-[90vh] overflow-y-auto border-t-4 border-t-red-500">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold text-gray-900 flex items-center gap-2">
            🚨 Report a Child in Need
          </DialogTitle>
          <DialogDescription>
            Help us identify a child involved in ragpicking or out of school so we can connect them to educational resources.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 mt-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2 col-span-2 sm:col-span-1">
              <Label htmlFor="report-name">Child's Name *</Label>
              <Input id="report-name" placeholder="Name (if known)" {...register("name")} />
              {errors.name && <p className="text-sm text-red-500">{errors.name.message}</p>}
            </div>

            <div className="space-y-2 col-span-2 sm:col-span-1">
              <Label htmlFor="report-age">Estimated Age *</Label>
              <Input id="report-age" type="number" placeholder="e.g. 10" {...register("age")} />
              {errors.age && <p className="text-sm text-red-500">{errors.age.message}</p>}
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="report-location">Location / Area Found *</Label>
            <Input id="report-location" placeholder="Specific area, landmark, or address" {...register("location")} />
            {errors.location && <p className="text-sm text-red-500">{errors.location.message}</p>}
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2 col-span-2 sm:col-span-1">
              <Label htmlFor="ragpicking-status">Ragpicking Status *</Label>
              <Select onValueChange={(value: "Active" | "Former") => setValue("ragpickingStatus", value)}>
                <SelectTrigger id="ragpicking-status">
                  <SelectValue placeholder="Select status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Active">Active (Currently ragpicking)</SelectItem>
                  <SelectItem value="Former">Former (Stopped recenty)</SelectItem>
                </SelectContent>
              </Select>
              {errors.ragpickingStatus && <p className="text-sm text-red-500">{errors.ragpickingStatus.message}</p>}
            </div>

            <div className="space-y-2 col-span-2 sm:col-span-1">
              <Label htmlFor="school-status">School Status *</Label>
              <Select onValueChange={(value: "Needs Enrollment" | "Enrolled" | "Needs Support") => setValue("schoolStatus", value)}>
                <SelectTrigger id="school-status">
                  <SelectValue placeholder="Select status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Needs Enrollment">Not Enrolled</SelectItem>
                  <SelectItem value="Enrolled">Enrolled but working</SelectItem>
                  <SelectItem value="Needs Support">Dropped out</SelectItem>
                </SelectContent>
              </Select>
              {errors.schoolStatus && <p className="text-sm text-red-500">{errors.schoolStatus.message}</p>}
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="parent-income">Est. Daily Family Income (Optional)</Label>
            <Input id="parent-income" placeholder="e.g. < ₹200/day" {...register("parentIncome")} />
          </div>

          <div className="space-y-2">
            <Label htmlFor="report-notes">Additional Observations (Optional)</Label>
            <Textarea 
              id="report-notes" 
              placeholder="Any details about their working conditions, health, family situation..." 
              {...register("notes")} 
            />
          </div>

          <Button
            type="submit"
            disabled={isSubmitting}
            className="w-full bg-red-600 hover:bg-red-700 text-white font-bold"
          >
            {isSubmitting ? "Submitting..." : "Submit Report"}
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default ReportChildForm;
