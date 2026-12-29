export const HAYLEE_PHONE_LABEL = "(510) 831-0734";
export const HAYLEE_EMAIL = "hey.lee.luo@gmail.com";

const phoneNumber = `+1${HAYLEE_PHONE_LABEL.replace(/\D/g, "")}`;

export const HAYLEE_SMS_HREF = `sms:${phoneNumber}`;
export const HAYLEE_TEL_HREF = `tel:${phoneNumber}`;

export function privateClassInquiry(size: string, dates: string) {
  const when = dates.trim();
  const message =
    "Hi Haylee! I’m interested in a private sourdough class" +
    (size ? ` for ${size} people` : "") +
    ". " +
    (when ? `Our preferred dates are ${when}. ` : "") +
    "Could you let me know your availability and pricing?";
  const subject = encodeURIComponent("Private sourdough class");
  const body = encodeURIComponent(message);
  return {
    message,
    email: `mailto:${HAYLEE_EMAIL}?subject=${subject}&body=${body}`,
    gmail: `https://mail.google.com/mail/?view=cm&fs=1&to=${HAYLEE_EMAIL}&su=${subject}&body=${body}`,
    sms: `${HAYLEE_SMS_HREF}?body=${body}`,
  };
}
