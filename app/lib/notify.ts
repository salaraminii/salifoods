import {products} from './content';
import type {Enquiry} from './enquiries';

/** Address that receives a copy of every new enquiry. Must match the send_email binding in wrangler.json and be a verified Email Routing destination. */
export const notifyTo = 'salaramini1993@gmail.com';
/** Sender on the salifoods.com zone (Cloudflare Email Routing must be enabled there). */
export const notifyFrom = 'enquiries@salifoods.com';

type Sender = {send(message: never): Promise<unknown>};
type MessageCtor = new (from: string, to: string, raw: string) => unknown;

const oneLine = (value: string) => value.replace(/[\r\n]+/g, ' ').trim();
const b64 = (value: string) => {
  const bytes = new TextEncoder().encode(value);
  let binary = '';
  for (const byte of bytes) binary += String.fromCharCode(byte);
  return btoa(binary);
};
const encodedWord = (value: string) => `=?UTF-8?B?${b64(oneLine(value))}?=`;

export function enquiryEmailText(data: Enquiry, reference: string) {
  const name = (id: string) => products.find(p => p.id === id)?.name[0] ?? id;
  const lines = [
    `New enquiry from salifoods.com (${data.language.toUpperCase()})`,
    '',
    `Name:        ${data.name}`,
    `Company:     ${data.company}`,
    `Email:       ${data.email}`,
    `Country:     ${data.country}`,
    `Destination: ${data.destination}`,
    `Packaging:   ${data.packaging || '-'}`,
    `Sample:      ${data.sample ? 'Yes' : 'No'}`,
    '',
    'Products:',
    ...data.items.map(item => `  - ${name(item.id)}: ${item.quantity} ${item.unit}`),
    '',
    'Notes:',
    data.notes || '-',
    '',
    `Reference: ${reference}`,
    'Reply to this email to answer the customer directly.',
  ];
  return lines.join('\r\n');
}

export function buildEnquiryEmail(data: Enquiry, reference: string, now = new Date()) {
  const subject = `New enquiry: ${data.company} (${data.items.length} product${data.items.length === 1 ? '' : 's'})`;
  const body = b64(enquiryEmailText(data, reference)).replace(/.{1,76}/g, line => `${line}\r\n`);
  return [
    `From: ${encodedWord('Sali Foods website')} <${notifyFrom}>`,
    `To: <${notifyTo}>`,
    `Reply-To: ${encodedWord(data.name)} <${oneLine(data.email)}>`,
    `Subject: ${encodedWord(subject)}`,
    `Date: ${now.toUTCString()}`,
    `Message-ID: <${reference}@salifoods.com>`,
    'MIME-Version: 1.0',
    'Content-Type: text/plain; charset=utf-8',
    'Content-Transfer-Encoding: base64',
    '',
    body,
  ].join('\r\n');
}

/** Best effort: never throws, so a mail problem can never lose or block an enquiry (it is already saved in D1). */
export async function notifyOwner(sender: Sender | undefined, Message: MessageCtor, data: Enquiry, reference: string) {
  if (!sender) return false;
  try {
    await sender.send(new Message(notifyFrom, notifyTo, buildEnquiryEmail(data, reference)) as never);
    return true;
  } catch (error) {
    console.error('Enquiry notification failed', error instanceof Error ? error.message : error);
    return false;
  }
}
