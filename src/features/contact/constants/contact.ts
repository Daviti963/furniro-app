import type { ContactFormValues, ContactInfoItem } from "../types/contact";

export const CONTACT_INFO: ContactInfoItem[] = [
  {
    id: "address",
    title: "Address",
    lines: ["236 5th SE Avenue, New York NY10000, United States"],
  },
  {
    id: "phone",
    title: "Phone",
    lines: ["Mobile: +(84) 546-6789", "Hotline: +(84) 456-6789"],
  },
  {
    id: "hours",
    title: "Working Time",
    lines: ["Monday-Friday: 9:00 - 22:00", "Saturday-Sunday: 9:00 - 21:00"],
  },
];

export const CONTACT_DEFAULT_VALUES: ContactFormValues = {
  name: "",
  email: "",
  subject: "",
  message: "",
};
