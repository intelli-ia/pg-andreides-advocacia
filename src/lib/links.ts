/** Endereços de fora do site (WhatsApp) abrem em nova aba. */
export const externalProps = (href: string) => (href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {});
