export const WEDDING = {
  groom: 'خالد',
  bride: 'مريم',
  coupleTitle: 'خالد & مريم',
  coupleSignature: 'خالد ومريم ♥',
  // Friday 1 January 2027, 8:00 PM Cairo time (EET = UTC+2 in January)
  eventIsoCairo: '2027-01-01T20:00:00+02:00',
  dateDisplay: 'الجمعة 1 يناير 2027، الساعة 8:00 مساءً',
  finishedMessage: 'النهارده فرحنا ♥',
  verse:
    'وَمِنْ آيَاتِهِ أَنْ خَلَقَ لَكُم مِّنْ أَنفُسِكُمْ أَزْوَاجًا لِّتَسْكُنُوا إِلَيْهَا وَجَعَلَ بَيْنَكُم مَّوَدَّةً وَرَحْمَةً',
  verseSource: '[الروم: 21]',
  dua: 'بارك الله لهما، وبارك عليهما، وجمع بينهما في خير',
  loveQuote: 'من بين كل الناس، قلبي اختارك إنت، والنهارده بنبدأ حكايتنا سوا.',
  venueName: 'قاعات نادي الأطباء',
  venueCity: 'الإسكندرية',
  mapShareUrl: 'https://share.google/orxLjXklm6RezOFFe',
  mapEmbedUrl:
    'https://maps.google.com/maps?q=%D9%86%D8%A7%D8%AF%D9%8A+%D8%A7%D9%84%D8%A3%D8%B7%D8%A8%D8%A7%D8%A1+%D8%A7%D9%84%D8%A5%D8%B3%D9%83%D9%86%D8%AF%D8%B1%D9%8A%D8%A9&t=&z=15&ie=UTF8&iwloc=&output=embed',
  whatsappNumber: '201035175901',
  whatsappMessage:
    'ألف مبروك خالد ومريم، بكل سرور أؤكد حضوري حفل الزفاف يوم الجمعة 1 يناير 2027 في قاعات نادي الأطباء بالإسكندرية.',
  closingMessage: 'شكراً لأنكم جزء من فرحتنا، وجودكم أجمل هدية.',
  tapHint: 'المس البصمة لفتح الدعوة',
  audioSrc: './song.mp3',
  childhood: {
    khaledChild: '/assets/aistudio/_______1__bab8ea22.jpeg',
    khaledAdult: '/assets/aistudio/_______3__f2fd8e3e.jpeg',
    maryamChild: '/assets/aistudio/______beec7416.jpeg',
    maryamAdult: '/assets/aistudio/_______2__b5074f6d.jpeg',
    caption: 'من زمان وإحنا صغيرين… والنهارده بنكبر سوا',
  },
} as const;

export interface TimelineItem {
  time: string;
  title: string;
}

export const WEDDING_TIMELINE: readonly TimelineItem[] = [
  {time: '8:00 م', title: 'بداية الفرح واستقبال المعازيم'},
  {time: '8:30 م', title: 'دخول العروسين'},
  {time: '9:00 م', title: 'أول رقصة'},
  {time: '9:30 م', title: 'كتب الذكريات والتصوير'},
  {time: '10:00 م', title: 'العشا'},
  {time: '11:00 م', title: 'تقطيع التورتة'},
  {time: '12:00 ص', title: 'نهاية الفرح'},
];

export interface DressCodeColor {
  name: string;
  hex: string;
}

export const DRESS_CODE_WOMEN: readonly DressCodeColor[] = [
  {name: 'نبيتي', hex: '#6D0F24'},
  {name: 'روز هادي', hex: '#D89BA6'},
  {name: 'شامبين', hex: '#E7D4B5'},
  {name: 'زيتي', hex: '#586E3E'},
  {name: 'كحلي', hex: '#1B2A4A'},
];

export const DRESS_CODE_MEN: readonly DressCodeColor[] = [
  {name: 'أسود', hex: '#18181B'},
  {name: 'كحلي', hex: '#1B2A4A'},
  {name: 'رمادي غامق', hex: '#4A4E57'},
  {name: 'بيج', hex: '#D5C3A8'},
  {name: 'بني', hex: '#5C3A21'},
];

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${WEDDING.whatsappNumber}?text=${encodeURIComponent(
    message
  )}`;
}

export function getWhatsAppRsvpUrl(): string {
  return buildWhatsAppUrl(WEDDING.whatsappMessage);
}

export function getGoogleCalendarUrl(): string {
  // 2027-01-01 20:00 Cairo (UTC+2) => 18:00Z, end 22:00Z (4 hours celebration)
  const start = '20270101T180000Z';
  const end = '20270101T220000Z';
  const title = 'فرح خالد ومريم';
  const details = `${WEDDING.dua}\nرابط المكان: ${WEDDING.mapShareUrl}`;
  const location = `${WEDDING.venueName}، ${WEDDING.venueCity}`;

  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: title,
    dates: `${start}/${end}`,
    details,
    location,
    ctz: 'Africa/Cairo',
  });

  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}

export function downloadIcsFile(): void {
  const icsLines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//KhaledAndMariamWedding//AR',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'BEGIN:VEVENT',
    'UID:khaled-mariam-20270101@wedding',
    'DTSTAMP:20261201T120000Z',
    'DTSTART:20270101T180000Z',
    'DTEND:20270101T220000Z',
    'SUMMARY:فرح خالد ومريم',
    `DESCRIPTION:${WEDDING.dua} - رابط المكان: ${WEDDING.mapShareUrl}`,
    `LOCATION:${WEDDING.venueName}، ${WEDDING.venueCity}`,
    'URL:' + WEDDING.mapShareUrl,
    'BEGIN:VALARM',
    'TRIGGER:-PT3H',
    'ACTION:DISPLAY',
    'DESCRIPTION:تذكير: فرح خالد ومريم اليوم الساعة 8:00 مساءً',
    'END:VALARM',
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n');

  const blob = new Blob([icsLines], {type: 'text/calendar;charset=utf-8'});
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'wedding-khaled-mariam.ics';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}
