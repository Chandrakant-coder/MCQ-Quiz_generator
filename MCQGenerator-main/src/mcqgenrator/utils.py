import os
import PyPDF2
import json
import traceback
import re

def read_file(file):
    if file.name.endswith(".pdf"):
        try:
            pdf_reader=PyPDF2.PdfReader(file)
            text=""
            for page in pdf_reader.pages:
                text+=page.extract_text()
            return text
            
        except Exception as e:
            raise Exception("error reading the PDF file")
        
    elif file.name.endswith(".txt"):
        return file.read().decode("utf-8")
    
    else:
        raise Exception(
            "unsupported file format only pdf and text file suppoted"
            )

def _extract_json_text(text: str) -> str:
    # Remove markdown code fences if present
    cleaned = re.sub(r"```(?:json)?", "", text)
    cleaned = cleaned.replace("```", "")
    # Extract the largest JSON object from the text
    start = cleaned.find("{")
    end = cleaned.rfind("}")
    if start != -1 and end != -1 and end > start:
        return cleaned[start:end+1]
    return cleaned

def get_table_data(quiz_str):
    try:
        # Ensure string
        if not isinstance(quiz_str, str):
            quiz_str = str(quiz_str)
        # Clean and extract JSON
        cleaned = _extract_json_text(quiz_str)
        # First parse attempt
        quiz_parsed = json.loads(cleaned)
        # Handle double-encoded JSON
        if isinstance(quiz_parsed, str):
            quiz_parsed = json.loads(quiz_parsed)
        if not isinstance(quiz_parsed, dict):
            return None
        quiz_table_data=[]
        # iterate over the quiz dictionary and extract the required information
        for key,value in quiz_parsed.items():
            mcq=value.get("mcq")
            options_dict=value.get("options", {})
            options=" || ".join(
                [
                    f"{option}-> {option_value}" for option, option_value in options_dict.items()
                 ]
            )
            correct=value.get("correct")
            if mcq is None or correct is None:
                continue
            quiz_table_data.append({"MCQ": mcq,"Choices": options, "Correct": correct})
        return quiz_table_data
        
    except Exception as e:
        traceback.print_exception(type(e), e, e.__traceback__)
        return None


