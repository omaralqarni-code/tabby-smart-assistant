// Google Apps Script - Tabby Knowledge Base Backend
// This script manages the Google Sheet and handles API requests

const SHEET_ID = "1-YSwHuZcPYuyisacpfW29s2qbQFMqiSAddhBjadQfYM"; // Replace with your Google Sheet ID
const REFERENCES_SHEET = "References";
const CONVERSATIONS_SHEET = "Conversations";

// Initialize sheets if they don't exist
function initializeSheets() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  
  // Create References sheet
  if (!ss.getSheetByName(REFERENCES_SHEET)) {
    const refSheet = ss.insertSheet(REFERENCES_SHEET);
    refSheet.appendRow(["ID", "Title", "Content", "Category", "CreatedAt", "UpdatedAt"]);
  }
  
  // Create Conversations sheet
  if (!ss.getSheetByName(CONVERSATIONS_SHEET)) {
    const convSheet = ss.insertSheet(CONVERSATIONS_SHEET);
    convSheet.appendRow(["ID", "Question", "Answer", "ReferencesUsed", "CreatedAt"]);
  }
}

// Handle POST requests
function doPost(e) {
  try {
    const data = JSON.parse(e.postData.contents);
    const action = data.action;
    
    switch(action) {
      case "getAllReferences":
        return handleGetAllReferences();
      case "addReference":
        return handleAddReference(data);
      case "deleteReference":
        return handleDeleteReference(data);
      case "searchReferences":
        return handleSearchReferences(data);
      case "addConversation":
        return handleAddConversation(data);
      case "getConversations":
        return handleGetConversations();
      default:
        return createResponse(false, "Unknown action");
    }
  } catch(error) {
    return createResponse(false, error.toString());
  }
}

// Get all references
function handleGetAllReferences() {
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(REFERENCES_SHEET);
  const data = sheet.getDataRange().getValues();
  
  const references = [];
  for (let i = 1; i < data.length; i++) {
    references.push({
      id: data[i][0],
      title: data[i][1],
      content: data[i][2],
      category: data[i][3],
      createdAt: data[i][4]
    });
  }
  
  return createResponse(true, "References retrieved", references);
}

// Add new reference
function handleAddReference(data) {
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(REFERENCES_SHEET);
  const id = Utilities.getUuid();
  const now = new Date().toISOString();
  
  sheet.appendRow([
    id,
    data.title || "Untitled",
    data.content || "",
    data.category || "General",
    now,
    now
  ]);
  
  return createResponse(true, "Reference added successfully", { id });
}

// Delete reference
function handleDeleteReference(data) {
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(REFERENCES_SHEET);
  const values = sheet.getDataRange().getValues();
  
  for (let i = 1; i < values.length; i++) {
    if (values[i][0] === data.id) {
      sheet.deleteRow(i + 1);
      return createResponse(true, "Reference deleted successfully");
    }
  }
  
  return createResponse(false, "Reference not found");
}

// Search references (simple text search)
function handleSearchReferences(data) {
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(REFERENCES_SHEET);
  const values = sheet.getDataRange().getValues();
  const query = data.query.toLowerCase();
  
  const results = [];
  for (let i = 1; i < values.length; i++) {
    const content = values[i][2].toLowerCase();
    const title = values[i][1].toLowerCase();
    
    if (content.includes(query) || title.includes(query)) {
      results.push({
        id: values[i][0],
        title: values[i][1],
        content: values[i][2],
        category: values[i][3],
        relevance: calculateRelevance(content, query)
      });
    }
  }
  
  // Sort by relevance
  results.sort((a, b) => b.relevance - a.relevance);
  
  return createResponse(true, "Search completed", results);
}

// Calculate relevance score
function calculateRelevance(content, query) {
  const words = query.split(" ");
  let score = 0;
  
  words.forEach(word => {
    const regex = new RegExp(word, "gi");
    const matches = content.match(regex);
    if (matches) {
      score += matches.length;
    }
  });
  
  return score;
}

// Add conversation record
function handleAddConversation(data) {
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(CONVERSATIONS_SHEET);
  const id = Utilities.getUuid();
  const now = new Date().toISOString();
  
  sheet.appendRow([
    id,
    data.question || "",
    data.answer || "",
    data.referencesUsed ? JSON.stringify(data.referencesUsed) : "[]",
    now
  ]);
  
  return createResponse(true, "Conversation saved", { id });
}

// Get all conversations
function handleGetConversations() {
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(CONVERSATIONS_SHEET);
  const data = sheet.getDataRange().getValues();
  
  const conversations = [];
  for (let i = 1; i < data.length; i++) {
    conversations.push({
      id: data[i][0],
      question: data[i][1],
      answer: data[i][2],
      referencesUsed: JSON.parse(data[i][3] || "[]"),
      createdAt: data[i][4]
    });
  }
  
  return createResponse(true, "Conversations retrieved", conversations);
}

// Helper function to create response
function createResponse(success, message, data = null) {
  const response = {
    success,
    message,
    data
  };
  
  return ContentService.createTextOutput(JSON.stringify(response))
    .setMimeType(ContentService.MimeType.JSON);
}
