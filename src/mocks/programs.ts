import { ls } from '@/lib/localized';
import type { Program } from '@/types';

/* MOCK DATA. Program descriptions are drafts; schedules are not yet decided. */
const tba = ls('Schedule to be announced', 'سيُعلن الجدول لاحقًا', 'مهال ویش به وروسته اعلان شي', 'برنامهٔ زمانی بعداً اعلام می‌شود');

export const programsMock: Program[] = [
  {
    id: 'g1',
    kind: 'weekly',
    title: ls('Weekly Islamic Circle', 'حلقة إسلامية أسبوعية', 'اونیزه اسلامي غونډه', 'حلقهٔ هفتگی اسلامی'),
    summary: ls(
      'A weekly gathering for Islamic knowledge, reflection and discussion.',
      'لقاء أسبوعي للعلم الإسلامي والتأمل والنقاش.',
      'د اسلامي علم، غور او بحث لپاره اونیزه غونډه.',
      'نشست هفتگی برای دانش اسلامی، تأمل و گفتگو.',
    ),
    schedule: tba,
  },
  {
    id: 'g2',
    kind: 'family',
    title: ls('Family Learning Session', 'جلسة تعلّم عائلية', 'د کورنۍ د زده کړې ناسته', 'نشست آموزش خانوادگی'),
    summary: ls(
      'Parents and children learn together in a relaxed session.',
      'يتعلّم الآباء والأبناء معًا في جلسة مريحة.',
      'مور پلار او ماشومان په آرامه ناسته کې یوځای زده کړه کوي.',
      'والدین و فرزندان در یک نشست آرام با هم می‌آموزند.',
    ),
    schedule: tba,
  },
  {
    id: 'g3',
    kind: 'revision',
    title: ls('Quran Revision Program', 'برنامج مراجعة القرآن', 'د قرآن د تکرار پروګرام', 'برنامهٔ مرور قرآن'),
    summary: ls(
      'Guided revision for students who have memorised portions of the Quran.',
      'مراجعة موجَّهة للطلاب الذين حفظوا أجزاء من القرآن.',
      'د هغو زده کوونکو لپاره لارښوونکی تکرار چې د قرآن برخې یې حفظ کړي.',
      'مرور راهنمایی‌شده برای شاگردانی که بخش‌هایی از قرآن را حفظ کرده‌اند.',
    ),
    schedule: tba,
  },
  {
    id: 'g4',
    kind: 'special',
    title: ls('Special Educational Program', 'برنامج تعليمي خاص', 'ځانګړی تعلیمي پروګرام', 'برنامهٔ آموزشی ویژه'),
    summary: ls(
      'Short focused programs on topics such as prayer, manners or Arabic.',
      'برامج قصيرة مركّزة في موضوعات مثل الصلاة والآداب والعربية.',
      'لنډ متمرکز پروګرامونه د لمانځه، آدابو یا عربي په څېر موضوعاتو کې.',
      'برنامه‌های کوتاه و متمرکز دربارهٔ موضوعاتی مثل نماز، آداب یا عربی.',
    ),
    schedule: tba,
  },
  {
    id: 'g5',
    kind: 'seasonal',
    title: ls('Seasonal Program', 'برنامج موسمي', 'موسمي پروګرام', 'برنامهٔ فصلی'),
    summary: ls(
      'Special learning opportunities around seasons such as Ramadan.',
      'فرص تعلّم خاصة في مواسم مثل رمضان.',
      'د رمضان په څېر موسمونو کې ځانګړې زده کړیزې فرصتونه.',
      'فرصت‌های آموزشی ویژه در فصل‌هایی مانند رمضان.',
    ),
    schedule: tba,
  },
];
