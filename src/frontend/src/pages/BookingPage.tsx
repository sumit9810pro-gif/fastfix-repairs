import { Layout } from "@/components/Layout";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { useSubmitBooking } from "@/hooks/useBookings";
import type { BookingFormValues } from "@/types";
import {
  CalendarDays,
  CheckCircle,
  Loader2,
  MessageCircle,
  Phone,
  Shield,
} from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { ServiceType } from "../backend";

const WASHING_MACHINE_BRANDS = [
  "LG",
  "Samsung",
  "Whirlpool",
  "IFB",
  "Bosch",
  "Haier",
  "Godrej",
  "Other",
];
const FRIDGE_BRANDS = [
  "LG",
  "Samsung",
  "Whirlpool",
  "Haier",
  "Godrej",
  "Videocon",
  "Voltas",
  "Other",
];

export default function BookingPage() {
  const { mutate: submitBooking, isPending } = useSubmitBooking();
  const [submitted, setSubmitted] = useState(false);

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
    reset,
  } = useForm<BookingFormValues>({
    defaultValues: {
      customerName: "",
      phone: "",
      serviceType: ServiceType.FridgeRepair,
      brandModel: "",
      problemDescription: "",
      preferredDateTime: "",
    },
  });

  const serviceTypeValue = watch("serviceType");

  const brandOptions =
    serviceTypeValue === ServiceType.WashingMachineRepair
      ? WASHING_MACHINE_BRANDS
      : FRIDGE_BRANDS;

  const serviceLabel =
    serviceTypeValue === ServiceType.WashingMachineRepair
      ? "Washing Machine Repair"
      : "Fridge Repair";

  const openWhatsApp = (data: BookingFormValues) => {
    const msg = encodeURIComponent(
      `New Booking Request - FastFix\n----------------------------\nName: ${data.customerName}\nPhone: ${data.phone}\nService: ${serviceLabel}\nBrand/Model: ${data.brandModel || "Not specified"}\nPreferred Time: ${data.preferredDateTime}\nProblem: ${data.problemDescription}`,
    );
    window.open(`https://wa.me/919289748694?text=${msg}`, "_blank");
  };

  const onSubmit = (data: BookingFormValues) => {
    submitBooking(
      {
        customerName: data.customerName,
        phone: data.phone,
        serviceType: data.serviceType,
        problemDescription: data.problemDescription,
        preferredDateTime: data.preferredDateTime,
      },
      {
        onSuccess: () => {
          setSubmitted(true);
          reset();
          toast.success("Booking confirmed! Ronak will call you soon.", {
            duration: 5000,
          });
          openWhatsApp(data);
        },
        onError: () => {
          toast.error("Booking failed. Please try again or call directly.", {
            duration: 5000,
          });
        },
      },
    );
  };

  return (
    <Layout>
      {/* Header */}
      <section
        data-ocid="booking.header_section"
        className="py-12 bg-muted/30 border-b border-border"
      >
        <div className="container max-w-7xl mx-auto px-4 sm:px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Badge className="mb-4 bg-secondary/20 text-secondary border border-secondary/40 font-display font-semibold">
              <CalendarDays className="w-3.5 h-3.5 mr-1.5" />
              Quick Booking
            </Badge>
            <h1 className="font-display font-bold text-4xl sm:text-5xl text-foreground mb-3">
              Book a <span className="text-secondary">Repair</span>
            </h1>
            <p className="text-muted-foreground font-body max-w-lg mx-auto">
              Fill in your details and Ronak will contact you within a few hours
              to confirm your appointment.
            </p>
          </motion.div>
        </div>
      </section>

      <section data-ocid="booking.form_section" className="py-16 bg-background">
        <div className="container max-w-4xl mx-auto px-4 sm:px-6">
          <div className="grid lg:grid-cols-5 gap-10">
            {/* Form */}
            <motion.div
              className="lg:col-span-3"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              {submitted ? (
                <Card
                  data-ocid="booking.success_state"
                  className="bg-card border-border shadow-elevated"
                >
                  <CardContent className="p-10 text-center">
                    <div className="w-20 h-20 rounded-full gradient-primary flex items-center justify-center mx-auto mb-6 shadow-elevated">
                      <CheckCircle className="w-10 h-10 text-primary-foreground" />
                    </div>
                    <h2 className="font-display font-bold text-2xl text-foreground mb-3">
                      Booking Submitted!
                    </h2>
                    <p className="text-muted-foreground font-body mb-6">
                      Ronak will call you soon to confirm your appointment. You
                      can also reach him directly.
                    </p>
                    <a href="tel:9289748694">
                      <Button className="gradient-warm text-foreground font-display font-semibold border-0 shadow-elevated">
                        <Phone className="mr-2 w-4 h-4" />
                        Call Ronak: 9289748694
                      </Button>
                    </a>
                    <div className="mt-4">
                      <Button
                        variant="ghost"
                        className="text-muted-foreground hover:text-foreground transition-smooth"
                        onClick={() => setSubmitted(false)}
                        data-ocid="booking.book_another_button"
                      >
                        Book Another Repair
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ) : (
                <Card className="bg-card border-border shadow-elevated">
                  <CardContent className="p-8">
                    <form
                      onSubmit={handleSubmit(onSubmit)}
                      className="space-y-6"
                      data-ocid="booking.form"
                    >
                      {/* Name */}
                      <div className="space-y-2">
                        <Label
                          htmlFor="customerName"
                          className="font-display font-medium text-foreground"
                        >
                          Your Name <span className="text-destructive">*</span>
                        </Label>
                        <Input
                          id="customerName"
                          data-ocid="booking.name_input"
                          placeholder="Enter your full name"
                          className="bg-input border-input font-body"
                          {...register("customerName", {
                            required: "Name is required",
                          })}
                        />
                        {errors.customerName && (
                          <p
                            data-ocid="booking.name_field_error"
                            className="text-destructive text-xs font-body"
                          >
                            {errors.customerName.message}
                          </p>
                        )}
                      </div>

                      {/* Phone */}
                      <div className="space-y-2">
                        <Label
                          htmlFor="phone"
                          className="font-display font-medium text-foreground"
                        >
                          Phone Number{" "}
                          <span className="text-destructive">*</span>
                        </Label>
                        <Input
                          id="phone"
                          data-ocid="booking.phone_input"
                          type="tel"
                          placeholder="e.g. 9876543210"
                          className="bg-input border-input font-mono"
                          {...register("phone", {
                            required: "Phone number is required",
                            pattern: {
                              value: /^[0-9]{10}$/,
                              message: "Enter a valid 10-digit phone number",
                            },
                          })}
                        />
                        {errors.phone && (
                          <p
                            data-ocid="booking.phone_field_error"
                            className="text-destructive text-xs font-body"
                          >
                            {errors.phone.message}
                          </p>
                        )}
                      </div>

                      {/* Service Type */}
                      <div className="space-y-2">
                        <Label className="font-display font-medium text-foreground">
                          Service Type{" "}
                          <span className="text-destructive">*</span>
                        </Label>
                        <Select
                          value={serviceTypeValue}
                          onValueChange={(v) => {
                            setValue("serviceType", v as ServiceType);
                            setValue("brandModel", "");
                          }}
                        >
                          <SelectTrigger
                            data-ocid="booking.service_type_select"
                            className="bg-input border-input font-body"
                          >
                            <SelectValue placeholder="Select appliance type" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value={ServiceType.FridgeRepair}>
                              Fridge Repair
                            </SelectItem>
                            <SelectItem
                              value={ServiceType.WashingMachineRepair}
                            >
                              Washing Machine Repair
                            </SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      {/* Brand / Model */}
                      <div className="space-y-2">
                        <Label className="font-display font-medium text-foreground">
                          Brand / Model{" "}
                          <span className="text-destructive">*</span>
                        </Label>
                        <Select
                          value={watch("brandModel")}
                          onValueChange={(v) => setValue("brandModel", v)}
                        >
                          <SelectTrigger
                            data-ocid="booking.brand_select"
                            className="bg-input border-input font-body"
                          >
                            <SelectValue placeholder="Select your brand" />
                          </SelectTrigger>
                          <SelectContent>
                            {brandOptions.map((brand) => (
                              <SelectItem key={brand} value={brand}>
                                {brand}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                        {errors.brandModel && (
                          <p
                            data-ocid="booking.brand_field_error"
                            className="text-destructive text-xs font-body"
                          >
                            {errors.brandModel.message}
                          </p>
                        )}
                      </div>

                      {/* Preferred Date/Time */}
                      <div className="space-y-2">
                        <Label
                          htmlFor="preferredDateTime"
                          className="font-display font-medium text-foreground"
                        >
                          Preferred Date & Time{" "}
                          <span className="text-destructive">*</span>
                        </Label>
                        <Input
                          id="preferredDateTime"
                          data-ocid="booking.datetime_input"
                          type="datetime-local"
                          className="bg-input border-input font-mono"
                          {...register("preferredDateTime", {
                            required: "Please choose a preferred date and time",
                          })}
                        />
                        {errors.preferredDateTime && (
                          <p
                            data-ocid="booking.datetime_field_error"
                            className="text-destructive text-xs font-body"
                          >
                            {errors.preferredDateTime.message}
                          </p>
                        )}
                      </div>

                      {/* Problem Description */}
                      <div className="space-y-2">
                        <Label
                          htmlFor="problemDescription"
                          className="font-display font-medium text-foreground"
                        >
                          Problem Description{" "}
                          <span className="text-destructive">*</span>
                        </Label>
                        <Textarea
                          id="problemDescription"
                          data-ocid="booking.problem_textarea"
                          placeholder="Describe the issue — e.g. fridge not cooling, washing machine not spinning..."
                          className="bg-input border-input font-body resize-none min-h-[120px]"
                          {...register("problemDescription", {
                            required: "Please describe the problem",
                            minLength: {
                              value: 10,
                              message:
                                "Please provide more detail (at least 10 characters)",
                            },
                          })}
                        />
                        {errors.problemDescription && (
                          <p
                            data-ocid="booking.problem_field_error"
                            className="text-destructive text-xs font-body"
                          >
                            {errors.problemDescription.message}
                          </p>
                        )}
                      </div>

                      <Button
                        type="submit"
                        data-ocid="booking.submit_button"
                        disabled={isPending}
                        className="w-full gradient-primary text-primary-foreground font-display font-bold text-base border-0 shadow-elevated hover:shadow-lg hover:scale-[1.02] transition-smooth h-12"
                      >
                        {isPending ? (
                          <>
                            <Loader2 className="mr-2 w-4 h-4 animate-spin" />
                            Submitting Booking...
                          </>
                        ) : (
                          <>
                            <CalendarDays className="mr-2 w-4 h-4" />
                            Confirm Booking
                          </>
                        )}
                      </Button>
                    </form>
                  </CardContent>
                </Card>
              )}
            </motion.div>

            {/* Sidebar info */}
            <motion.div
              className="lg:col-span-2 space-y-5"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <Card className="bg-card border-border">
                <CardContent className="p-6">
                  <div className="w-12 h-12 rounded-xl gradient-primary flex items-center justify-center mb-4 shadow-elevated">
                    <Shield className="w-6 h-6 text-primary-foreground" />
                  </div>
                  <h3 className="font-display font-semibold text-foreground mb-2">
                    100% Guarantee
                  </h3>
                  <p className="text-sm text-muted-foreground font-body leading-relaxed">
                    All repairs come with a full satisfaction guarantee. Not
                    happy? We come back — no extra charge.
                  </p>
                </CardContent>
              </Card>

              <Card className="bg-card border-border">
                <CardContent className="p-6">
                  <div className="w-12 h-12 rounded-xl gradient-warm flex items-center justify-center mb-4 shadow-elevated">
                    <Phone className="w-6 h-6 text-foreground" />
                  </div>
                  <h3 className="font-display font-semibold text-foreground mb-2">
                    Prefer to Call?
                  </h3>
                  <p className="text-sm text-muted-foreground font-body mb-3 leading-relaxed">
                    Talk directly to Ronak to book or get a quote.
                  </p>
                  <a href="tel:9289748694">
                    <Button
                      variant="outline"
                      className="w-full font-display font-semibold border-border hover:border-secondary/40 transition-smooth"
                      data-ocid="booking.call_button"
                    >
                      <Phone className="mr-2 w-4 h-4" />
                      9289748694
                    </Button>
                  </a>
                </CardContent>
              </Card>

              <div className="p-5 rounded-xl bg-muted/50 border border-border">
                <p className="text-xs text-muted-foreground font-body leading-relaxed">
                  <strong className="text-foreground font-display">
                    Visiting charge: ₹150
                  </strong>{" "}
                  — This is charged for the diagnosis visit. Repair cost will be
                  quoted on-site before any work begins.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
