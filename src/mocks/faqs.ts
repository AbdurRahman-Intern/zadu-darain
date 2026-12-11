import { ls } from '@/lib/localized';
import type { Faq } from '@/types';

/* MOCK DATA. Draft answers: the academy must confirm each one before launch. */
export const faqsMock: Faq[] = [
  {
    id: 'f1',
    category: 'general',
    question: ls('Can adults enroll?', 'هل يمكن للكبار الالتحاق؟', 'ایا لویان نومېدلی شي؟', 'آیا بزرگسالان می‌توانند ثبت‌نام کنند؟'),
    answer: ls(
      'Yes. We teach both children and adults, with courses and schedules for each.',
      'نعم. نُعلّم الأطفال والكبار، ولكل منهم دورات وجداول مناسبة.',
      'هو. موږ ماشومان او لویان دواړه ښوو، او د هر یو لپاره وړ کورسونه او مهال ویشونه لرو.',
      'بله. ما کودکان و بزرگسالان را آموزش می‌دهیم و برای هرکدام دوره و برنامهٔ مناسب داریم.',
    ),
  },
  {
    id: 'f2',
    category: 'classes',
    question: ls('Do you offer classes for beginners?', 'هل تقدمون دروسًا للمبتدئين؟', 'ایا د پیلوونکو لپاره ټولګي لرئ؟', 'آیا برای مبتدیان کلاس دارید؟'),
    answer: ls(
      'Yes. Beginners start with an assessment and are placed in the right course, such as Noorani Qaida or Quran Reading.',
      'نعم. يبدأ المبتدئون بتقييم ثم يُلحَقون بالدورة المناسبة مثل القاعدة النورانية أو القراءة القرآنية.',
      'هو. پیلوونکي په ارزونې پیلوي او بیا مناسب کورس ته ځای پر ځای کیږي، لکه نورانی قاعده یا د قرآن لوستل.',
      'بله. مبتدیان با ارزیابی شروع می‌کنند و در دورهٔ مناسب، مثل قاعدهٔ نورانی یا خواندن قرآن، قرار می‌گیرند.',
    ),
  },
  {
    id: 'f3',
    category: 'teachers',
    question: ls('How are teachers assigned?', 'كيف يُحدَّد المعلم؟', 'ښوونکي څنګه ټاکل کیږي؟', 'معلم چگونه تعیین می‌شود؟'),
    answer: ls(
      'After the assessment we match the student with a suitable teacher based on level, goals, language and schedule.',
      'بعد التقييم نختار معلمًا مناسبًا للطالب بحسب المستوى والأهداف واللغة والجدول.',
      'له ارزونې وروسته موږ د کچې، موخو، ژبې او مهال ویش له مخې مناسب ښوونکی ټاکو.',
      'پس از ارزیابی، بر پایهٔ سطح، هدف، زبان و برنامهٔ زمانی، معلم مناسب را تعیین می‌کنیم.',
    ),
  },
  {
    id: 'f4',
    category: 'general',
    question: ls('What languages are available?', 'ما اللغات المتاحة؟', 'کومې ژبې شته؟', 'چه زبان‌هایی موجود است؟'),
    answer: ls(
      'The website and support are available in English, Arabic, Pashto and Dari. Please tell us your preferred language of instruction when you book.',
      'الموقع والدعم متاحان بالعربية والإنجليزية والبشتو والدرية. أخبرنا بلغة التدريس المفضلة عند الحجز.',
      'ویب پاڼه او ملاتړ په انګلیسي، عربي، پښتو او دري شته. د بکینګ پر مهال خپله غوره د تدریس ژبه راته ووایاست.',
      'وب‌سایت و پشتیبانی به انگلیسی، عربی، پشتو و دری موجود است. هنگام ثبت، زبان مورد نظر تدریس را به ما بگویید.',
    ),
  },
  {
    id: 'f5',
    category: 'general',
    question: ls('How can I book a free trial?', 'كيف أحجز حصة تجريبية مجانية؟', 'وړیا آزمایښتي ټولګی څنګه وټاکم؟', 'چگونه کلاس آزمایشی رایگان بگیرم؟'),
    answer: ls(
      'Fill in the form on the Contact page or message us on WhatsApp. We will contact you to arrange a time.',
      'املأ النموذج في صفحة التواصل أو راسلنا عبر واتساب وسنتواصل معك لتحديد موعد.',
      'د اړیکې په پاڼه کې فورمه ډکه کړئ یا موږ ته په واټساپ پیغام ولیږئ. موږ به د وخت د ټاکلو لپاره درسره اړیکه ونیسو.',
      'فرم صفحهٔ تماس را پر کنید یا در واتس‌اپ برای ما پیام بفرستید. برای تعیین زمان با شما تماس می‌گیریم.',
    ),
  },
  {
    id: 'f6',
    category: 'technical',
    question: ls('What do I need to join online classes?', 'ماذا أحتاج للانضمام إلى الدروس عبر الإنترنت؟', 'د آنلاین ټولګیو لپاره څه ته اړتیا لرم؟', 'برای پیوستن به کلاس‌های آنلاین به چه چیزی نیاز دارم؟'),
    answer: ls(
      'A phone, tablet or computer with a stable internet connection, a microphone and, ideally, a camera. We will guide you through the setup.',
      'هاتف أو جهاز لوحي أو حاسوب باتصال إنترنت مستقر وميكروفون، ويُفضَّل كاميرا. سنرشدك خلال الإعداد.',
      'موبایل، ټابلیټ یا کمپیوټر چې ثابت انټرنیټ، مایکروفون او په غوره ډول کمره ولري. موږ به تاسو ته د تنظیم په ترڅ کې لارښوونه وکړو.',
      'یک موبایل، تبلت یا کمپیوتر با اینترنت پایدار، میکروفون و در صورت امکان کمره. ما در تنظیم شما را راهنمایی می‌کنیم.',
    ),
  },
  {
    id: 'f7',
    category: 'pricing',
    question: ls('How much do classes cost?', 'كم تبلغ تكلفة الدروس؟', 'ټولګي څومره لګښت لري؟', 'هزینهٔ کلاس‌ها چقدر است؟'),
    answer: ls(
      'Plans depend on the course and the number of students. Contact us and we will share the current options after your free trial.',
      'تعتمد الخطط على الدورة وعدد الطلاب. تواصل معنا وسنشاركك الخيارات الحالية بعد الحصة التجريبية.',
      'پلانونه د کورس او د زده کوونکو په شمېر پورې اړه لري. موږ سره اړیکه ونیسئ او له آزمایښتي ټولګي وروسته به اوسني انتخابونه درسره شریک کړو.',
      'طرح‌ها به دوره و تعداد شاگردان بستگی دارد. با ما تماس بگیرید تا پس از کلاس آزمایشی گزینه‌های فعلی را با شما در میان بگذاریم.',
    ),
  },
  {
    id: 'f8',
    category: 'classes',
    question: ls('Can several children from one family learn together?', 'هل يمكن لعدة أطفال من أسرة واحدة التعلّم معًا؟', 'ایا د یوې کورنۍ څو ماشومان یوځای زده کړه کولی شي؟', 'آیا چند کودک یک خانواده می‌توانند با هم یاد بگیرند؟'),
    answer: ls(
      'Yes. Our Family Plan is designed for siblings and parents to learn with a schedule that works for everyone.',
      'نعم. صُممت خطة العائلة للإخوة والآباء بجدول يناسب الجميع.',
      'هو. زموږ کورنی پلان د ورونو او مور پلار لپاره دی چې مهال ویش یې ټولو ته وړ وي.',
      'بله. طرح خانوادگی ما برای خواهر و برادرها و والدین است، با برنامه‌ای که برای همه مناسب باشد.',
    ),
  },
];
