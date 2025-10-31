import os
import json
import traceback
import pandas as pd
from dotenv import load_dotenv
#from mcqgenrator.utils import read_file,get_table_data
import streamlit as st
#from mcqgenrator.MCQGenrator import generate_evaluate_chain
#from mcqgenrator.logger import logging
import re
from src.mcqgenrator.logger import logging
from src.mcqgenrator.MCQGenrator import generate_evaluate_chain
from src.mcqgenrator.utils import read_file, get_table_data
#loading json file

with open('Response.json', 'r') as file:
    RESPONSE_JSON = json.load(file)

#creating a title for the app
st.title("Basic MCQs Creator Application with LangChain")

# Check if API key is set
import os
from dotenv import load_dotenv
load_dotenv()

if not os.getenv("GEMINI_API_KEY") or os.getenv("GEMINI_API_KEY") == "your_gemini_api_key_here":
    st.error("⚠️ Please set your GEMINI_API_KEY in the .env file")
    st.info("1. Get your API key from https://makersuite.google.com/app/apikey")
    st.info("2. Open the .env file in this project")
    st.info("3. Replace 'your_gemini_api_key_here' with your actual API key")
    st.stop()

def _sanitize_review_text(text: str) -> str:
    if not isinstance(text, str):
        return ""
    # remove fenced code blocks
    text = re.sub(r"```[\s\S]*?```", "", text)
    # remove inline JSON-looking braces content if it's the only content
    if text.strip().startswith("{") and text.strip().endswith("}"):
        return ""
    return text.strip()

#Create a form using st.form
with st.form("user_inputs"):
    #File Upload
    uploaded_file=st.file_uploader("Uplaod a PDF or txt file")

    #Input Fields
    mcq_count=st.number_input("No. of MCQs", min_value=3, max_value=50)

    #Subject
    subject=st.text_input("Insert Subject",max_chars=50)

    # Quiz Tone
    tone=st.text_input("Complexity Level Of Questions", max_chars=20, placeholder="Simple")

    #Add Button
    button=st.form_submit_button("Create MCQs")

    # Check if the button is clicked and all fields have input

    if button and uploaded_file is not None and mcq_count and subject and tone:
        with st.spinner("loading..."):
            try:
                text=read_file(uploaded_file)
                # Generate MCQs using Gemini API
                response=generate_evaluate_chain(
                    {
                    "text": text,
                    "number": mcq_count,
                    "subject":subject,
                    "tone": tone,
                    "response_json": json.dumps(RESPONSE_JSON)
                        }
                )

            except Exception as e:
                error_msg = str(e)
                st.error(f"Error: {error_msg}")
                logging.error(f"Error generating MCQs: {error_msg}")
                traceback.print_exception(type(e), e, e.__traceback__)

            else:
                if isinstance(response, dict):
                    #Extract the quiz data from the response
                    quiz=response.get("quiz", None)
                    if quiz is not None:
                        table_data=get_table_data(quiz)
                        if isinstance(table_data, list) and len(table_data) > 0:
                            df=pd.DataFrame(table_data)
                            df.index=df.index+1
                            
                            # Enhanced table display with better formatting
                            st.subheader("Generated MCQs")
                            
                            # Display each MCQ in a more readable format
                            for idx, row in df.iterrows():
                                with st.expander(f"Question {idx}: {row['MCQ'][:100]}{'...' if len(row['MCQ']) > 100 else ''}", expanded=False):
                                    st.write(f"**Question:** {row['MCQ']}")
                                    st.write(f"**Options:**")
                                    options = row['Choices'].split(' || ')
                                    for option in options:
                                        st.write(f"  {option}")
                                    st.write(f"**Correct Answer:** {row['Correct']}")
                                    st.write("---")
                            
                            # Also show the compact table
                            st.subheader("Compact View")
                            st.dataframe(df, use_container_width=True)
                            #Display the review in atext box as well
                            cleaned_review=_sanitize_review_text(response.get("review", ""))
                            st.text_area(label="Review", value=cleaned_review)
                        elif table_data == []:
                            st.warning("No MCQs were parsed from the model response.")
                        else:
                            st.error("Could not parse MCQs from the model response. Please try again.")
                    else:
                        st.error("Model did not return a 'quiz' field.")
                else:
                    st.write(response)



