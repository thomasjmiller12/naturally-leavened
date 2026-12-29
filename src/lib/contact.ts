export const HAYLEE_PHONE_LABEL = "(510) 831-0734";

const phoneNumber = `+1${HAYLEE_PHONE_LABEL.replace(/\D/g, "")}`;

export const HAYLEE_SMS_HREF = `sms:${phoneNumber}`;
export const HAYLEE_TEL_HREF = `tel:${phoneNumber}`;
