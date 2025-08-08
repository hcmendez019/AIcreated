const mongoose = require('mongoose');
const { Schema } = mongoose;

const KnowledgeSchema = new Schema({
  topic: { type: String, required: true, index: true },
  content: { type: String, required: true },
  source: { type: String, required: true },
  credibility: { type: Number, default: 0.8 },
  lastUpdated: { type: Date, default: Date.now },
  embeddings: { type: [Number], default: [] },
  relatedLaws: [{ type: String }],
  versionHistory: [{ 
    content: String, 
    updatedAt: Date 
  }]
}, { 
  timestamps: true,
  methods: {
    async verifyWithGoogle() {
      // Método para auto-verificación
      // Implementaremos después
    }
  }
});

module.exports = mongoose.model('Knowledge', KnowledgeSchema);