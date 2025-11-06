import requests, json, time, urllib3
urllib3.disable_warnings()

print("⏳ Fetching timezones list...")
zones = requests.get("https://worldtimeapi.org/api/timezone", verify=False).json()

data = {}

for z in zones:
    parts = z.split("/")
    if len(parts) < 2:
        continue

    cont = parts[0]
    city = parts[-1]

    data.setdefault(cont, {"Cities": []})

    if city not in data[cont]["Cities"]:
        data[cont]["Cities"].append(city)

with open("static/data/timezones.json", "w", encoding="utf-8") as f:
    json.dump(data, f, ensure_ascii=False, indent=2)

print("✅ Done! File saved at static/data/timezones.json")
