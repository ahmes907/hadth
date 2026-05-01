
export interface Hadith {
  id: number;
  chapterId: number;
  bookId: number;
  arabic: string;
  explanationAr?: string;
  explanationEn?: string;
  english: {
    narrator: string;
    text: string;
  };
}

export interface Chapter {
  id: number;
  arabic: string;
  english: string;
}

export interface BookData {
  hadiths: Hadith[];
  chapters: Chapter[];
}

export interface BookMetadata {
  id: string;
  name: string;
  arabicName: string;
  count: number;
  filename: string;
}

export const KUTUB_AL_SITTAH: BookMetadata[] = [
  { id: 'bukhari', name: 'Sahih Bukhari', arabicName: 'صحيح البخاري', count: 7563, filename: 'bukhari.json' },
  { id: 'muslim', name: 'Sahih Muslim', arabicName: 'صحيح مسلم', count: 3033, filename: 'muslim.json' },
  { id: 'nasai', name: 'Sunan an-Nasa\'i', arabicName: 'سنن النسائي', count: 5758, filename: 'nasai.json' },
  { id: 'abudawud', name: 'Sunan Abi Dawud', arabicName: 'سنن أبي داود', count: 5274, filename: 'abudawud.json' },
  { id: 'tirmidhi', name: 'Jami` at-Tirmidhi', arabicName: 'جامع الترمذي', count: 3956, filename: 'tirmidhi.json' },
  { id: 'ibnmajah', name: 'Sunan Ibn Majah', arabicName: 'سنن ابن ماجه', count: 4341, filename: 'ibnmajah.json' },
];

const BASE_URL = 'https://raw.githubusercontent.com/AhmedBaset/hadith-json/v1.2.0/db/by_book/the_9_books/';

export async function fetchFullBook(bookId: string): Promise<BookData> {
  const book = KUTUB_AL_SITTAH.find(b => b.id === bookId);
  if (!book) throw new Error('Book not found');

  const urls = [
    `${BASE_URL}${book.filename}`,
    `https://raw.githubusercontent.com/AhmedBaset/hadith-json/main/db/by_book/the_9_books/${book.filename}`
  ];

  let lastError: any = null;
  for (const url of urls) {
    try {
      const response = await fetch(url);
      if (!response.ok) continue;
      
      const data = await response.json();
      
      if (Array.isArray(data)) {
        return { hadiths: data, chapters: [] };
      } else if (data && typeof data === 'object') {
        return {
          hadiths: Array.isArray(data.hadiths) ? data.hadiths : [],
          chapters: Array.isArray(data.chapters) ? data.chapters : []
        };
      }
    } catch (err) {
      lastError = err;
    }
  }

  throw lastError || new Error(`Failed to fetch ${book.name} from all sources`);
}
