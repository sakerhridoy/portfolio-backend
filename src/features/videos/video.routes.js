import { body } from 'express-validator';
import { createContentCrud } from '../../utils/contentCrud.js';
import { VIDEO_CATEGORIES, Video } from './video.model.js';

const writableFields = [
  'title',
  'category',
  'description',
  'videoUrl',
  'thumbnail',
  'googleDriveUrl',
  'socialLinks',
  'order',
  'status',
];

const optionalUrl = field =>
  body(field)
    .optional({ values: 'falsy' })
    .isURL({ require_protocol: true })
    .withMessage(`${field} must be a valid URL`);

const validators = [
  body('title').trim().notEmpty().withMessage('Title is required'),
  body('category')
    .isIn(VIDEO_CATEGORIES)
    .withMessage('Choose a valid video category'),
  body('description').optional().isString(),
  optionalUrl('videoUrl'),
  body('thumbnail').optional().isObject().withMessage('thumbnail must be an object'),
  body('thumbnail.url').optional().isString(),
  body('thumbnail.publicId').optional().isString(),
  optionalUrl('googleDriveUrl'),
  body('socialLinks').optional().isArray().withMessage('socialLinks must be an array'),
  body('socialLinks.*')
    .optional({ values: 'falsy' })
    .isURL({ require_protocol: true })
    .withMessage('Each social link must be a valid URL'),
  body('order').optional().isNumeric().withMessage('order must be a number'),
  body('status')
    .optional()
    .isIn(['published', 'draft'])
    .withMessage('Status must be published or draft'),
];

const { router } = createContentCrud({
  model: Video,
  writableFields,
  searchFields: ['title', 'category', 'description'],
  validators,
});

export default router;
