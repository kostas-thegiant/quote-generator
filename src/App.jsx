import React, { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [quote, setQuote] = useState({
    text: "Click the button to get a quote!",
    author: "Anonymous"
  });
  
  
  const [tags, setTags] = useState([]);
  const [selectedTag, setSelectedTag] = useState("");

  // Fetch available tags when the app loads
  useEffect(() => {
    async function fetchTags() {
      try {
        const response = await fetch("https://api.quotable.io/tags");
        const data = await response.json();
        setTags(data);
      } catch (error) {
        console.error("Error fetching tags:", error);
      }
    }
    fetchTags();
  }, []); 

  //  Updated fetch function to use selected tag
  const getQuote = async () => {
    let url = "https://api.quotable.io/random";
    if (selectedTag) {
      url += `?tags=${selectedTag}`;
    }

    try {
      const response = await fetch(url);
      const data = await response.json();
      setQuote({
        text: data.content,
        author: data.author
      });
    } catch (error) {
      console.error("Error fetching quote:", error);
      setQuote({ text: "Oops, something went wrong.", author: "System" });
    }
  };

  return (
    <div className="container">
      <h1>Random Quote Generator</h1>
      
      {/*  Category Dropdown */}
      <div className="controls">
        <select 
          value={selectedTag} 
          onChange={(e) => setSelectedTag(e.target.value)}
        >
          <option value="">Random (All Categories)</option>
          {tags.map((tag) => (
            <option key={tag._id} value={tag.slug}>
              {tag.name}
            </option>
          ))}
        </select>
        
        <button onClick={getQuote}>New Quote</button>
      </div>

      <div className="quote-box">
        <p>"{quote.text}"</p>
        <p>- {quote.author}</p>
        
      </div>

    </div>
  )
}

export default App

