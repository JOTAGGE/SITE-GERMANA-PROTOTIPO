export const CONTACT = {
  whatsapp: "https://wa.me/",
  instagram: "https://instagram.com/",
  email: "",
};

export function whatsappMessage(message: string) {
  return `${CONTACT.whatsapp}?text=${encodeURIComponent(message)}`;
}