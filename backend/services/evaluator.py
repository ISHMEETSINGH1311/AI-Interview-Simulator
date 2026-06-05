import pandas as pd

from sentence_transformers import SentenceTransformer

from sklearn.metrics.pairwise import cosine_similarity

model = SentenceTransformer(
    'all-MiniLM-L6-v2'
)

dataset = pd.read_csv(
    "data/interview_dataset.csv"
)

TECH_KEYWORDS = [

    "algorithm",
    "component",
    "database",
    "javascript",
    "react",
    "api",
    "frontend",
    "backend",
    "virtual dom",
    "optimization",
    "performance"

]

CONFIDENCE_WORDS = [

    "implemented",
    "developed",
    "built",
    "optimized",
    "confidently",
    "successfully"

]

def evaluate_answer(
    question,
    user_answer
):

    filtered = dataset[
        dataset["question"] == question
    ]

    if filtered.empty:

        return {

            "score": 50,

            "technical_score": 50,

            "communication_score": 50,

            "confidence_score": 50,

            "feedback":
                "Question not found"

        }

    best_similarity = 0

    for _, row in filtered.iterrows():

        expected_answer = row["answer"]

        expected_embedding = model.encode(
            [expected_answer]
        )

        user_embedding = model.encode(
            [user_answer]
        )

        similarity = cosine_similarity(

            expected_embedding,
            user_embedding

        )[0][0]

        if similarity > best_similarity:

            best_similarity = similarity

    # TECHNICAL SCORE

    technical_score = int(
        best_similarity * 100
    )

    # KEYWORD BONUS

    keyword_matches = 0

    for keyword in TECH_KEYWORDS:

        if keyword.lower() in user_answer.lower():

            keyword_matches += 1
        # PENALIZE RANDOM ANSWERS

        if keyword_matches == 0:

            technical_score -= 35
    

    technical_score += keyword_matches * 2

    # COMMUNICATION SCORE

    answer_length = len(user_answer.split())
    # VERY SHORT ANSWERS PENALTY

    if answer_length < 5:

        communication_score = 20

    if answer_length > 80:

        communication_score = 95

    elif answer_length > 40:

        communication_score = 80

    elif answer_length > 20:

        communication_score = 65

    else:

        communication_score = 40

    # CONFIDENCE SCORE

    confidence_matches = 0

    for word in CONFIDENCE_WORDS:

        if word.lower() in user_answer.lower():

            confidence_matches += 1

    confidence_score = min(
        50 + confidence_matches * 10,
        100
    )
    #RANDOM / NONSENSE DETECTION
    nonsese_words = [
        "asdf",
        "qwerty",
        "random",
        "nothing",
        "idk",
    ]
    for word in nonsese_words:

        if word in user_answer.lower():

            technical_score -=30
    

    # FINAL SCORE

    final_score = int(

        (
            technical_score +
            communication_score +
            confidence_score
        ) / 3

    )

    # FEEDBACK

    if final_score >= 85:

        feedback = (
            "Excellent answer with strong "
            "technical explanation and confidence."
        )

    elif final_score >= 70:

        feedback = (
            "Good answer but can improve "
            "depth and communication."
        )

    elif final_score >= 50:

        feedback = (
            "Average answer. Add more "
            "technical clarity."
        )

    else:

        feedback = (
            "Weak answer. Needs significant "
            "improvement."
        )

    return {

        "score": final_score,

        "technical_score":
            technical_score,

        "communication_score":
            communication_score,

        "confidence_score":
            confidence_score,

        "feedback":
            feedback

    }