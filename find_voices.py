import subprocess
import json

# Let's check installed voices in edge_tts to find the closest match or neural profile
import edge_tts
import asyncio

async def list_voices():
    voices = await edge_tts.list_voices()
    # Filter Indian English, UK English, US English voices
    en_voices = [v for v in voices if v["Locale"].startswith("en-IN") or v["Locale"].startswith("en-US") or v["Locale"].startswith("en-GB")]
    print("Available English Neural Voices:")
    for v in en_voices[:15]:
        print(f'{v["ShortName"]} - {v["Gender"]} - {v["Locale"]}')

if __name__ == "__main__":
    asyncio.run(list_voices())
