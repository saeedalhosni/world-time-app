from flask import Flask, render_template, jsonify
import json
from datetime import datetime
import pytz

app = Flask(__name__)

# نحمل البيانات الهرمية (قارة -> دولة -> مدن)

@app.route("/")
def index():
    # الصفحة نفسها تحمل الـ JS الذي يجلب القوائم من /timezones
    return render_template("index.html")

@app.route("/timezones")
def timezones():
    # نرجّع البيانات الهرمية للواجهة كـ JSON
    return jsonify(ZONES)

@app.route("/gettime/<continent>/<country>/<city>")
def get_time(continent: str, country: str, city: str):
    """
    نبني اسم المنطقة الزمنية بصيغة IANA: Continent/City
    مثال: Asia/Dubai, Europe/London, America/New_York
    (القارة والمدينة فقط تؤثر على المنطقة الزمنية؛ الدولة للعرض والتنظيم)
    """
    tz_name = f"{continent}/{city}"
    try:
        tz = pytz.timezone(tz_name)
        now = datetime.now(tz).strftime("%Y-%m-%d %H:%M:%S")
        return jsonify({"ok": True, "timezone": tz_name, "time": now})
    except Exception as e:
        return jsonify({"ok": False, "error": f"Timezone not found: {tz_name}"}), 400

if __name__ == "__main__":
    app.run(debug=True)
