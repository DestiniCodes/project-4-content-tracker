import mongoose from 'mongoose';

const contentItemSchema = new mongoose.Schema(
  {
    title:         { type: String, required: true, trim: true },
    caption:       { type: String, default: '' },
    platform:      { type: String, enum: ['Instagram', 'TikTok', 'YouTube', 'X (Twitter)', 'LinkedIn', 'Substack', 'Other'], default: 'Instagram' },
    contentType:   { type: String, default: '' },
    status:        { type: String, enum: ['idea', 'drafting', 'scheduled', 'posted'], default: 'idea' },
    projectedDate: { type: String, default: null },
    postedDate:    { type: String, default: null },
    tags:          { type: [String], default: [] },
    notes:         { type: String, default: '' },
    coverImage:    { type: String, default: '' },
  },
  { timestamps: true }
);

export default mongoose.model('ContentItem', contentItemSchema);
