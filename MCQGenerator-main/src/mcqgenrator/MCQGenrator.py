import os
import json
import traceback
import pandas as pd
from dotenv import load_dotenv
from .utils import read_file,get_table_data
from .logger import logging

# importing necessary packages from langchain for Gemini
from langchain_google_genai import ChatGoogleGenerativeAI
from langchain.prompts import PromptTemplate
from langchain.chains import LLMChain
from langchain.chains import SequentialChain

# Load environment variables from the .env file
load_dotenv()

# Access the environment variables for Gemini API key
key = os.getenv("GEMINI_API_KEY")

print("Value of GEMINI_API_KEY:", key)

llm = ChatGoogleGenerativeAI(google_api_key=key, model="gemini-2.0-flash", temperature=0.3)

template="""
Text:{text}
You are an expert MCQ maker. Given the above text, it is your job to \
create a quiz  of {number} multiple choice questions for {subject} students in {tone} tone. 
Make sure the questions are not repeated and check all the questions to be conforming the text as well.
Make sure to format your response like  RESPONSE_JSON below  and use it as a guide. \
Ensure to make {number} MCQs
### RESPONSE_JSON
{response_json}

"""

quiz_generation_prompt = PromptTemplate(
    input_variables=["text", "number", "subject", "tone", "response_json"],
    template=template)



quiz_chain=LLMChain(llm=llm, prompt=quiz_generation_prompt, output_key="quiz", verbose=True)

template="""
You are an expert english grammarian and writer. Given a Multiple Choice Quiz for {subject} students.\
Evaluate the quiz's clarity and difficulty for the target students in no more than 50 words.\
Do not include any JSON, code blocks, or the quiz content itself in your response. Return plain text only.
Quiz_MCQs:
{quiz}

Your evaluation (plain text, <= 50 words):
"""

quiz_evaluation_prompt=PromptTemplate(input_variables=["subject", "quiz"], template=template)

review_chain=LLMChain(llm=llm, prompt=quiz_evaluation_prompt, output_key="review", verbose=True)


# This is an Overall Chain where we run the two chains in Sequence
generate_evaluate_chain=SequentialChain(chains=[quiz_chain, review_chain], input_variables=["text", "number", "subject", "tone", "response_json"],
                                        output_variables=["quiz", "review"], verbose=True,)
