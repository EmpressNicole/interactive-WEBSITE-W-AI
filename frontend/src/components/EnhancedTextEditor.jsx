import React, { useState, useRef, useCallback } from 'react';
import { Button } from './ui/button';
import { Textarea } from './ui/textarea';
import { Card } from './ui/card';
import { Smile, Image as ImageIcon, Link, Send, X, Hash } from 'lucide-react';
import GifPicker from './GifPicker';
import EmojiPicker from 'emoji-picker-react';

const EnhancedTextEditor = ({
  onSubmit,
  placeholder = "What's on your mind?",
  maxLength = 2000,
  allowGifs = true,
  allowEmojis = true,
  allowLinks = true,
  context = 'general',
  initialContent = '',
  disabled = false,
  theme = 'light'
}) => {
  const [content, setContent] = useState(initialContent);
  const [showGifPicker, setShowGifPicker] = useState(false);
  const [showEmojiPicker, setShowEmojiPicker] = useState(false);
  const [attachedGifs, setAttachedGifs] = useState([]);
  const [links, setLinks] = useState([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const textareaRef = useRef(null);

  // Handle content change
  const handleContentChange = (event) => {
    const newContent = event.target.value;
    if (newContent.length <= maxLength) {
      setContent(newContent);
      // Auto-detect links
      if (allowLinks) {
        detectLinks(newContent);
      }
    }
  };

  // Detect and extract links from content
  const detectLinks = (text) => {
    const urlRegex = /(https?:\/\/[^\s]+)/g;
    const foundLinks = [...text.matchAll(urlRegex)].map(match => ({
      url: match[0],
      preview: {
        title: 'Link Preview',
        description: 'Click to visit this link',
        image: null
      }
    }));
    setLinks(foundLinks);
  };

  // Handle emoji selection
  const handleEmojiSelect = useCallback((emojiData) => {
    const emoji = emojiData.emoji;
    const cursorPosition = textareaRef.current?.selectionStart || content.length;
    const newContent = content.slice(0, cursorPosition) + emoji + content.slice(cursorPosition);
    
    if (newContent.length <= maxLength) {
      setContent(newContent);
      
      // Reset cursor position
      setTimeout(() => {
        if (textareaRef.current) {
          textareaRef.current.selectionStart = cursorPosition + emoji.length;
          textareaRef.current.selectionEnd = cursorPosition + emoji.length;
          textareaRef.current.focus();
        }
      }, 0);
    }
    
    setShowEmojiPicker(false);
  }, [content, maxLength]);

  // Handle GIF selection
  const handleGifSelect = useCallback((gif) => {
    setAttachedGifs(prevGifs => {
      if (prevGifs.some(g => g.id === gif.id)) return prevGifs;
      return [...prevGifs, gif];
    });
    setShowGifPicker(false);
  }, []);

  // Remove attached GIF
  const handleRemoveGif = (gifId) => {
    setAttachedGifs(prevGifs => prevGifs.filter(g => g.id !== gifId));
  };

  // Handle form submission
  const handleSubmit = async () => {
    if (!content.trim() && attachedGifs.length === 0) return;
    
    setIsSubmitting(true);

    const postData = {
      content: content.trim(),
      gifs: attachedGifs.map(gif => ({
        id: gif.id,
        url: gif.url,
        preview_url: gif.preview_url,
        thumbnail_url: gif.thumbnail_url,
        title: gif.title,
        width: gif.width,
        height: gif.height
      })),
      links: links,
      context,
      timestamp: new Date().toISOString()
    };

    try {
      await onSubmit(postData);
      
      // Clear form on successful submission
      setContent('');
      setAttachedGifs([]);
      setLinks([]);
    } catch (error) {
      console.error('Submission error:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  // Auto-resize textarea
  const adjustTextareaHeight = () => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = `${textareaRef.current.scrollHeight}px`;
    }
  };

  const charactersRemaining = maxLength - content.length;
  const canSubmit = (content.trim() || attachedGifs.length > 0) && !isSubmitting;

  return (
    <div className={`enhanced-text-editor ${context}-context`}>
      <Card className={`${theme === 'light' 
        ? 'bg-white border-amber-200' 
        : 'bg-gradient-to-br from-purple-800/80 to-pink-800/80 text-white border-gold-300/30'
      } relative overflow-visible`}>
        
        <div className="p-4 space-y-4">
          {/* Main Text Area */}
          <div className="relative">
            <Textarea
              ref={textareaRef}
              value={content}
              onChange={handleContentChange}
              onInput={adjustTextareaHeight}
              placeholder={placeholder}
              className={`resize-none min-h-[100px] ${theme === 'light' 
                ? 'border-amber-200 focus:border-amber-400 bg-white' 
                : 'border-gold-300/30 bg-purple-900/50 text-white placeholder-pink-300'
              }`}
              disabled={disabled || isSubmitting}
              rows={3}
            />
          </div>

          {/* Attached GIFs */}
          {attachedGifs.length > 0 && (
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
              {attachedGifs.map((gif) => (
                <div key={gif.id} className="relative group">
                  <img
                    src={gif.thumbnail_url || gif.preview_url}
                    alt={gif.title}
                    className="w-full h-24 object-cover rounded-lg"
                  />
                  <Button
                    type="button"
                    onClick={() => handleRemoveGif(gif.id)}
                    variant="destructive"
                    size="sm"
                    className="absolute top-1 right-1 opacity-0 group-hover:opacity-100 transition-opacity w-6 h-6 p-0"
                    aria-label="Remove GIF"
                  >
                    <X className="h-3 w-3" />
                  </Button>
                  <div className="absolute bottom-1 left-1 right-1">
                    <div className="bg-black/60 text-white text-xs px-2 py-1 rounded truncate">
                      {gif.title}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Link Previews */}
          {links.length > 0 && (
            <div className="space-y-2">
              {links.map((link, index) => (
                <div key={index} className={`p-3 rounded-lg border-l-4 ${
                  theme === 'light' 
                    ? 'bg-blue-50 border-l-blue-400' 
                    : 'bg-blue-900/50 border-l-blue-400'
                }`}>
                  <div className="flex items-center gap-2">
                    <Link className="h-4 w-4 text-blue-500" />
                    <a 
                      href={link.url} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="text-blue-500 hover:underline text-sm truncate flex-1"
                    >
                      {link.url}
                    </a>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Toolbar */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              {/* Emoji Picker */}
              {allowEmojis && (
                <div className="relative">
                  <Button
                    type="button"
                    onClick={() => setShowEmojiPicker(!showEmojiPicker)}
                    variant="ghost"
                    size="sm"
                    disabled={disabled || isSubmitting}
                    className={theme === 'light' 
                      ? 'text-amber-600 hover:bg-amber-50' 
                      : 'text-gold-300 hover:bg-gold-500/20'
                    }
                    aria-label="Add emoji"
                  >
                    <Smile className="h-4 w-4" />
                  </Button>
                  
                  {showEmojiPicker && (
                    <div className="absolute top-full left-0 z-50 mt-2">
                      <EmojiPicker
                        onEmojiClick={handleEmojiSelect}
                        theme={theme === 'light' ? 'light' : 'dark'}
                        emojiStyle="native"
                        width={300}
                        height={400}
                      />
                    </div>
                  )}
                </div>
              )}

              {/* GIF Picker */}
              {allowGifs && (
                <Button
                  type="button"
                  onClick={() => setShowGifPicker(!showGifPicker)}
                  variant="ghost"
                  size="sm"
                  disabled={disabled || isSubmitting}
                  className={theme === 'light' 
                    ? 'text-amber-600 hover:bg-amber-50' 
                    : 'text-gold-300 hover:bg-gold-500/20'
                  }
                  aria-label="Add GIF"
                >
                  <ImageIcon className="h-4 w-4" />
                  <span className="ml-1 text-xs">GIF</span>
                </Button>
              )}

              {/* Hashtag Helper */}
              <Button
                type="button"
                onClick={() => {
                  const hashtag = '#SacredSisterhood ';
                  const cursorPosition = textareaRef.current?.selectionStart || content.length;
                  const newContent = content.slice(0, cursorPosition) + hashtag + content.slice(cursorPosition);
                  
                  if (newContent.length <= maxLength) {
                    setContent(newContent);
                    setTimeout(() => {
                      if (textareaRef.current) {
                        const newPosition = cursorPosition + hashtag.length;
                        textareaRef.current.selectionStart = newPosition;
                        textareaRef.current.selectionEnd = newPosition;
                        textareaRef.current.focus();
                      }
                    }, 0);
                  }
                }}
                variant="ghost"
                size="sm"
                disabled={disabled || isSubmitting}
                className={theme === 'light' 
                  ? 'text-amber-600 hover:bg-amber-50' 
                  : 'text-gold-300 hover:bg-gold-500/20'
                }
                aria-label="Add hashtag"
              >
                <Hash className="h-4 w-4" />
              </Button>
            </div>

            <div className="flex items-center gap-3">
              {/* Character Count */}
              <div className={`text-xs ${
                charactersRemaining < 50 
                  ? 'text-red-500' 
                  : theme === 'light' 
                    ? 'text-gray-500' 
                    : 'text-pink-300'
              }`}>
                {charactersRemaining}
              </div>
              
              {/* Submit Button */}
              <Button
                type="button"
                onClick={handleSubmit}
                disabled={!canSubmit || disabled}
                className={`${canSubmit 
                  ? 'bg-gradient-to-r from-gold-500 to-amber-500 hover:from-gold-600 hover:to-amber-600 text-white' 
                  : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                }`}
              >
                {isSubmitting ? (
                  <>
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                    Posting...
                  </>
                ) : (
                  <>
                    <Send className="h-4 w-4 mr-2" />
                    Post
                  </>
                )}
              </Button>
            </div>
          </div>
        </div>
      </Card>

      {/* GIF Picker Modal */}
      {showGifPicker && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="w-full max-w-4xl">
            <GifPicker
              onGifSelect={handleGifSelect}
              onClose={() => setShowGifPicker(false)}
              theme={theme}
            />
          </div>
        </div>
      )}

      {/* Click outside to close pickers */}
      {(showEmojiPicker || showGifPicker) && (
        <div 
          className="fixed inset-0 z-40" 
          onClick={() => {
            setShowEmojiPicker(false);
            setShowGifPicker(false);
          }}
        />
      )}
    </div>
  );
};

export default EnhancedTextEditor;