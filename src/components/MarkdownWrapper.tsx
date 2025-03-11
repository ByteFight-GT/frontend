import React from 'react'
import ReactMarkdown from 'react-markdown'

export default function MarkdownWrapper({content}: {content: string}) {
    return (
        <div className="markdown-content">
          <ReactMarkdown           
            components={{
              h1: ({node, ...props}) => <h1 className="text-3xl font-bold mt-6 mb-4" {...props} />,
              h2: ({node, ...props}) => <h2 className="text-2xl font-semibold mt-5 mb-3" {...props} />,
              ul: ({node, ...props}) => <ul className="list-disc pl-6 mb-4" {...props} />,
              li: ({node, ...props}) => <li className="mb-1 " {...props} />,
              p: ({node, ...props}) => <p className="mb-4" {...props} />,
              a: ({node, ...props}) => (
                <a 
                  className="text-blue-600 hover:text-blue-800 underline hover:no-underline" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  {...props} 
                />
              )
            }}
          >
            {content}
          </ReactMarkdown>
        </div>
      )
}
