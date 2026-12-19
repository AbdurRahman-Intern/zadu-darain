/*
 * Site content. Plain data: no server, no loading states.
 * To change what the site shows, edit the files in this folder.
 */
import { courses } from './courses';
import { teachers } from './teachers';

export { courses } from './courses';
export { teachers } from './teachers';
export { testimonials } from './testimonials';
export { pricingConfig } from './pricing';
export { faqs } from './faqs';

export const getCourse = (slug: string | undefined) => courses.find((c) => c.slug === slug);
export const getTeacher = (slug: string | undefined) => teachers.find((t) => t.slug === slug);
