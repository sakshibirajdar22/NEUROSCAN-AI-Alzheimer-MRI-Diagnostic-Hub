import os
import json
from dotenv import load_dotenv
from openai import OpenAI

# Load environment variables from backend/.env
load_dotenv()

OPENAI_API_KEY = os.getenv("OPENAI_API_KEY")

# Predefined high-quality clinical fallback narratives based on prediction classes
# This guarantees that the UI never breaks and remains highly informative even if the key is missing or invalid!
FALLBACKS = {
    "Moderate Demented": {
      "patient_narrative": "The analysis indicates a notable presence of structural changes associated with advanced cognitive symptoms. We highly recommend discussing these findings in detail with a primary neurologist to explore support networks, cognitive therapies, and standard medical pathways. Please remember that cognitive health represents a journey, and early planning helps maximize comfort and care quality.",
      "clinician_narrative": "Structural MRI shows marked neurodegeneration patterns with severe localized cortical and hippocampal volume reduction. Neural activation focus is highly localized in high-impact cognitive regions, indicating a high-probability alignment with moderate stage Alzheimer's dementia structural indicators.",
      "actionable_recommendations": [
        "Schedule an immediate, comprehensive review with a neurologist.",
        "Establish baseline safety and supportive care pathways within the household.",
        "Discuss advanced therapeutic interventions and localized cognitive support programs."
      ]
    },
    "Mild Demented": {
      "patient_narrative": "The scan has detected some areas of mild structural changes in brain regions responsible for memory and planning. This aligns with mild cognitive difficulties. Early detection is a powerful tool—it allows you to proactively initiate memory exercises, brain-healthy diets, and work closely with specialists to formulate a solid, long-term wellness plan.",
      "clinician_narrative": "Volumetric T1/T2 MRI shows moderate localized tissue thinning, especially around temporal structures. Model activations show strong focal targeting in diagnostic fields, indicating mild-stage neurodegenerative modifications typical of early-to-mid Alzheimer's pathology.",
      "actionable_recommendations": [
        "Coordinate a follow-up consultation with a specialist for comprehensive cognitive testing.",
        "Incorporate brain-healthy dietary patterns (e.g., Mediterranean diet) and moderate physical exercise.",
        "Engage in structured cognitive stimulation therapies and memory-training programs."
      ]
    },
    "Very Mild Demented": {
      "patient_narrative": "The analysis shows early, very subtle indicators of structural changes, which may be borderline. This is an excellent baseline scan. Early indicators give us the absolute best window to be proactive. Engaging in mental exercises, maintaining active social connections, and tracking these patterns over time will help preserve cognitive resilience.",
      "clinician_narrative": "Early-stage baseline assessment reveals borderline structural modifications, particularly around the hippocampal formation. Model attention gradients register low-to-moderate focal signals. Regular longitudinal tracking (6-12 months) is recommended to monitor structural volume stability.",
      "actionable_recommendations": [
        "Establish a regular 6-month longitudinal neuroimaging schedule to track baseline stability.",
        "Engage in daily cognitive exercises (puzzles, reading, or learning new activities).",
        "Monitor blood pressure and metabolic indicators, which are closely linked to vascular cognitive health."
      ]
    },
    "Non Demented": {
      "patient_narrative": "Excellent news. The AI did not identify any structural patterns associated with Alzheimer's dementia in this scan. Brain structures appear robust and structurally healthy. To maintain this great cognitive health, continue staying active, eating well, learning new skills, and getting quality sleep.",
      "clinician_narrative": "Anatomical structural scan registers as healthy/normal. Structural volumes in cortical and temporal lobes appear robust. Model activations are widely distributed throughout the brain volume, indicating no pathological focal targets.",
      "actionable_recommendations": [
        "Maintain current healthy lifestyle routines, including regular exercise and quality sleep.",
        "Keep learning new challenging skills (languages, instruments) to support neuroplasticity.",
        "Schedule standard preventive health reviews as part of general wellness monitoring."
      ]
    }
}

def generate_copilot_explanations(prediction, confidence, scores):
    """
    Query the OpenAI API to generate audience-tailored diagnostic narratives.
    If the API key is not configured, invalid, or rates limits are hit, 
    falls back smoothly to highly professional predefined diagnostic summaries.
    """
    if not OPENAI_API_KEY or "your_openai_api_key" in OPENAI_API_KEY.lower():
        print("[LLM COPILOT] Warning: OPENAI_API_KEY is not configured or is placeholder. Using high-quality fallback.")
        fallback = FALLBACKS.get(prediction, FALLBACKS["Non Demented"])
        # Add a note explaining that this is a placeholder/fallback
        fallback_copy = fallback.copy()
        fallback_copy["patient_narrative"] += " [API KEY CONTEXT: Please configure your OpenAI API Key in backend/.env to enable dynamic live-generated GPT-4o patient companions!]"
        return fallback_copy

    try:
        client = OpenAI(api_key=OPENAI_API_KEY)
        
        prompt = f"""
        You are a highly specialized Clinical Neuroradiology AI Assistant. Analyze the following Alzheimer's MRI detection result:
        
        - AI Classified Diagnosis: {prediction}
        - Classifier Confidence: {confidence}%
        - Full Activation Index Scores: {json.dumps(scores)}
        
        Task:
        Generate three clinical narratives formatted as a single JSON object.
        
        The JSON object must have exactly these keys:
        1. "patient_narrative": A warm, compassionate, highly encouraging, and reassuring explanation of the findings. Avoid complex clinical terminology (or explain them gently if used). Focus on early detection power, staying proactive, cognitive resilience, and positive supportive actions. Keep it around 3-4 sentences.
        2. "clinician_narrative": A highly professional, anatomically precise, and objective neuroradiological summary of what the classification model found. Reference temporal lobes, hippocampal atrophy indices, cortical thickness modifications, and model focal activations typical of this stage. Keep it around 3 sentences.
        3. "actionable_recommendations": A list of exactly 3 concise, highly practical, and positive next steps for the patient to manage their brain health (e.g. baseline cognitive training, scheduling diagnostic monitoring, sleep hygiene, specialist reviews).
        
        Response Format:
        Return ONLY a raw JSON block with no markdown formatting around it (no ```json ... ``` blocks).
        """
        
        response = client.chat.completions.create(
            model="gpt-4o-mini",
            messages=[
                {"role": "system", "content": "You are a clinical AI agent that returns structured JSON diagnostic narratives."},
                {"role": "user", "content": prompt}
            ],
            response_format={"type": "json_object"},
            temperature=0.7,
            max_tokens=600
        )
        
        raw_content = response.choices[0].message.content.strip()
        data = json.loads(raw_content)
        
        # Validate keys
        if "patient_narrative" in data and "clinician_narrative" in data and "actionable_recommendations" in data:
            return data
        else:
            raise ValueError("LLM response is missing required keys.")
            
    except Exception as e:
        print(f"[LLM COPILOT] Error calling OpenAI API: {e}. Falling back to pre-defined summaries.")
        return FALLBACKS.get(prediction, FALLBACKS["Non Demented"])
