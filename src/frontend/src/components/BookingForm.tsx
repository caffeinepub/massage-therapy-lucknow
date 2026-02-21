import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Calendar, Clock, User, Phone, MessageSquare, Sparkles, CheckCircle2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent } from '@/components/ui/card';
import { useCreateBooking } from '../hooks/useQueries';

interface BookingFormData {
  clientName: string;
  phone: string;
  date: string;
  time: string;
  serviceType: string;
  duration: string;
  message: string;
}

export default function BookingForm() {
  const { register, handleSubmit, formState: { errors }, reset, setValue, watch } = useForm<BookingFormData>();
  const createBooking = useCreateBooking();
  const [showSuccess, setShowSuccess] = useState(false);
  const [bookingDetails, setBookingDetails] = useState<BookingFormData | null>(null);

  const serviceType = watch('serviceType');
  const duration = watch('duration');

  const onSubmit = async (data: BookingFormData) => {
    try {
      // Combine date and time into a single timestamp
      const dateTimeString = `${data.date}T${data.time}`;
      const dateTime = new Date(dateTimeString).getTime() * 1_000_000; // Convert to nanoseconds

      await createBooking.mutateAsync({
        clientName: data.clientName,
        serviceType: data.serviceType,
        dateTime: BigInt(dateTime),
        duration: BigInt(data.duration),
        message: data.message || '',
      });

      setBookingDetails(data);
      setShowSuccess(true);
      reset();
      
      // Hide success message after 10 seconds
      setTimeout(() => {
        setShowSuccess(false);
        setBookingDetails(null);
      }, 10000);
    } catch (error) {
      console.error('Booking submission failed:', error);
    }
  };

  if (showSuccess && bookingDetails) {
    return (
      <Card className="border-2 border-primary/30 bg-primary/5">
        <CardContent className="p-8 md:p-12">
          <div className="text-center space-y-6">
            <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-primary/20 mb-4">
              <CheckCircle2 className="h-10 w-10 text-primary" />
            </div>
            
            <h3 className="text-3xl font-bold text-foreground">
              Booking Request Received!
            </h3>
            
            <div className="bg-card rounded-2xl p-6 space-y-4 text-left max-w-md mx-auto border border-border">
              <div className="space-y-2">
                <p className="text-sm text-muted-foreground">Name</p>
                <p className="font-semibold text-foreground">{bookingDetails.clientName}</p>
              </div>
              
              <div className="space-y-2">
                <p className="text-sm text-muted-foreground">Service</p>
                <p className="font-semibold text-foreground">{bookingDetails.serviceType}</p>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <p className="text-sm text-muted-foreground">Date</p>
                  <p className="font-semibold text-foreground">
                    {new Date(bookingDetails.date).toLocaleDateString('en-US', { 
                      month: 'short', 
                      day: 'numeric', 
                      year: 'numeric' 
                    })}
                  </p>
                </div>
                
                <div className="space-y-2">
                  <p className="text-sm text-muted-foreground">Time</p>
                  <p className="font-semibold text-foreground">{bookingDetails.time}</p>
                </div>
              </div>
              
              <div className="space-y-2">
                <p className="text-sm text-muted-foreground">Duration</p>
                <p className="font-semibold text-foreground">{bookingDetails.duration} minutes</p>
              </div>
            </div>
            
            <div className="bg-accent/30 rounded-xl p-6 max-w-md mx-auto">
              <p className="text-foreground font-medium">
                We will call you at <span className="text-primary font-bold">{bookingDetails.phone}</span> to confirm your appointment and answer any questions.
              </p>
            </div>
            
            <Button 
              onClick={() => {
                setShowSuccess(false);
                setBookingDetails(null);
              }}
              variant="outline"
              size="lg"
              className="mt-4"
            >
              Book Another Appointment
            </Button>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="border-2 border-primary/20 shadow-xl">
      <CardContent className="p-8 md:p-12">
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          {/* Name and Phone */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label htmlFor="clientName" className="text-base font-semibold flex items-center gap-2">
                <User className="h-4 w-4 text-primary" />
                Full Name *
              </Label>
              <Input
                id="clientName"
                type="text"
                placeholder="Enter your name"
                className="h-12 text-base"
                {...register('clientName', { required: 'Name is required' })}
              />
              {errors.clientName && (
                <p className="text-sm text-destructive">{errors.clientName.message}</p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="phone" className="text-base font-semibold flex items-center gap-2">
                <Phone className="h-4 w-4 text-primary" />
                Phone Number *
              </Label>
              <Input
                id="phone"
                type="tel"
                placeholder="Enter your phone number"
                className="h-12 text-base"
                {...register('phone', { 
                  required: 'Phone number is required',
                  pattern: {
                    value: /^[0-9]{10}$/,
                    message: 'Please enter a valid 10-digit phone number'
                  }
                })}
              />
              {errors.phone && (
                <p className="text-sm text-destructive">{errors.phone.message}</p>
              )}
            </div>
          </div>

          {/* Date and Time */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label htmlFor="date" className="text-base font-semibold flex items-center gap-2">
                <Calendar className="h-4 w-4 text-primary" />
                Preferred Date *
              </Label>
              <Input
                id="date"
                type="date"
                className="h-12 text-base"
                min={new Date().toISOString().split('T')[0]}
                {...register('date', { required: 'Date is required' })}
              />
              {errors.date && (
                <p className="text-sm text-destructive">{errors.date.message}</p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="time" className="text-base font-semibold flex items-center gap-2">
                <Clock className="h-4 w-4 text-primary" />
                Preferred Time *
              </Label>
              <Input
                id="time"
                type="time"
                className="h-12 text-base"
                {...register('time', { required: 'Time is required' })}
              />
              {errors.time && (
                <p className="text-sm text-destructive">{errors.time.message}</p>
              )}
            </div>
          </div>

          {/* Service Type and Duration */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label htmlFor="serviceType" className="text-base font-semibold flex items-center gap-2">
                <Sparkles className="h-4 w-4 text-primary" />
                Massage Type *
              </Label>
              <Select
                onValueChange={(value) => setValue('serviceType', value)}
                value={serviceType}
              >
                <SelectTrigger className="h-12 text-base">
                  <SelectValue placeholder="Select massage type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Swedish Massage">Swedish Massage</SelectItem>
                  <SelectItem value="Deep Tissue Massage">Deep Tissue Massage</SelectItem>
                  <SelectItem value="Sports Massage">Sports Massage</SelectItem>
                  <SelectItem value="Relaxation Massage">Relaxation Massage</SelectItem>
                </SelectContent>
              </Select>
              <input type="hidden" {...register('serviceType', { required: 'Service type is required' })} />
              {errors.serviceType && (
                <p className="text-sm text-destructive">{errors.serviceType.message}</p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="duration" className="text-base font-semibold flex items-center gap-2">
                <Clock className="h-4 w-4 text-primary" />
                Session Duration *
              </Label>
              <Select
                onValueChange={(value) => setValue('duration', value)}
                value={duration}
              >
                <SelectTrigger className="h-12 text-base">
                  <SelectValue placeholder="Select duration" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="60">60 minutes</SelectItem>
                  <SelectItem value="90">90 minutes</SelectItem>
                  <SelectItem value="120">120 minutes</SelectItem>
                </SelectContent>
              </Select>
              <input type="hidden" {...register('duration', { required: 'Duration is required' })} />
              {errors.duration && (
                <p className="text-sm text-destructive">{errors.duration.message}</p>
              )}
            </div>
          </div>

          {/* Message */}
          <div className="space-y-2">
            <Label htmlFor="message" className="text-base font-semibold flex items-center gap-2">
              <MessageSquare className="h-4 w-4 text-primary" />
              Special Requests or Questions (Optional)
            </Label>
            <Textarea
              id="message"
              placeholder="Let us know if you have any specific needs, preferences, or questions..."
              className="min-h-[120px] text-base resize-none"
              {...register('message')}
            />
          </div>

          {/* Submit Button */}
          <div className="pt-4">
            <Button
              type="submit"
              size="lg"
              className="w-full h-14 text-lg font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all"
              disabled={createBooking.isPending}
            >
              {createBooking.isPending ? (
                <>
                  <span className="animate-pulse">Submitting Request...</span>
                </>
              ) : (
                'Submit Booking Request'
              )}
            </Button>
          </div>

          {createBooking.isError && (
            <div className="bg-destructive/10 border border-destructive/30 rounded-lg p-4">
              <p className="text-destructive text-center font-medium">
                Failed to submit booking. Please try again or call us directly.
              </p>
            </div>
          )}
        </form>
      </CardContent>
    </Card>
  );
}
