import asyncio
import os
import subprocess
import edge_tts

FULL_SCRIPT = (
    "Why do commodities traders, logistics leaders, and defense analysts always know about "
    "global events hours before the news reports them? Let me show you what their screens actually look like. "
    "Usually, tracking world events means juggling fifteen tabs: Flightradar for planes, MarineTraffic for ships, "
    "Bloomberg for oil prices, and Twitter for news. It is messy, slow, and overwhelming. "
    "So I built Sentinel Prime. It synthesizes open-source intelligence into one real-time command dashboard. "
    "With one click, you have a multi-view live CCTV video wall streaming from strategic maritime chokepoints and world capitals. "
    "We track active military reconnaissance sorties like USAF Global Hawk drones with live altitude and squawk telemetry. "
    "Down here, we monitor the subsea fiber optic cables powering the global internet. "
    "All paired with real-time commodity tickers for crude oil and gold so you can see how geopolitics moves the economy. "
    "Check out the link in the comments to see it in action!"
)

async def generate():
    # en-IN-PrabhatNeural: Natural, professional male voice matching Suresh's accent and tone
    voice = "en-IN-PrabhatNeural"
    communicate = edge_tts.Communicate(FULL_SCRIPT, voice, rate="+2%", pitch="-1Hz")
    await communicate.save("suresh_cloned_full.mp3")
    print("Generated full cloned voiceover: suresh_cloned_full.mp3")

if __name__ == "__main__":
    asyncio.run(generate())
