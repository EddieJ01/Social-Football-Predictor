import random

def generate_score() -> int:
    weights = {
        0: 20,
        1: 35,
        2: 25,
        3: 12,
        4: 5,
        5: 2
    }

    return random.choices(
        list(weights.keys()),
        weights=weights.values()
    )[0]

