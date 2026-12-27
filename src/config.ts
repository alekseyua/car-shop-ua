export const locales = ['uk', 'en', 'ru'] as const;
const backendHost = process.env.NEXT_PUBLIC_BACKEND_HOST!;

if (!backendHost) {
  throw new Error("NEXT_PUBLIC_BACKEND_HOST is not defined");
}

export const BACKEND_HOST = backendHost;
export const API_KEY_NOVAPOSHTA = '4c4ef8b89a1d290784ae940bdb6ab710';

export const PHONE_SERVICE_1 = "0636108384";
export const PHONE_SERVICE_2 = "0991029766";
export const PHONE_SERVICE_3 = "0636108384";
export const EMAIL_SERVICE = 'alekseyuadnepr@gmail.com';
export const CITY_OFFICE = 'Кривий Ріг';
export const MESSENGER_TELEGRAM = "https://t.me/car_spare_bot";
export const MESSENGER_WHATSAPP = "https://wa.me/qr/XNR2TNLFTYWJO1?s=r";
export const MESSENGER_VIBER = "viber://chat?number=%2B0956165129";