
import React, { useState, useCallback, useMemo, useEffect } from 'react';
import Header from './components/Header';
import ChatWindow from './components/ChatWindow';
import InputBar from './components/InputBar';
import CategorySelector from './components/CategorySelector';
import EquipmentSimulator from './components/EquipmentSimulator';
import TemplateDownloader from './components/TemplateDownloader';
import { runQuery } from './services/geminiService';
import { type ChatMessage, type UploadedFile, type ChatCategory, type MaintenanceAlert } from './types';
import { CATEGORIES } from './constants';

/**
 * The main application component.
 * Manages the overall state of the chat application, including messages,
 * loading status, selected category, and file upload errors.
 */
const App: React.FC = () => {
  /**
   * Stores the list of all messages in the current chat session.
   */
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  /**
   * Tracks whether a response from the AI is currently being awaited.
   */
  const [isLoading, setIsLoading] = useState(false);
  /**
   * The currently active chat category (e.g., 'market', 'geology').
   */
  const [selectedCategory, setSelectedCategory] = useState<ChatCategory>('market');
  /**
   * Holds an error message string related to file uploads if an error occurs.
   */
  const [fileError, setFileError] = useState<string | null>(null);

  const currentCategoryInfo = useMemo(() => CATEGORIES[selectedCategory], [selectedCategory]);

  // Effect to reset the chat and display a welcome message when the category changes.
  useEffect(() => {
    setMessages([
      {
        id: 'initial',
        text: currentCategoryInfo.welcomeMessage,
        sender: 'ai',
      },
    ]);
    setFileError(null); // Clear any existing file errors.
  }, [selectedCategory, currentCategoryInfo]);

  /**
   * Handles the logic for sending a user's message to the Gemini service
   * and updating the chat with the AI's response.
   * @param prompt The text message from the user.
   * @param file An optional file uploaded by the user.
   */
  const handleSendMessage = useCallback(async (prompt: string, file?: UploadedFile) => {
    if (isLoading) return;
    
    setIsLoading(true);
    setFileError(null);

    const userMessage: ChatMessage = {
      id: Date.now().toString(),
      text: prompt,
      sender: 'user',
      file: file,
    };
    
    // Use a functional update to ensure we have the latest state.
    setMessages(prevMessages => [...prevMessages, userMessage]);

    // Exclude the initial welcome message from the history sent to the API.
    const history = messages.slice(1);

    try {
      const { text, sources } = await runQuery(
        prompt, 
        currentCategoryInfo.systemInstruction, 
        history,
        file,
        selectedCategory // Pass the category to enable special features like JSON mode.
      );

      let aiMessage: ChatMessage = {
        id: (Date.now() + 1).toString(),
        text: text,
        sender: 'ai',
        sources: sources,
      };

      // For the maintenance category, the AI is instructed to return a JSON object.
      // We parse this JSON to create a structured maintenance alert.
      if (selectedCategory === 'maintenance' && text.trim().startsWith('{')) {
        try {
          const alertData: MaintenanceAlert = JSON.parse(text);
          aiMessage.maintenanceAlert = alertData;
          aiMessage.text = 'Predictive maintenance alert generated.'; // Provide a user-friendly text fallback.
        } catch (e) {
          console.error("Failed to parse maintenance JSON:", e);
          aiMessage.text = "Received a response, but it was not in the expected format. Please try again.";
        }
      }

      setMessages(prevMessages => [...prevMessages, aiMessage]);

    } catch (error) {
        console.error("Error sending message:", error);
        const errorMessage: ChatMessage = {
            id: (Date.now() + 1).toString(),
            text: "Sorry, something went wrong. Please try again.",
            sender: 'ai'
        };
        setMessages(prevMessages => [...prevMessages, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  }, [selectedCategory, messages, isLoading, currentCategoryInfo]);

  /**
   * A specific handler for the EquipmentSimulator component to send a pre-formatted prompt.
   * @param prompt The formatted string from the simulator.
   */
  const handleSimulate = (prompt: string) => {
    handleSendMessage(prompt);
  }

  return (
    <div className="flex flex-col h-screen bg-gray-800 text-white font-sans antialiased bg-grid-pattern">
      <Header />
      <main className="flex-1 flex flex-col max-w-4xl w-full mx-auto p-4 overflow-hidden">
        <div className="flex-shrink-0">
          <CategorySelector selectedCategory={selectedCategory} onSelectCategory={setSelectedCategory} />
          {selectedCategory === 'maintenance' && <EquipmentSimulator onSimulate={handleSimulate} />}
          {(selectedCategory === 'dashboard' || selectedCategory === 'sustainability') && <TemplateDownloader category={selectedCategory} />}
        </div>

        <div className="flex-1 flex flex-col bg-gray-900/50 backdrop-blur-md rounded-lg overflow-hidden border border-gray-700/50 shadow-2xl">
          <ChatWindow messages={messages} isLoading={isLoading} selectedCategory={selectedCategory} />
          <InputBar
            onSendMessage={handleSendMessage}
            placeholder={currentCategoryInfo.placeholder}
            isLoading={isLoading}
            selectedCategory={selectedCategory}
            fileError={fileError}
            onSetFileError={setFileError}
          />
        </div>
      </main>
    </div>
  );
};

export default App;
