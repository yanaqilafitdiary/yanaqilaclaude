#!/bin/bash
# bash bina-muzik.sh video.mp4 folder-kerja  -> muzik mp3 + video bermuzik baru
set -e; V=$1; T=$2
python3 muzik.py $T/m.mid; fluidsynth -ni -q -g 0.7 -r 48000 -F $T/mraw.wav /usr/share/sounds/sf2/FluidR3_GM.sf2 $T/m.mid >/dev/null 2>&1
python3 audio.py $T/sfx2.wav --sfx
ffmpeg -v error -y -i $T/mraw.wav -af "apad,atrim=0:43,highpass=f=35,equalizer=f=300:t=q:w=1:g=-2,treble=g=1.5:f=7000,volume=6dB:enable='lt(t,17.6)',acompressor=threshold=-24dB:ratio=2:attack=20:release=200,volume=12dB,alimiter=limit=0.75:level=false,afade=t=out:st=41.9:d=1.1" -ar 48000 $T/m1.wav
ffmpeg -v error -y -i $T/m1.wav -b:a 256k muzik-lampu-kecil.mp3 &
ffmpeg -v error -y -i $V -i $T/m1.wav -i $T/sfx2.wav -filter_complex "[2]volume=0.45[s];[1][s]amix=2:normalize=0,alimiter=limit=0.8:level=false[a]" -map 0:v -map "[a]" -c:v copy -c:a aac -b:a 192k -t 43 -movflags +faststart lampu-kecil-v3-muzik-baru.mp4 & wait
