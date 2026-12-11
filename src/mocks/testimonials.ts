import { ls } from '@/lib/localized';
import type { Testimonial } from '@/types';

/*
 * MOCK DATA. These are labelled placeholders, NOT real reviews.
 * Replace them with genuine, consented feedback before launch.
 */

const placeholderRole = ls('Placeholder', 'محتوى تجريبي', 'نمونه منځپانګه', 'محتوای نمونه');

export const testimonialsMock: Testimonial[] = [
  {
    id: 'r1',
    type: 'parent',
    quote: ls(
      'Sample parent feedback. Real feedback from families will appear here.',
      'رأي تجريبي من ولي أمر. ستظهر هنا آراء الأسر الحقيقية.',
      'د سرپرست نمونه نظر. د کورنیو حقیقي نظرونه به دلته ښکاره شي.',
      'نظر نمونهٔ سرپرست. نظرهای واقعی خانواده‌ها اینجا نمایش داده می‌شود.',
    ),
    authorName: ls('Sample parent', 'ولي أمر تجريبي', 'نمونه سرپرست', 'سرپرست نمونه'),
    authorRole: placeholderRole,
    videoUrl: null,
    isPlaceholder: true,
  },
  {
    id: 'r2',
    type: 'written',
    quote: ls(
      'Sample student feedback. Written comments from learners will appear here.',
      'رأي تجريبي من طالب. ستظهر هنا تعليقات المتعلّمين المكتوبة.',
      'د زده کوونکي نمونه نظر. د زده کوونکو لیکلي نظرونه به دلته ښکاره شي.',
      'نظر نمونهٔ شاگرد. نظرهای نوشتاری شاگردان اینجا نمایش داده می‌شود.',
    ),
    authorName: ls('Sample student', 'طالب تجريبي', 'نمونه زده کوونکی', 'شاگرد نمونه'),
    authorRole: placeholderRole,
    videoUrl: null,
    isPlaceholder: true,
  },
  {
    id: 'r3',
    type: 'video',
    quote: ls(
      'Sample video testimonial. A short video from a family will appear here.',
      'شهادة مرئية تجريبية. سيظهر هنا فيديو قصير من إحدى الأسر.',
      'ویډیويي نمونه نظر. د یوې کورنۍ لنډه ویډیو به دلته ښکاره شي.',
      'نظر ویدیویی نمونه. ویدیوی کوتاهی از یک خانواده اینجا نمایش داده می‌شود.',
    ),
    authorName: ls('Sample family', 'أسرة تجريبية', 'نمونه کورنۍ', 'خانوادهٔ نمونه'),
    authorRole: placeholderRole,
    videoUrl: null,
    isPlaceholder: true,
  },
];
