// Import in-memory storage from controller
let inMemorySubmissions = [];

export function setInMemorySubmissions(submissions) {
  inMemorySubmissions = submissions;
}

/**
 * Detect plagiarism by comparing with existing submissions
 */
function detectPlagiarism(content, currentSubmissionId, submissions = inMemorySubmissions) {
  try {
    // Get all existing submissions except current one
    const existingSubmissions = submissions.filter(s => s._id !== currentSubmissionId);

    const matches = [];

    // Simple similarity check
    for (const existing of existingSubmissions) {
      const similarity = calculateSimilarity(content, existing.content);
      
      if (similarity > 0.7) { // 70% threshold
        matches.push({
          submissionId: existing._id,
          similarity: similarity,
          title: existing.title,
          author: existing.author
        });
      }
    }

    return matches.sort((a, b) => b.similarity - a.similarity);

  } catch (error) {
    console.error('Plagiarism detection error:', error);
    return [];
  }
}

/**
 * Simple Jaccard similarity (replace with Weaviate embeddings in production)
 */
function calculateSimilarity(text1, text2) {
  const words1 = new Set(text1.toLowerCase().split(/\s+/));
  const words2 = new Set(text2.toLowerCase().split(/\s+/));
  
  const intersection = new Set([...words1].filter(x => words2.has(x)));
  const union = new Set([...words1, ...words2]);
  
  return intersection.size / union.size;
}

export { detectPlagiarism };
