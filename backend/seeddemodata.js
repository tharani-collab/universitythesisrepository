const mongoose = require("mongoose");
require("dotenv").config();

const Department = require("./models/department");
const Thesis = require("./models/Thesis");

// 12 Departments with 20 thesis topics each
const departments = {
    "Computer Science Engineering": [
        "Artificial Intelligence Applications",
        "Machine Learning Algorithms",
        "Cloud Computing Systems",
        "Blockchain Technology",
        "Big Data Analytics",
        "Operating System Optimization",
        "Distributed Computing",
        "Software Testing Automation",
        "Web Application Development",
        "Mobile Application Security",
        "Database Management Systems",
        "Computer Vision Techniques",
        "Natural Language Processing",
        "Internet of Things Applications",
        "Cybersecurity Frameworks",
        "Data Mining Techniques",
        "Deep Learning Models",
        "Computer Network Security",
        "Software Engineering Practices",
        "Intelligent Computing Systems"
    ],

    "Artificial Intelligence & Machine Learning": [
        "Deep Learning for Image Recognition",
        "AI Based Recommendation Systems",
        "Machine Learning for Prediction",
        "Natural Language Processing Models",
        "Neural Network Optimization",
        "AI Based Chatbot Development",
        "Sentiment Analysis Using ML",
        "Facial Recognition Systems",
        "Autonomous Learning Systems",
        "AI in Smart Agriculture",
        "Reinforcement Learning Applications",
        "Speech Recognition Using AI",
        "Generative AI Applications",
        "Fraud Detection Using ML",
        "AI Based Traffic Prediction",
        "Medical Image Classification",
        "Emotion Detection Using AI",
        "Object Detection Systems",
        "AI Based Data Analytics",
        "Explainable Artificial Intelligence"
    ],

    "Information Technology": [
        "Enterprise Resource Planning",
        "Cloud Based Information Systems",
        "Web Based Management Systems",
        "IT Infrastructure Optimization",
        "Information Security Management",
        "Digital Transformation Systems",
        "E Governance Applications",
        "Network Management Systems",
        "Data Visualization Platforms",
        "Business Intelligence Systems",
        "Cloud Storage Applications",
        "IT Service Management",
        "Information Retrieval Systems",
        "Secure File Sharing Systems",
        "Online Examination Platforms",
        "Smart Attendance Systems",
        "Digital Library Management",
        "E Learning Management Systems",
        "IT Automation Frameworks",
        "Information Systems Development"
    ],

    "Electronics & Communication Engineering": [
        "Wireless Communication Systems",
        "5G Network Architecture",
        "IoT Based Communication",
        "Antenna Design Optimization",
        "Digital Signal Processing",
        "Satellite Communication Systems",
        "Optical Fiber Communication",
        "Embedded Communication Systems",
        "Smart Sensor Networks",
        "Wireless Sensor Applications",
        "Radar Signal Processing",
        "RF Circuit Design",
        "Image Signal Processing",
        "VLSI Design Techniques",
        "Communication Protocol Optimization",
        "Software Defined Radio",
        "Smart Home Communication",
        "Bluetooth Communication Systems",
        "Digital Modulation Techniques",
        "Next Generation Communication"
    ],

    "Electrical & Electronics Engineering": [
        "Smart Grid Technology",
        "Renewable Energy Systems",
        "Solar Power Optimization",
        "Electric Vehicle Charging",
        "Power System Protection",
        "Energy Management Systems",
        "Electrical Load Forecasting",
        "Smart Metering Systems",
        "Power Quality Analysis",
        "Wind Energy Conversion",
        "Battery Management Systems",
        "Industrial Automation",
        "Electrical Fault Detection",
        "Microgrid Energy Management",
        "Power Electronics Applications",
        "Electric Motor Control",
        "Energy Efficient Buildings",
        "Hybrid Power Generation",
        "Intelligent Power Distribution",
        "Electrical Safety Monitoring"
    ],

    "Mechanical Engineering": [
        "Automobile Engine Optimization",
        "Advanced Manufacturing Systems",
        "Robotics in Manufacturing",
        "3D Printing Applications",
        "Thermal Energy Management",
        "Industrial Automation Systems",
        "Machine Design Optimization",
        "Vehicle Suspension Analysis",
        "Renewable Thermal Energy",
        "Computer Aided Manufacturing",
        "Smart Manufacturing Systems",
        "Heat Transfer Analysis",
        "Fluid Mechanics Applications",
        "Predictive Machine Maintenance",
        "Composite Material Analysis",
        "CNC Machining Optimization",
        "Electric Vehicle Design",
        "Mechanical Vibration Analysis",
        "Advanced Material Processing",
        "Industrial Production Optimization"
    ],

    "Civil Engineering": [
        "Sustainable Building Materials",
        "Smart City Infrastructure",
        "Earthquake Resistant Structures",
        "Green Building Technology",
        "Wastewater Treatment Systems",
        "Bridge Structural Analysis",
        "Smart Traffic Management",
        "Construction Project Management",
        "Rainwater Harvesting Systems",
        "Soil Stabilization Techniques",
        "Urban Flood Management",
        "Concrete Strength Optimization",
        "Road Safety Analysis",
        "Building Energy Efficiency",
        "Sustainable Urban Development",
        "Structural Health Monitoring",
        "Water Resource Management",
        "Geopolymer Concrete Applications",
        "Construction Waste Management",
        "Smart Infrastructure Monitoring"
    ],

    "Biomedical Engineering": [
        "Biomedical Signal Processing",
        "Medical Image Analysis",
        "Wearable Health Monitoring",
        "Biomedical Sensor Development",
        "Artificial Intelligence in Healthcare",
        "ECG Signal Classification",
        "Medical Device Design",
        "Patient Monitoring Systems",
        "Rehabilitation Engineering",
        "Healthcare Data Analytics",
        "Biomedical Instrumentation",
        "Ultrasound Image Processing",
        "Smart Prosthetic Devices",
        "Medical Robotics Applications",
        "Health Information Systems",
        "Assistive Technology Development",
        "Remote Patient Monitoring",
        "Medical Image Segmentation",
        "Biometric Health Systems",
        "Healthcare Technology Innovation"
    ],

    "Biotechnology": [
        "Genetic Engineering Applications",
        "Microbial Biotechnology",
        "Industrial Enzyme Production",
        "Agricultural Biotechnology",
        "Bioinformatics Applications",
        "DNA Sequence Analysis",
        "Plant Tissue Culture",
        "Environmental Biotechnology",
        "Bioremediation Techniques",
        "Protein Engineering",
        "Vaccine Development Technologies",
        "Fermentation Process Optimization",
        "Molecular Biology Research",
        "Biofuel Production",
        "Microbial Genome Analysis",
        "Biotechnology in Agriculture",
        "Industrial Microbiology",
        "Bioprocess Engineering",
        "Computational Biology",
        "Sustainable Biotechnology"
    ],

    "Cyber Security": [
        "Network Intrusion Detection",
        "Malware Detection Systems",
        "Secure Authentication Systems",
        "Cloud Security Frameworks",
        "Blockchain Based Security",
        "Phishing Detection Using ML",
        "Digital Forensics Analysis",
        "Data Privacy Protection",
        "Web Application Security",
        "IoT Device Security",
        "Cyber Threat Intelligence",
        "Password Security Analysis",
        "Secure Data Transmission",
        "Ransomware Detection Research",
        "AI Based Cybersecurity",
        "Wireless Network Protection",
        "Identity Access Management",
        "Security Risk Assessment",
        "Database Security Systems",
        "Cybersecurity Awareness Platforms"
    ],

    "Data Science": [
        "Predictive Data Analytics",
        "Customer Behavior Analysis",
        "Big Data Processing",
        "Data Visualization Techniques",
        "Stock Market Prediction",
        "Sales Forecasting Models",
        "Social Media Data Analysis",
        "Healthcare Data Analytics",
        "Time Series Forecasting",
        "Data Mining Applications",
        "Customer Segmentation Models",
        "Sentiment Analysis Systems",
        "Business Intelligence Analytics",
        "Fraud Detection Analytics",
        "Recommendation Engine Development",
        "Sports Performance Analytics",
        "Educational Data Mining",
        "Financial Data Analysis",
        "Real Time Data Processing",
        "Statistical Learning Applications"
    ],

    "Automobile Engineering": [
        "Electric Vehicle Technology",
        "Autonomous Vehicle Systems",
        "Hybrid Vehicle Development",
        "Automobile Safety Systems",
        "Vehicle Emission Reduction",
        "Engine Performance Analysis",
        "Smart Vehicle Monitoring",
        "Automotive Battery Management",
        "Vehicle Aerodynamics",
        "Advanced Braking Systems",
        "Automotive Sensor Technology",
        "Intelligent Parking Systems",
        "Vehicle Suspension Design",
        "Fuel Efficiency Optimization",
        "Automotive Manufacturing",
        "Connected Vehicle Technology",
        "Electric Motor Applications",
        "Automotive Diagnostic Systems",
        "Vehicle Collision Detection",
        "Sustainable Automobile Design"
    ]
};

const authors = [
    "Arun Kumar",
    "Priya S",
    "Karthik R",
    "Divya M",
    "Rahul V",
    "Sneha K",
    "Vijay A",
    "Nithya P",
    "Sanjay R",
    "Anitha S",
    "Praveen M",
    "Keerthana V",
    "Dinesh K",
    "Harini R",
    "Manoj S",
    "Swetha P",
    "Gokul V",
    "Deepika M",
    "Ashwin K",
    "Kavya R"
];

async function seedData() {
    try {
        await mongoose.connect(process.env.MONGO_URI);

        console.log("MongoDB Connected Successfully!");

        let departmentCount = 0;
        let thesisCount = 0;

        for (const [departmentName, topics] of Object.entries(departments)) {

            // Create department if it does not exist
            await Department.updateOne(
                { name: departmentName },
                { $setOnInsert: { name: departmentName } },
                { upsert: true }
            );

            departmentCount++;

            for (let i = 0; i < topics.length; i++) {

                const title = topics[i];

                const thesisData = {
                    title: title,
                    author: authors[i],
                    department: departmentName,

                    abstract: `This research focuses on ${title.toLowerCase()}.
                    The study explores existing methods, identifies challenges,
                    and proposes an effective approach to improve performance,
                    efficiency and reliability.`,

                    keywords: [
                        title.split(" ")[0],
                        departmentName,
                        "Research",
                        "Technology"
                    ],

                    year: 2022 + (i % 5),

                    fileUrl: ""
                };

                // Prevent duplicate thesis records
                const result = await Thesis.updateOne(
                    {
                        title: title,
                        department: departmentName
                    },
                    {
                        $setOnInsert: thesisData
                    },
                    {
                        upsert: true
                    }
                );

                if (result.upsertedCount > 0) {
                    thesisCount++;
                }
            }
        }

        console.log("--------------------------------");
        console.log("THESIS HUB DEMO DATA COMPLETED");
        console.log("--------------------------------");
        console.log("Departments processed:", departmentCount);
        console.log("New theses inserted:", thesisCount);
        console.log("Topics per department: 20");
        console.log("Total sample topics: 240");
        console.log("--------------------------------");

    } catch (error) {
        console.error("Seeding Error:", error.message);
    } finally {
        await mongoose.connection.close();
        console.log("MongoDB Connection Closed");
    }
}

seedData();