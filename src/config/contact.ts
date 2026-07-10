export const WHATSAPP_NUMBER = '';

export const contactInfo = {
  whatsapp: WHATSAPP_NUMBER,
  email: '',
  instagram: '@creactivo_rio3',
  location: 'Online',
  message: 'Hola, quiero informacion sobre el Seminario de Trading Basico y la oferta disponible.',
};

export const whatsappLink = `https://wa.me/${contactInfo.whatsapp}?text=${encodeURIComponent(contactInfo.message)}`;

