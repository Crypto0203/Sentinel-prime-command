import asyncio
import os
import subprocess

SCRIPT_TEXT = (
    "Why do commodities traders, logistics leaders, and defense analysts always seem to know about "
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

async def generate_edge_voice():
    output_audio = "voiceover_human.mp3"
    try:
        import edge_tts
        # en-US-ChristopherNeural or en-US-GuyNeural (very natural, authoritative, human-sounding voice)
        voice = "en-US-ChristopherNeural"
        communicate = edge_tts.Communicate(SCRIPT_TEXT, voice, rate="+5%", pitch="+0Hz")
        await communicate.save(output_audio)
        print(f"Generated realistic voiceover: {output_audio}")
        return output_audio
    except Exception as e:
        print(f"edge-tts error: {e}, falling back to PowerShell SAPI")
        return None

if __name__ == "__main__":
    loop = asyncio.get_event_loop()
    audio = loop.run_until_complete(generate_edge_voice())
    if not audio:
        # Fallback to powershell System.Speech
        ps_cmd = f'''
        Add-Type -AssemblyName System.Speech
        $synth = New-Object System.Speech.Synthesis.SpeechSynthesizer
        $maleVoice = $synth.GetInstalledVoices() | Where-Object {{ $_.VoiceInfo.Gender -eq 'Male' }} | Select-Object -First 1
        if ($maleVoice) {{ $synth.SelectVoice($maleVoice.VoiceInfo.Name) }}
        $synth.Rate = 0
        $synth.Volume = 100
        $synth.SetOutputToWaveFile("voiceover_human.wav")
        $synth.Speak(@"{SCRIPT_TEXT}")
        $synth.Dispose()
        '''
        subprocess.run(["powershell", "-Command", ps_cmd])
        print("Generated voiceover_human.wav via System.Speech")
