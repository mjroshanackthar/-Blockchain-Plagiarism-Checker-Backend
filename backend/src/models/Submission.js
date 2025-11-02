import mongoose from 'mongoose';

const submissionSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true
  },
  author: {
    type: String,
    required: true
  },
  content: {
    type: String,
    required: true
  },
  contentHash: {
    type: String,
    required: true,
    unique: true
  },
  blockchainTxHash: {
    type: String,
    default: null
  },
  timestamp: {
    type: Date,
    default: Date.now
  },
  plagiarismScore: {
    type: Number,
    default: 0
  },
  matches: [{
    submissionId: String,
    similarity: Number,
    title: String,
    author: String
  }],
  isOriginal: {
    type: Boolean,
    default: null
  }
}, { strict: false });

export default mongoose.models.Submission || mongoose.model('Submission', submissionSchema);
