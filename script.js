let currentFeature = "";

function openFeature(feature) {
    currentFeature = feature;
    document.getElementById("featureTitle").innerText =
        featureTitles[feature];

    document.getElementById("popup").style.display = "flex";
}

function closePopup() {
    document.getElementById("popup").style.display = "none";
}

const featureTitles = {
    symptom: "🩺 Symptom Checker",
    medicine: "💊 Medicine Alternatives",
    emergency: "🚨 Emergency Advisor",
    scanner: "👤 Holo Body Scanner",
    mood: "😊 Mood Doctor",
    audio: "🎙 Breath Audio Diagnosis",
    radar: "📡 Medicine Interaction Radar",
    summary: "📘 Health Summary"
};

function process() {
    let text = document.getElementById("userInput").value;

    let output = "";

    if (currentFeature === "symptom") {
        output = "Possible Causes:\n• Fever\n• Infection\n• Stress\n\nSuggestions:\n• Drink warm water\n• Take rest\n• Monitor symptoms";
    }

    if (currentFeature === "medicine") {
        output = "Alternatives:\n• Paracetamol → Dolo 650\n• Cetirizine → Allergra\n• Ibuprofen → Combiflam";
    }

    if (currentFeature === "emergency") {
        output = "Emergency Steps:\n1. Stay calm\n2. Check breathing\n3. Call emergency helpline\n4. Share live location";
    }

    if (currentFeature === "scanner") {
        output = "Body Scan Analysis:\n• Pain in chest → Acid reflux / Anxiety\n• Pain in lower abdomen → Gastritis\n• Pain in back → Muscle strain";
    }

    if (currentFeature === "mood") {
        output = "Mood Doctor Report:\n• Stress detected — Take 10 deep breaths\n• Drink water\n• Avoid screens for 20 minutes";
    }

    if (currentFeature === "audio") {
        output = "Breath Audio Diagnosis:\n• Slight wheeze detected → Mild allergy\n• Suggestion: Wear mask, drink warm water.";
    }

    if (currentFeature === "radar") {
        output = "Interaction Radar:\n• No harmful interactions detected.\n• Safe to take together.";
    }

    if (currentFeature === "summary") {
        output = "Your Daily Health Summary:\n• Water Intake Low\n• Sleep: Needs improvement\n• Heart Rate: Stable\n• Stress Level: Medium";
    }

    document.getElementById("output").innerText = output;
}
