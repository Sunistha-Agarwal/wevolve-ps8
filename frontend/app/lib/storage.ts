import { FormData, GeneratedDescription, Draft } from '../types/index';

const DRAFTS_KEY = 'jobDescriptionDrafts';

/**
 * Saves a draft to local storage
 * @param formData - The form data
 * @param generatedDescription - The generated description (optional)
 * @returns The saved draft with timestamp and id
 */
export function saveDraftToStorage(
  formData: FormData, 
  generatedDescription: GeneratedDescription | null = null
): Draft {
  try {
    const drafts = getDraftsFromStorage();
    const newDraft: Draft = {
      id: Date.now(),
      formData,
      generatedDescription,
      timestamp: new Date().toISOString(),
    };
    
    drafts.push(newDraft);
    localStorage.setItem(DRAFTS_KEY, JSON.stringify(drafts));
    
    return newDraft;
  } catch (error) {
    console.error('Error saving draft to storage:', error);
    throw error;
  }
}

/**
 * Retrieves all drafts from local storage
 * @returns Array of saved drafts
 */
export function getDraftsFromStorage(): Draft[] {
  try {
    const drafts = localStorage.getItem(DRAFTS_KEY);
    return drafts ? JSON.parse(drafts) : [];
  } catch (error) {
    console.error('Error retrieving drafts from storage:', error);
    return [];
  }
}

/**
 * Deletes a draft from local storage
 * @param draftId - The ID of the draft to delete
 * @returns Success status
 */
export function deleteDraftFromStorage(draftId: number): boolean {
  try {
    const drafts = getDraftsFromStorage();
    const filteredDrafts = drafts.filter(draft => draft.id !== draftId);
    localStorage.setItem(DRAFTS_KEY, JSON.stringify(filteredDrafts));
    return true;
  } catch (error) {
    console.error('Error deleting draft from storage:', error);
    return false;
  }
}

/**
 * Clears all drafts from local storage
 * @returns Success status
 */
export function clearAllDrafts(): boolean {
  try {
    localStorage.removeItem(DRAFTS_KEY);
    return true;
  } catch (error) {
    console.error('Error clearing drafts:', error);
    return false;
  }
}

/**
 * Gets a single draft by ID
 * @param draftId - The ID of the draft to retrieve
 * @returns The draft or null if not found
 */
export function getDraftById(draftId: number): Draft | null {
  try {
    const drafts = getDraftsFromStorage();
    return drafts.find(draft => draft.id === draftId) || null;
  } catch (error) {
    console.error('Error getting draft by ID:', error);
    return null;
  }
}