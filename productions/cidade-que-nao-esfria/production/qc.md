# QC concluído — A cidade que não esfria

- [x] Locução local autorizada; 43,8735 s, PCM16/48 kHz. WAV privado permanece ignorado.
- [x] Alinhamento faster-whisper small/CPU: 78/85 (92%); texto fonte preservado e tokens restantes interpolados.
- [x] SRT e VTT: 15 cues cada, Unicode pt-BR, ordem/contagens conferidas.
- [x] Grade 5×3 com cinco looks efetivos e três planos; editorial claro extra. Still e grade inspecionados a 360 px.
- [x] Preview de movimento, 11 contatos do master e quadros anterior/posterior nos 10 cortes revisados. Cortes 10,72 s e 36,02 s casam com palavra real.
- [x] Master: H.264/AAC, 1280×720, 30 fps, 1317 frames/43,9 s, 48 kHz, −14,1 LUFS, −0,9 dBTP.
- [x] Vertical: 540×960, 300 frames/10 s, H.264/AAC, decode concluído.
- [x] `ffmpeg -v error -i <master> -f null -` terminou sem erro; `ffprobe` concorda com streams/duração.
- [x] Studio responde HTTP 200 em localhost:3003.
- [ ] Escuta subjetiva da mistura: não realizada; não atesto a qualidade percebida da locução/música.

O último item é uma limitação explicitamente registrada, não uma passagem inferida pelos probes.
