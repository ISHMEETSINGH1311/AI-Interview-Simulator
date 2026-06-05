TECH_SKILLS = [

    "python",
    "java",
    "javascript",
    "react",
    "node",
    "mongodb",
    "sql",
    "docker",
    "kubernetes",
    "aws",
    "fastapi",
    "machine learning",
    "deep learning",
    "tensorflow",
    "pandas",
    "numpy",
    "dsa",
    "system design",
    "dbms",
    "oop"

]

COMPANY_REQUIREMENTS = {

    "Google": [
        "dsa",
        "system design",
        "javascript",
        "react"
    ],

    "Amazon": [
        "dsa",
        "dbms",
        "oop",
        "backend"
    ],

    "Microsoft": [
        "oop",
        "system design",
        "sql",
        "azure"
    ]

}


def analyze_resume(resume_text, company):

    detected_skills = []

    for skill in TECH_SKILLS:

        if skill.lower() in resume_text.lower():

            detected_skills.append(skill)

    required = COMPANY_REQUIREMENTS.get(company, [])

    missing_skills = []

    for skill in required:

        if skill not in detected_skills:

            missing_skills.append(skill)

    strength_score = int(
        (
            len(detected_skills)
            /
            len(TECH_SKILLS)
        ) * 100
    )

    return {

        "detected_skills": detected_skills,

        "missing_skills": missing_skills,

        "resume_score": strength_score

    }