export function generateWhatsAppUrl(phone: string, professionalName: string) {
  const cleanPhone = phone.replace(/\D/g, '');
  const israelPhone = cleanPhone.startsWith('0')
    ? '972' + cleanPhone.slice(1)
    : cleanPhone;
  const message = encodeURIComponent(
    `שלום ${professionalName}, קיבלתי את הפרטים שלך דרך Elephant Design ואשמח לדבר.`
  );
  return `https://wa.me/${israelPhone}?text=${message}`;
}
