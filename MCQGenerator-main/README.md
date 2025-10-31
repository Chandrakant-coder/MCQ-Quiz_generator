# MCQ Generator with Gemini API

This project generates Multiple Choice Questions (MCQs) using Google's Gemini AI API.

## Setup Instructions

1. First login to the AWS: https://aws.amazon.com/console/

2. search about the EC2

3. you need to config the UBUNTU Machine

4. launch the instance

5. update the machine:

```bash
sudo apt update
sudo apt-get update
sudo apt upgrade -y
sudo apt install git curl unzip tar make sudo vim wget -y
git clone "Your-repository"
sudo apt install python3-pip
pip3 install -r requirements.txt
python3 -m streamlit run StreamlitApp.py
```

##### To add Gemini API key

1. Get your Gemini API key from Google AI Studio: https://makersuite.google.com/app/apikey

2. Create .env file in your server:
```bash
touch .env
vi .env
```

3. Add your Gemini API key to the .env file:
```
GEMINI_API_KEY=your_gemini_api_key_here
```

4. Save and exit (press ESC, then :wq and hit enter)

5. Configure security and add the inbound rule for port 8501

## Features

- Generate MCQs from PDF or text files
- Customizable number of questions
- Subject-specific question generation
- Adjustable complexity levels
- Automatic quiz evaluation and review
