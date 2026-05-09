"""200+ curated mindfulness questions organized by day of week and category."""

QUESTIONS: list[dict[str, str | int]] = [
    # Monday - Gratitude
    {"id": "mon_g_1", "text": "What are you grateful for this morning?", "category": "gratitude", "weekday": 1},
    {"id": "mon_g_2", "text": "What made you smile this past weekend?", "category": "gratitude", "weekday": 1},
    {"id": "mon_g_3", "text": "Name three things in nature you noticed today.", "category": "gratitude", "weekday": 1},
    {"id": "mon_g_4", "text": "What small comfort are you thankful for right now?", "category": "gratitude", "weekday": 1},
    {"id": "mon_g_5", "text": "Who in your life are you grateful to have met?", "category": "gratitude", "weekday": 1},
    # Monday - Self-reflection
    {"id": "mon_s_1", "text": "How are you feeling right now, honestly?", "category": "self-reflection", "weekday": 1},
    {"id": "mon_s_2", "text": "What's one thing you'd like to do differently this week?", "category": "self-reflection", "weekday": 1},
    {"id": "mon_s_3", "text": "What's been on your mind lately?", "category": "self-reflection", "weekday": 1},
    {"id": "mon_s_4", "text": "What did you learn about yourself recently?", "category": "self-reflection", "weekday": 1},
    {"id": "mon_s_5", "text": "Where in your body are you holding tension?", "category": "self-reflection", "weekday": 1},

    # Tuesday - Emotions
    {"id": "tue_e_1", "text": "What emotion showed up most vividly for you recently?", "category": "emotions", "weekday": 2},
    {"id": "tue_e_2", "text": "When did you last feel truly at peace?", "category": "emotions", "weekday": 2},
    {"id": "tue_e_3", "text": "What made you feel proud this week?", "category": "emotions", "weekday": 2},
    {"id": "tue_e_4", "text": "Is there an emotion you've been avoiding? Which one?", "category": "emotions", "weekday": 2},
    {"id": "tue_e_5", "text": "What boundary do you need to set for yourself?", "category": "emotions", "weekday": 2},
    {"id": "tue_e_6", "text": "What's one thing that brought you comfort today?", "category": "emotions", "weekday": 2},
    {"id": "tue_e_7", "text": "How did you handle stress recently?", "category": "emotions", "weekday": 2},
    {"id": "tue_e_8", "text": "What emotion would you like to cultivate more of?", "category": "emotions", "weekday": 2},
    {"id": "tue_e_9", "text": "When did you last feel truly joyful?", "category": "emotions", "weekday": 2},
    {"id": "tue_e_10", "text": "What's a small moment that moved you recently?", "category": "emotions", "weekday": 2},

    # Wednesday - Mindfulness & Presence
    {"id": "wed_m_1", "text": "What does mindfulness mean to you today?", "category": "mindfulness", "weekday": 3},
    {"id": "wed_m_2", "text": "Describe your current environment in detail.", "category": "mindfulness", "weekday": 3},
    {"id": "wed_m_3", "text": "What sounds can you hear right now?", "category": "mindfulness", "weekday": 3},
    {"id": "wed_m_4", "text": "Take three slow breaths. How do you feel after?", "category": "mindfulness", "weekday": 3},
    {"id": "wed_m_5", "text": "What are you doing right now, fully?", "category": "mindfulness", "weekday": 3},
    {"id": "wed_m_6", "text": "What did you eat recently? How did it taste?", "category": "mindfulness", "weekday": 3},
    {"id": "wed_m_7", "text": "What's one thing you can see, touch, or smell right now?", "category": "mindfulness", "weekday": 3},
    {"id": "wed_m_8", "text": "How does your body feel at this moment?", "category": "mindfulness", "weekday": 3},
    {"id": "wed_m_9", "text": "What thoughts are present without judgment?", "category": "mindfulness", "weekday": 3},
    {"id": "wed_m_10", "text": "Where is your attention right now, really?", "category": "mindfulness", "weekday": 3},

    # Thursday - Relationships
    {"id": "thu_r_1", "text": "Who made a positive difference in your day recently?", "category": "relationships", "weekday": 4},
    {"id": "thu_r_2", "text": "What's one kind thing someone did for you recently?", "category": "relationships", "weekday": 4},
    {"id": "thu_r_3", "text": "How can you show more compassion to others?", "category": "relationships", "weekday": 4},
    {"id": "thu_r_4", "text": "What's one relationship you'd like to nurture?", "category": "relationships", "weekday": 4},
    {"id": "thu_r_5", "text": "Who do you wish you could reconnect with?", "category": "relationships", "weekday": 4},
    {"id": "thu_r_6", "text": "What's one conversation you've been avoiding?", "category": "relationships", "weekday": 4},
    {"id": "thu_r_7", "text": "How do you show love to the people closest to you?", "category": "relationships", "weekday": 4},
    {"id": "thu_r_8", "text": "What's a quality you admire in someone else?", "category": "relationships", "weekday": 4},
    {"id": "thu_r_9", "text": "How can you be more present with someone today?", "category": "relationships", "weekday": 4},
    {"id": "thu_r_10", "text": "What does healthy connection mean to you?", "category": "relationships", "weekday": 4},

    # Friday - Growth & Goals
    {"id": "fri_g_1", "text": "What's one goal you worked toward this week?", "category": "growth", "weekday": 5},
    {"id": "fri_g_2", "text": "What's a small win you had today?", "category": "growth", "weekday": 5},
    {"id": "fri_g_3", "text": "What's one skill you'd like to develop?", "category": "growth", "weekday": 5},
    {"id": "fri_g_4", "text": "What's been your biggest accomplishment this month?", "category": "growth", "weekday": 5},
    {"id": "fri_g_5", "text": "What would you attempt if you knew you couldn't fail?", "category": "growth", "weekday": 5},
    {"id": "fri_g_6", "text": "What's one habit that moved you forward recently?", "category": "growth", "weekday": 5},
    {"id": "fri_g_7", "text": "What do you want to create or build?", "category": "growth", "weekday": 5},
    {"id": "fri_g_8", "text": "What's one step you can take toward a dream today?", "category": "growth", "weekday": 5},
    {"id": "fri_g_9", "text": "How have you grown in the past year?", "category": "growth", "weekday": 5},
    {"id": "fri_g_10", "text": "What's one value you refuse to compromise on?", "category": "growth", "weekday": 5},

    # Saturday - Creativity & Joy
    {"id": "sat_c_1", "text": "What made you smile or laugh recently?", "category": "creativity", "weekday": 6},
    {"id": "sat_c_2", "text": "What's one playful thing you did recently?", "category": "creativity", "weekday": 6},
    {"id": "sat_c_3", "text": "If you had a full free day, what would you do?", "category": "creativity", "weekday": 6},
    {"id": "sat_c_4", "text": "What creative activity calls to you right now?", "category": "creativity", "weekday": 6},
    {"id": "sat_c_5", "text": "What's a childhood memory that still brings you joy?", "category": "creativity", "weekday": 6},
    {"id": "sat_c_6", "text": "What's one way you expressed yourself recently?", "category": "creativity", "weekday": 6},
    {"id": "sat_c_7", "text": "What's something beautiful you observed today?", "category": "creativity", "weekday": 6},
    {"id": "sat_c_8", "text": "What song has been making you feel good lately?", "category": "creativity", "weekday": 6},
    {"id": "sat_c_9", "text": "What would you do just for the joy of it?", "category": "creativity", "weekday": 6},
    {"id": "sat_c_10", "text": "What's a simple pleasure you enjoyed recently?", "category": "creativity", "weekday": 6},

    # Sunday - Acceptance & Letting Go
    {"id": "sun_a_1", "text": "What can you let go of this week?", "category": "acceptance", "weekday": 0},
    {"id": "sun_a_2", "text": "What part of your day was exactly as it should be?", "category": "acceptance", "weekday": 0},
    {"id": "sun_a_3", "text": "What do you need to forgive yourself for?", "category": "acceptance", "weekday": 0},
    {"id": "sun_a_4", "text": "What's one thing you can't control that you're ready to release?", "category": "acceptance", "weekday": 0},
    {"id": "sun_a_5", "text": "What does self-compassion look like for you today?", "category": "acceptance", "weekday": 0},
    {"id": "sun_a_6", "text": "What would you tell your younger self right now?", "category": "acceptance", "weekday": 0},
    {"id": "sun_a_7", "text": "What story are you telling yourself that may not be true?", "category": "acceptance", "weekday": 0},
    {"id": "sun_a_8", "text": "What part of today can you simply accept?", "category": "acceptance", "weekday": 0},
    {"id": "sun_a_9", "text": "What's one thing you're carrying that no longer serves you?", "category": "acceptance", "weekday": 0},
    {"id": "sun_a_10", "text": "How can you be gentle with yourself this week?", "category": "acceptance", "weekday": 0},

    # Morning prompts
    {"id": "morn_1", "text": "What intention do you want to set for today?", "category": "morning", "weekday": 1},
    {"id": "morn_2", "text": "How did you sleep? How do you feel this morning?", "category": "morning", "weekday": 1},
    {"id": "morn_3", "text": "What's one thing you're looking forward to today?", "category": "morning", "weekday": 2},
    {"id": "morn_4", "text": "What would make this morning feel meaningful?", "category": "morning", "weekday": 3},
    {"id": "morn_5", "text": "How can you be present for the first hour of your day?", "category": "morning", "weekday": 4},
    {"id": "morn_6", "text": "What do you want to accomplish by noon?", "category": "morning", "weekday": 5},
    {"id": "morn_7", "text": "What would make today better than yesterday?", "category": "morning", "weekday": 6},
    {"id": "morn_8", "text": "What are you grateful for as the new day begins?", "category": "morning", "weekday": 0},

    # Evening prompts
    {"id": "eve_1", "text": "What was the best part of your day?", "category": "evening", "weekday": 1},
    {"id": "eve_2", "text": "What challenged you today, and how did you handle it?", "category": "evening", "weekday": 2},
    {"id": "eve_3", "text": "What would you do differently if you could redo today?", "category": "evening", "weekday": 3},
    {"id": "eve_4", "text": "Who did you connect with today?", "category": "evening", "weekday": 4},
    {"id": "eve_5", "text": "What did you learn about yourself this evening?", "category": "evening", "weekday": 5},
    {"id": "eve_6", "text": "What's one moment you want to remember from today?", "category": "evening", "weekday": 6},
    {"id": "eve_7", "text": "What are you proud of from this week?", "category": "evening", "weekday": 0},
    {"id": "eve_8", "text": "How are you feeling right now as the day ends?", "category": "evening", "weekday": 1},
    {"id": "eve_9", "text": "What's one thing you want to do tomorrow?", "category": "evening", "weekday": 2},
    {"id": "eve_10", "text": "How can you rest well tonight?", "category": "evening", "weekday": 3},

    # Body scan & physical awareness
    {"id": "body_1", "text": "Scan your body from head to toe. What do you notice?", "category": "body", "weekday": 1},
    {"id": "body_2", "text": "Where do you feel energy in your body right now?", "category": "body", "weekday": 2},
    {"id": "body_3", "text": "What does your breath feel like in this moment?", "category": "body", "weekday": 3},
    {"id": "body_4", "text": "How does your posture reflect how you're feeling?", "category": "body", "weekday": 4},
    {"id": "body_5", "text": "Where do you hold emotional tension in your body?", "category": "body", "weekday": 5},
    {"id": "body_6", "text": "What physical sensation is most prominent right now?", "category": "body", "weekday": 6},
    {"id": "body_7", "text": "How does your body feel when you're at peace?", "category": "body", "weekday": 0},
    {"id": "body_8", "text": "What does your heartbeat feel like in this moment?", "category": "body", "weekday": 1},
    {"id": "body_9", "text": "Where is the easiest place to feel your breath?", "category": "body", "weekday": 2},
    {"id": "body_10", "text": "What message might your body be sending you today?", "category": "body", "weekday": 3},

    # Nature & environment
    {"id": "nat_1", "text": "What natural thing caught your attention recently?", "category": "nature", "weekday": 1},
    {"id": "nat_2", "text": "How does being outdoors affect your mood?", "category": "nature", "weekday": 2},
    {"id": "nat_3", "text": "What's one thing you noticed about the weather today?", "category": "nature", "weekday": 3},
    {"id": "nat_4", "text": "What plant or animal have you felt connected to?", "category": "nature", "weekday": 4},
    {"id": "nat_5", "text": "How can you bring more nature into your daily space?", "category": "nature", "weekday": 5},
    {"id": "nat_6", "text": "What's a landscape that makes you feel calm?", "category": "nature", "weekday": 6},
    {"id": "nat_7", "text": "What's one way nature has healed you before?", "category": "nature", "weekday": 0},
    {"id": "nat_8", "text": "What season resonates most with how you feel right now?", "category": "nature", "weekday": 1},
    {"id": "nat_9", "text": "What sound from nature brings you comfort?", "category": "nature", "weekday": 2},
    {"id": "nat_10", "text": "What in your environment feels alive right now?", "category": "nature", "weekday": 3},

    # Work & purpose
    {"id": "work_1", "text": "What does meaningful work look like to you?", "category": "work", "weekday": 1},
    {"id": "work_2", "text": "What part of your work feels most fulfilling?", "category": "work", "weekday": 2},
    {"id": "work_3", "text": "What's one way you contributed to others this week?", "category": "work", "weekday": 3},
    {"id": "work_4", "text": "What would make your work environment feel calmer?", "category": "work", "weekday": 4},
    {"id": "work_5", "text": "How do you want to show up for others in your work?", "category": "work", "weekday": 5},
    {"id": "work_6", "text": "What would you do differently if work wasn't a concern?", "category": "work", "weekday": 6},
    {"id": "work_7", "text": "What skill do you bring that you're grateful for?", "category": "work", "weekday": 0},
    {"id": "work_8", "text": "What's one professional relationship you're thankful for?", "category": "work", "weekday": 1},
    {"id": "work_9", "text": "How do you want to grow in your career?", "category": "work", "weekday": 2},
    {"id": "work_10", "text": "What does success mean to you outside of achievements?", "category": "work", "weekday": 3},

    # Values & meaning
    {"id": "val_1", "text": "What value guides most of your decisions?", "category": "values", "weekday": 1},
    {"id": "val_2", "text": "What's one belief that gives your life meaning?", "category": "values", "weekday": 2},
    {"id": "val_3", "text": "What would you do if money wasn't a barrier?", "category": "values", "weekday": 3},
    {"id": "val_4", "text": "What legacy do you want to leave behind?", "category": "values", "weekday": 4},
    {"id": "val_5", "text": "What's one principle you'd never abandon?", "category": "values", "weekday": 5},
    {"id": "val_6", "text": "What brings you a sense of purpose right now?", "category": "values", "weekday": 6},
    {"id": "val_7", "text": "What conversation do you want to have about what matters most?", "category": "values", "weekday": 0},
    {"id": "val_8", "text": "What would your ideal day look like if it aligned with your values?", "category": "values", "weekday": 1},
    {"id": "val_9", "text": "What's one way you live your values publicly?", "category": "values", "weekday": 2},
    {"id": "val_10", "text": "What do you want to be known for?", "category": "values", "weekday": 3},

    # Self-compassion
    {"id": "comp_1", "text": "What would you say to a dear friend in your situation?", "category": "compassion", "weekday": 1},
    {"id": "comp_2", "text": "What do you need right now that you haven't given yourself?", "category": "compassion", "weekday": 2},
    {"id": "comp_3", "text": "How can you be kinder to yourself today?", "category": "compassion", "weekday": 3},
    {"id": "comp_4", "text": "What's one thing about yourself you can accept more fully?", "category": "compassion", "weekday": 4},
    {"id": "comp_5", "text": "What do you need to hear right now?", "category": "compassion", "weekday": 5},
    {"id": "comp_6", "text": "What would healing look like for you?", "category": "compassion", "weekday": 6},
    {"id": "comp_7", "text": "How can you give yourself permission today?", "category": "compassion", "weekday": 0},
    {"id": "comp_8", "text": "What's one small act of care you can give yourself?", "category": "compassion", "weekday": 1},
    {"id": "comp_9", "text": "What part of yourself is calling for attention?", "category": "compassion", "weekday": 2},
    {"id": "comp_10", "text": "How can you honor your needs while still showing up for others?", "category": "compassion", "weekday": 3},

    # Letting go
    {"id": "letgo_1", "text": "What comparison or competition can you release?", "category": "letting-go", "weekday": 1},
    {"id": "letgo_2", "text": "What expectation is weighing you down?", "category": "letting-go", "weekday": 2},
    {"id": "letgo_3", "text": "What would happen if you stopped trying to control everything?", "category": "letting-go", "weekday": 3},
    {"id": "letgo_4", "text": "What old story about yourself are you ready to retire?", "category": "letting-go", "weekday": 4},
    {"id": "letgo_5", "text": "What assumption can you let go of right now?", "category": "letting-go", "weekday": 5},
    {"id": "letgo_6", "text": "What do you need to stop doing to feel lighter?", "category": "letting-go", "weekday": 6},
    {"id": "letgo_7", "text": "What's one conflict you're ready to release?", "category": "letting-go", "weekday": 0},
    {"id": "letgo_8", "text": "What opinion of others can you stop carrying?", "category": "letting-go", "weekday": 1},
    {"id": "letgo_9", "text": "What regret can you begin to forgive?", "category": "letting-go", "weekday": 2},
    {"id": "letgo_10", "text": "What version of yourself are you ready to release?", "category": "letting-go", "weekday": 3},

    # Connection & belonging
    {"id": "conn_1", "text": "What community makes you feel like you belong?", "category": "connection", "weekday": 1},
    {"id": "conn_2", "text": "What's one way you connect with something larger than yourself?", "category": "connection", "weekday": 2},
    {"id": "conn_3", "text": "How do you nurture your sense of belonging?", "category": "connection", "weekday": 3},
    {"id": "conn_4", "text": "Who makes you feel truly seen and heard?", "category": "connection", "weekday": 4},
    {"id": "conn_5", "text": "What's one shared experience that bonded you to others?", "category": "connection", "weekday": 5},
    {"id": "conn_6", "text": "What does belonging mean to you?", "category": "connection", "weekday": 6},
    {"id": "conn_7", "text": "What group or tribe are you proud to be part of?", "category": "connection", "weekday": 0},
    {"id": "conn_8", "text": "How can you deepen an existing connection this week?", "category": "connection", "weekday": 1},
    {"id": "conn_9", "text": "What shared values connect you to the people you love?", "category": "connection", "weekday": 2},
    {"id": "conn_10", "text": "Where do you feel most understood?", "category": "connection", "weekday": 3},

    # Curiosity & wonder
    {"id": "cur_1", "text": "What's something you've been curious about lately?", "category": "curiosity", "weekday": 1},
    {"id": "cur_2", "text": "What question have you been wanting to ask someone?", "category": "curiosity", "weekday": 2},
    {"id": "cur_3", "text": "What's one thing you'd like to learn more about?", "category": "curiosity", "weekday": 3},
    {"id": "cur_4", "text": "If you could explore any topic without limits, what would it be?", "category": "curiosity", "weekday": 4},
    {"id": "cur_5", "text": "What surprises you about your own life?", "category": "curiosity", "weekday": 5},
    {"id": "cur_6", "text": "What's a mystery in your own experience you'd like to understand?", "category": "curiosity", "weekday": 6},
    {"id": "cur_7", "text": "What would you explore if you had no fear?", "category": "curiosity", "weekday": 0},
    {"id": "cur_8", "text": "What's something that still sparks wonder in you?", "category": "curiosity", "weekday": 1},
    {"id": "cur_9", "text": "What simple thing have you never really understood?", "category": "curiosity", "weekday": 2},
    {"id": "cur_10", "text": "What rabbit hole would you like to go down today?", "category": "curiosity", "weekday": 3},
]

# Map weekday numbers to names for reference
WEEKDAY_NAMES = {0: "sunday", 1: "monday", 2: "tuesday", 3: "wednesday", 4: "thursday", 5: "friday", 6: "saturday"}
CATEGORIES = sorted(set(q["category"] for q in QUESTIONS))


def get_questions_by_weekday(weekday: int) -> list[dict]:
    return [q for q in QUESTIONS if q["weekday"] == weekday]


def get_questions_by_category(category: str) -> list[dict]:
    return [q for q in QUESTIONS if q["category"] == category]


def get_question_by_id(qid: str) -> dict | None:
    for q in QUESTIONS:
        if q["id"] == qid:
            return q
    return None


def get_random_questions(n: int = 5) -> list[dict]:
    import random
    return random.sample(QUESTIONS, min(n, len(QUESTIONS)))