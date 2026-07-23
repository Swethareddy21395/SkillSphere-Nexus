export type ContentType = 'Video' | 'PDF' | 'Assignment' | 'Quiz';

export interface ContentItem {
  id: string;
  title: string;
  type: ContentType;
  course: string;
  uploadedDate: string;
  size: string;
  thumbnail: string;
  duration?: string;
}
