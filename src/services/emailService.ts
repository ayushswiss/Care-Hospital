
import type { AppointmentData } from '../types';

// Define the shape of the template parameters for EmailJS
interface EmailTemplateParams {
  to_email: string;
  patient_name: string;
  patient_email: string;
  patient_phone: string;
  doctor_name: string;
  appointment_date: string;
  reason: string;
}

export const sendAppointmentEmail = async (data: AppointmentData, doctorName: string) => {
  // These are loaded from your .env file via vite.config.ts
  const serviceId = 'service_aigisyn';
  const templateId = 'template_zlctv5s';
  const publicKey = 'rUqDJcxOas7AUyQF4';
  const hospitalEmail = 'ayush.shyam@gmail.com';
 
  alert(data.email);
  // If keys are missing, simulate a success for demo purposes
  if (!serviceId || !templateId || !publicKey) {
    console.warn("EmailJS credentials not found in environment variables. Simulating email send.");
    console.log("Would send email to:", hospitalEmail);
    console.log("Would send confirmation to:", data.email);
    return new Promise(resolve => setTimeout(resolve, 1500));
  }

  const templateParams: EmailTemplateParams = {
    to_email: hospitalEmail,        // The hospital's email
    patient_name: data.patientName,
    patient_email: data.email,      // The patient's email (for confirmation/reply-to)
    patient_phone: data.phone,
    doctor_name: doctorName,
    appointment_date: data.date,
    reason: data.reason,
  };

  try {
    const response = await fetch('https://api.emailjs.com/api/v1.0/email/send', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        service_id: serviceId,
        template_id: templateId,
        user_id: publicKey,
        template_params: templateParams,
      }),
    });

    if (!response.ok) {
      throw new Error(`Email sending failed with status: ${response.status}`);
    }

    return await response.text();
  } catch (error) {
    console.error("Error sending email:", error);
    throw error;
  }
};
