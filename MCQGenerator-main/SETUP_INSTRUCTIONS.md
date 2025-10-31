# MCQ Generator - Setup Instructions

## ✅ Issues Fixed

1. **API Key Setup**: Created `.env` file for your Gemini API key
2. **Model Compatibility**: Updated to use `gemini-2.0-flash` (working model)
3. **Error Handling**: Improved error messages and logging
4. **Table Display**: Enhanced output formatting with expandable questions and compact table view

## 🚀 How to Run

1. **Set up your API key**:
   - Open the `.env` file in this project
   - Replace `your_gemini_api_key_here` with your actual Gemini API key
   - Get your API key from: https://makersuite.google.com/app/apikey

2. **Install dependencies** (if not already installed):
   ```bash
   pip install -r requirements.txt
   ```

3. **Run the application**:
   ```bash
   streamlit run StreamlitApp.py
   ```

## 📋 How to Use

1. **Upload a file**: Choose a PDF or TXT file
2. **Set parameters**:
   - Number of MCQs (3-50)
   - Subject name
   - Complexity level (e.g., "Simple", "Medium", "Hard")
3. **Click "Create MCQs"** to generate questions
4. **View results**: 
   - Expandable question cards for detailed view
   - Compact table view for overview
   - Review section with complexity analysis

## 🎯 Features

- **File Support**: PDF and TXT files
- **Smart Parsing**: Automatically extracts text and generates relevant MCQs
- **Enhanced Display**: 
  - Individual question cards with expand/collapse
  - Clean table format
  - Proper option formatting
- **Error Handling**: Clear error messages and logging
- **Responsive Design**: Works on different screen sizes

## 🔧 Technical Details

- **Model**: Gemini 2.0 Flash
- **Framework**: Streamlit + LangChain
- **File Processing**: PyPDF2 for PDFs
- **Output Format**: Pandas DataFrame with enhanced display

Your MCQ Generator is now ready to use! 🎉
