import { brand } from "../data/brand";

/** tel: links need digits only. */
const digits = brand.business.phone.replace(/\D/g, "");
export const phoneHref = `tel:+${digits.length === 10 ? "1" : ""}${digits}`;

const key = import.meta.env.PUBLIC_WEB3FORMS_ACCESS_KEY || brand.form.accessKey;
export const accessKey = /^YOUR_/.test(key) ? "" : key;
