import React from 'react'

export default function About(props) {

  const myStyle = {
    color: props.mode === 'dark' ? 'white' : '#042743',
    backgroundColor: props.mode === 'dark' ? 'rgb(36 74 104)' : 'white',
    border: '2px solid',
    borderColor: props.mode === 'dark' ? 'white' : '#042743'
  }

  const buttonStyle = {
    ...myStyle,
    backgroundColor: myStyle.backgroundColor,
    color: myStyle.color
  }

  return (
    <div className="container my-3">
      <h2>About Us</h2>

      <div className="accordion" id="accordionExample">
        {/* Analyze your text */}
        <div className="accordion-item">
          <h2 className="accordion-header" id="headingOne">
            <button 
              className="accordion-button" 
              type="button" 
              style={buttonStyle}
              data-bs-toggle="collapse" 
              data-bs-target="#collapseOne" 
              aria-expanded="true" 
              aria-controls="collapseOne">
              <strong>Analyze your text</strong>
            </button>
          </h2>
          <div 
            id="collapseOne" 
            className="accordion-collapse collapse show" 
            aria-labelledby="headingOne" 
            data-bs-parent="#accordionExample">
            <div className="accordion-body" style={myStyle}>
              TextUtils gives you a way to analyze your text quickly and efficiently. Be it word count, character count, or more.
            </div>
          </div>
        </div>

        {/* Free to use */}
        <div className="accordion-item">
          <h2 className="accordion-header" id="headingTwo">
            <button 
              className="accordion-button collapsed" 
              type="button" 
              style={buttonStyle}
              data-bs-toggle="collapse" 
              data-bs-target="#collapseTwo" 
              aria-expanded="false" 
              aria-controls="collapseTwo">
              <strong>Free to use</strong>
            </button>
          </h2>
          <div 
            id="collapseTwo" 
            className="accordion-collapse collapse" 
            aria-labelledby="headingTwo" 
            data-bs-parent="#accordionExample">
            <div className="accordion-body" style={myStyle}>
              TextUtils is a free character counter tool that provides instant character count & word count statistics for a given text. It reports the number of words and characters. Perfect for writing text with word/character limits.
            </div>
          </div>
        </div>

        {/* Browser compatible */}
        <div className="accordion-item">
          <h2 className="accordion-header" id="headingThree">
            <button 
              className="accordion-button collapsed" 
              type="button" 
              style={buttonStyle}
              data-bs-toggle="collapse" 
              data-bs-target="#collapseThree" 
              aria-expanded="false" 
              aria-controls="collapseThree">
              <strong>Browser compatible</strong>
            </button>
          </h2>
          <div 
            id="collapseThree" 
            className="accordion-collapse collapse" 
            aria-labelledby="headingThree" 
            data-bs-parent="#accordionExample">
            <div className="accordion-body" style={myStyle}>
              This word counter software works in any web browser such as Chrome, Firefox, Internet Explorer, Safari, Opera. It’s suitable for Facebook, blogs, books, Excel documents, PDF documents, essays, etc.
            </div>
          </div>
        </div>

      </div>
    </div>
  )
}
