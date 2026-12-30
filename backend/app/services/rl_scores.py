import os
import requests


def get_all_results():
    
    res = requests.get(
        "https://api.football-data.org/v4/competitions/PL/matches",
        headers={"X-Auth-Token": os.environ["FOOTBALL_DATA_API_KEY"]},
        params={"status": "FINISHED"},
        timeout=10,
    )
    res.raise_for_status()

    matches = sorted(res.json()["matches"], key=lambda m: m["utcDate"])

    # for m in matches[-10:]:
    #     score = m["score"]["fullTime"]
    #     print(f'{m["homeTeam"]["name"]} {score["home"]}-{score["away"]} {m["awayTeam"]["name"]}')

    return matches